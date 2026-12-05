import { fireEvent, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { reportService } from '../../api/services/report.service';
import { classService } from '../../api/services/class.service';
import { userService, type UserListItem, type UserListParams, type UserProfile } from '../../api/services/user.service';
import { AuthContext } from '../../contexts/AuthContext';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { Accounts } from '../../pages/Accounts';
import { AddStudent } from '../../pages/AddStudent';
import { AddTeacher } from '../../pages/AddTeacher';
import { Classes } from '../../pages/Classes';
import { Dashboard } from '../../pages/Dashboard';
import { renderPage } from './renderPage';

const adminUser: UserProfile = {
  id: 1,
  fullName: 'Admin Hệ Thống',
  email: 'admin@englishhub.test',
  role: 'ADMIN',
  status: 'ACTIVE',
};

function withProviders(node: ReactElement) {
  return (
    <ThemeProvider>
      <AuthContext.Provider
        value={{
          user: adminUser,
          isAuthenticated: true,
          isLoading: false,
          login: vi.fn(),
          logout: vi.fn(),
          refreshUser: vi.fn(),
        } as never}
      >
        {node}
      </AuthContext.Provider>
    </ThemeProvider>
  );
}

describe('FE-113: Admin Accounts, Navigation & UX Standardization', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('#472: Dashboard Accounts shortcut navigates to /admin/accounts', async () => {
    vi.spyOn(userService, 'listUsers').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 1, total: 56 },
    });
    vi.spyOn(reportService, 'getOverview').mockResolvedValue({
      totalStudents: 56,
      totalTeachers: 8,
      totalClasses: 12,
      totalAssignments: 24,
      totalSubmissions: 120,
      pendingGradings: 5,
      averageScore: 8.2,
      completionRate: 85,
    } as never);
    vi.spyOn(reportService, 'listClasses').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 6, total: 0 },
    } as never);
    vi.spyOn(classService, 'list').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 1, total: 0 },
    });

    renderPage(withProviders(<Dashboard />), '/admin/dashboard');

    const btn = await screen.findByRole('button', { name: /Quản lý tài khoản|Accounts/i });
    fireEvent.click(btn);
    expect(screen.getByTestId('location')).toHaveTextContent('/admin/accounts');
  });

  it('#473 & #474: Accounts shows full-dataset role badge totals and finds LOCKED users on page 2+', async () => {
    const page1Users: UserListItem[] = Array.from({ length: 10 }, (_, idx) => ({
      id: idx + 1,
      fullName: `Student ${idx + 1}`,
      email: `student${idx + 1}@test.com`,
      role: idx < 6 ? 'STUDENT' : 'TEACHER',
      status: 'ACTIVE',
    }));
    const page2Users: UserListItem[] = [
      {
        id: 11,
        fullName: 'Locked Student Page 2',
        email: 'locked.p2@test.com',
        role: 'STUDENT',
        status: 'LOCKED',
      },
    ];

    vi.spyOn(userService, 'listUsers').mockImplementation(async (params?: UserListParams) => {
      if (params?.limit === 1) {
        if (params.role === 'STUDENT') {
          return { data: [page1Users[0]], pagination: { page: 1, limit: 1, total: 56 } };
        }
        if (params.role === 'TEACHER') {
          return { data: [page1Users[6]], pagination: { page: 1, limit: 1, total: 8 } };
        }
        if (params.role === 'ADMIN') {
          return { data: [], pagination: { page: 1, limit: 1, total: 2 } };
        }
        return { data: [page1Users[0]], pagination: { page: 1, limit: 1, total: 66 } };
      }

      if (params?.limit === 100) {
        const page = params.page ?? 1;
        if (page === 1) {
          return { data: page1Users, pagination: { page: 1, limit: 100, total: 101 } };
        }
        return { data: page2Users, pagination: { page: 2, limit: 100, total: 101 } };
      }

      return { data: page1Users, pagination: { page: 1, limit: 10, total: 66 } };
    });

    renderPage(withProviders(<Accounts />), '/admin/accounts');

    await waitFor(() => {
      expect(screen.getByText('56')).toBeInTheDocument();
    });

    const lockedPill = screen.getAllByRole('button', { name: /^Khóa$|^Blocked$/i })[0];
    fireEvent.click(lockedPill);

    expect(await screen.findByText('Locked Student Page 2')).toBeInTheDocument();
  });

  it('#481: Accounts shows initial password modal when creating teacher with blank password', async () => {
    vi.spyOn(userService, 'listUsers').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 10, total: 0 },
    });
    vi.spyOn(userService, 'createUser').mockResolvedValue({
      message: 'Tạo tài khoản thành công.',
      user: { id: 99, email: 'new.teacher@test.com', role: 'TEACHER' },
    });

    renderPage(withProviders(<Accounts />), '/admin/accounts');

    fireEvent.click(await screen.findByRole('button', { name: /Thêm|Add/i }));

    fireEvent.change(screen.getByPlaceholderText('Nguyễn Văn A...'), { target: { value: 'Nguyễn Thị Hương' } });
    fireEvent.change(screen.getByPlaceholderText('user@center.edu.vn'), { target: { value: 'new.teacher@test.com' } });

    const roleSelect = screen.getAllByRole('combobox')[0];
    fireEvent.change(roleSelect, { target: { value: 'TEACHER' } });

    fireEvent.click(screen.getByRole('button', { name: /Lưu tài khoản|Save User/i }));

    expect(await screen.findByText('Teacher123!')).toBeInTheDocument();
  });

  it('#481: AddTeacher removes teacherCode input and shows initial password modal after create', async () => {
    vi.spyOn(classService, 'list').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 50, total: 0 },
    });
    vi.spyOn(userService, 'createUser').mockResolvedValue({
      message: 'Tạo tài khoản thành công.',
      user: { id: 101, email: 'gv.moi@test.com', role: 'TEACHER' },
    });

    renderPage(<AddTeacher />, '/admin/teachers/create');

    expect(screen.queryByText(/Mã định danh \(GV Code\)|Faculty Code/i)).not.toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText('Nguyễn Văn A...'), { target: { value: 'Trần Minh Quân' } });
    fireEvent.change(screen.getByPlaceholderText('teacher@center.edu.vn'), { target: { value: 'gv.moi@test.com' } });

    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /Thêm giáo viên|Complete Registration/i }));

    expect(await screen.findByText('Teacher123!')).toBeInTheDocument();
  });

  it('#481: Classes page no longer renders Class Archive button', async () => {
    vi.spyOn(classService, 'list').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 10, total: 0 },
    });

    renderPage(<Classes />, '/admin/classes');

    await waitFor(() => {
      expect(screen.queryByRole('button', { name: /Kho Lưu Trữ|Class Archive/i })).not.toBeInTheDocument();
    });
  });

  it('#481: AddStudent keeps studentCode and shows initial password modal after create', async () => {
    vi.spyOn(classService, 'list').mockResolvedValue({
      data: [],
      pagination: { page: 1, limit: 50, total: 0 },
    });
    vi.spyOn(userService, 'createUser').mockResolvedValue({
      message: 'Tạo tài khoản thành công.',
      user: { id: 102, email: 'hv.moi@test.com', role: 'STUDENT' },
    });

    renderPage(<AddStudent />, '/admin/students/create');

    fireEvent.change(screen.getByPlaceholderText('Nguyễn Văn A...'), { target: { value: 'Lê Thị Hoa' } });
    fireEvent.change(screen.getByPlaceholderText('student@center.edu.vn'), { target: { value: 'hv.moi@test.com' } });

    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));
    fireEvent.click(screen.getByRole('button', { name: /Hoàn thành|Finish/i }));

    expect(await screen.findByText('Student123!')).toBeInTheDocument();
  });
});
