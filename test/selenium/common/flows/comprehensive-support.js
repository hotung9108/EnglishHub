import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const DEFAULT_ESSAY = Array(12).fill(
  'Daily English practice develops vocabulary, grammar accuracy, and communicative confidence. Students read authentic texts, listen to dialogues, and reflect on teacher guidance.'
).join(' ');

export async function assertForbiddenOrNotFound(ctx, role, method, path, body, label = 'unauthorized-check') {
  const response = await ctx.pool.request(role, method, path, body, { allowError: true });
  await ctx.evidence(label, { role, method, path, status: response.status });
  assert.ok([401, 403, 404].includes(response.status), `Expected 401/403/404 for ${role} ${method} ${path}, got HTTP ${response.status}`);
  return response;
}

export async function uploadListeningSourceAudio(ctx, owner, moduleId) {
  const upload = await ctx.pool.request(owner, 'POST', `/modules/${moduleId}/audio`, { mimeType: 'audio/wav' });
  assert.equal(new URL(upload.uploadUrl).protocol, 'https:');
  const binary = await readFile(await ctx.pool.wav());
  const put = await fetch(upload.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': 'audio/wav' },
    body: binary,
    signal: AbortSignal.timeout(25000)
  });
  assert.ok(put.ok, `WAV upload HTTP ${put.status}`);
  await ctx.pool.request(owner, 'POST', `/modules/${moduleId}/audio/confirm`, { storageKey: upload.storageKey });
}

/**
 * Create an isolated single- or multi-module assignment with customizable MCQ / SHORT_ANSWER questions and weights.
 */
export async function customAssignment(ctx, {
  classId = ctx.pool.class.id,
  owner = 'teacher',
  status = 'PUBLISHED',
  maxSubmissions = 2,
  closeAt = new Date(Date.now() + 7 * 86400000).toISOString(),
  modules = [{ skill: 'READING', maxScore: 10, questions: [{ type: 'SHORT_ANSWER', answer: 'apple', score: 10 }] }]
} = {}) {
  const skillTag = modules.map(m => m.skill).join('-');
  const title = `${ctx.pool.prefix}-${skillTag}-${randomBytes(4).toString('hex')}`;
  const resource = { type: 'assignment', title, classId, owner, state: 'RESERVED' };
  ctx.pool.resources.push(resource);
  await ctx.pool.journal();

  const created = await ctx.pool.request(owner, 'POST', `/classes/${classId}/assignments`, {
    title,
    description: 'Isolated comprehensive Selenium fixture',
    maxSubmissions,
    openAt: new Date(Date.now() - 86400000).toISOString(),
    closeAt
  });
  assert.ok(created.id, 'Assignment creation must return ID');
  Object.assign(resource, { id: created.id, state: 'CREATED' });
  await ctx.pool.journal();

  const createdModules = [];
  for (const [idx, modSpec] of modules.entries()) {
    const skill = modSpec.skill;
    const taskType = skill === 'WRITING' ? 'ESSAY' : skill === 'SPEAKING' ? 'RECORDING' : 'QUIZ';
    const instructions = modSpec.instructions || `SRS ${skill} module ${idx + 1}: complete the assigned task carefully.`;
    const mod = await ctx.pool.request(owner, 'POST', `/assignments/${created.id}/modules`, {
      skill,
      taskType,
      orderIndex: idx + 1,
      instructions,
      maxScore: modSpec.maxScore ?? 10
    });
    if (skill === 'LISTENING') {
      await uploadListeningSourceAudio(ctx, owner, mod.id);
    }
    const qs = [];
    for (const [qIdx, qSpec] of (modSpec.questions || []).entries()) {
      const qType = qSpec.type || 'SHORT_ANSWER';
      const payload = qType === 'MULTIPLE_CHOICE'
        ? {
            content: qSpec.content || `MCQ Question ${qIdx + 1}: select the right answer`,
            questionType: 'MULTIPLE_CHOICE',
            correctAnswer: {
              options: (qSpec.options || ['apple', 'banana', 'orange', 'pear']).map((opt, optIdx) => ({
                id: optIdx + 1,
                content: opt,
                isCorrect: opt === (qSpec.answer || 'apple')
              }))
            },
            score: qSpec.score ?? (10 / (modSpec.questions.length || 1)),
            orderIndex: qIdx + 1
          }
        : {
            content: qSpec.content || `Short Question ${qIdx + 1}: type ${qSpec.answer || 'apple'}`,
            questionType: 'SHORT_ANSWER',
            correctAnswer: { correctAnswer: qSpec.answer || 'apple' },
            score: qSpec.score ?? (10 / (modSpec.questions.length || 1)),
            orderIndex: qIdx + 1
          };
      const createdQ = await ctx.pool.request(owner, 'POST', `/modules/${mod.id}/questions`, payload);
      qs.push({ ...payload, ...createdQ });
    }
    createdModules.push({ ...mod, id: mod.id, skill, instructions, maxScore: modSpec.maxScore ?? 10, questions: qs });
  }

  if (status !== 'DRAFT') {
    if(status==='CLOSED')await ctx.pool.request(owner,'PATCH',`/assignments/${created.id}/status`,{status:'PUBLISHED'});
    await ctx.pool.request(owner, 'PATCH', `/assignments/${created.id}/status`, { status });
    const persisted=await ctx.pool.get(owner,`/assignments/${created.id}`);
    assert.equal(persisted.status,status,'Fixture must persist the requested lifecycle state');
  }

  const first = createdModules[0];
  return {
    ...created,
    id: created.id,
    title,
    classId,
    owner,
    status,
    maxSubmissions,
    skill: first.skill,
    moduleId: first.id,
    instructions: first.instructions,
    questions: first.questions,
    modulesList: createdModules
  };
}

