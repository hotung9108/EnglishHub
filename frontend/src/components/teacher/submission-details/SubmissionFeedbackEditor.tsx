import React from 'react';
import { BookOpen, Edit3, Eye, HelpCircle, Sparkles } from 'lucide-react';
import { MarkdownView } from '../../common';

export interface SubmissionFeedbackEditorProps {
  title: string;
  placeholder: string;
  isVi: boolean;
  rows?: number;
  feedbackText: string;
  feedbackTab: 'edit' | 'preview';
  showFeedbackGuide: boolean;
  onFeedbackChange: (val: string) => void;
  onFeedbackTabChange: (tab: 'edit' | 'preview') => void;
  onToggleGuide: () => void;
  onInsertTemplate: () => void;
}

export const SubmissionFeedbackEditor: React.FC<SubmissionFeedbackEditorProps> = ({
  title,
  placeholder,
  isVi,
  rows = 6,
  feedbackText,
  feedbackTab,
  showFeedbackGuide,
  onFeedbackChange,
  onFeedbackTabChange,
  onToggleGuide,
  onInsertTemplate,
}) => {
  return (
    <div className="tsd-feedback-wrap">
      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
        <label className="tsd-card-label m-0">{title}</label>
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            className={`tsd-feedback-guide-toggle-btn ${showFeedbackGuide ? 'active' : ''}`}
            onClick={onToggleGuide}
            title={isVi ? 'Xem cấu trúc nhận xét gợi ý' : 'Toggle feedback guidelines'}
          >
            <HelpCircle size={13} />
            <span>{isVi ? 'Hướng dẫn nhận xét' : 'Guide'}</span>
          </button>
          <button
            type="button"
            className="tsd-feedback-insert-template-btn"
            onClick={onInsertTemplate}
            title={isVi ? 'Chèn mẫu cấu trúc nhận xét chuẩn' : 'Insert feedback template'}
          >
            <Sparkles size={13} />
            <span>{isVi ? 'Chèn mẫu' : 'Template'}</span>
          </button>
          <div className="tsd-feedback-tab-bar">
            <button
              type="button"
              className={`tsd-feedback-tab-btn ${feedbackTab === 'edit' ? 'active' : ''}`}
              onClick={() => onFeedbackTabChange('edit')}
            >
              <Edit3 size={13} />
              <span>{isVi ? 'Soạn thảo' : 'Edit'}</span>
            </button>
            <button
              type="button"
              className={`tsd-feedback-tab-btn ${feedbackTab === 'preview' ? 'active' : ''}`}
              onClick={() => onFeedbackTabChange('preview')}
            >
              <Eye size={13} />
              <span>{isVi ? 'Xem trước (MD)' : 'Preview (MD)'}</span>
            </button>
          </div>
        </div>
      </div>

      {showFeedbackGuide && (
        <div className="tsd-feedback-guide-panel">
          <div className="tsd-feedback-guide-title">
            <BookOpen size={14} className="text-primary" />
            <strong>{isVi ? 'Cấu trúc nhận xét chuẩn sư phạm gợi ý:' : 'Recommended Pedagogical Structure:'}</strong>
          </div>
          <div className="tsd-feedback-guide-grid">
            <div className="tsd-feedback-guide-card">
              <span className="tsd-feedback-guide-num">1</span>
              <div>
                <strong>{isVi ? 'Khen ngợi & Điểm mạnh:' : 'Strengths:'}</strong>
                <p>{isVi ? 'Ghi nhận nỗ lực, phát âm rõ ràng, từ vựng phong phú hoặc ý tưởng sáng tạo.' : 'Highlight effort, clear pronunciation, rich vocabulary, or good ideas.'}</p>
              </div>
            </div>
            <div className="tsd-feedback-guide-card">
              <span className="tsd-feedback-guide-num">2</span>
              <div>
                <strong>{isVi ? 'Điểm cần khắc phục:' : 'Areas for Improvement:'}</strong>
                <p>{isVi ? 'Chỉ rõ các lỗi ngữ pháp, phát âm (dựa trên transcript và chú thích AI).' : 'Specify grammar, pronunciation issues based on transcript & annotations.'}</p>
              </div>
            </div>
            <div className="tsd-feedback-guide-card">
              <span className="tsd-feedback-guide-num">3</span>
              <div>
                <strong>{isVi ? 'Đề xuất luyện tập:' : 'Actionable Advice:'}</strong>
                <p>{isVi ? 'Đưa ra bài tập, tài liệu hoặc phương pháp cụ thể để học viên tiến bộ.' : 'Provide actionable tips, materials, or exercises for next time.'}</p>
              </div>
            </div>
          </div>
          <div className="tsd-feedback-guide-footer">
            <span className="text-xs text-muted">
              {isVi ? 'Hỗ trợ Markdown: **in đậm**, *in nghiêng*, - danh sách, > trích dẫn.' : 'Markdown supported: **bold**, *italic*, - list, > quote.'}
            </span>
            <button
              type="button"
              className="tsd-guide-apply-btn"
              onClick={onInsertTemplate}
            >
              {isVi ? 'Áp dụng mẫu ngay' : 'Apply template now'}
            </button>
          </div>
        </div>
      )}

      {feedbackTab === 'edit' ? (
        <textarea
          className="tsd-feedback-textarea"
          placeholder={placeholder}
          rows={rows}
          value={feedbackText}
          onChange={(e) => onFeedbackChange(e.target.value)}
        />
      ) : (
        <div className="tsd-feedback-preview-box">
          <MarkdownView
            content={feedbackText}
            fallbackText={isVi ? 'Chưa có nhận xét để xem trước. Hãy nhập nội dung ở tab "Soạn thảo".' : 'No feedback content to preview.'}
          />
        </div>
      )}
    </div>
  );
};
