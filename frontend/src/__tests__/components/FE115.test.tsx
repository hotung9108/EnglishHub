import { fireEvent, renderHook, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { classService } from '../../api/services/class.service';
import { userService } from '../../api/services/user.service';
import { useSubmitGuard } from '../../hooks/useSubmitGuard';
import { AddClass } from '../../pages/AddClass';
import { deferred } from '../deferred';
import { renderPage } from './renderPage';

describe('FE-115: Double-Submit Guard & Usability', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('useSubmitGuard blocks concurrent acquires and allows re-acquire after release', () => {
    const { result } = renderHook(() => useSubmitGuard());
    expect(result.current.tryAcquire()).toBe(true);
    expect(result.current.tryAcquire()).toBe(false);
    result.current.release();
    expect(result.current.tryAcquire()).toBe(true);
  });

  it('AddClass ignores rapid double-submit in the same tick', async () => {
    vi.spyOn(userService, 'listUsers').mockResolvedValue({
      data: [{ id: 4, fullName: 'Phạm Diệu Anh', email: 'teacher@test.com', role: 'TEACHER', status: 'ACTIVE' }],
      pagination: { page: 1, limit: 50, total: 1 },
    });
    const pendingCreate = deferred<{ id: number; message: string }>();
    const createSpy = vi.spyOn(classService, 'create').mockReturnValue(pendingCreate.promise);

    renderPage(<AddClass />, '/admin/classes/create');

    fireEvent.change(screen.getByLabelText(/Tên lớp học đầy đủ|Full Class Title/i), {
      target: { value: 'Lớp Double Submit Test' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));
    await waitFor(() => {
      expect(screen.getByText(/^Thời khóa biểu$|^Class Schedule$/i)).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole('button', { name: /Tiếp theo|Next/i }));

    const submitBtn = await screen.findByRole('button', { name: /Tạo lớp học|Create Class/i });
    const form = submitBtn.closest('form')!;

    // Fire two rapid submits before state updates
    fireEvent.submit(form);
    fireEvent.submit(form);

    expect(createSpy).toHaveBeenCalledTimes(1);

    pendingCreate.resolve({ id: 77, message: 'OK' });
    await waitFor(() => {
      expect(submitBtn).not.toBeDisabled();
    });
  });
});
