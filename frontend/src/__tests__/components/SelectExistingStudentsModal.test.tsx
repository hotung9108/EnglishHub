import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SelectExistingStudentsModal } from '../../components/classes/SelectExistingStudentsModal';
import { classService, type CandidateStudent } from '../../api/services/class.service';
import { LanguageProvider } from '../../contexts/LanguageContext';
import { ToastProvider } from '../../components/common/ToastContext';

vi.mock('../../api/services/class.service', () => ({
  classService: {
    listCandidatesPage: vi.fn(),
    addMember: vi.fn(),
  },
}));

const generateCandidates = (count: number, prefix = 'Student', startId = 1000): CandidateStudent[] => {
  return Array.from({ length: count }, (_, i) => {
    const id = startId + i + 1;
    return {
      id,
      fullName: `${prefix} ${i + 1}`,
      email: `student${id}@example.com`,
      studentCode: `HV-${id}`,
      status: 'ACTIVE',
      createdAt: '2026-01-01T00:00:00Z',
    };
  });
};

describe('FE-106 / FE-87: SelectExistingStudentsModal (StudentPicker) Comprehensive Coverage', () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    classId: 1,
    classNameTitle: 'IELTS Foundation K1',
    enrolledStudentIds: [1, 2],
    maxCapacity: 50,
    enrolledCount: 2,
    onSuccess: vi.fn(),
  };

  const renderModal = (props = defaultProps, lang: 'vi' | 'en' = 'vi') => {
    localStorage.setItem('language', lang);
    return render(
      <LanguageProvider>
        <ToastProvider>
          <SelectExistingStudentsModal {...props} />
        </ToastProvider>
      </LanguageProvider>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders student picker with student codes and lists candidates', async () => {
    const candidates = generateCandidates(5);
    vi.mocked(classService.listCandidatesPage).mockResolvedValue({
      data: candidates,
      pagination: { page: 1, limit: 50, total: 5 },
    });

    renderModal();

    expect(await screen.findByText('Student 1')).toBeVisible();
    expect(screen.getByText('HV-1001')).toBeVisible();
    expect(screen.getByText('student1001@example.com')).toBeVisible();
    expect(screen.getByText('Student 5')).toBeVisible();
    expect(screen.getByText('HV-1005')).toBeVisible();
  });

  it('handles 100+ candidates through pagination and loading more', async () => {
    const page1 = generateCandidates(50, 'CohortA', 1000);
    const page2 = generateCandidates(50, 'CohortB', 1050);

    vi.mocked(classService.listCandidatesPage)
      .mockResolvedValueOnce({
        data: page1,
        pagination: { page: 1, limit: 50, total: 110 },
      })
      .mockResolvedValueOnce({
        data: page2,
        pagination: { page: 2, limit: 50, total: 110 },
      });

    renderModal();

    expect(await screen.findByText('CohortA 1')).toBeVisible();
    expect(screen.getByText('CohortA 50')).toBeVisible();

    // Check load more button
    const loadMoreBtn = screen.getByRole('button', { name: /Tải thêm học viên/i });
    expect(loadMoreBtn).toBeVisible();

    await userEvent.click(loadMoreBtn);

    expect(await screen.findByText('CohortB 1')).toBeVisible();
    expect(screen.getByText('CohortB 50')).toBeVisible();
    expect(classService.listCandidatesPage).toHaveBeenCalledTimes(2);
  });

  it('debounces search input by 300ms before sending search request', async () => {
    vi.useFakeTimers();
    const allStudents = generateCandidates(5);
    const searchResult = [allStudents[0]];

    vi.mocked(classService.listCandidatesPage).mockResolvedValue({
      data: allStudents,
      pagination: { page: 1, limit: 50, total: 5 },
    });

    renderModal();

    await act(async () => {
      vi.advanceTimersByTime(50);
    });

    expect(classService.listCandidatesPage).toHaveBeenCalledWith(1, {
      q: undefined,
      page: 1,
      limit: 50,
    });

    const searchInput = screen.getByPlaceholderText(/Tìm kiếm học viên theo tên/i);

    // Fast keystrokes
    fireEvent.change(searchInput, { target: { value: 'Stu' } });
    fireEvent.change(searchInput, { target: { value: 'Student 1' } });

    // Advance 200ms - should NOT trigger yet
    await act(async () => {
      vi.advanceTimersByTime(200);
    });
    expect(classService.listCandidatesPage).toHaveBeenCalledTimes(1);

    vi.mocked(classService.listCandidatesPage).mockResolvedValueOnce({
      data: searchResult,
      pagination: { page: 1, limit: 50, total: 1 },
    });

    // Advance remaining 150ms to cross 300ms threshold
    await act(async () => {
      vi.advanceTimersByTime(150);
    });

    expect(classService.listCandidatesPage).toHaveBeenCalledWith(1, {
      q: 'Student 1',
      page: 1,
      limit: 50,
    });

    vi.useRealTimers();
  });

  it('allows selecting students and adds them to class on submit', async () => {
    const candidates = generateCandidates(3);
    vi.mocked(classService.listCandidatesPage).mockResolvedValue({
      data: candidates,
      pagination: { page: 1, limit: 50, total: 3 },
    });
    vi.mocked(classService.addMember).mockResolvedValue({
      id: 1,
      classId: 1,
      userId: 1001,
      role: 'STUDENT',
      joinedAt: '2026-01-01',
    } as any);

    const onSuccess = vi.fn();
    renderModal({ ...defaultProps, onSuccess });

    expect(await screen.findByText('Student 1')).toBeVisible();

    // Select Student 1 and Student 2
    const checkboxes = screen.getAllByRole('checkbox');
    await userEvent.click(checkboxes[0]);
    await userEvent.click(checkboxes[1]);

    const submitBtn = screen.getByRole('button', { name: /Thêm 2 học viên vào lớp/i });
    expect(submitBtn).toBeEnabled();

    await userEvent.click(submitBtn);

    expect(classService.addMember).toHaveBeenCalledWith(1, 1001);
    expect(classService.addMember).toHaveBeenCalledWith(1, 1002);
    expect(onSuccess).toHaveBeenCalled();
  });

  it('enforces class capacity limit and disables selection when full', async () => {
    const candidates = generateCandidates(3);
    vi.mocked(classService.listCandidatesPage).mockResolvedValue({
      data: candidates,
      pagination: { page: 1, limit: 50, total: 3 },
    });

    // Capacity 3, currently enrolled 2 -> Only 1 spot available
    renderModal({
      ...defaultProps,
      maxCapacity: 3,
      enrolledCount: 2,
    });

    expect(await screen.findByText('Student 1')).toBeVisible();

    const checkboxes = screen.getAllByRole('checkbox');
    // Select first student -> now 1/1 selected
    await userEvent.click(checkboxes[0]);

    // Check that remaining unselected checkboxes become disabled
    expect(checkboxes[1]).toBeDisabled();
    expect(checkboxes[2]).toBeDisabled();
  });

  it('handles error state gracefully and allows retry', async () => {
    vi.mocked(classService.listCandidatesPage).mockRejectedValueOnce(new Error('Network error loading candidates'));

    renderModal();

    expect(await screen.findByText('Network error loading candidates')).toBeVisible();

    // Mock successful retry
    const candidates = generateCandidates(2);
    vi.mocked(classService.listCandidatesPage).mockResolvedValueOnce({
      data: candidates,
      pagination: { page: 1, limit: 50, total: 2 },
    });

    const retryBtn = screen.getByRole('button', { name: /Thử lại/i });
    await userEvent.click(retryBtn);

    expect(await screen.findByText('Student 1')).toBeVisible();
  });
});
