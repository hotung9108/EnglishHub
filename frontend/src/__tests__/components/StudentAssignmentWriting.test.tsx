import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link } from 'react-router-dom';
import StudentAssignmentWriting from '../../pages/StudentAssignmentWriting';
import { assignmentService } from '../../api/services/assignment.service';
import { moduleService } from '../../api/services/module.service';
import { submissionService } from '../../api/services/submission.service';
import { renderPage } from './renderPage';
import { deferred } from '../deferred';

const { auth } = vi.hoisted(() => ({ auth: { user: { id: 5 } as { id: number } | null } }));
vi.mock('../../contexts/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('../../api/services/assignment.service', () => ({ assignmentService: { getAssignment: vi.fn() } }));
vi.mock('../../api/services/module.service', () => ({ moduleService: { getModule: vi.fn() } }));
vi.mock('../../api/services/submission.service', () => ({ submissionService: {
  listSubmissions: vi.fn(), getSubmission: vi.fn(), startAttempt: vi.fn(), submitModule: vi.fn(), submitSubmission: vi.fn(), getSubmissionModuleDetail: vi.fn(), getDocumentUploadUrl: vi.fn(), uploadDocument: vi.fn(),
} }));

afterEach(() => {
  vi.useRealTimers();
});

beforeEach(() => {
  vi.useRealTimers();
  auth.user = { id: 5 };
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: 'Writing practice', status: 'PUBLISHED', modules: [{ id: 30, skill: 'WRITING' }] });
  vi.mocked(moduleService.getModule).mockResolvedValue({ id: 30, skill: 'WRITING', taskType: 'ESSAY', instructions: 'Describe your city.', orderIndex: 1, maxScore: 10 });
  vi.mocked(submissionService.listSubmissions).mockResolvedValue({ data: [{ id: 40, assignmentId: 12, studentId: 5, attemptNumber: 2, status: 'IN_PROGRESS', submittedAt: null, modules: [] }], pagination: { page: 1, limit: 1, total: 1 } });
  vi.mocked(submissionService.getSubmission).mockResolvedValue({ id: 40, studentId: 5, assignmentId: 12, status: 'IN_PROGRESS', submittedAt: null, createdAt: '2026-10-22T00:00:00Z', modules: [{ id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null }], attemptNumber: 2 });
  vi.mocked(submissionService.startAttempt).mockResolvedValue({ id: 40, assignmentId: 12, attemptNumber: 1, status: 'IN_PROGRESS', createdAt: '2026-10-21T10:00:00Z', modules: [] });
  vi.mocked(submissionService.getSubmissionModuleDetail).mockResolvedValue({ id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null, answers: [], questions: [{ id: 91, content: 'Describe your city.', questionType: 'SHORT_ANSWER', score: 10, orderIndex: 1 }] });
  vi.mocked(submissionService.uploadDocument).mockResolvedValue({ uploadUrl: 'https://storage.local/upload/essay.txt', storageKey: 'submissions/40/module-50/essay.txt', expiresAt: '2026-10-22T12:00:00Z' });
  vi.mocked(submissionService.submitModule).mockResolvedValue({ message: 'Saved', submissionModuleId: 50, status: 'SUBMITTED', answers: [] });
  vi.mocked(submissionService.submitSubmission).mockResolvedValue({ message: 'Submitted', status: 'SUBMITTED', submittedAt: '2026-10-21T10:00:00Z' });
});

const VALID_ESSAY_TEXT = 'This is an essay written by student containing more than twenty words to satisfy the minimum length requirement for English writing module in EnglishHub.';

async function setup(entry = '/student/writing/12') {
  const result = renderPage(<StudentAssignmentWriting />, '/student/writing/:id', entry);
  await screen.findByText('Describe your city.');
  await waitFor(() => expect(submissionService.getSubmission).toHaveBeenCalled());
  return { ...result, user: userEvent.setup(), editor: screen.getByRole('textbox') };
}