/**
 * Submit an isolated module or full submission via API for setup/verification fixtures.
 */
export async function submitModuleViaApi(ctx, submissionModuleId, moduleSpec, { student = 'student', answersMap = {}, essayText = DEFAULT_ESSAY, blank = false } = {}) {
  if (moduleSpec.skill === 'WRITING') {
    const bytes = Buffer.from(essayText);
    const upload = await ctx.pool.request(student, 'POST', `/submission-modules/${submissionModuleId}/document-upload-url`, { mimeType: 'text/plain' });
    const put = await fetch(upload.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: bytes, signal: AbortSignal.timeout(25000) });
    assert.ok(put.ok, `Writing upload HTTP ${put.status}`);
    return ctx.pool.request(student, 'POST', `/submission-modules/${submissionModuleId}/submit`, { answers: [], storageKey: upload.storageKey });
  }
  if (moduleSpec.skill === 'SPEAKING') {
    const wavPath = await ctx.pool.wav();
    const bytes = await readFile(wavPath);
    const upload = await ctx.pool.request(student, 'POST', `/submission-modules/${submissionModuleId}/audio-upload-url`, { mimeType: 'audio/wav' });
    const put = await fetch(upload.uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'audio/wav' }, body: bytes, signal: AbortSignal.timeout(25000) });
    assert.ok(put.ok, `Speaking upload HTTP ${put.status}`);
    return ctx.pool.request(student, 'POST', `/submission-modules/${submissionModuleId}/submit`, { answers: [], audioStorageKey: upload.storageKey });
  }
  const answers = blank
    ? []
    : moduleSpec.questions.map(q => {
        const chosen = answersMap[q.id];
        if (q.questionType === 'MULTIPLE_CHOICE') {
          const opts = q.options || q.correctAnswer?.options || [
            { id: 1, content: 'apple' },
            { id: 2, content: 'banana' },
            { id: 3, content: 'orange' },
            { id: 4, content: 'pear' }
          ];
          const targetOpt = chosen
            ? opts.find(o => o.content === chosen || o.id === chosen)
            : opts.find(o => o.isCorrect) || opts[0];
          return { questionId: q.id, content: { selectedOptionIds: [Number(targetOpt?.id || 1)] } };
        }
        return { questionId: q.id, content: { text: chosen ?? q.correctAnswer?.correctAnswer ?? 'apple' } };
      });
  return ctx.pool.request(student, 'POST', `/submission-modules/${submissionModuleId}/submit`, { answers });
}

export { DEFAULT_ESSAY };
