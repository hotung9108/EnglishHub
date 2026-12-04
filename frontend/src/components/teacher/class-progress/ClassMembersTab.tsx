import React from 'react';
import { ArrowRightLeft, Search, Trash2, UserPlus, Users } from 'lucide-react';
import type { ClassMember } from '../../../api/services/class.service';
import { Button, Pagination } from '../../common';

export interface ClassMembersTabProps {
  isVi: boolean;
  enrolledMembers: ClassMember[];
  filteredEnrolledMembers: ClassMember[];
  paginatedEnrolledMembers: ClassMember[];
  maxCapacity: number;
  memberSearchQuery: string;
  safeMemberPage: number;
  memberTotalPages: number;
  memberPageSize: number;
  onSearchChange: (val: string) => void;
  onOpenSelectStudents: () => void;
  onTransferStudent: (student: { studentId: number; fullName: string; studentCode?: string; currentMemberId: number }) => void;
  onRemoveMember: (member: { id: number; name: string }) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (newSize: number) => void;
}

export const ClassMembersTab: React.FC<ClassMembersTabProps> = ({
  isVi,
  enrolledMembers,
  filteredEnrolledMembers,
  paginatedEnrolledMembers,
  maxCapacity,
  memberSearchQuery,
  safeMemberPage,
  memberTotalPages,
  memberPageSize,
  onSearchChange,
  onOpenSelectStudents,
  onTransferStudent,
  onRemoveMember,
  onPageChange,
  onPageSizeChange,
}) => {
  return (
    <section className="tcd-card-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 mb-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
            <Users size={22} />
          </div>
          <div>
            <h3 className="m-0 text-base font-bold text-main">
              {isVi ? 'Danh sách học viên đang theo học' : 'Enrolled Class Members'}
            </h3>
            <p className="m-0 text-xs text-muted mt-0.5">
              {isVi ? 'Sĩ số hiện tại:' : 'Current roster:'}{' '}
              <strong>{enrolledMembers.length} / {maxCapacity}</strong>{' '}
              ({Math.max(0, maxCapacity - enrolledMembers.length)} {isVi ? 'chỗ trống' : 'vacancies'})
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          icon={UserPlus}
          onClick={onOpenSelectStudents}
          disabled={enrolledMembers.length >= maxCapacity}
          title={enrolledMembers.length >= maxCapacity ? (isVi ? 'Lớp đã đủ sĩ số tối đa' : 'Class is at max capacity') : undefined}
        >
          {isVi ? 'Thêm học viên vào lớp' : 'Add Students to Class'}
        </Button>
      </div>

      <div className="tcd-toolbar">
        <div className="tcd-search-wrap">
          <Search size={15} className="tcd-search-icon" />
          <input
            type="text"
            className="tcd-search-input"
            placeholder={isVi ? 'Tìm kiếm học viên theo tên, mã HV hoặc email...' : 'Search student by name, ID or email...'}
            value={memberSearchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <div className="text-xs text-muted">
          {isVi ? 'Hiển thị' : 'Showing'} {filteredEnrolledMembers.length} {isVi ? 'học viên' : 'students'}
        </div>
      </div>

      <div className="tcd-table-wrap">
        <table className="tcd-table">
          <thead>
            <tr>
              <th>{isVi ? 'MÃ HV' : 'STUDENT CODE'}</th>
              <th>{isVi ? 'HỌ VÀ TÊN' : 'FULL NAME'}</th>
              <th>{isVi ? 'EMAIL' : 'EMAIL'}</th>
              <th className="text-right">{isVi ? 'THAO TÁC' : 'ACTIONS'}</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEnrolledMembers.map((m) => {
              const initials = m.fullName.trim().split(/\s+/).map((n) => n[0]).slice(-2).join('').toUpperCase();
              const code = m.studentCode || `HV-${m.studentId}`;

              return (
                <tr key={m.memberId}>
                  <td className="font-mono font-semibold text-primary">{code}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--primary, #1b4d3e)',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '12px',
                        }}
                      >
                        {initials}
                      </div>
                      <div>
                        <span style={{ fontWeight: 600, color: 'var(--color-main, #1e293b)' }}>{m.fullName}</span>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted">{m.email || '—'}</td>
                  <td className="text-right">
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={ArrowRightLeft}
                        onClick={() =>
                          onTransferStudent({
                            studentId: m.studentId,
                            fullName: m.fullName,
                            studentCode: m.studentCode,
                            currentMemberId: m.memberId,
                          })
                        }
                        title={isVi ? 'Chuyển học viên sang lớp khác' : 'Transfer to another class'}
                      >
                        {isVi ? 'Chuyển lớp' : 'Transfer'}
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="text-error"
                        icon={Trash2}
                        onClick={() => onRemoveMember({ id: m.memberId, name: m.fullName })}
                        title={isVi ? 'Xóa học viên khỏi lớp' : 'Remove from class'}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}

            {filteredEnrolledMembers.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-6 text-muted text-sm">
                  {isVi ? 'Không tìm thấy học viên nào phù hợp.' : 'No members found.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {filteredEnrolledMembers.length > 0 && (
          <Pagination
            currentPage={safeMemberPage}
            totalPages={memberTotalPages}
            totalItems={filteredEnrolledMembers.length}
            itemLabel={isVi ? 'thành viên' : 'members'}
            isVi={isVi}
            onPageChange={onPageChange}
            pageSize={memberPageSize}
            onPageSizeChange={onPageSizeChange}
          />
        )}
      </div>
    </section>
  );
};