describe('StudentAssignmentWriting', () => {
  it('does not overwrite the current assignment when an earlier route loads late', async () => {
    const previous = deferred<Awaited<ReturnType<typeof assignmentService.getAssignment>>>();
    vi.mocked(assignmentService.getAssignment).mockImplementation((id) => id === 12 ? previous.promise : Promise.resolve({ id: 13, title: 'Current assignment', status: 'PUBLISHED', modules: [{ id: 31, skill: 'WRITING' }] }));
    vi.mocked(moduleService.getModule).mockImplementation((id) => Promise.resolve({ id, instructions: id === 31 ? 'Current instructions' : 'Stale instructions', skill: 'WRITING', taskType: 'ESSAY', orderIndex: 1, maxScore: 10 }));
    renderPage(<><Link to="/student/writing/13">Open next assignment</Link><StudentAssignmentWriting /></>, '/student/writing/:id', '/student/writing/12');
    await userEvent.click(screen.getByRole('link', { name: 'Open next assignment' }));
    expect(await screen.findByText('Current instructions')).toBeVisible();
    await act(async () => {
      previous.resolve({ id: 12, title: 'Stale assignment', status: 'PUBLISHED', modules: [{ id: 30, skill: 'WRITING' }] });
      await previous.promise;
    });
    expect(screen.getByText('Current assignment')).toBeVisible();
    expect(screen.getByText('Current instructions')).toBeVisible();
    expect(screen.queryByText('Stale assignment')).not.toBeInTheDocument();
    expect(screen.queryByText('Stale instructions')).not.toBeInTheDocument();
  });
  it.each([['', 0], ['   \n\t ', 0], ['Hello', 1], ['  Hello   world\nfrom\tVietnam  ', 4]])('counts words for %j', async (text, count) => {
    const { editor } = await setup();
    fireEvent.change(editor, { target: { value: text } });
    expect(screen.getByText(/Đếm từ:/)).toHaveTextContent(`Đếm từ: ${count} / tối thiểu 150 từ`);
  });

  it.each(['', '  \n\t '])('warns and prevents submission for an empty essay (%j)', async (text) => {
    const { user, editor } = await setup();
    fireEvent.change(editor, { target: { value: text } });
    await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
    expect(screen.getByText('Vui lòng nhập nội dung bài luận hoặc tải lên tệp bài làm trước khi nộp.')).toBeVisible();
    expect(submissionService.submitModule).not.toHaveBeenCalled();
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: /close notification/i }));
    await waitFor(() => expect(screen.queryByText('Vui lòng nhập nội dung bài luận hoặc tải lên tệp bài làm trước khi nộp.')).not.toBeInTheDocument());
  });

  it('restores and saves the assignment draft, then clears the editor', async () => {
    localStorage.setItem('eh_draft_writing_12', 'Existing draft');
    const { user, editor } = await setup();
    expect(editor).toHaveValue('Existing draft');
    fireEvent.change(editor, { target: { value: 'Updated draft' } });
    await user.click(screen.getByRole('button', { name: /Lưu bản nháp/ }));
    expect(localStorage.getItem('eh_draft_writing_12')).toBe('Updated draft');
    expect(screen.getByText('Đã lưu bản nháp!')).toBeVisible();
    await user.click(screen.getByRole('button', { name: /Xóa bài viết/ }));
    expect(editor).toHaveValue('');
    expect(screen.getByText(/Đếm từ:/)).toHaveTextContent('Đếm từ: 0');
  });

  it('hides the saved-draft confirmation after three seconds without losing the draft', async () => {
    const { editor } = await setup();
    fireEvent.change(editor, { target: { value: 'Saved essay' } });
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    fireEvent.click(screen.getByRole('button', { name: /Lưu bản nháp/ }));
    expect(screen.getByText('Đã lưu bản nháp!')).toBeVisible();
    await act(() => vi.advanceTimersByTimeAsync(3000));
    expect(screen.queryByText('Đã lưu bản nháp!')).not.toBeInTheDocument();
    expect(localStorage.getItem('eh_draft_writing_12')).toBe('Saved essay');
  });

  it('renders an assignment without modules without starting an attempt for a missing user', async () => {
    auth.user = null;
    vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: 'Writing practice', status: 'PUBLISHED', modules: [] });
    renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
    expect(await screen.findByText(/Yêu cầu: Hoàn thành bài viết/)).toBeVisible();
    expect(moduleService.getModule).not.toHaveBeenCalled();
    expect(submissionService.listSubmissions).not.toHaveBeenCalled();
    expect(submissionService.startAttempt).not.toHaveBeenCalled();
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
  });

  it('submits the essay, clears the draft and opens the submission result', async () => {
    const { editor } = await setup();
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });
    localStorage.setItem('eh_draft_writing_12', 'Old draft');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Nộp bài/ })); });
    expect(screen.getByText(/Nộp bài thành công!/)).toBeVisible();
    expect(submissionService.uploadDocument).toHaveBeenCalledWith(
      50,
      expect.objectContaining({ name: 'essay.txt', type: 'text/plain;charset=utf-8' }),
      'text/plain'
    );
    expect(submissionService.submitModule).toHaveBeenCalledExactlyOnceWith(50, {
      storageKey: 'submissions/40/module-50/essay.txt',
      answers: [],
    });
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
    expect(localStorage.getItem('eh_draft_writing_12')).toBeNull();
    await act(() => vi.advanceTimersByTimeAsync(1200));
    expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/12/overview');
  });

  it('resolves the submission from the URL instead of starting another attempt', async () => {
    await setup('/student/writing/12?submissionId=40');
    expect(submissionService.getSubmission).toHaveBeenCalledWith(40);
    expect(submissionService.listSubmissions).not.toHaveBeenCalled();
    expect(submissionService.startAttempt).not.toHaveBeenCalled();
  });

  it('finds the current attempt when the optional submissionId query is malformed', async () => {
    await setup('/student/writing/12?submissionId=invalid');
    expect(submissionService.listSubmissions).toHaveBeenCalledExactlyOnceWith({ assignmentId: 12, studentId: 5, status: 'IN_PROGRESS', limit: 1 });
    expect(submissionService.getSubmission).toHaveBeenCalledExactlyOnceWith(40);
    expect(submissionService.startAttempt).not.toHaveBeenCalled();
  });

  it('starts an attempt if no in-progress submission exists', async () => {
    vi.mocked(submissionService.listSubmissions).mockResolvedValue({ data: [], pagination: { page: 1, limit: 1, total: 0 } });
    await setup();
    expect(submissionService.startAttempt).toHaveBeenCalledWith(12);
  });

  it('shows the chosen filename and replaces it on drop', async () => {
    const { user, container } = await setup();
    const input = container.querySelector('input[type="file"]');
    if (!input) throw new Error('Upload input missing');
    const file = new File(['essay'], 'essay.pdf', { type: 'application/pdf' });
    await user.upload(input as HTMLInputElement, file);
    expect(screen.getByText('essay.pdf')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Xóa tệp đã chọn' }));
    const dropzone = container.querySelector('.writing-dropzone')!;
    fireEvent.dragOver(dropzone);
    fireEvent.dragLeave(dropzone);
    fireEvent.drop(dropzone, { dataTransfer: { files: [new File(['new'], 'new.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })] } });
    expect(screen.getByText('new.docx')).toBeVisible();
    fireEvent.drop(dropzone, { dataTransfer: { files: [] } });
    fireEvent.change(input, { target: { files: [] } });
    expect(screen.getByText('new.docx')).toBeVisible();
  });

  it('renders fallback instructions when assignment/module endpoints are unavailable', async () => {
    vi.mocked(assignmentService.getAssignment).mockRejectedValue(new Error('Offline'));
    vi.mocked(moduleService.getModule).mockRejectedValue(new Error('Offline'));
    renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12?submissionId=40');
    expect(await screen.findByText(/Yêu cầu: Hoàn thành bài viết/)).toBeVisible();
    expect(assignmentService.getAssignment).toHaveBeenCalledWith(12);
    expect(submissionService.startAttempt).not.toHaveBeenCalled();
    expect(submissionService.submitModule).not.toHaveBeenCalled();
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
  });
});

it.each(['READING', 'LISTENING', 'SPEAKING'] as const)('redirects an assignment without Writing to %s', async skill => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: 'Other skill', status: 'PUBLISHED', modules: [{ id: 30, skill }] });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12?submissionId=40');
  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/' + skill.toLowerCase() + '/12'));
  expect(submissionService.getSubmission).not.toHaveBeenCalled();
});
it('blocks submitting a closed assignment', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: 'Closed', status: 'CLOSED', modules: [{ id: 30, skill: 'WRITING' }] });
  vi.mocked(submissionService.listSubmissions).mockResolvedValue({ data: [], pagination: { page: 1, limit: 1, total: 0 } });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  await screen.findByText('Bài tập này đã được giáo viên đóng. Học viên không thể làm bài hoặc nộp bài.');
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Essay' } });
  await userEvent.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(screen.getByText('Bài tập này đã được giáo viên đóng. Không thể nộp bài.')).toBeVisible();
  expect(submissionService.startAttempt).not.toHaveBeenCalled();
  expect(submissionService.submitModule).not.toHaveBeenCalled();
});
it.each([
  ['invalid.zip', 'application/zip', 4, 'Định dạng tệp không được hỗ trợ.'],
  ['large.pdf', 'application/pdf', 10 * 1024 * 1024 + 1, 'Kích thước tệp vượt quá giới hạn 10MB.'],
])('rejects invalid upload %s', async (name, type, size, message) => {
  const { container } = await setup();
  const file = new File(['data'], name, { type });
  Object.defineProperty(file, 'size', { value: size });
  fireEvent.drop(container.querySelector('.writing-dropzone')!, { dataTransfer: { files: [file] } });
  expect(screen.getByText(new RegExp(message))).toBeVisible();
  expect(screen.queryByText(name)).not.toBeInTheDocument();
});
it.each(['application/pdf', ''])('waits for file upload before submitting (%s)', async type => {
  const { container, user } = await setup();
  const file = new File(['essay'], 'essay.pdf', { type });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } });
  const pending = deferred<Awaited<ReturnType<typeof submissionService.uploadDocument>>>();
  vi.mocked(submissionService.uploadDocument).mockReturnValueOnce(pending.promise);
  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(submissionService.uploadDocument).toHaveBeenCalledExactlyOnceWith(50, file, 'application/pdf');
  expect(submissionService.submitModule).not.toHaveBeenCalled();
  await act(async () => { pending.resolve({ uploadUrl: 'https://storage.example.test/upload', storageKey: 'essay.pdf', expiresAt: '2026-10-22T12:00:00Z' }); await pending.promise; });
  await waitFor(() => expect(submissionService.submitModule).toHaveBeenCalledWith(50, { storageKey: 'essay.pdf', answers: [] }));
  expect(submissionService.submitSubmission).not.toHaveBeenCalled();
});
it.each(['IN_PROGRESS', 'SUBMITTED', 'GRADED'] as const)('handles remaining Reading module in state %s', async status => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: 'Combined', status: 'PUBLISHED', modules: [{ id: 30, skill: 'WRITING' }, { id: 31, skill: 'READING' }] });
  const original = await submissionService.getSubmission(40);
  vi.mocked(submissionService.getSubmission).mockResolvedValue({ ...original, modules: [...original.modules, { id: 51, moduleId: 31, skill: 'READING', taskType: 'QUIZ', status, grading: null }] });
  const { editor } = await setup();
  fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Nộp bài/ })); });
  if (status === 'IN_PROGRESS') {
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
    expect(screen.getByText(/Đang chuyển tiếp sang/)).toBeVisible();
    await act(() => vi.advanceTimersByTimeAsync(1500));
    expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/reading/12');
  } else {
    expect(submissionService.submitSubmission).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTimeAsync(1200));
    expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/12/overview');
  }
});
it('opens picker by mouse or keyboard and supports replacing a selected file', async () => {
  const { container, user } = await setup();
  const input = container.querySelector('input[type="file"]')!;
  const picker = vi.spyOn(input as HTMLInputElement, 'click');
  const zone = container.querySelector('.writing-dropzone')!;
  fireEvent.keyDown(zone, { key: 'Enter' }); fireEvent.keyDown(zone, { key: ' ' }); fireEvent.keyDown(zone, { key: 'Escape' });
  await user.click(zone);
  expect(picker).toHaveBeenCalledTimes(3);
  fireEvent.change(input, { target: { files: [new File(['x'], 'essay.pdf', { type: 'application/pdf' })] } });
  await user.click(screen.getByRole('button', { name: 'Đổi tệp' }));
  expect(picker).toHaveBeenCalledTimes(4);
  fireEvent.click(screen.getByText('Trang chủ'));
  expect(screen.getByTestId('location')).toHaveTextContent('/student/dashboard');
});

