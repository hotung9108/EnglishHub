import { fireEvent, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { assignmentService } from '../../api/services/assignment.service';
import { classService } from '../../api/services/class.service';
import { submissionService } from '../../api/services/submission.service';
import { userService, type UserProfile } from '../../api/services/user.service';
import { AuthContext } from '../../contexts/AuthContext';
import { AddClass } from '../../pages/AddClass';
import { ClassDetails } from '../../pages/ClassDetails';
import { TeacherClassProgress } from '../../pages/TeacherClassProgress';
import { renderPage } from './renderPage';

const adminUser: UserProfile = {
  id: 1,
  fullName: 'Admin Hệ Thống',
  email: 'admin@englishhub.test',
  role: 'ADMIN',
  status: 'ACTIVE',
};

const teacherUser: UserProfile = {
  id: 4,
  fullName: 'Phạm Diệu Anh',
  email: 'teacher@englishhub.test',
  role: 'TEACHER',
  status: 'ACTIVE',
};

function withAuth(node: ReactElement, user: UserProfile) {
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: true,
        isLoading: false,
        login: vi.fn(),
        logout: vi.fn(),
        refreshUser: vi.fn(),
      } as never}
    >
      {node}
    </AuthContext.Provider>
  );
}

describe('FE-114: Class Dates, Member Email, DRAFT Label & Capacity Validation', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('#475: ClassDetails settings exposes startDate and endDate, validates range, and submits both', async () => {
    vi.spyOn(classService, 'getDetail').mockResolvedValue({
      id: 10,
      name: 'IELTS Intensive',
      code: 'ENG-2026-1010',
      level: 'B1-B2',
      description: 'Sĩ số: 25 • T2 - T4',
      startDate: '2026-10-01',
      endDate: '2026-12-31',
      status: 'ACTIVE',
      teacherId: 4,
      teacher: { id: 4, fullName: 'Phạm Diệu Anh' },
    });
    vi.spyOn(classService, 'listMembers').mockResolvedValue([]);
    vi.spyOn(assignmentService, 'listAssignments').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 50, total: 0 },
    });
    vi.spyOn(userService, 'listUsers').mockResolvedValue({
      data: [{ id: 4, fullName: 'Phạm Diệu Anh', email: 'teacher@test.com', role: 'TEACHER', status: 'ACTIVE' }],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    const updateSpy = vi.spyOn(classService, 'update').mockResolvedValue({ message: 'OK' });

    renderPage(withAuth(<ClassDetails />, adminUser), '/admin/classes/:id', '/admin/classes/10');

    const settingsTab = await screen.findByRole('button', { name: /Cài đặt|Settings/i });
    fireEvent.click(settingsTab);

    const startInput = await screen.findByLabelText(/Ngày bắt đầu/i);
    const endInput = screen.getByLabelText(/Ngày kết thúc/i);
    expect(startInput).toHaveValue('2026-10-01');
    expect(endInput).toHaveValue('2026-12-31');

    // Invalid range: endDate < startDate
    fireEvent.change(startInput, { target: { value: '2026-11-15' } });
    fireEvent.change(endInput, { target: { value: '2026-11-01' } });
    fireEvent.click(screen.getByRole('button', { name: /Lưu thay đổi lớp học|Save Changes/i }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(updateSpy).not.toHaveBeenCalled();

    // Valid range
    fireEvent.change(endInput, { target: { value: '2026-12-20' } });
    fireEvent.click(screen.getByRole('button', { name: /Lưu thay đổi lớp học|Save Changes/i }));

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith(
        10,
        expect.objectContaining({
          startDate: '2026-11-15',
          endDate: '2026-12-20',
        })
      );
    });
  });

  it('#476 & #477: TeacherClassProgress renders member email and labels DRAFT assignment as Bản nháp', async () => {
    vi.spyOn(classService, 'list').mockResolvedValue({
      data: [{ id: 10, name: 'IELTS Intensive', code: 'ENG-10', status: 'ACTIVE', teacherId: 4 }],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    vi.spyOn(classService, 'listMembers').mockResolvedValue([
      {
        memberId: 100,
        studentId: 201,
        fullName: 'Nguyễn Văn Học',
        studentCode: 'STU20260001',
        email: 'hoc.nguyen@englishhub.test',
      },
    ]);
    vi.spyOn(assignmentService, 'listAssignments').mockResolvedValue({
      data: [
        {
          id: 501,
          title: 'Draft Essay Task',
          status: 'DRAFT',
          closeAt: '2026-01-01T00:00:00Z',
          skills: ['writing'],
        },
      ],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    vi.spyOn(submissionService, 'listSubmissions').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 50, total: 0 },
    });

    renderPage(withAuth(<TeacherClassProgress />, teacherUser), '/teacher/classes/:id', '/teacher/classes/10?tab=members');

    expect(await screen.findByText('hoc.nguyen@englishhub.test')).toBeInTheDocument();

    const assignmentsTab = screen.getByRole('button', { name: /Danh sách Bài tập|Assignments/i });
    fireEvent.click(assignmentsTab);

    expect(await screen.findByText('Draft Essay Task')).toBeInTheDocument();
    expect(screen.getByText('Bản nháp')).toBeInTheDocument();
    expect(screen.queryByText('Đã đóng')).not.toBeInTheDocument();
  });

  it('#478: AddClass validates capacity 1-150 inline and blocks 0 and 151', async () => {
    vi.spyOn(userService, 'listUsers').mockResolvedValue({
      data: [{ id: 4, fullName: 'Phạm Diệu Anh', email: 'teacher@test.com', role: 'TEACHER', status: 'ACTIVE' }],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    const createSpy = vi.spyOn(classService, 'create').mockResolvedValue({ id: 99, message: 'Created' });

    renderPage(<AddClass />, '/admin/classes/create');

    fireEvent.change(screen.getByLabelText(/Tên lớp học đầy đủ|Full Class Title/i), { target: { value: 'Lớp Kiểm Thử 114' } });
    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));

    await waitFor(() => {
      expect(screen.getByText(/^Thời khóa biểu$|^Class Schedule$/i)).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));

    const capacityInput = await screen.findByLabelText(/Sĩ số tối đa/i);

    // 0 -> blocked with inline error
    fireEvent.change(capacityInput, { target: { value: '0' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/1 đến 150|1 and 150/i);
    fireEvent.click(screen.getByRole('button', { name: /Tạo lớp học|Create Class/i }));
    expect(createSpy).not.toHaveBeenCalled();

    // 151 -> blocked with inline error
    fireEvent.change(capacityInput, { target: { value: '151' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/1 đến 150|1 and 150/i);
    fireEvent.click(screen.getByRole('button', { name: /Tạo lớp học|Create Class/i }));
    expect(createSpy).not.toHaveBeenCalled();

    // Boundary 150 -> allowed
    fireEvent.change(capacityInput, { target: { value: '150' } });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tạo lớp học|Create Class/i }));

    await waitFor(() => {
      expect(createSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Lớp Kiểm Thử 114',
          description: expect.stringContaining('Sĩ số: 150'),
        })
      );
    });
  });
});
