import fs from 'node:fs';
import assert from 'node:assert/strict';

const mc = (content, options, correct, orderIndex, score = 1) => ({
  content, questionType: 'MULTIPLE_CHOICE', score, orderIndex,
  correctAnswer: { options: options.map((content, i) => ({ id: i + 1, content, isCorrect: i === correct })) },
});
const short = (content, correctAnswer, orderIndex, score = 1) => ({
  content, questionType: 'SHORT_ANSWER', score, orderIndex, correctAnswer: { correctAnswer },
});
const module = (skill, taskType, orderIndex, maxScore, instructions, questions = [], aiInstruction = '') => ({
  payload: { skill, taskType, orderIndex, maxScore, instructions, ...(aiInstruction ? { aiInstruction } : {}) }, questions,
});
const passage = `Last September, Mai joined the Green Steps club at her college. At first, she wanted to meet new friends, but she soon became interested in reducing waste. The club meets every Wednesday after classes. Its members repair old bicycles, collect used books and teach younger children how to reuse everyday objects.

In October, the club organised a book exchange in the college library. Students brought books they no longer needed and exchanged them for different ones. Nobody had to pay. The event attracted 120 students, and more than 300 books found new owners. The club donated the remaining books to a small village school.

Preparing the event was not easy. Mai was responsible for advertising it. She first put posters near the cafeteria, but few people noticed them. She then made a short video with two classmates and shared it on the college website. After that, many more students registered. Mai learned that choosing the right way to communicate was as important as having a good idea.

Next term, the club plans to run a bicycle repair workshop. A local mechanic has offered to teach students basic skills for free. Participants will bring their own bicycles and work in small groups. Mai hopes the workshop will help students save money and travel in a more environmentally friendly way.`;
const transcript = `Hello everyone. This is an announcement for students who have registered for Saturday's community garden visit. We will meet outside the college library at eight fifteen in the morning. Please arrive on time because the bus will leave at eight thirty. The journey takes about forty minutes.
In the morning, a gardener will show us how to grow vegetables in small spaces. Then we will work in groups to plant tomatoes. You do not need any gardening experience. Please bring a hat and a bottle of water. The garden will provide gloves and tools.
Lunch is not included, so bring your own packed lunch. After lunch, we will make signs for the different plants. If it rains, we will do this activity inside the greenhouse. We expect to return to college at three o'clock in the afternoon.
The visit costs five pounds per person. Please pay at the student office by Thursday. If you have any questions, email the trip organiser, Lucy. We look forward to seeing you on Saturday.`;
const pack = {
  title: 'B1 – Learning and Community – Đề tổng hợp 4 kỹ năng',
  description: 'Đề tự biên soạn B1. Thời lượng gợi ý 75 phút: Đọc 20, viết lại câu 10, nghe 15, viết 25, nói 5. Tổng 40 điểm; quy về thang 10 bằng tổng điểm / 4. Đọc gồm từ vựng và ngữ pháp trong ngữ cảnh. Nghe hai lượt. Giáo viên chọn lớp và lịch giao bài.',
  suggestedMinutes: 75,
  suggestedMaxSubmissions: 1,
  listeningAudioFile: 'listening.wav',
  teacherOnlyListeningTranscript: transcript,
  modules: [
    module('READING', 'QUIZ', 1, 8, `Read the passage and answer questions 1–8. For short answers, copy ONE word or a number from the passage.\n\n${passage}`, [
      mc('Why did Mai first join Green Steps?', ['To earn money', 'To meet new friends', 'To learn to drive', 'To buy books'], 1, 1),
      mc('Where was the book exchange held?', ['At a village school', 'In the cafeteria', 'In the college library', 'At a bicycle shop'], 2, 2),
      mc('What happened to the books left after the exchange?', ['They were sold', 'They were thrown away', 'Students kept them all', 'They were donated to a village school'], 3, 3),
      mc('What helped more students register?', ['A short video', 'A larger cafeteria', 'A newspaper advertisement', 'An email from a mechanic'], 0, 4),
      mc('In the passage, "remaining" is closest in meaning to:', ['expensive', 'left over', 'recently bought', 'damaged'], 1, 5),
      mc('Choose the correct sentence about the planned workshop.', ['Students brings their bicycles.', 'Students bringing their bicycles.', 'Students will bring their bicycles.', 'Students has brought their bicycles.'], 2, 6),
      short('On which day does the club meet?', 'Wednesday', 7),
      short('How many students attended the book exchange?', '120', 8),
    ]),
    module('READING', 'REWRITE', 2, 2, 'Complete each sentence with the missing words. Keep the original meaning. Enter only the missing words; do not add punctuation.', [
      short('The video was more effective than the posters. → The posters were less _____ the video.', 'effective than', 1),
      short('It is not necessary for participants to pay the mechanic. → Participants do not _____ pay the mechanic.', 'have to', 2),
    ]),
    module('LISTENING', 'QUIZ', 3, 10, 'Listen to the announcement twice. Answer questions 1–10. For short answers, use ONE word or a number. You have one minute to read the questions before listening.', [
      mc('Where will students meet?', ['Outside the library', 'At the garden', 'At the bus station', 'Inside the greenhouse'], 0, 1),
      mc('What time will the bus leave?', ['8:15 a.m.', '8:30 a.m.', '9:10 a.m.', '3:00 p.m.'], 1, 2),
      mc('How long is the journey?', ['15 minutes', '30 minutes', '40 minutes', '60 minutes'], 2, 3),
      mc('What will students plant?', ['Flowers', 'Potatoes', 'Trees', 'Tomatoes'], 3, 4),
      mc('Which items should students bring?', ['Tools and gloves', 'A hat and water', 'Books and pens', 'Signs and paint'], 1, 5),
      mc('What should students do about lunch?', ['Buy lunch on the bus', 'Eat at the college', 'Bring a packed lunch', 'Ask the gardener to cook'], 2, 6),
      mc('Where will students make signs if it rains?', ['In the greenhouse', 'In the library', 'On the bus', 'At the student office'], 0, 7),
      short('At what time in the afternoon will students return? Write the hour as a number.', '3', 8),
      short('How many pounds does the visit cost? Write a number.', '5', 9),
      short('By which day must students pay?', 'Thursday', 10),
    ]),
    module('WRITING', 'ESSAY', 4, 10,
      'Your college wants ideas for a new community activity. Write an email of 140–180 words to the student club organiser. Suggest one activity; explain who it will help and why; describe when and where it could happen; explain what volunteers should bring or prepare. Use an appropriate greeting and ending. Suggested time: 25 minutes.', [],
      'Mark out of 10: task achievement 0–3 (activity, beneficiaries and reason, time/place, preparation); organisation 0–2 (logical paragraphs and linking); vocabulary 0–2 (range and appropriacy at B1); grammar 0–2 (range and accuracy); email conventions 0–1. Give specific evidence and practical feedback. Treat 140–180 words as guidance; do not automatically award zero for length. Accept any relevant activity and viewpoint. Teacher confirms the final grade.'),
    module('SPEAKING', 'RECORDING', 5, 10,
      'Record one answer lasting 2–3 minutes. Topic: A useful activity for your community. Say what activity you would organise, who would take part, what preparations you would make, and why it would be useful. Give one possible difficulty and explain how you would solve it. You have one minute to prepare. Speak in your own words; do not read a complete script.', [],
      'Mark out of 10: task development 0–3; fluency and coherence 0–2; vocabulary 0–2; grammatical range and accuracy 0–2; intelligibility 0–1. Evaluate comprehensibility, not similarity to a native accent. Give examples from the recording and two actionable suggestions. If audio is missing or unusable, request teacher review rather than inventing evidence. Teacher confirms the final grade.'),
  ],
};
assert.equal(new Set(pack.modules.map(m => m.payload.skill)).size, 4);
assert.equal(pack.modules.reduce((n, m) => n + m.payload.maxScore, 0), 40);
for (const m of pack.modules) {
  if (m.questions.length) assert.equal(m.questions.reduce((n, q) => n + q.score, 0), m.payload.maxScore);
  for (const q of m.questions) {
    if (q.questionType === 'MULTIPLE_CHOICE') assert.equal(q.correctAnswer.options.filter(o => o.isCorrect).length, 1);
    else assert.ok(q.correctAnswer.correctAnswer.trim());
  }
}
fs.writeFileSync(new URL('./pack.json', import.meta.url), JSON.stringify(pack, null, 2) + '\n');
fs.writeFileSync(new URL('./listening-transcript.txt', import.meta.url), transcript + '\n');
console.log('Prepared B1 pack: 4 skills, 5 modules, 20 objective questions, 40 points.');