it('displays docx file metadata when word document is uploaded', async () => {
  const { container } = await setup();
  const file = new File(['docx content'], 'document.docx', {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } });
  expect(screen.getByText(/Tệp Word \(DOCX\)/)).toBeVisible();
});

it('displays error when loading url submission fails', async () => {
  vi.mocked(submissionService.getSubmission).mockRejectedValue(new Error('Fetch submission error'));
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12?submissionId=99');
  expect(await screen.findByText('Fetch submission error')).toBeVisible();
});

it('redirects to submission details if submission is already submitted or graded', async () => {
  vi.mocked(submissionService.listSubmissions).mockImplementation(async (params) => {
    if (params?.status === 'IN_PROGRESS') {
      return { data: [], pagination: { page: 1, limit: 1, total: 0 } };
    }
    return {
      data: [{ id: 45, assignmentId: 12, studentId: 5, attemptNumber: 1, status: 'GRADED', submittedAt: '2026-10-21', modules: [] }],
      pagination: { page: 1, limit: 10, total: 1 },
    };
  });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/student/submissions/45'));
});

it('warns when assignment is in DRAFT status', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({
    id: 12,
    title: 'Draft Exam',
    status: 'DRAFT',
    modules: [{ id: 30, skill: 'WRITING' }],
  });
  vi.mocked(submissionService.listSubmissions).mockResolvedValue({
    data: [],
    pagination: { page: 1, limit: 1, total: 0 },
  });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  expect(await screen.findByText(/Bài tập này hiện không mở để làm bài/)).toBeVisible();
});

