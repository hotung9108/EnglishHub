import React, { useState, useMemo, useCallback } from 'react';
import { Calendar, Clock, Check, Edit2, AlertCircle, ArrowRight } from 'lucide-react';
import '../../styles/schedule-builder.css';

export interface ScheduleBuilderProps {
  value: string;
  onChange: (scheduleString: string) => void;
  isVi?: boolean;
}

interface DayItem {
  id: string;
  shortVi: string;
  shortEn: string;
  fullVi: string;
  fullEn: string;
  aliases: string[];
}

const DAYS_OF_WEEK: DayItem[] = [
  { id: 'T2', shortVi: 'T2', shortEn: 'Mon', fullVi: 'Thứ 2', fullEn: 'Monday', aliases: ['T2', 'THU 2', 'THỨ 2', 'MON', 'MONDAY'] },
  { id: 'T3', shortVi: 'T3', shortEn: 'Tue', fullVi: 'Thứ 3', fullEn: 'Tuesday', aliases: ['T3', 'THU 3', 'THỨ 3', 'TUE', 'TUESDAY'] },
  { id: 'T4', shortVi: 'T4', shortEn: 'Wed', fullVi: 'Thứ 4', fullEn: 'Wednesday', aliases: ['T4', 'THU 4', 'THỨ 4', 'WED', 'WEDNESDAY'] },
  { id: 'T5', shortVi: 'T5', shortEn: 'Thu', fullVi: 'Thứ 5', fullEn: 'Thursday', aliases: ['T5', 'THU 5', 'THỨ 5', 'THU', 'THURSDAY'] },
  { id: 'T6', shortVi: 'T6', shortEn: 'Fri', fullVi: 'Thứ 6', fullEn: 'Friday', aliases: ['T6', 'THU 6', 'THỨ 6', 'FRI', 'FRIDAY'] },
  { id: 'T7', shortVi: 'T7', shortEn: 'Sat', fullVi: 'Thứ 7', fullEn: 'Saturday', aliases: ['T7', 'THU 7', 'THỨ 7', 'SAT', 'SATURDAY'] },
  { id: 'CN', shortVi: 'CN', shortEn: 'Sun', fullVi: 'Chủ Nhật', fullEn: 'Sunday', aliases: ['CN', 'CHU NHAT', 'CHỦ NHẬT', 'SUN', 'SUNDAY'] },
];

interface DayPreset {
  id: string;
  labelVi: string;
  labelEn: string;
  days: string[];
}

const DAY_PRESETS: DayPreset[] = [
  { id: '246', labelVi: 'T2 - T4 - T6', labelEn: 'Mon - Wed - Fri', days: ['T2', 'T4', 'T6'] },
  { id: '357', labelVi: 'T3 - T5 - T7', labelEn: 'Tue - Thu - Sat', days: ['T3', 'T5', 'T7'] },
  { id: 'weekend', labelVi: 'T7 - CN (Cuối tuần)', labelEn: 'Sat - Sun (Weekend)', days: ['T7', 'CN'] },
  { id: 'all_week', labelVi: 'T2 đến T6', labelEn: 'Mon to Fri', days: ['T2', 'T3', 'T4', 'T5', 'T6'] },
];

interface ShiftPreset {
  id: string;
  titleVi: string;
  titleEn: string;
  startTime: string;
  endTime: string;
}

const SHIFT_PRESETS: ShiftPreset[] = [
  { id: 'morning', titleVi: 'Ca sáng', titleEn: 'Morning', startTime: '08:00', endTime: '10:00' },
  { id: 'afternoon', titleVi: 'Ca chiều', titleEn: 'Afternoon', startTime: '14:00', endTime: '16:00' },
  { id: 'evening', titleVi: 'Ca tối', titleEn: 'Evening', startTime: '18:00', endTime: '20:00' },
  { id: 'night', titleVi: 'Ca tối muộn', titleEn: 'Late Evening', startTime: '19:30', endTime: '21:00' },
];

function parseScheduleString(initialValue: string) {
  if (!initialValue || !initialValue.trim()) {
    return {
      days: ['T2', 'T4', 'T6'],
      start: '18:00',
      end: '20:00',
      customText: 'T2 - T4 - T6 (18:00 - 20:00)',
      isCustom: false,
    };
  }

  const match = initialValue.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    const daysPart = match[1].toUpperCase();
    const timePart = match[2];

    const matchedDays = DAYS_OF_WEEK.filter(day => {
      return day.aliases.some(alias => daysPart.includes(alias.toUpperCase()));
    }).map(d => d.id);

    const times = timePart.split('-').map(t => t.trim());
    if (matchedDays.length > 0 && times.length === 2 && times[0] && times[1]) {
      return {
        days: matchedDays,
        start: times[0],
        end: times[1],
        customText: initialValue,
        isCustom: false,
      };
    }
  }

  return {
    days: ['T2', 'T4', 'T6'],
    start: '18:00',
    end: '20:00',
    customText: initialValue,
    isCustom: true,
  };
}

