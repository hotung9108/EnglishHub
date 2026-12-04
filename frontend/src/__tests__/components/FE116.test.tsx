import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ClassMembersTab } from '../../components/teacher/class-progress/ClassMembersTab';
import { SubmissionFeedbackEditor } from '../../components/teacher/submission-details/SubmissionFeedbackEditor';
import { LanguageProvider } from '../../contexts/LanguageContext';
import { extractAnswerText, resolveRetryModuleId } from '../../utils/studentSubmissionResult.utils';
import { detectAllSkills, normalizeSkillName } from '../../utils/teacherClassProgress.utils';
import { extractSubmissionSnippet, getFileNameFromKey } from '../../utils/teacherSubmissionDetails.utils';

describe('FE-116: Modularized Utils & Sub-components', () => {
  it('teacherSubmissionDetails.utils extracts file names and snippets safely', () => {
    expect(getFileNameFromKey('uploads/2026/essay.pdf')).toBe('essay.pdf');
    expect(getFileNameFromKey('plain.mp3')).toBe('plain.mp3');
    expect(extractSubmissionSnippet(null, '   ', 0, 5)).toBeNull();
    expect(extractSubmissionSnippet('Hello world from speaking', '', 0, 5)).toBe('Hello');
    expect(extractSubmissionSnippet(null, 'Writing essay content', 0, 7)).toBe('Writing');
  });

  it('SubmissionFeedbackEditor renders edit/preview tabs, guide toggle, and template insertion', () => {
    const onChange = vi.fn();
    const onTabChange = vi.fn();
    const onToggleGuide = vi.fn();
    const onInsertTemplate = vi.fn();

    render(
      <LanguageProvider>
        <SubmissionFeedbackEditor
          title="Nhận xét"
          placeholder="Nhập nhận xét..."
          isVi={true}
          feedbackText="Good job!"
          feedbackTab="edit"
          showFeedbackGuide={true}
          onFeedbackChange={onChange}
          onFeedbackTabChange={onTabChange}
          onToggleGuide={onToggleGuide}
          onInsertTemplate={onInsertTemplate}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('Cấu trúc nhận xét chuẩn sư phạm gợi ý:')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Chèn mẫu/i }));
    expect(onInsertTemplate).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Xem trước/i }));
    expect(onTabChange).toHaveBeenCalledWith('preview');

    fireEvent.change(screen.getByPlaceholderText('Nhập nhận xét...'), { target: { value: 'Updated' } });
    expect(onChange).toHaveBeenCalledWith('Updated');
  });

  it('teacherClassProgress.utils normalizes and detects skills from assignment and submissions', () => {
    expect(normalizeSkillName('Speaking Part 2')).toBe('speaking');
    expect(normalizeSkillName('Reading Passage')).toBe('reading');
    expect(normalizeSkillName('Listening Audio')).toBe('listening');
    expect(normalizeSkillName('Essay')).toBe('writing');

    const detected = detectAllSkills(
      { id: 1, title: 'Weekly Test', status: 'PUBLISHED', closeAt: '', skills: [] },
      [{ id: 10, studentId: 2, studentName: 'A', status: 'SUBMITTED', modules: [{ id: 1, skill: 'READING', status: 'SUBMITTED' }] } as never]
    );
    expect(detected).toEqual(['reading']);
  });

  it('ClassMembersTab renders members, search, transfer, and remove actions', () => {
    const onSearch = vi.fn();
    const onTransfer = vi.fn();
    const onRemove = vi.fn();
    const member = {
      memberId: 11,
      studentId: 101,
      fullName: 'Nguyễn Văn An',
      studentCode: 'STU20260001',
      email: 'an@test.com',
    };

    render(
      <ClassMembersTab
        isVi={true}
        enrolledMembers={[member]}
        filteredEnrolledMembers={[member]}
        paginatedEnrolledMembers={[member]}
        maxCapacity={30}
        memberSearchQuery=""
        safeMemberPage={1}
        memberTotalPages={1}
        memberPageSize={10}
        onSearchChange={onSearch}
        onOpenSelectStudents={vi.fn()}
        onTransferStudent={onTransfer}
        onRemoveMember={onRemove}
        onPageChange={vi.fn()}
        onPageSizeChange={vi.fn()}
      />
    );

    expect(screen.getByText('an@test.com')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Chuyển lớp/i }));
    expect(onTransfer).toHaveBeenCalledWith({
      studentId: 101,
      fullName: 'Nguyễn Văn An',
      studentCode: 'STU20260001',
      currentMemberId: 11,
    });
  });

  it('studentSubmissionResult.utils resolves retry module ID and extracts answer text', () => {
    expect(resolveRetryModuleId(undefined, null, undefined)).toBeNull();
    expect(
      resolveRetryModuleId(
        [{ id: 10 } as never, { id: 20 } as never],
        20,
        10
      )
    ).toBe(20);
    expect(extractAnswerText(undefined)).toBe('');
  });
});