it('handles storage upload failures and MinIO rewrites', async () => {
  const { container, user } = await setup();
  const file = new File(['essay'], 'essay.pdf', { type: 'application/pdf' });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } });
  vi.mocked(submissionService.uploadDocument).mockRejectedValueOnce(new Error('Tải tệp lên kho lưu trữ thất bại.'));
  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(await screen.findByText(/Lỗi tải tệp đính kèm: Tải tệp lên kho lưu trữ thất bại/)).toBeVisible();
});

it('reports failure when submitModule fails', async () => {
  const { editor, user } = await setup();
  fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });
  vi.mocked(submissionService.submitModule).mockRejectedValueOnce(new Error('Network error on submit'));
  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(await screen.findByText('Network error on submit')).toBeVisible();
});

it('handles assignment with missing title and fallback instructions', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({ id: 12, title: '', status: 'PUBLISHED', modules: [{ id: 30, skill: 'WRITING' }] });
  vi.mocked(moduleService.getModule).mockResolvedValue({ id: 30, skill: 'WRITING', taskType: 'ESSAY', instructions: '', orderIndex: 1, maxScore: null as unknown as number });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  expect(await screen.findByText(/Writing #12/)).toBeVisible();
  expect(screen.getByText(/Yêu cầu: Hoàn thành bài viết/)).toBeVisible();
});

it('allows submitting with uploaded file even when editor text is empty', async () => {
  const { container, user } = await setup();
  const file = new File(['essay'], 'essay.pdf', { type: 'application/pdf' });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } });
  vi.mocked(submissionService.uploadDocument).mockResolvedValueOnce({
    uploadUrl: 'https://storage.example.test/upload',
    storageKey: 'submissions/40/module-50/essay.pdf',
    expiresAt: '2026-10-22T12:00:00Z',
  });
  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(submissionService.uploadDocument).toHaveBeenCalledWith(50, file, 'application/pdf');
  expect(submissionService.submitModule).toHaveBeenCalledWith(50, {
    storageKey: 'submissions/40/module-50/essay.pdf',
    answers: [],
  });
});