export const ScheduleBuilder: React.FC<ScheduleBuilderProps> = ({
  value,
  onChange,
  isVi = true,
}) => {
  const initial = useMemo(() => parseScheduleString(value), [value]);

  const [prevValue, setPrevValue] = useState<string>(value);
  const [selectedDays, setSelectedDays] = useState<string[]>(initial.days);
  const [startTime, setStartTime] = useState<string>(initial.start);
  const [endTime, setEndTime] = useState<string>(initial.end);
  const [customMode, setCustomMode] = useState<boolean>(initial.isCustom);
  const [customText, setCustomText] = useState<string>(initial.customText);

  // Sync internal state when external value changes (React 19 pattern: adjust state during rendering)
  if (value !== prevValue) {
    setPrevValue(value);
    const parsed = parseScheduleString(value);
    setSelectedDays(parsed.days);
    setStartTime(parsed.start);
    setEndTime(parsed.end);
    setCustomText(parsed.customText);
    setCustomMode(parsed.isCustom);
  }

  const syncSchedule = useCallback((days: string[], start: string, end: string) => {
    if (days.length === 0) {
      const fallback = isVi ? 'Chưa chọn ngày học' : 'No days selected';
      setCustomText(fallback);
      onChange(fallback);
      return;
    }
    const daysStr = days.join(' - ');
    const timeStr = start && end ? ` (${start} - ${end})` : '';
    const formatted = `${daysStr}${timeStr}`;
    setCustomText(formatted);
    onChange(formatted);
  }, [isVi, onChange]);

  const handleToggleDay = (dayId: string) => {
    let next: string[];
    if (selectedDays.includes(dayId)) {
      next = selectedDays.filter(d => d !== dayId);
    } else {
      const order = DAYS_OF_WEEK.map(d => d.id);
      next = [...selectedDays, dayId].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    }
    setSelectedDays(next);
    syncSchedule(next, startTime, endTime);
  };

  const handleApplyPreset = (days: string[]) => {
    setSelectedDays(days);
    syncSchedule(days, startTime, endTime);
  };

  const handleApplyShiftPreset = (shift: ShiftPreset) => {
    setStartTime(shift.startTime);
    setEndTime(shift.endTime);
    syncSchedule(selectedDays, shift.startTime, shift.endTime);
  };

  const handleCustomTextChange = (text: string) => {
    setCustomText(text);
    onChange(text);
  };

  const handleToggleMode = () => {
    const nextMode = !customMode;
    setCustomMode(nextMode);
    if (nextMode) {
      handleCustomTextChange(customText);
    } else {
      // Re-parse custom text if valid, otherwise sync current days & times
      const parsed = parseScheduleString(customText);
      setSelectedDays(parsed.days);
      setStartTime(parsed.start);
      setEndTime(parsed.end);
      syncSchedule(parsed.days, parsed.start, parsed.end);
    }
  };

  // Warning when endTime is not after startTime
  const isTimeOrderWarning = useMemo(() => {
    if (!startTime || !endTime) return false;
    return startTime >= endTime;
  }, [startTime, endTime]);

  // Formatted string to preview
  const displaySummary = useMemo(() => {
    if (customMode) {
      return customText || (isVi ? 'Chưa nhập lịch' : 'No schedule entered');
    }
    if (selectedDays.length === 0) {
      return isVi ? 'Chưa chọn ngày học' : 'No days selected';
    }
    const daysPart = selectedDays.join(' - ');
    const timePart = startTime && endTime ? ` (${startTime} - ${endTime})` : '';
    return `${daysPart}${timePart}`;
  }, [customMode, customText, selectedDays, startTime, endTime, isVi]);

  return (
    <div className="sb-card">
      {/* 1. Header Bar with Mode Toggle */}
      <div className="sb-header">
        <div className="sb-header-left">
          <div className="sb-header-icon">
            <Calendar size={16} />
          </div>
          <div>
            <h4 className="sb-header-title">
              {isVi ? 'Thiết lập thời khóa biểu lớp học' : 'Class Schedule Configuration'}
            </h4>
            <p className="sb-header-sub">
              {isVi ? 'Chọn ngày trong tuần và khung ca học cố định' : 'Set recurring class days and shift hours'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleMode}
          className="sb-mode-btn"
        >
          <Edit2 size={13} />
          <span>
            {customMode
              ? (isVi ? 'Dùng bộ chọn nhanh' : 'Use Quick Builder')
              : (isVi ? 'Nhập tự do' : 'Free Text Mode')}
          </span>
        </button>
      </div>

      {!customMode ? (
        <>
          {/* 2. Days of the Week Selection (7-Column Grid) */}
          <div className="sb-section">
            <div className="sb-section-head">
              <label className="sb-section-label">
                <span>{isVi ? '1. Các ngày học trong tuần:' : '1. Weekly Class Days:'}</span>
                <span className="sb-required">*</span>
              </label>
              {selectedDays.length > 0 && (
                <span className="sb-session-badge">
                  {isVi ? `Đã chọn ${selectedDays.length} buổi/tuần` : `Selected ${selectedDays.length} sessions/wk`}
                </span>
              )}
            </div>

            {/* 7-column Responsive Day Grid */}
            <div className="sb-days-grid">
              {DAYS_OF_WEEK.map(day => {
                const isSelected = selectedDays.includes(day.id);
                return (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => handleToggleDay(day.id)}
                    className={`sb-day-btn ${isSelected ? 'is-active' : ''}`}
                  >
                    <div className="sb-day-short-row">
                      <span>{isVi ? day.shortVi : day.shortEn}</span>
                      {isSelected && <Check size={12} strokeWidth={3} />}
                    </div>
                    <span className="sb-day-full">
                      {isVi ? day.fullVi : day.fullEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quick Day Presets */}
            <div className="sb-presets-row">
              <span className="sb-presets-label">
                {isVi ? 'Gợi ý lịch mẫu:' : 'Day presets:'}
              </span>
              {DAY_PRESETS.map(preset => {
                const isActive = preset.days.length === selectedDays.length &&
                  preset.days.every(d => selectedDays.includes(d));
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset.days)}
                    className={`sb-preset-pill ${isActive ? 'is-active' : ''}`}
                  >
                    {isVi ? preset.labelVi : preset.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Time Range & Shift Presets */}
          <div className="sb-section sb-section--divider">
            <label className="sb-section-label">
              <span>{isVi ? '2. Khung giờ học và ca mẫu:' : '2. Class Hours & Shift Presets:'}</span>
              <span className="sb-required">*</span>
            </label>

            {/* Time Inputs Group */}
            <div className="sb-time-row">
              <div className="sb-time-field">
                <span className="sb-time-label">
                  <Clock size={14} style={{ color: 'var(--eh-primary)' }} />
                  {isVi ? 'Giờ bắt đầu:' : 'Start:'}
                </span>
                <input
                  type="time"
                  className="input sb-time-input"
                  value={startTime}
                  onChange={(e) => {
                    setStartTime(e.target.value);
                    syncSchedule(selectedDays, e.target.value, endTime);
                  }}
                />
              </div>

              <div className="sb-time-arrow">
                <ArrowRight size={15} />
              </div>

              <div className="sb-time-field">
                <span className="sb-time-label">
                  {isVi ? 'Giờ kết thúc:' : 'End:'}
                </span>
                <input
                  type="time"
                  className="input sb-time-input"
                  value={endTime}
                  onChange={(e) => {
                    setEndTime(e.target.value);
                    syncSchedule(selectedDays, startTime, e.target.value);
                  }}
                />
              </div>
            </div>

            {isTimeOrderWarning && (
              <div className="sb-time-warning">
                <AlertCircle size={14} style={{ flexShrink: 0 }} />
                <span>{isVi ? 'Giờ kết thúc nên sau giờ bắt đầu' : 'End time should be after start time'}</span>
              </div>
            )}

            {/* Shift Presets Grid (2x2 on mobile, 4-column on desktop) */}
            <div className="sb-shifts-grid">
              {SHIFT_PRESETS.map(shift => {
                const isShiftActive = startTime === shift.startTime && endTime === shift.endTime;
                return (
                  <button
                    key={shift.id}
                    type="button"
                    onClick={() => handleApplyShiftPreset(shift)}
                    className={`sb-shift-card ${isShiftActive ? 'is-active' : ''}`}
                  >
                    <div className="sb-shift-head">
                      <span className="sb-shift-title">
                        {isVi ? shift.titleVi : shift.titleEn}
                      </span>
                      {isShiftActive && <Check size={13} strokeWidth={3} style={{ color: 'var(--eh-primary)' }} />}
                    </div>
                    <span className="sb-shift-hours">
                      {shift.startTime} - {shift.endTime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Formatted Summary Preview Box */}
          <div className="sb-summary">
            <div className="sb-summary-left">
              <div className="sb-summary-icon">
                <Check size={13} strokeWidth={3} />
              </div>
              <span className="sb-summary-label">
                {isVi ? 'Thời khóa biểu đã cấu hình:' : 'Configured Schedule Summary:'}
              </span>
            </div>

            <span className="sb-summary-value">
              {displaySummary}
            </span>
          </div>
        </>
      ) : (
        /* 5. Custom Free-text Mode */
        <div className="sb-section">
          <div className="sb-section-head">
            <label className="sb-section-label">
              {isVi ? 'Nhập nội dung thời khóa biểu tùy ý:' : 'Enter custom schedule string:'}
            </label>
            <span className="sb-header-sub">
              {isVi ? 'Ví dụ: T2 - T4 (18:00 - 20:00), Thứ 7 thực hành lab' : 'e.g. Mon - Wed (18:00 - 20:00)'}
            </span>
          </div>
          <input
            type="text"
            className="input"
            placeholder={isVi ? 'Nhập thời khóa biểu tự do...' : 'Enter custom schedule...'}
            value={customText}
            onChange={(e) => handleCustomTextChange(e.target.value)}
          />
          <p className="sb-custom-hint">
            {isVi
              ? 'Lưu ý: Chuỗi này sẽ được lưu trực tiếp vào mô tả lớp học và hiển thị cho học viên.'
              : 'Note: This string will be saved directly into class description and displayed to students.'}
          </p>
        </div>
      )}
    </div>
  );
};
