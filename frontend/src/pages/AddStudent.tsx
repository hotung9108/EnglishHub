import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ArrowRight, Check, Loader2, AlertCircle, Copy, CheckCircle2, X
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../components/common/ToastContext';
import { useSubmitGuard } from '../hooks/useSubmitGuard';
import { validateFullName } from '../utils/nameValidation';
import { userService } from '../api/services/user.service';
import { classService } from '../api/services/class.service';
import type { ClassSummary } from '../api/services/class.service';

export const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const isVi = language === 'vi';
  const toast = useToast();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [classes, setClasses] = useState<ClassSummary[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const submitGuard = useSubmitGuard();
  const [createdCredentials, setCreatedCredentials] = useState<{
    fullName: string;
    email: string;
    password: string;
  } | null>(null);
  const [copiedPassword, setCopiedPassword] = useState(false);

  const [defaultStudentCode] = useState(() => `STU2026${String(Math.floor(1000 + Math.random() * 9000))}`);
  const [formData, setFormData] = useState({
    name: '',
    code: defaultStudentCode,
    email: '',
    phone: '',
    password: '',
    parentPhone: '',
    dob: '',
    assignedClassId: ''
  });
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState<'required' | 'invalid' | 'duplicate' | null>(null);

  const handleNextStep1 = () => {
    let hasError = false;
    const res = validateFullName(formData.name, isVi);
    if (!res.isValid) {
      setNameError(res.errorMessage || (isVi ? 'Vui lòng nhập họ và tên của học viên' : 'Full name is required'));
      hasError = true;
    } else {
      setNameError('');
    }

    if (!formData.email.trim()) {
      setEmailError('required');
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setEmailError('invalid');
      hasError = true;
    } else if (emailError === 'duplicate') {
      hasError = true;
    }

    if (hasError) return;
    setFormData(prev => ({ ...prev, name: res.normalized }));
    setCurrentStep(2);
  };

  useEffect(() => {
    let isMounted = true;
    const fetchClasses = async () => {
      try {
        const res = await classService.list({ page: 1, limit: 50 });
        if (isMounted) {
          setClasses(res.data);
        }
      } catch {
        // fail gracefully
      }
    };
    fetchClasses();
    return () => {
      isMounted = false;
    };
  }, []);

  const steps = [
    { num: 1 as const, title: isVi ? 'Thông tin cá nhân' : 'Personal Info' },
    { num: 2 as const, title: isVi ? 'Ghi danh lớp học' : 'Class Enrollment' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const valResult = validateFullName(formData.name, isVi);
    if (!valResult.isValid) {
      setNameError(valResult.errorMessage || '');
      toast.warning(valResult.errorMessage || '');
      setCurrentStep(1);
      return;
    }
    setNameError('');
    if (!submitGuard.tryAcquire()) return;

    try {
      setSubmitting(true);
      setSubmitError(null);

      const initialPassword = formData.password.trim() || 'Student123!';
      const created = await userService.createUser({
        role: 'STUDENT',
        fullName: valResult.normalized,
        email: formData.email.trim(),
        password: initialPassword,
        studentCode: formData.code || undefined,
        dateOfBirth: formData.dob || undefined,
        parentPhone: formData.parentPhone || undefined
      });

      if (formData.assignedClassId && created?.user?.id) {
        try {
          await classService.addMember(Number(formData.assignedClassId), created.user.id);
        } catch {
          // ignore enrollment failure if already added
        }
      }

      toast.success(isVi ? 'Thêm học viên thành công!' : 'Student created successfully!');
      setCreatedCredentials({
        fullName: valResult.normalized,
        email: formData.email.trim(),
        password: initialPassword,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : isVi ? 'Không thể ghi danh học viên mới.' : 'Failed to register student.';
      setSubmitError(msg);
      toast.error(msg);
    } finally {
      submitGuard.release();
      setSubmitting(false);
    }
  };

  const getInitials = (name: string) => {
    if (!name.trim()) return 'HV';
    return name.trim().split(/\s+/).map(n => n[0]).slice(-2).join('').toUpperCase();
  };

  return (
    <div className="adm-container adm-container-narrow">
      {/* Header */}
      <div className="adm-header">
        <div className="adm-title-group">
          <div className="adm-header-nav-group">
            <button 
              className="btn btn-secondary adm-btn-back"
              onClick={() => navigate('/admin/students')}
            >
              <ArrowLeft size={16} />
            </button>
            <h1 className="adm-title">{t('addStudent.title')}</h1>
          </div>
        </div>
      </div>

      {submitError && (
        <div className="adm-alert-banner">
          <AlertCircle size={18} />
          <span>{submitError}</span>
        </div>
      )}

      {/* Stepper with Circles & Connecting Lines */}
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

      {/* Form & Preview */}
      <div className="adm-multistep-layout">
        <div className="card adm-multistep-form-card">
          <form onSubmit={handleSubmit}>
            {/* Step 1 */}
            {currentStep === 1 && (
              <div className="adm-multistep-pane">
                <div className="adm-form-group">
                  <label className="adm-form-label">{isVi ? 'Họ và tên học viên' : 'Student Full Name'} *</label>
                  <input 
                    type="text" 
                    className={`input ${nameError ? 'adm-input-error' : ''}`}
                    placeholder="Nguyễn Văn A..."
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (nameError) setNameError('');
                    }}
                    onBlur={() => {
                      if (!formData.name.trim()) {
                        setNameError(isVi ? 'Vui lòng nhập họ và tên của học viên' : 'Full name is required');
                      } else {
                        const res = validateFullName(formData.name, isVi);
                        if (!res.isValid) {
                          setNameError(res.errorMessage || '');
                        } else {
                          setNameError('');
                        }
                      }
                    }}
                    required
                  />
                  {nameError ? (
                    <span className="adm-form-field-error">
                      {nameError}
                    </span>
                  ) : (
                    <span className="adm-form-field-hint">
                      {isVi ? 'Chỉ gồm chữ cái, dấu cách, gạch nối hoặc dấu nháy đơn (2 - 50 ký tự)' : 'Letters, spaces, hyphens, or apostrophes only (2 - 50 chars)'}
                    </span>
                  )}
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Mã định danh (HV Code)' : 'Student ID'}</label>
                    <input 
                      type="text" 
                      className="input font-mono opacity-80 cursor-not-allowed bg-surface-variant/40"
                      placeholder="STU2026xxxx"
                      value={formData.code}
                      readOnly
                      disabled
                    />
                    <span className="adm-form-field-hint">
                      {isVi ? 'Mã học viên được hệ thống tự động sinh theo chuẩn STU2026xxxx' : 'Student ID is auto-generated (STU2026xxxx)'}
                    </span>
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Ngày sinh (DOB)' : 'Date of Birth'}</label>
                    <input 
                      type="date" 
                      className="input"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">Email *</label>
                    <input 
                      type="email" 
                      className={`input ${emailError ? 'adm-input-error' : ''}`}
                      placeholder="student@center.edu.vn"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        setEmailError(null);
                      }}
                      onBlur={() => {
                        if (!formData.email.trim()) {
                          setEmailError('required');
                        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
                          setEmailError('invalid');
                        } else {
                          setEmailError(null);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleNextStep1();
                        }
                      }}
                      aria-invalid={Boolean(emailError)}
                      required
                    />
                    {emailError && (
                      <span className="adm-form-field-error" role="alert">
                        {emailError === 'duplicate'
                          ? (isVi ? 'Email này đã tồn tại trong hệ thống.' : 'This email already exists.')
                          : emailError === 'required'
                          ? (isVi ? 'Vui lòng nhập địa chỉ email của học viên' : 'Email is required')
                          : (isVi ? 'Email không đúng định dạng.' : 'Enter a valid email address.')}
                      </span>
                    )}
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Mật khẩu' : 'Password'}</label>
                    <input 
                      type="password" 
                      className="input"
                      placeholder={isVi ? 'Mặc định: Student123!' : 'Default: Student123!'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-form-grid">
                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'SĐT Học viên' : 'Student Phone'}</label>
                    <input 
                      type="text" 
                      className="input"
                      placeholder="0912-345-678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="adm-form-group">
                    <label className="adm-form-label">{isVi ? 'Số điện thoại Phụ huynh' : 'Parent Phone'}</label>
                    <input 
                      type="text" 
                      className="input"
                      placeholder="0988-776-655"
                      value={formData.parentPhone}
                      onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-form-actions-end">
                  <button 
                    type="button" 
                    className="btn btn-primary adm-btn-with-icon"
                    onClick={handleNextStep1}
                  >
                    <span>{isVi ? 'Tiếp theo: Ghi danh lớp học' : 'Next: Class Enrollment'}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {currentStep === 2 && (
              <div className="adm-multistep-pane">
                <div className="adm-form-group">
                  <label className="adm-form-label">{isVi ? 'Đăng ký vào lớp học' : 'Select Cohort'}</label>
                  {classes.length === 0 ? (
                    <div className="adm-form-meta-note">
                      {isVi ? 'Chưa có lớp học nào trên hệ thống.' : 'No classes available.'}
                    </div>
                  ) : (
                    <select 
                      className="input"
                      value={formData.assignedClassId}
                      onChange={(e) => setFormData({ ...formData, assignedClassId: e.target.value })}
                    >
                      <option value="">{isVi ? '-- Chưa ghi danh vào lớp cụ thể --' : '-- No class assigned --'}</option>
                      {classes.map(c => (
                        <option key={c.id} value={c.id}>
                          ENG-{c.id}: {c.name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="adm-form-actions-between">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setCurrentStep(1)}
                    disabled={submitting}
                  >
                    {isVi ? 'Quay lại' : 'Back'}
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary adm-btn-with-icon"
                    disabled={submitting || !formData.name.trim() || !formData.email.trim()}
                  >
                    {submitting ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    <span>{t('addStudent.btnFinish')}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Live Preview Card */}
        <div>
          <div className="adm-preview-label">
            {isVi ? 'XEM TRƯỚC HỌC VIÊN' : 'STUDENT PREVIEW'}
          </div>

          <div className="card adm-preview-card">
            <div className="adm-preview-header">
              <div className="adm-avatar adm-preview-avatar adm-preview-avatar-student">
                {getInitials(formData.name)}
              </div>
              <div>
                <h3 className="adm-preview-name">
                  {formData.name || (isVi ? 'Họ và tên học viên' : 'Student Full Name')}
                </h3>
                <span className="font-mono text-primary font-semibold adm-preview-code">
                  {formData.code || 'HV-NEW'}
                </span>
              </div>
            </div>

            {formData.assignedClassId && (
              <div className="adm-preview-cohort-box">
                <div className="adm-preview-cohort-row">
                  <span>{isVi ? 'Lớp ghi danh: ' : 'Class: '}<strong>{classes.find(c => c.id === Number(formData.assignedClassId))?.name || `ENG-${formData.assignedClassId}`}</strong></span>
                </div>
              </div>
            )}

            <div className="adm-preview-details">
              <div><strong>Email:</strong> {formData.email || '—'}</div>
              <div><strong>{isVi ? 'SĐT Học viên:' : 'Phone:'}</strong> {formData.phone || '—'}</div>
            </div>
          </div>
        </div>
      </div>

      {createdCredentials && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-initial-password-title"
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
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color, #EAE6DF)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-success, #16A34A)' }}>
                <CheckCircle2 size={20} />
                <h3 id="student-initial-password-title" style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>
                  {isVi ? 'Thông tin mật khẩu khởi tạo' : 'Initial Student Password'}
                </h3>
              </div>
              <button
                type="button"
                className="btn-ghost"
                aria-label={isVi ? 'Đóng' : 'Close'}
                onClick={() => navigate('/admin/students')}
                style={{ padding: '4px', cursor: 'pointer', border: 'none', background: 'transparent' }}
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary, #736B63)', lineHeight: 1.5 }}>
              {isVi
                ? 'Vui lòng sao chép và gửi mật khẩu khởi tạo lần đầu này cho học viên để đăng nhập.'
                : 'Please copy and share this initial password with the student for first-time login.'}
            </p>
            <div style={{ padding: '12px', background: 'var(--surface-dim, #F5F5F4)', borderRadius: '8px', border: '1px solid var(--border-color, #EAE6DF)' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary, #736B63)', marginBottom: '8px', fontWeight: 500 }}>
                {createdCredentials.fullName} ({createdCredentials.email})
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: 'var(--surface, #FFFFFF)', padding: '10px 12px', borderRadius: '6px', border: '1px solid var(--border-color, #EAE6DF)' }}>
                <code style={{ fontFamily: 'monospace', fontSize: '16px', fontWeight: 600, color: 'var(--color-primary, #0284C7)', userSelect: 'all' }}>
                  {createdCredentials.password}
                </code>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={async () => {
                    try {
                      if (navigator.clipboard?.writeText) {
                        await navigator.clipboard.writeText(createdCredentials.password);
                      }
                      setCopiedPassword(true);
                      setTimeout(() => setCopiedPassword(false), 2000);
                    } catch {
                      toast.error(isVi ? 'Không thể sao chép mật khẩu.' : 'Failed to copy password.');
                    }
                  }}
                >
                  {copiedPassword ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedPassword ? (isVi ? 'Đã chép' : 'Copied') : (isVi ? 'Sao chép' : 'Copy')}</span>
                </button>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/admin/students')}>
                {isVi ? 'Đã hiểu' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddStudent;