it('navigates to assignment result when submission id is missing on final submit', async () => {
  const original = await submissionService.getSubmission(40);
  vi.mocked(submissionService.getSubmission).mockResolvedValue({
    ...original,
    id: undefined as unknown as number,
  });
  const { editor } = await setup();
  fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: /Nộp bài/ }));
  });
  await act(() => vi.advanceTimersByTimeAsync(1200));
  expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/12/overview');
});

it('allows student to work on writing directly without being forced to earlier incomplete modules', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({
    id: 12,
    title: 'Reading and Writing',
    status: 'PUBLISHED',
    modules: [{ id: 29, skill: 'READING' }, { id: 30, skill: 'WRITING' }],
  });
  const original = await submissionService.getSubmission(40);
  vi.mocked(submissionService.getSubmission).mockResolvedValue({
    ...original,
    modules: [
      { id: 49, moduleId: 29, skill: 'READING', taskType: 'QUIZ', status: 'IN_PROGRESS', grading: null },
      { id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null },
    ],
  });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/student/writing/12'));
});



it('navigates to assignments list when clicking breadcrumb', async () => {
  await setup();
  fireEvent.click(screen.getByText('Danh sách bài tập'));
  expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments');
});

it('warns with status label when assignment is ARCHIVED', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({
    id: 12,
    title: 'Archived Exam',
    status: 'ARCHIVED' as unknown as import('../../api/services/assignment.service').AssignmentStatus,
    modules: [{ id: 30, skill: 'WRITING' }],
  });
  vi.mocked(submissionService.listSubmissions).mockResolvedValue({
    data: [],
    pagination: { page: 1, limit: 1, total: 0 },
  });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  expect(await screen.findByText(/Trạng thái: ARCHIVED/)).toBeVisible();
});

it('displays error when startAttempt fails for published assignment', async () => {
  vi.mocked(submissionService.listSubmissions).mockResolvedValue({
    data: [],
    pagination: { page: 1, limit: 1, total: 0 },
  });
  vi.mocked(submissionService.startAttempt).mockRejectedValueOnce(new Error('Cannot start attempt'));
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  expect(await screen.findByText('Cannot start attempt')).toBeVisible();
});

it('warns when subModuleId is missing in submission', async () => {
  const original = await submissionService.getSubmission(40);
  vi.mocked(submissionService.getSubmission).mockResolvedValue({
    ...original,
    modules: [],
  });
  const { editor } = await setup();
  fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });
  await userEvent.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(screen.getByText('Không tìm thấy thông tin phần làm bài viết trong bài nộp.')).toBeVisible();
});

it('supports URL with moduleId query parameter and completes last module to overview', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({
    id: 12,
    title: 'Multi Exam',
    status: 'PUBLISHED',
    modules: [
      { id: 30, skill: 'WRITING' },
      { id: 31, skill: 'READING' },
    ],
  });
  vi.mocked(submissionService.getSubmission).mockResolvedValue({
    id: 40,
    studentId: 5,
    assignmentId: 12,
    status: 'IN_PROGRESS',
    submittedAt: null,
    createdAt: '2026-10-22T00:00:00Z',
    modules: [
      { id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null },
      { id: 51, moduleId: 31, skill: 'READING', taskType: 'QUIZ', status: 'SUBMITTED', grading: null },
    ],
    attemptNumber: 1,
  });

  const { editor, user } = await setup('/student/writing/12?moduleId=30&submissionId=40');
  fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });

  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(await screen.findByText(/Nộp bài thành công! Đang chuyển đến màn hình xem lại bài làm/)).toBeVisible();
});

it('navigates when clicking an accessible uncompleted step in multi-module stepper', async () => {
  vi.mocked(assignmentService.getAssignment).mockResolvedValue({
    id: 12,
    title: 'Multi Exam Stepper',
    status: 'PUBLISHED',
    modules: [
      { id: 30, skill: 'WRITING' },
      { id: 31, skill: 'READING' },
    ],
  });
  vi.mocked(submissionService.getSubmission).mockResolvedValue({
    id: 40,
    studentId: 5,
    assignmentId: 12,
    status: 'IN_PROGRESS',
    submittedAt: null,
    createdAt: '2026-10-22T00:00:00Z',
    modules: [
      { id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null },
      { id: 51, moduleId: 31, skill: 'READING', taskType: 'QUIZ', status: 'IN_PROGRESS', grading: null },
    ],
    attemptNumber: 1,
  });
  const { user } = await setup('/student/writing/12?moduleId=30&submissionId=40');
  const readingStep = screen.getByRole('button', { name: /Đọc|Reading/ });
  await user.click(readingStep);
  expect(screen.getByTestId('location')).toHaveTextContent('/student/assignments/reading/12');
});

