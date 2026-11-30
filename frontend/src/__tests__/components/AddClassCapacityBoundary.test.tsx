import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { classService } from '../../api/services/class.service';
import { userService, type UserListItem } from '../../api/services/user.service';
import { AddClass } from '../../pages/AddClass';
import { renderPage } from './renderPage';

vi.mock('../../api/services/class.service', () => ({
  classService: {
    create: vi.fn(),
  },
}));

vi.mock('../../api/services/user.service', () => ({
  userService: {
    listUsers: vi.fn(),
    getUserById: vi.fn(),
  },
}));

const mockTeacher: UserListItem = {
  id: 4,
  fullName: 'Phạm Diệu Anh',
  email: 'pham.dieu.anh@gmail.com',
  role: 'TEACHER',
  status: 'ACTIVE',
};

describe('AddClass Capacity Validation & Boundary Testing (EP & BVA)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(userService.listUsers).mockResolvedValue({
      data: [mockTeacher],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    vi.mocked(classService.create).mockResolvedValue({
      id: 101,
      message: 'Created',
    });
  });

  const navigateToStep3 = async () => {
    renderPage(<AddClass />, '/admin/classes/add', undefined, undefined, 'vi');
    const nameInput = await screen.findByLabelText(/tên lớp học đầy đủ/i);
    fireEvent.change(nameInput, { target: { value: 'IELTS Intensive 7.5' } });

    // Step 1 -> Step 2
    fireEvent.click(screen.getByRole('button', { name: /tiếp theo: phân công giáo viên/i }));

    // Step 2 -> Step 3
    await waitFor(() => {
      expect(screen.getAllByText(mockTeacher.fullName)[0]).toBeVisible();
    });
    fireEvent.click(screen.getByRole('button', { name: /tiếp theo: thêm học viên/i }));

    // Verify at Step 3
    await waitFor(() => {
      expect(screen.getByLabelText(/sĩ số tối đa/i)).toBeInTheDocument();
    });
  };

  it('[BVA_CLS_001] accepts valid boundary capacity 1 (min valid)', async () => {
    await navigateToStep3();

    const capacityInput = screen.getByLabelText(/sĩ số tối đa/i);
    fireEvent.change(capacityInput, { target: { value: '1' } });

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    const createBtn = screen.getByRole('button', { name: /tạo lớp học/i });
    expect(createBtn).toBeEnabled();
  });

  it('[BVA_CLS_002] accepts valid boundary capacity 150 (max valid)', async () => {
    await navigateToStep3();

    const capacityInput = screen.getByLabelText(/sĩ số tối đa/i);
    fireEvent.change(capacityInput, { target: { value: '150' } });

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    const createBtn = screen.getByRole('button', { name: /tạo lớp học/i });
    expect(createBtn).toBeEnabled();
  });

  it('[EP_CLS_001] rejects negative capacity (-5) and zero (0) with inline alert', async () => {
    await navigateToStep3();

    const capacityInput = screen.getByLabelText(/sĩ số tối đa/i);

    // Test zero
    fireEvent.change(capacityInput, { target: { value: '0' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/sĩ số tối thiểu phải từ 1 học viên/i);
    const createBtn = screen.getByRole('button', { name: /tạo lớp học/i });
    expect(createBtn).toBeDisabled();

    // Test negative
    fireEvent.change(capacityInput, { target: { value: '-5' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/sĩ số tối thiểu phải từ 1 học viên/i);
    expect(createBtn).toBeDisabled();
  });

  it('[EP_CLS_002] rejects capacity above 150 (151 and 999) with inline alert', async () => {
    await navigateToStep3();

    const capacityInput = screen.getByLabelText(/sĩ số tối đa/i);

    // Test 151 (just above upper boundary)
    fireEvent.change(capacityInput, { target: { value: '151' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/sĩ số lớp không được vượt quá 150 học viên/i);
    const createBtn = screen.getByRole('button', { name: /tạo lớp học/i });
    expect(createBtn).toBeDisabled();

    // Test 999 (far above upper boundary)
    fireEvent.change(capacityInput, { target: { value: '999' } });
    expect(await screen.findByRole('alert')).toHaveTextContent(/sĩ số lớp không được vượt quá 150 học viên/i);
    expect(createBtn).toBeDisabled();
  });
});
