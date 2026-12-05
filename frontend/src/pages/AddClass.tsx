import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ArrowRight, Check, 
  User, Clock, MapPin, Loader2, AlertCircle, Calendar
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../components/common/ToastContext';
import { classService } from '../api/services/class.service';
import { userService } from '../api/services/user.service';
import type { UserListItem } from '../api/services/user.service';
import { useSubmitGuard } from '../hooks/useSubmitGuard';
import { TeacherPicker } from '../components/classes/TeacherPicker';
import { ScheduleBuilder } from '../components/classes/ScheduleBuilder';

export const AddClass: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const toast = useToast();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [teachers, setTeachers] = useState<UserListItem[]>([]);
  const [loadingTeachers, setLoadingTeachers] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submitGuard = useSubmitGuard();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [nameError, setNameError] = useState(false);
  const [teacherError, setTeacherError] = useState(false);
  const [maxStudentsError, setMaxStudentsError] = useState<string | null>(null);

  const [suggestedClassCode] = useState(() => `ENG-2026-${Math.floor(1000 + Math.random() * 9000)}`);
  const [formData, setFormData] = useState({
    name: '',
    code: suggestedClassCode,
    level: 'Trung cấp (B1-B2)',
    room: '',
    startDate: new Date().toISOString().slice(0, 10),
    endDate: '',
    teacherId: '',
    teacherName: '',
    schedule: 'T2 - T4 - T6 (18:00 - 20:00)',
    maxStudents: '20',
    notes: ''
  });

  useEffect(() => {
    let isMounted = true;
    const fetchTeachers = async () => {
      try {
        setLoadingTeachers(true);
        const res = await userService.listUsers({ role: 'TEACHER', limit: 50 });
        if (isMounted) {
          setTeachers(res.data);
          if (res.data.length > 0) {
            setFormData(prev => {
              if (prev.teacherId) return prev;
              return {
                ...prev,
                teacherId: String(res.data[0].id),
                teacherName: res.data[0].fullName
              };
            });
            setTeacherError(false);
          }
        }
      } catch {
        // fail gracefully
      } finally {
        if (isMounted) {
          setLoadingTeachers(false);
        }
      }
    };

    fetchTeachers();

    return () => {
      isMounted = false;
    };
  }, []);

  const steps = [
    { num: 1 as const, title: isVi ? 'Thông tin lớp học' : 'Class Details' },
    { num: 2 as const, title: isVi ? 'Giáo viên & Lịch học' : 'Instructor & Schedule' },
    { num: 3 as const, title: isVi ? 'Sĩ số & Hoàn tất' : 'Capacity & Review' },
  ];

  const validateTeacher = () => {
    const hasTeacher = Boolean(formData.teacherId);
    setTeacherError(!hasTeacher);
    return hasTeacher;
  };

  const validateMaxStudents = (rawValue: string): string | null => {
    const trimmed = rawValue.trim();
    if (!trimmed || !/^-?\d+$/.test(trimmed)) {
      return isVi ? 'Sĩ số tối đa phải là số nguyên từ 1 đến 150.' : 'Maximum capacity must be an integer between 1 and 150.';
    }
    const num = Number(trimmed);
    if (!Number.isInteger(num) || num < 1 || num > 150) {
      return isVi ? 'Sĩ số tối đa phải nằm trong khoảng từ 1 đến 150 học viên.' : 'Maximum capacity must be between 1 and 150 students.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setNameError(true);
      setCurrentStep(1);
      toast.warning(isVi ? 'Tên lớp học không được để trống.' : 'Class name is required.');
      return;
    }
    if (!formData.startDate) {
      const msg = isVi ? 'Vui lòng chọn ngày bắt đầu.' : 'Please select start date.';
      setSubmitError(msg);
      toast.warning(msg);
      return;
    }
    if (formData.endDate && formData.endDate < formData.startDate) {
      const msg = isVi ? 'Ngày kết thúc phải sau ngày bắt đầu.' : 'End date must be after start date.';
      setSubmitError(msg);
      toast.warning(msg);
      return;
    }
    if (!validateTeacher()) {
      setCurrentStep(2);
      toast.warning(isVi ? 'Vui lòng phân công giảng viên cho lớp.' : 'Please assign a teacher.');
      return;
    }
    const capacityErr = validateMaxStudents(formData.maxStudents);
    if (capacityErr) {
      setMaxStudentsError(capacityErr);
      setCurrentStep(3);
      return;
    }
    setMaxStudentsError(null);

    if (!submitGuard.tryAcquire()) return;

    try {
      setSubmitting(true);
      setSubmitError(null);

      const description = `Sĩ số: ${Number(formData.maxStudents)} • ${formData.schedule}${formData.room ? ` • ${formData.room}` : ''}${formData.notes ? ` • ${formData.notes}` : ''}`;

      await classService.create({
        name: formData.name.trim(),
        code: formData.code.trim() || undefined,
        level: formData.level,
        description,
        startDate: formData.startDate,
        endDate: formData.endDate || undefined,
        teacherId: Number(formData.teacherId)
      });

      toast.success(isVi ? 'Thêm lớp học thành công!' : 'Class created successfully!');
      navigate('/admin/classes');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : isVi ? 'Không thể khởi tạo lớp học.' : 'Failed to create class.';
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      submitGuard.release();
      setSubmitting(false);
    }
  };

  return (
    <div className="adm-container" style={{ maxWidth: '1100px' }}>
      {/* Header */}
      <div className="adm-header">
        <div className="adm-title-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button 
              className="btn btn-secondary"
              onClick={() => navigate('/admin/classes')}
              style={{ padding: '6px 10px' }}
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="adm-title">{t('addClass.title')}</h1>
          </div>
        </div>
      </div>

      {submitError && (
        <div style={{
          padding: '12px 16px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          color: '#b91c1c',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '20px'
        }}>
          <AlertCircle size={18} />
          <span>{submitError}</span>
        </div>
      )}

      {/* Stepper Indicator with Circles & Connecting Lines */}
      <div className="adm-stepper-card">
        <div className="adm-stepper-progress">
          {steps.map((s, idx) => {
            const isCompleted = currentStep > s.num;
            const isActive = currentStep === s.num;
            const isClickable = s.num < currentStep;

            return (
              <React.Fragment key={s.num}>
                <div 
                  className={`adm-progress-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                  onClick={() => isClickable && setCurrentStep(s.num)}
                  role={isClickable ? 'button' : undefined}
                  tabIndex={isClickable ? 0 : undefined}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && isClickable) {
                      setCurrentStep(s.num);
                    }
                  }}
                >
                  <div className="adm-progress-circle">
                    {isCompleted ? <Check size={18} strokeWidth={2.5} /> : s.num}
                  </div>
                  <div className="adm-progress-label">
                    <span className="adm-progress-sub">{isVi ? `Bước ${s.num}` : `Step ${s.num}`}</span>
                    <span className="adm-progress-title">{s.title}</span>
                  </div>
                </div>

                {idx < steps.length - 1 && (
                  <div className={`adm-progress-connector ${currentStep > s.num ? 'completed' : ''}`}>
                    <div className="adm-progress-connector-line" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 2-Column Form & Live Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)', gap: '28px', alignItems: 'flex-start' }}>
        {/* Form Box */}
        <div className="card" style={{ padding: '28px' }}>
          <form onSubmit={handleSubmit}>
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="class-name">{isVi ? 'Tên lớp học đầy đủ' : 'Full Class Title'} *</label>
                  <input 
                    id="class-name"
                    type="text"
                    className={nameError ? 'input adm-input-error' : 'input'}
                    placeholder={isVi ? 'Ví dụ: Tiếng Anh Tổng Quát 4 Kỹ Năng K24' : 'e.g., General English 4 Skills K24'}
                    value={formData.name}
                    onChange={(e) => {
                      const name = e.currentTarget.value;
                      setFormData({ ...formData, name });
                      if (name.trim()) setNameError(false);
                    }}
                    onBlur={(e) => setNameError(!e.currentTarget.value.trim())}
                    aria-invalid={nameError}
                    aria-describedby={nameError ? 'class-name-error' : undefined}
                    required
                  />
                  {nameError && (
                    <span id="class-name-error" className="adm-form-field-error" role="alert">
                      {t('addClass.nameRequired')}
                    </span>
                  )}
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Mã định danh lớp' : 'Class Identifier'}</label>
                    <input 
                      type="text"
                      className="input font-mono"
                      placeholder="ENG-2026-XXXX"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    />
                    <span className="adm-form-field-hint">
                      {isVi ? 'Mã lớp gợi ý tự động theo chuẩn ENG-2026-XXXX (có thể chỉnh sửa)' : 'Suggested class code ENG-2026-XXXX (customizable)'}
                    </span>
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Trình độ / Level' : 'Course Level'}</label>
                    <select 
                      className="input"
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    >
                      <option value="Sơ cấp (A2-B1)">Sơ cấp (A2 - B1)</option>
                      <option value="Trung cấp (B1-B2)">Trung cấp (B1 - B2)</option>
                      <option value="Cao cấp (C1)">Cao cấp (C1)</option>
                      <option value="Giao tiếp 4 kỹ năng">Giao tiếp 4 kỹ năng</option>
                    </select>
                  </div>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Ngày bắt đầu (Khai giảng)' : 'Start Date'} *</label>
                    <input 
                      type="date"
                      className="input"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                    />
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Ngày kết thúc dự kiến' : 'Estimated End Date'}</label>
                    <input 
                      type="date"
                      className="input"
                      value={formData.endDate}
                      min={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label">{isVi ? 'Phòng học / Link trực tuyến' : 'Room / Virtual Link'}</label>
                  <input 
                    type="text"
                    className="input"
                    placeholder={isVi ? 'Phòng 202 hoặc Zoom/Teams link' : 'Room 202 or Zoom/Teams link'}
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    disabled={!formData.name.trim() || !formData.startDate}
                    onClick={() => {
                      if (formData.endDate && formData.endDate < formData.startDate) {
                        setSubmitError(isVi ? 'Ngày kết thúc phải sau ngày bắt đầu.' : 'End date must be after start date.');
                        return;
                      }
                      setSubmitError(null);
                      setCurrentStep(2);
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>{t('addClass.btnNextStep2')}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Teacher & Schedule */}
            {currentStep === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="adm-form-group" role="group" aria-labelledby="class-teacher-label"
                  aria-describedby={teacherError ? 'class-teacher-error' : undefined}>
                  <label className="adm-form-label" id="class-teacher-label">{isVi ? 'Giáo viên phụ trách chính' : 'Primary Instructor'} *</label>
                  <TeacherPicker
                    teachers={teachers}
                    selectedTeacherId={formData.teacherId}
                    loading={loadingTeachers}
                    isVi={isVi}
                    onSelectTeacher={(tc) => {
                      if (tc) setTeacherError(false);
                      setFormData({
                        ...formData,
                        teacherId: tc ? String(tc.id) : '',
                        teacherName: tc ? tc.fullName : ''
                      });
                    }}
                  />
                  {teacherError && (
                    <span id="class-teacher-error" className="adm-form-field-error" role="alert">
                      {t('addClass.teacherRequired')}
                    </span>
                  )}
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label">{isVi ? 'Thời khóa biểu' : 'Class Schedule'}</label>
                  <ScheduleBuilder
                    value={formData.schedule}
                    onChange={(newSchedule) => setFormData({ ...formData, schedule: newSchedule })}
                    isVi={isVi}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px' }}>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setCurrentStep(1)}
                  >
                    {isVi ? 'Quay lại' : 'Back'}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={() => {
                      if (validateTeacher()) setCurrentStep(3);
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>{t('addClass.btnNextStep3')}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Capacity & Confirm */}
            {currentStep === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div className="adm-form-group">
                  <label className="adm-form-label" htmlFor="add-class-max-students">
                    {isVi ? 'Sĩ số tối đa (1–150)' : 'Maximum Capacity (1–150)'}
                  </label>
                  <input 
                    id="add-class-max-students"
                    type="number"
                    min={1}
                    max={150}
                    className={`input ${maxStudentsError ? 'adm-input-error' : ''}`}
                    value={formData.maxStudents}
                    aria-invalid={Boolean(maxStudentsError)}
                    aria-describedby={maxStudentsError ? 'class-max-students-error' : undefined}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setFormData({ ...formData, maxStudents: nextVal });
                      setMaxStudentsError(validateMaxStudents(nextVal));
                    }}
                    onBlur={() => setMaxStudentsError(validateMaxStudents(formData.maxStudents))}
                  />
                  {maxStudentsError && (
                    <span id="class-max-students-error" className="adm-form-field-error" role="alert">
                      {maxStudentsError}
                    </span>
                  )}
                </div>

                <div className="adm-form-group">
                  <label className="adm-form-label">{isVi ? 'Ghi chú lớp học' : 'Class Memo'}</label>
                  <textarea 
                    className="input"
                    rows={3}
                    placeholder={isVi ? 'Mục tiêu khóa học, tài liệu hoặc thông tin bổ sung...' : 'Notes, resources, syllabus...'}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '14px' }}>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setCurrentStep(2)}
                    disabled={submitting}
                  >
                    {isVi ? 'Quay lại' : 'Back'}
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={submitting || !formData.name.trim() || !formData.startDate}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    <span>{t('addClass.btnCreateClass')}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Live Preview Card (Right Column) */}
        <div>
          <div style={{ fontSize: '12.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--on-surface-variant)', marginBottom: '8px' }}>
            {isVi ? 'XEM TRƯỚC THẺ LỚP HỌC (LIVE PREVIEW)' : 'LIVE CLASS CARD PREVIEW'}
          </div>

          <div className="card" style={{ padding: '22px', border: '2px solid var(--primary-fixed-dim, #bfdbfe)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span className="badge badge-primary font-mono">{formData.code || 'ENG-NEW'}</span>
                <span className="badge" style={{ backgroundColor: 'var(--surface-container-high)', fontSize: '11.5px' }}>{formData.level}</span>
              </div>
              <span className="badge badge-active">{isVi ? 'Sắp mở' : 'Upcoming'}</span>
            </div>

            <h3 style={{ fontSize: '17px', fontWeight: 700, margin: '0 0 12px 0', lineHeight: 1.4 }}>
              {formData.name || (isVi ? 'Tên lớp học...' : 'Class Title...')}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: 'var(--on-surface-variant)', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={15} color="var(--primary)" />
                <span>{formData.teacherName || (isVi ? 'Chưa chọn giáo viên' : 'No teacher selected')}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={15} />
                <span>{formData.schedule}</span>
              </div>
              {formData.startDate && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Calendar size={15} />
                  <span>
                    {isVi ? 'Khai giảng: ' : 'Starts: '}{formData.startDate}
                    {formData.endDate ? ` → ${formData.endDate}` : ''}
                  </span>
                </div>
              )}
              {formData.room && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={15} />
                  <span>{formData.room}</span>
                </div>
              )}
            </div>

            <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--surface-container-low)', fontSize: '13px' }}>
              <span className="text-on-surface-variant">{isVi ? 'Sĩ số tối đa: ' : 'Max Capacity: '}<strong>{formData.maxStudents} {isVi ? 'học viên' : 'students'}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddClass;