it('parses custom minWords and diagram from markdown instructions', async () => {
  vi.mocked(moduleService.getModule).mockResolvedValue({
    id: 30,
    skill: 'WRITING',
    taskType: 'ESSAY',
    orderIndex: 1,
    maxScore: 10,
    instructions: '<!-- minWords: 350 -->\nSpecial custom prompt text.\n\n![Diagram](https://example.com/chart.png)',
  });
  renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12');
  expect(await screen.findByText('Special custom prompt text.')).toBeVisible();
  expect(screen.getByText(/tối thiểu 350 từ/)).toBeVisible();
  expect(screen.getByAltText('Writing Task Diagram')).toHaveAttribute('src', 'https://example.com/chart.png');
});

it('warns and prevents submission when word count is below minimum 20 words (FE-102)', async () => {
  const { editor, user } = await setup();
  fireEvent.change(editor, { target: { value: 'Too short essay with few words.' } });
  await user.click(screen.getByRole('button', { name: /Nộp bài/ }));
  expect(screen.getByText(/Bài viết chưa đạt độ dài tối thiểu/)).toBeVisible();
  expect(submissionService.submitModule).not.toHaveBeenCalled();
});

it('rejects empty 0-byte file upload (FE-102)', async () => {
  const { container } = await setup();
  const emptyFile = new File([], 'empty.pdf', { type: 'application/pdf' });
  fireEvent.drop(container.querySelector('.writing-dropzone')!, { dataTransfer: { files: [emptyFile] } });
  expect(screen.getByText(/Tệp tải lên không được rỗng \(0 bytes\)/)).toBeVisible();
});

it('rejects txt file with fewer than 20 words (FE-102)', async () => {
  const { container } = await setup();
  const shortText = 'One two three four five six words only.';
  const txtFile = new File([shortText], 'short.txt', { type: 'text/plain' });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [txtFile] } });
  expect(await screen.findByText(/Tệp bài viết chưa đạt độ dài tối thiểu/)).toBeVisible();
  expect(screen.queryByText('short.txt')).not.toBeInTheDocument();
});

it('accepts txt file with at least 20 words and displays txt metadata (FE-102)', async () => {
  const { container } = await setup();
  const txtFile = new File([VALID_ESSAY_TEXT], 'valid_essay.txt', { type: 'text/plain' });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [txtFile] } });
  expect(await screen.findByText('valid_essay.txt')).toBeVisible();
  expect(screen.getByText(/Tệp văn bản \(\.TXT\)/)).toBeVisible();
});

it('rejects tiny binary files smaller than 1KB (FE-102)', async () => {
  const { container } = await setup();
  const tinyFile = new File(['abc'], 'tiny.pdf', { type: 'application/pdf' });
  fireEvent.drop(container.querySelector('.writing-dropzone')!, { dataTransfer: { files: [tinyFile] } });
  expect(await screen.findByText(/Tệp bài viết có dung lượng quá nhỏ/)).toBeVisible();
  expect(screen.queryByText('tiny.pdf')).not.toBeInTheDocument();
});

it('rejects docx file with fewer than 20 words (FE-102)', async () => {
  const { container } = await setup();
  const shortDocx = new File(['Only five short words here.'], 'short_essay.docx', {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [shortDocx] } });
  expect(await screen.findByText(/Tệp bài viết chưa đạt độ dài tối thiểu/)).toBeVisible();
  expect(screen.queryByText('short_essay.docx')).not.toBeInTheDocument();
});

it('rejects pdf file with fewer than 20 words (FE-102)', async () => {
  const { container } = await setup();
  const shortPdf = new File(['Only four words pdf.'], 'short_submission.pdf', {
    type: 'application/pdf',
  });
  fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [shortPdf] } });
  expect(await screen.findByText(/Tệp bài viết chưa đạt độ dài tối thiểu/)).toBeVisible();
  expect(screen.queryByText('short_submission.pdf')).not.toBeInTheDocument();
});

