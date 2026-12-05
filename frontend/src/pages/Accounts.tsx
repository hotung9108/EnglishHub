import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, UserPlus, Search, 
  X, Check, Lock, Unlock, Shield,
  Mail, Phone, Edit3, Loader2, AlertCircle,
  Key, Copy, CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../hooks/useAuth';
import { validateFullName } from '../utils/nameValidation';
import { useUsers } from '../hooks/useUsers';
import { useDebounce } from '../hooks/useDebounce';
import { useSubmitGuard } from '../hooks/useSubmitGuard';
import { userService } from '../api/services/user.service';
import type { UserListItem } from '../api/services/user.service';
import { Button, EmptyState, Pagination, ConfirmModal } from '../components/common';
import { useToast } from '../components/common/ToastContext';

export const Accounts: React.FC = () => {
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const { success: toastSuccess, error: toastError } = useToast();
  const { user: currentUser } = useAuth();

  const [roleFilter, setRoleFilter] = useState<'All' | 'STUDENT' | 'TEACHER' | 'ADMIN'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'ACTIVE' | 'LOCKED'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusModalUser, setStatusModalUser] = useState<UserListItem | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<boolean>(false);
  const [resetPasswordUser, setResetPasswordUser] = useState<UserListItem | null>(null);
  const [isResettingPassword, setIsResettingPassword] = useState<boolean>(false);
  const [passwordModalResult, setPasswordModalResult] = useState<{
    user: { fullName: string; email: string };
    password: string;
    mode: 'create' | 'reset';
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [refreshTick, setRefreshTick] = useState(0);

  // Full-dataset state when filtering by status (since GET /admin/users does not filter by status server-side)
  const [statusAllUsers, setStatusAllUsers] = useState<UserListItem[]>([]);
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusError, setStatusError] = useState<Error | null>(null);
  const [statusPage, setStatusPage] = useState(1);
  const [statusLimit, setStatusLimit] = useState(10);

  // Global role totals across all pages (scoped by current search query & status filter)
  const [roleCounts, setRoleCounts] = useState<Record<'All' | 'STUDENT' | 'TEACHER' | 'ADMIN', number | null>>({
    All: null,
    STUDENT: null,
    TEACHER: null,
    ADMIN: null,
  });

  const {
    users,
    pagination,
    isLoading,
    error,
    createUser,
    updateUser,
    setQuery,
    setRole,
    setPage,
    setLimit,
    refetch
  } = useUsers({
    initialPage: 1,
    initialLimit: 10,
    initialRole: undefined,
  });

  const debouncedSearchQuery = useDebounce(searchQuery, 350);
  const isFirstSearchEffect = React.useRef(true);

  useEffect(() => {
    if (isFirstSearchEffect.current) {
      isFirstSearchEffect.current = false;
      if (!debouncedSearchQuery.trim()) return;
    }
    setQuery(debouncedSearchQuery.trim());
  }, [debouncedSearchQuery, setQuery]);

  // Drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserListItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'STUDENT' as 'STUDENT' | 'TEACHER' | 'ADMIN',
    status: 'ACTIVE' as 'ACTIVE' | 'LOCKED'
  });
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState('');
  const saveGuard = useSubmitGuard();

  const trimmedSearch = debouncedSearchQuery.trim();

  // Fetch global role totals when statusFilter === 'All'
  useEffect(() => {
    if (statusFilter !== 'All') return;
    const controller = new AbortController();
    let active = true;

    const loadRoleCounts = async () => {
      try {
        const qParam = trimmedSearch || undefined;
        const [allRes, studentRes, teacherRes, adminRes] = await Promise.all([
          userService.listUsers({ page: 1, limit: 1, q: qParam }, { signal: controller.signal }),
          userService.listUsers({ page: 1, limit: 1, role: 'STUDENT', q: qParam }, { signal: controller.signal }),
          userService.listUsers({ page: 1, limit: 1, role: 'TEACHER', q: qParam }, { signal: controller.signal }),
          userService.listUsers({ page: 1, limit: 1, role: 'ADMIN', q: qParam }, { signal: controller.signal }),
        ]);
        if (!active) return;
        setRoleCounts({
          All: allRes.pagination.total,
          STUDENT: studentRes.pagination.total,
          TEACHER: teacherRes.pagination.total,
          ADMIN: adminRes.pagination.total,
        });
      } catch {
        // Ignore aborted or transient count errors; fallback handled in render
      }
    };

    void loadRoleCounts();
    return () => {
      active = false;
      controller.abort();
    };
  }, [statusFilter, trimmedSearch, refreshTick]);

  // Fetch all matching pages when statusFilter !== 'All' so accounts outside page 1 are never missed
  useEffect(() => {
    if (statusFilter === 'All') return;

    const controller = new AbortController();
    let active = true;

    const loadAllForStatus = async () => {
      try {
        const qParam = trimmedSearch || undefined;
        const first = await userService.listUsers({ page: 1, limit: 100, q: qParam }, { signal: controller.signal });
        let collected = [...first.data];
        const total = first.pagination?.total ?? collected.length;
        const pageLimit = first.pagination?.limit || 100;
        const totalPages = Math.ceil(total / pageLimit);
        if (totalPages > 1) {
          const restPages = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
          const restResults = await Promise.all(
            restPages.map((p) =>
              userService.listUsers({ page: p, limit: 100, q: qParam }, { signal: controller.signal })
            )
          );
          for (const res of restResults) {
            collected = collected.concat(res.data);
          }
        }
        if (!active) return;
        setStatusAllUsers(collected);
        setStatusError(null);
      } catch (err) {
        if (!active || controller.signal.aborted) return;
        setStatusError(err instanceof Error ? err : new Error('Failed to load users'));
      } finally {
        if (active) setStatusLoading(false);
      }
    };

    void loadAllForStatus();
    return () => {
      active = false;
      controller.abort();
    };
  }, [statusFilter, trimmedSearch, refreshTick]);

  const statusFilteredByStatus = useMemo(() => {
    if (statusFilter === 'All') return [];
    return statusAllUsers.filter((u) => u.status === statusFilter);
  }, [statusAllUsers, statusFilter]);

  const statusFilteredByRole = useMemo(() => {
    if (statusFilter === 'All') return [];
    if (roleFilter === 'All') return statusFilteredByStatus;
    return statusFilteredByStatus.filter((u) => u.role === roleFilter);
  }, [statusFilter, statusFilteredByStatus, roleFilter]);

  const effectiveRoleCounts = useMemo(() => {
    if (statusFilter !== 'All') {
      return {
        All: statusFilteredByStatus.length,
        STUDENT: statusFilteredByStatus.filter((u) => u.role === 'STUDENT').length,
        TEACHER: statusFilteredByStatus.filter((u) => u.role === 'TEACHER').length,
        ADMIN: statusFilteredByStatus.filter((u) => u.role === 'ADMIN').length,
      };
    }
    return {
      All: roleCounts.All ?? (roleFilter === 'All' ? pagination.total : 0),
      STUDENT: roleCounts.STUDENT ?? (roleFilter === 'STUDENT' ? pagination.total : 0),
      TEACHER: roleCounts.TEACHER ?? (roleFilter === 'TEACHER' ? pagination.total : 0),
      ADMIN: roleCounts.ADMIN ?? (roleFilter === 'ADMIN' ? pagination.total : 0),
    };
  }, [statusFilter, statusFilteredByStatus, roleCounts, roleFilter, pagination.total]);

  const effectiveTotalPages = useMemo(() => {
    if (statusFilter === 'All') return pagination.totalPages;
    return Math.max(1, Math.ceil(statusFilteredByRole.length / statusLimit));
  }, [statusFilter, pagination.totalPages, statusFilteredByRole.length, statusLimit]);

  const safeStatusPage = Math.min(statusPage, effectiveTotalPages);

  const displayedUsers = useMemo(() => {
    if (statusFilter === 'All') return users;
    const start = (safeStatusPage - 1) * statusLimit;
    return statusFilteredByRole.slice(start, start + statusLimit);
  }, [statusFilter, users, statusFilteredByRole, safeStatusPage, statusLimit]);

  const effectivePagination = useMemo(() => {
    if (statusFilter === 'All') return pagination;
    return {
      page: safeStatusPage,
      limit: statusLimit,
      total: statusFilteredByRole.length,
      totalPages: effectiveTotalPages,
    };
  }, [statusFilter, pagination, safeStatusPage, statusLimit, statusFilteredByRole.length, effectiveTotalPages]);

  const effectiveIsLoading = statusFilter === 'All' ? isLoading : statusLoading;
  const effectiveError = statusFilter === 'All' ? error : statusError;

  const handleRoleFilterChange = (role: 'All' | 'STUDENT' | 'TEACHER' | 'ADMIN') => {
    setRoleFilter(role);
    setRole(role === 'All' ? undefined : role);
    setStatusPage(1);
  };

  const handleStatusFilterChange = (status: 'All' | 'ACTIVE' | 'LOCKED') => {
    setStatusFilter(status);
    setStatusPage(1);
    setStatusError(null);
    if (status === 'All') {
      setStatusAllUsers([]);
      setStatusLoading(false);
    } else {
      setStatusLoading(true);
    }
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setStatusPage(1);
    if (statusFilter !== 'All') {
      setStatusLoading(true);
      setStatusError(null);
    }
  };

  const handlePageSizeChange = (newSize: number) => {
    if (statusFilter === 'All') {
      setLimit(newSize);
    } else {
      setStatusLimit(newSize);
      setStatusPage(1);
    }
  };

  function formatUserCode(id: number, role: string) {
    const pad = String(id).padStart(4, '0');
    if (role === 'ADMIN') return `AD-${pad}`;
    if (role === 'TEACHER') return `GV-${pad}`;
    return `HV-${pad}`;
  }

  function getAvatarInitials(name: string) {
    if (!name.trim()) return 'U';
    const parts = name.trim().split(/\s+/);
    return parts.map(p => p[0]).slice(-2).join('').toUpperCase();
  }

  const handleOpenCreateDrawer = () => {
    setEditingUser(null);
    setNameError('');
    setEmailError('');
    setActionError('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      role: 'STUDENT',
      status: 'ACTIVE'
    });
    setIsDrawerOpen(true);
  };

  const handleOpenEditDrawer = (user: UserListItem) => {
    setEditingUser(user);
    setNameError('');
    setEmailError('');
    setActionError('');
    setFormData({
      name: user.fullName,
      email: user.email,
      phone: '',
      password: '',
      role: user.role,
      status: user.status === 'LOCKED' ? 'LOCKED' : 'ACTIVE'
    });
    setIsDrawerOpen(true);
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setNameError(isVi ? 'Vui lòng nhập họ và tên.' : 'Please enter full name.');
      return;
    }
    if (!editingUser && !formData.email.trim()) {
      setEmailError(isVi ? 'Vui lòng nhập địa chỉ email.' : 'Please enter an email address.');
      return;
    }

    const valResult = validateFullName(formData.name, isVi);
    if (!valResult.isValid) {
      setNameError(valResult.errorMessage || '');
      return;
    }
    setNameError('');
    setActionError('');
    const cleanName = valResult.normalized;
    if (!saveGuard.tryAcquire()) return;

    try {
      setActionLoading(true);
      let createdPassword: string | null = null;
      if (editingUser) {
        const isEditingSelf = Boolean(currentUser && editingUser.id === currentUser.id);
        await updateUser(editingUser.id, {
          fullName: cleanName,
          phone: formData.phone || undefined,
          role: isEditingSelf ? undefined : formData.role
        });
        if (editingUser.status !== formData.status) {
          await userService.updateStatus(editingUser.id, formData.status);
        }
      } else {
        const defaultPassword = formData.role === 'ADMIN' 
          ? 'Admin123!' 
          : formData.role === 'TEACHER' 
            ? 'Teacher123!' 
            : 'Student123!';
        const password = formData.password.trim() || defaultPassword;
        createdPassword = password;
        if (formData.role === 'ADMIN') {
          await createUser({
            role: 'ADMIN',
            fullName: cleanName,
            email: formData.email.trim(),
            password
          });
        } else if (formData.role === 'TEACHER') {
          await createUser({
            role: 'TEACHER',
            fullName: cleanName,
            email: formData.email.trim(),
            password
          });
        } else {
          await createUser({
            role: 'STUDENT',
            fullName: cleanName,
            email: formData.email.trim(),
            password,
            parentPhone: formData.phone || undefined
          });
        }
      }
      await refetch();
      setRefreshTick((t) => t + 1);
      setIsDrawerOpen(false);
      if (!editingUser && createdPassword) {
        setPasswordModalResult({
          user: { fullName: cleanName, email: formData.email.trim() },
          password: createdPassword,
          mode: 'create',
        });
      }
      toastSuccess(
        editingUser
          ? (isVi ? 'Cập nhật tài khoản thành công!' : 'Account updated successfully!')
          : (isVi ? 'Tạo tài khoản thành công!' : 'Account created successfully!')
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : isVi ? 'Có lỗi xảy ra khi lưu tài khoản.' : 'Failed to save account.';
      setActionError(msg);
      toastError(msg);
    } finally {
      saveGuard.release();
      setActionLoading(false);
    }
  };

  const handleToggleStatus = async (user: UserListItem) => {
    const nextStatus = user.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE';
    try {
      await userService.updateStatus(user.id, nextStatus);
      await refetch();
      setRefreshTick((t) => t + 1);
      toastSuccess(
        isVi
          ? `Đã ${nextStatus === 'ACTIVE' ? 'mở khóa' : 'khóa'} tài khoản ${user.email} thành công.`
          : `Successfully ${nextStatus === 'ACTIVE' ? 'activated' : 'locked'} account ${user.email}.`
      );
    } catch (err: unknown) {
      toastError(err instanceof Error ? err.message : isVi ? 'Không thể thay đổi trạng thái tài khoản.' : 'Failed to update account status.');
    }
  };

  const handleConfirmResetPassword = async () => {
    if (!resetPasswordUser) return;
    setIsResettingPassword(true);
    try {
      const res = await userService.resetPassword(resetPasswordUser.id);
      const targetUser = resetPasswordUser;
      setResetPasswordUser(null);
      setPasswordModalResult({
        user: { fullName: targetUser.fullName, email: targetUser.email },
        password: res.newPassword,
        mode: 'reset',
      });
      toastSuccess(
        isVi 
          ? `Đặt lại mật khẩu cho ${targetUser.email} thành công!`
          : `Successfully reset password for ${targetUser.email}!`
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : isVi ? 'Đặt lại mật khẩu thất bại. Vui lòng thử lại.' : 'Failed to reset password. Please try again.';
      toastError(msg);
    } finally {
      setIsResettingPassword(false);
    }
  };

  const handleCopyPassword = async () => {
    if (!passwordModalResult?.password) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(passwordModalResult.password);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = passwordModalResult.password;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toastError(isVi ? 'Không thể sao chép mật khẩu.' : 'Failed to copy password.');
    }
  };

  const getRoleClass = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'role-admin';
      case 'TEACHER': return 'role-teacher';
      default: return 'role-student';
    }
  };

  return (
    <div className="adm-container">
      {/* Header */}
      <div className="adm-header">
        <div className="adm-title-group">
          <h1 className="adm-title">
            {t('accounts.title')}
          </h1>
        </div>

        <div className="adm-actions">
          <Button 
            variant="primary"
            onClick={handleOpenCreateDrawer}
            icon={<UserPlus size={16} />}
          >
            {t('accounts.addAccount')}
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="adm-filter-bar">
        {/* Role & Status Pills */}
        <div className="flex gap-4 items-center flex-wrap">
          <div className="adm-pills">
            {(['All', 'STUDENT', 'TEACHER', 'ADMIN'] as const).map(role => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleFilterChange(role)}
                className={`adm-pill ${roleFilter === role ? 'active' : ''}`}
              >
                <span>{role === 'All' ? (isVi ? 'Tất cả' : 'All') : role === 'STUDENT' ? 'Student' : role === 'TEACHER' ? 'Teacher' : 'Admin'}</span>
                <span className="adm-pill-badge">
                  {effectiveRoleCounts[role]}
                </span>
              </button>
            ))}
          </div>

          <div className="adm-pills">
            {(['All', 'ACTIVE', 'LOCKED'] as const).map(status => (
              <button
                key={status}
                type="button"
                onClick={() => handleStatusFilterChange(status)}
                className={`adm-pill ${statusFilter === status ? 'active' : ''}`}
              >
                <span>{status === 'All' ? (isVi ? 'Trạng thái' : 'All Status') : status === 'ACTIVE' ? (isVi ? 'Hoạt động' : 'Active') : (isVi ? 'Khóa' : 'Blocked')}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="adm-search-wrap">
          <Search size={16} className="adm-search-icon" />
          <input 
            type="text" 
            className="adm-search-input"
            placeholder={t('accounts.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Error notification if load failed */}
      {effectiveError && (
        <div className="adm-alert-error">
          <AlertCircle size={18} />
          <span>{effectiveError.message || (isVi ? 'Không thể tải danh sách tài khoản từ hệ thống.' : 'Failed to load users from server.')}</span>
        </div>
      )}

      {/* Modern Data Table */}
      <div className="adm-table-card">
        {effectiveIsLoading ? (
          <div className="p-8 text-center text-muted">
            <Loader2 size={32} className="animate-spin mx-auto mb-3" />
            <div>{isVi ? 'Đang tải danh sách tài khoản...' : 'Loading accounts...'}</div>
          </div>
        ) : displayedUsers.length === 0 ? (
          <EmptyState
            icon={<Users size={32} />}
            title={isVi ? 'Không tìm thấy tài khoản nào' : 'No accounts found'}
            description={searchQuery 
              ? (isVi ? 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc' : 'Try adjusting your search query or filters') 
              : (isVi ? 'Hệ thống hiện chưa có tài khoản nào trong danh mục này' : 'No accounts currently exist in this category')}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>{t('accounts.colIdAvatar')}</th>
                    <th>{t('accounts.colEmailPhone')}</th>
                    <th>{t('accounts.colRole')}</th>
                    <th>{t('accounts.colStatus')}</th>
                    <th className="text-right">{t('accounts.colActions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedUsers.map(user => {
                    const code = formatUserCode(user.id, user.role);
                    const initials = getAvatarInitials(user.fullName);
                    const isActive = user.status === 'ACTIVE';

                    return (
                      <tr key={user.id}>
                        <td>
                          <div className="adm-cell-user">
                            <div className={`adm-avatar ${getRoleClass(user.role)} relative`}>
                              {initials}
                              <span className={`adm-avatar-status ${isActive ? 'active' : 'blocked'}`} />
                            </div>
                            <div className="adm-avatar-info">
                              <div className="adm-avatar-name">{user.fullName}</div>
                              <div className="adm-avatar-meta font-mono">{code}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col gap-0">
                            <span className="text-sm text-surface">{user.email}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${user.role === 'ADMIN' ? 'badge-role-admin' : user.role === 'TEACHER' ? 'badge-role-teacher' : 'badge-role-student'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${isActive ? 'badge-active' : 'badge-blocked'}`}>
                            {isActive ? (isVi ? 'Hoạt động' : 'Active') : (isVi ? 'Bị khóa' : 'Blocked')}
                          </span>
                        </td>
                        <td className="text-right">
                          <div className="inline-flex gap-2">
                            <Button 
                              variant="secondary"
                              size="sm"
                              onClick={() => handleOpenEditDrawer(user)}
                              title={t('accounts.actionEdit')}
                              icon={<Edit3 size={14} />}
                            />
                            <Button 
                              variant="secondary"
                              size="sm"
                              disabled={currentUser?.id === user.id}
                              onClick={() => {
                                if (currentUser?.id === user.id) {
                                  toastError(isVi ? 'Vui lòng sử dụng chức năng đổi mật khẩu của chính mình.' : 'Please use your personal profile to change your own password.');
                                  return;
                                }
                                setResetPasswordUser(user);
                              }}
                              title={currentUser?.id === user.id 
                                ? (isVi ? 'Vui lòng sử dụng chức năng đổi mật khẩu của chính mình' : 'Please use your personal profile to change your password')
                                : t('accounts.actionResetPassword')}
                              aria-label={t('accounts.actionResetPassword')}
                              icon={<Key size={14} />}
                            />
                            <Button 
                              variant="secondary"
                              size="sm"
                              onClick={() => setStatusModalUser(user)}
                              title={isActive ? t('accounts.actionLock') : t('accounts.actionUnlock')}
                              className={isActive ? 'text-error' : 'text-success'}
                              icon={isActive ? <Lock size={14} /> : <Unlock size={14} />}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={effectivePagination.page}
              totalPages={effectivePagination.totalPages}
              totalItems={effectivePagination.total}
              pageSize={effectivePagination.limit}
              pageSizeOptions={[10, 20, 50, 100]}
              onPageChange={(page) => {
                if (statusFilter === 'All') {
                  setPage(page);
                } else {
                  setStatusPage(page);
                }
              }}
              onPageSizeChange={handlePageSizeChange}
              itemLabel={isVi ? 'tài khoản' : 'accounts'}
              isVi={isVi}
              variant="table"
            />
          </>
        )}
      </div>

      {/* Slide-over Drawer for Create & Edit */}
      {isDrawerOpen && (
        <div className="adm-drawer-backdrop" onClick={() => setIsDrawerOpen(false)}>
          <div className="adm-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="adm-drawer-header">
              <h2 className="adm-drawer-title">
                {editingUser 
                  ? (isVi ? `Chỉnh Sửa Tài Khoản: ${editingUser.fullName}` : `Edit Account: ${editingUser.fullName}`)
                  : (isVi ? 'Thêm Tài Khoản Mới' : 'Add New Account')}
              </h2>
              <button 
                type="button" 
                className="btn-ghost p-1 cursor-pointer"
                onClick={() => setIsDrawerOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="flex flex-col flex-1" noValidate>
              <div className="adm-drawer-body">
                {actionError && (
                  <div className="adm-alert-error">
                    {actionError}
                  </div>
                )}

                <div className="adm-form-group">
                  <label className="adm-form-label">
                    {t('accounts.colName')} <span className="text-error">*</span>
                  </label>
                  <input 
                    type="text" 
                    className={`input ${nameError ? 'border-error' : ''}`}
                    placeholder="Nguyễn Văn A..."
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (nameError) setNameError('');
                    }}
                    onBlur={() => {
                      const res = validateFullName(formData.name, isVi);
                      if (!res.isValid) {
                        setNameError(res.errorMessage || '');
                      } else {
                        setNameError('');
                      }
                    }}
                    required
                  />
                  {nameError ? (
                    <span className="text-error text-xs mt-1 block">
                      {nameError}
                    </span>
                  ) : (
                    <span className="text-muted text-xs mt-1 block">
                      {isVi ? 'Chỉ gồm chữ cái, dấu cách, gạch nối hoặc dấu nháy đơn (2 - 50 ký tự)' : 'Letters, spaces, hyphens, or apostrophes only (2 - 50 chars)'}
                    </span>
                  )}
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label">
                    Email <span className="text-error">*</span>
                  </label>
                  <div className="adm-input-icon-wrap">
                    <Mail size={16} className="adm-input-icon" />
                    <input 
                      type="email" 
                      className={`input adm-input-with-icon ${editingUser ? 'opacity-80 cursor-not-allowed' : ''} ${emailError ? 'border-error' : ''}`}
                      placeholder="user@center.edu.vn"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (emailError) setEmailError('');
                      }}
                      onBlur={() => {
                        if (!editingUser && !formData.email.trim()) {
                          setEmailError(isVi ? 'Vui lòng nhập địa chỉ email.' : 'Please enter an email address.');
                        }
                      }}
                      disabled={!!editingUser}
                      required
                    />
                  </div>
                  {emailError && (
                    <span className="text-error text-xs mt-1 block">
                      {emailError}
                    </span>
                  )}
                </div>

                {!editingUser && (
                  <div className="adm-form-group">
                    <label className="adm-form-label">
                      {isVi ? 'Mật khẩu ban đầu' : 'Initial Password'}
                    </label>
                    <input 
                      type="password" 
                      className="input"
                      placeholder={isVi ? 'Để trống dùng mặc định' : 'Leave empty for default'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                )}

                <div className="adm-form-group">
                  <label className="adm-form-label">
                    {isVi ? 'Số điện thoại' : 'Phone Number'}
                  </label>
                  <div className="adm-input-icon-wrap">
                    <Phone size={16} className="adm-input-icon" />
                    <input 
                      type="text" 
                      className="input adm-input-with-icon"
                      placeholder="0912-345-678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">{t('accounts.colRole')}</label>
                    {(() => {
                      const isEditingSelf = Boolean(editingUser && currentUser && editingUser.id === currentUser.id);
                      return (
                        <>
                          <select 
                            className={`input ${isEditingSelf ? 'opacity-80 cursor-not-allowed' : ''}`}
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value as 'STUDENT' | 'TEACHER' | 'ADMIN' })}
                            disabled={isEditingSelf}
                            title={isEditingSelf ? (isVi ? 'Không thể tự thay đổi vai trò của chính mình' : 'Cannot change your own role') : undefined}
                          >
                            <option value="STUDENT">Student (Học viên)</option>
                            <option value="TEACHER">Teacher (Giáo viên)</option>
                            <option value="ADMIN">Admin (Quản trị viên)</option>
                          </select>
                          {isEditingSelf && (
                            <span className="text-muted text-xs mt-1 block">
                              {isVi ? 'Không thể tự thay đổi vai trò của chính mình' : 'Cannot change your own role'}
                            </span>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{t('accounts.colStatus')}</label>
                    <select 
                      className="input"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as 'ACTIVE' | 'LOCKED' })}
                    >
                      <option value="ACTIVE">{isVi ? 'Hoạt động (Active)' : 'Active'}</option>
                      <option value="LOCKED">{isVi ? 'Tạm khóa (Blocked)' : 'Blocked'}</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 rounded-md bg-surface-low text-xs text-muted leading-relaxed">
                  <div className="font-semibold text-surface mb-1 flex items-center gap-2">
                    <Shield size={15} className="text-primary" />
                    {isVi ? 'Chính sách bảo mật tài khoản' : 'Security Credential Policy'}
                  </div>
                  {isVi 
                    ? 'Tài khoản mới sẽ có hiệu lực trực tiếp trên cơ sở dữ liệu hệ thống.' 
                    : 'Created user credentials will sync directly with the production authentication service.'}
                </div>
              </div>

              <div className="adm-drawer-footer">
                <Button 
                  variant="secondary"
                  type="button" 
                  onClick={() => setIsDrawerOpen(false)}
                  disabled={actionLoading}
                >
                  {isVi ? 'Hủy' : 'Cancel'}
                </Button>
                <Button 
                  variant="primary"
                  type="submit" 
                  loading={actionLoading}
                  icon={<Check size={16} />}
                >
                  {editingUser ? (isVi ? 'Lưu thay đổi' : 'Save Changes') : (isVi ? 'Lưu tài khoản' : 'Save User')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Two-Step Confirmation Modal for Account Status Change */}
      {statusModalUser && (
        <ConfirmModal
          isOpen={Boolean(statusModalUser)}
          title={
            statusModalUser.status === 'ACTIVE'
              ? (isVi ? 'Xác nhận khóa tài khoản' : 'Lock User Account')
              : (isVi ? 'Xác nhận mở khóa tài khoản' : 'Unlock User Account')
          }
          message={
            statusModalUser.status === 'ACTIVE'
              ? (isVi
                  ? `Bạn có chắc chắn muốn khóa tài khoản "${statusModalUser.fullName || statusModalUser.email}"? Người dùng này sẽ bị tạm dừng quyền truy cập và không thể đăng nhập vào hệ thống.`
                  : `Are you sure you want to lock account "${statusModalUser.fullName || statusModalUser.email}"? The user will lose access to EnglishHub until unlocked.`)
              : (isVi
                  ? `Khôi phục quyền truy cập hệ thống cho tài khoản "${statusModalUser.fullName || statusModalUser.email}"?`
                  : `Restore system access for "${statusModalUser.fullName || statusModalUser.email}"?`)
          }
          confirmText={
            statusModalUser.status === 'ACTIVE'
              ? (isVi ? 'Khóa tài khoản' : 'Lock Account')
              : (isVi ? 'Mở khóa' : 'Unlock Account')
          }
          cancelText={isVi ? 'Hủy bỏ' : 'Cancel'}
          variant={statusModalUser.status === 'ACTIVE' ? 'danger' : 'primary'}
          isLoading={isUpdatingStatus}
          onConfirm={async () => {
            setIsUpdatingStatus(true);
            try {
              await handleToggleStatus(statusModalUser);
              setStatusModalUser(null);
            } finally {
              setIsUpdatingStatus(false);
            }
          }}
          onCancel={() => setStatusModalUser(null)}
        />
      )}

      {/* Two-Step Confirmation Modal for Password Reset */}
      {resetPasswordUser && (
        <ConfirmModal
          isOpen={Boolean(resetPasswordUser)}
          title={t('accounts.resetPasswordConfirmTitle')}
          message={
            isVi
              ? `Bạn có chắc chắn muốn đặt lại mật khẩu cho tài khoản "${resetPasswordUser.fullName || resetPasswordUser.email}"? Một mật khẩu ngẫu nhiên mới sẽ được tạo và hiển thị để bạn sao chép gửi cho người dùng.`
              : `Are you sure you want to reset the password for "${resetPasswordUser.fullName || resetPasswordUser.email}"? A new random password will be generated and displayed for you to copy and send to the user.`
          }
          confirmText={isVi ? 'Đặt lại mật khẩu' : 'Reset Password'}
          cancelText={isVi ? 'Hủy bỏ' : 'Cancel'}
          variant="primary"
          isLoading={isResettingPassword}
          onConfirm={handleConfirmResetPassword}
          onCancel={() => {
            if (!isResettingPassword) setResetPasswordUser(null);
          }}
        />
      )}

      {/* Success Modal Showing Created Initial or Reset Temporary Password */}
      {passwordModalResult && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-password-success-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99990,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(4px)',
            padding: '16px',
            animation: 'fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onClick={() => {
            setPasswordModalResult(null);
            setCopied(false);
          }}
        >
          <div 
            style={{
              background: 'var(--surface, #FFFFFF)',
              color: 'var(--text-primary, #171412)',
              borderRadius: '12px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
              border: '1px solid var(--border-color, #EAE6DF)',
              width: '100%',
              maxWidth: '460px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              animation: 'modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color, #EAE6DF)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-success, #16A34A)' }}>
                <CheckCircle2 size={20} />
                <h3 id="reset-password-success-title" style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-primary, #171412)' }}>
                  {passwordModalResult.mode === 'create'
                    ? (isVi ? 'Thông tin mật khẩu khởi tạo' : 'Initial Account Password')
                    : t('accounts.resetPasswordSuccessTitle')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPasswordModalResult(null);
                  setCopied(false);
                }}
                className="btn-ghost"
                style={{ padding: '4px', cursor: 'pointer', border: 'none', background: 'transparent', color: 'var(--text-secondary, #736B63)' }}
                aria-label={isVi ? 'Đóng' : 'Close'}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary, #736B63)', lineHeight: 1.5 }}>
                {passwordModalResult.mode === 'create'
                  ? (isVi
                      ? 'Vui lòng sao chép và gửi mật khẩu khởi tạo lần đầu này cho người dùng để đăng nhập.'
                      : 'Please copy and share this initial password with the user for first-time login.')
                  : t('accounts.resetPasswordSuccessDesc')}
              </p>

              <div style={{ padding: '12px', background: 'var(--surface-dim, #F5F5F4)', borderRadius: '8px', border: '1px solid var(--border-color, #EAE6DF)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary, #736B63)', marginBottom: '8px', fontWeight: 500 }}>
                  {isVi ? 'Tài khoản:' : 'Account:'} {passwordModalResult.user.fullName} ({passwordModalResult.user.email})
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: 'var(--surface, #FFFFFF)', padding: '10px 12px', borderRadius: '6px', border: '1px solid var(--border-color, #EAE6DF)' }}>
                  <code style={{ fontFamily: 'monospace', fontSize: '16px', fontWeight: 600, color: 'var(--color-primary, #0284C7)', userSelect: 'all', letterSpacing: '0.5px' }}>
                    {passwordModalResult.password}
                  </code>
                  <Button
                    variant={copied ? 'primary' : 'secondary'}
                    size="sm"
                    icon={copied ? <Check size={14} /> : <Copy size={14} />}
                    onClick={handleCopyPassword}
                    title={copied ? t('accounts.copiedPassword') : t('accounts.copyPassword')}
                  >
                    {copied ? t('accounts.copiedPassword') : t('accounts.copyPassword')}
                  </Button>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '12px', color: 'var(--color-warning, #D97706)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertCircle size={14} style={{ flexShrink: 0 }} />
                <span>
                  {isVi 
                    ? 'Lưu ý: Mật khẩu này chỉ hiển thị một lần duy nhất tại đây.' 
                    : 'Notice: This temporary password is only displayed once.'}
                </span>
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color, #EAE6DF)', paddingTop: '14px' }}>
              <Button
                variant="primary"
                onClick={() => {
                  setPasswordModalResult(null);
                  setCopied(false);
                }}
              >
                {isVi ? 'Đã hiểu' : 'Got it'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accounts;