describe('FE-94: Rich Text Toolbar and Editor Formatting', () => {
  it('applies bold formatting via bold button and hotkey (Ctrl+B)', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'Important topic' } });

    // Select "Important"
    (editor as HTMLTextAreaElement).setSelectionRange(0, 9);
    const boldBtn = screen.getByRole('button', { name: /In đậm/ });
    await user.click(boldBtn);

    expect(editor).toHaveValue('**Important** topic');

    // Un-wrap bold
    (editor as HTMLTextAreaElement).setSelectionRange(0, 13);
    await user.click(boldBtn);
    expect(editor).toHaveValue('Important topic');

    // Test Ctrl+B hotkey
    (editor as HTMLTextAreaElement).setSelectionRange(10, 15);
    fireEvent.keyDown(editor, { key: 'b', ctrlKey: true });
    expect(editor).toHaveValue('Important **topic**');
  });

  it('applies italic and underline formatting via buttons and hotkeys', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'Hello world' } });

    // Italic
    (editor as HTMLTextAreaElement).setSelectionRange(0, 5);
    const italicBtn = screen.getByRole('button', { name: /In nghiêng/ });
    await user.click(italicBtn);
    expect(editor).toHaveValue('*Hello* world');

    // Italic hotkey Ctrl+I
    (editor as HTMLTextAreaElement).setSelectionRange(0, 7);
    fireEvent.keyDown(editor, { key: 'i', ctrlKey: true });
    expect(editor).toHaveValue('Hello world');

    // Underline
    editor.focus();
    (editor as HTMLTextAreaElement).setSelectionRange(6, 11);
    const underlineBtn = screen.getByRole('button', { name: /Gạch chân/ });
    fireEvent.click(underlineBtn);
    expect(editor).toHaveValue('Hello <u>world</u>');

    // Underline hotkey Ctrl+U
    (editor as HTMLTextAreaElement).setSelectionRange(6, 18);
    fireEvent.keyDown(editor, { key: 'u', ctrlKey: true });
    expect(editor).toHaveValue('Hello world');
  });

  it('toggles bullet list and numbered list on selected text lines', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'Point one\nPoint two' } });

    // Bullet list
    (editor as HTMLTextAreaElement).setSelectionRange(0, 19);
    const bulletBtn = screen.getByRole('button', { name: /Danh sách dấu đầu dòng/ });
    await user.click(bulletBtn);
    expect(editor).toHaveValue('- Point one\n- Point two');

    // Toggle off bullet list
    (editor as HTMLTextAreaElement).setSelectionRange(0, 23);
    await user.click(bulletBtn);
    expect(editor).toHaveValue('Point one\nPoint two');

    // Numbered list
    (editor as HTMLTextAreaElement).setSelectionRange(0, 19);
    const numberBtn = screen.getByRole('button', { name: /Danh sách số/ });
    await user.click(numberBtn);
    expect(editor).toHaveValue('1. Point one\n2. Point two');

    // Toggle off numbered list
    (editor as HTMLTextAreaElement).setSelectionRange(0, 25);
    await user.click(numberBtn);
    expect(editor).toHaveValue('Point one\nPoint two');
  });

  it('applies center alignment and left alignment', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'Centered title' } });

    (editor as HTMLTextAreaElement).setSelectionRange(0, 14);
    const centerBtn = screen.getByRole('button', { name: /Căn giữa/ });
    await user.click(centerBtn);
    expect(editor).toHaveValue('<div align="center">\nCentered title\n</div>');

    const leftBtn = screen.getByRole('button', { name: /Căn trái/ });
    await user.click(leftBtn);
    expect(editor).toHaveValue('Centered title');
  });

  it('supports undo and redo operations via buttons and keyboard shortcuts', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'First draft' } });

    (editor as HTMLTextAreaElement).setSelectionRange(0, 5);
    const boldBtn = screen.getByRole('button', { name: /In đậm/ });
    await user.click(boldBtn);
    expect(editor).toHaveValue('**First** draft');

    // Undo button
    const undoBtn = screen.getByRole('button', { name: /Hoàn tác/ });
    await user.click(undoBtn);
    expect(editor).toHaveValue('First draft');

    // Redo button
    const redoBtn = screen.getByRole('button', { name: /^Làm lại/ });
    await user.click(redoBtn);
    expect(editor).toHaveValue('**First** draft');

    // Undo via Ctrl+Z
    fireEvent.keyDown(editor, { key: 'z', ctrlKey: true });
    expect(editor).toHaveValue('First draft');

    // Redo via Ctrl+Y
    fireEvent.keyDown(editor, { key: 'y', ctrlKey: true });
    expect(editor).toHaveValue('**First** draft');

    // Redo via Ctrl+Shift+Z
    fireEvent.keyDown(editor, { key: 'z', ctrlKey: true });
    expect(editor).toHaveValue('First draft');
    fireEvent.keyDown(editor, { key: 'z', ctrlKey: true, shiftKey: true });
    expect(editor).toHaveValue('**First** draft');
  });

  it('switches between edit and preview tabs, rendering markdown in preview mode', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: '### Section Title\n\nThis is **bold** and *italic* content.' } });

    const previewTab = screen.getByRole('button', { name: /Chế độ xem trước định dạng/ });
    await user.click(previewTab);

    // In preview mode, textarea should not be rendered
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.getByText('Section Title')).toBeVisible();

    // Toolbar formatting buttons should be disabled in preview mode
    expect(screen.getByRole('button', { name: /In đậm/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /In nghiêng/ })).toBeDisabled();

    // Switch back to edit tab
    const editTab = screen.getByRole('button', { name: /Chế độ soạn thảo/ });
    await user.click(editTab);
    expect(screen.getByRole('textbox')).toBeVisible();
    expect(screen.getByRole('button', { name: /In đậm/ })).not.toBeDisabled();
  });

  it('renders preview empty state when there is no text', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: '' } });

    const previewTab = screen.getByRole('button', { name: /Chế độ xem trước định dạng/ });
    await user.click(previewTab);

    expect(screen.getByText(/Chưa có nội dung để xem trước định dạng/)).toBeVisible();
  });

  it('accurately counts words ignoring markdown tokens and html tags', async () => {
    const { editor } = await setup();
    fireEvent.change(editor, { target: { value: '**Hello** *world* <u>test</u>\n- item one\n- item two' } });
    // Total words: Hello, world, test, item, one, item, two -> 7 words
    expect(screen.getByText(/Đếm từ:/)).toHaveTextContent('Đếm từ: 7 / tối thiểu 150 từ');
  });

  it('applies placeholder formatting and list prefix when editor is empty', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: '' } });

    // Bold on empty editor inserts placeholder
    const boldBtn = screen.getByRole('button', { name: /In đậm/ });
    await user.click(boldBtn);
    expect(editor).toHaveValue('**nội dung in đậm**');

    // Bullet list on empty line inserts - 
    fireEvent.change(editor, { target: { value: '' } });
    const listBtn = screen.getByRole('button', { name: /Danh sách dấu đầu dòng/ });
    await user.click(listBtn);
    expect(editor).toHaveValue('- ');

    // Ordered list on empty line inserts 1. 
    fireEvent.change(editor, { target: { value: '' } });
    const orderedListBtn = screen.getByRole('button', { name: /Danh sách số/ });
    await user.click(orderedListBtn);
    expect(editor).toHaveValue('1. ');
  });

  it('centers entire text when alignment is clicked with no selection', async () => {
    const { editor, user } = await setup();
    fireEvent.change(editor, { target: { value: 'My Whole Essay' } });

    (editor as HTMLTextAreaElement).setSelectionRange(0, 0);
    const centerBtn = screen.getByRole('button', { name: /Căn giữa/ });
    await user.click(centerBtn);
    expect(editor).toHaveValue('<div align="center">\nMy Whole Essay\n</div>');

    const leftBtn = screen.getByRole('button', { name: /Căn trái/ });
    await user.click(leftBtn);
    expect(editor).toHaveValue('My Whole Essay');
  });

  it('FE-97: auto-recovers in-progress submission when route query parameter fails initial fetch', async () => {
    vi.mocked(submissionService.getSubmission)
      .mockRejectedValueOnce(new Error('First fail'))
      .mockRejectedValueOnce(new Error('Second fail'))
      .mockResolvedValueOnce({
        id: 40,
        studentId: 5,
        assignmentId: 12,
        status: 'IN_PROGRESS',
        submittedAt: null,
        createdAt: '2026-10-22T00:00:00Z',
        modules: [{ id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null }],
        attemptNumber: 1,
      });

    vi.mocked(submissionService.listSubmissions).mockResolvedValueOnce({
      data: [{ id: 40, assignmentId: 12, studentId: 5, attemptNumber: 1, status: 'IN_PROGRESS', submittedAt: null, modules: [] }],
      pagination: { page: 1, limit: 1, total: 1 },
    });

    renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12?submissionId=999');
    expect(await screen.findByText('Describe your city.')).toBeVisible();
    await waitFor(() => {
      expect(submissionService.listSubmissions).toHaveBeenCalledWith({
        assignmentId: 12,
        studentId: 5,
        status: 'IN_PROGRESS',
        limit: 1,
      });
    });
  });

  it('FE-97: auto-recovers active submission on submit when submission state is not loaded', async () => {
    // Initial fetch fails, leaving submission null
    vi.mocked(submissionService.getSubmission)
      .mockRejectedValueOnce(new Error('Load failure'))
      .mockRejectedValueOnce(new Error('Retry load failure'))
      .mockResolvedValueOnce({
        id: 40,
        studentId: 5,
        assignmentId: 12,
        status: 'IN_PROGRESS',
        submittedAt: null,
        createdAt: '2026-10-22T00:00:00Z',
        modules: [{ id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null }],
        attemptNumber: 1,
      });

    vi.mocked(submissionService.listSubmissions).mockRejectedValueOnce(new Error('No in progress list'));

    renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/12?submissionId=40');
    expect(await screen.findByText('Describe your city.')).toBeVisible();

    const editor = screen.getByRole('textbox');
    fireEvent.change(editor, { target: { value: VALID_ESSAY_TEXT } });

    // Now when submitting, submission is null so it calls getSubmission(40) to recover!
    vi.mocked(submissionService.getSubmission).mockResolvedValueOnce({
      id: 40,
      studentId: 5,
      assignmentId: 12,
      status: 'IN_PROGRESS',
      submittedAt: null,
      createdAt: '2026-10-22T00:00:00Z',
      modules: [{ id: 50, moduleId: 30, skill: 'WRITING', taskType: 'ESSAY', status: 'IN_PROGRESS', grading: null }],
      attemptNumber: 1,
    });

    const submitBtn = screen.getByRole('button', { name: /Nộp bài/ });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(submissionService.submitModule).toHaveBeenCalled();
    });
  });

  it('FE-102: warns and rejects document upload when extracted text has fewer than minimum words', async () => {
    const { user } = await setup();
    const shortFile = new File(['short'], 'short_sample.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    Object.defineProperty(shortFile, 'size', { value: 2048 });
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    await user.upload(fileInput, shortFile);
    await waitFor(() => {
      expect(screen.getByText(/Tệp bài viết chưa đạt độ dài tối thiểu/)).toBeVisible();
    });
  });

  it('displays error when assignment ID in URL is invalid or <= 0', async () => {
    renderPage(<StudentAssignmentWriting />, '/student/writing/:id', '/student/writing/invalid');
    expect(await screen.findByText('Mã bài tập không hợp lệ.')).toBeVisible();
  });
});
