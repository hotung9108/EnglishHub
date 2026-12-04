import type { AssignmentSummary } from '../api/services/assignment.service';
import type { ClassMember } from '../api/services/class.service';
import type { SubmissionListItem } from '../api/services/submission.service';

export type ClassSkill = 'reading' | 'listening' | 'speaking' | 'writing';

export interface GradebookData {
  members: ClassMember[];
  rawAssignments: AssignmentSummary[];
  submissions: SubmissionListItem[] | null;
  loadedAt: number;
}

export const normalizeSkillName = (s: string): ClassSkill => {
  const lower = s.toLowerCase();
  if (lower.includes('speak') || lower.includes('nói') || lower.includes('recording') || lower.includes('part 1') || lower.includes('part 2')) return 'speaking';
  if (lower.includes('read') || lower.includes('đọc') || lower.includes('passage') || lower.includes('quiz')) return 'reading';
  if (lower.includes('listen') || lower.includes('nghe') || lower.includes('audio')) return 'listening';
  return 'writing';
};

export const detectAllSkills = (a: AssignmentSummary, subs: SubmissionListItem[]): ClassSkill[] => {
  const skillsSet = new Set<ClassSkill>();
  if (Array.isArray(a.skills) && a.skills.length > 0) {
    for (const sk of a.skills) {
      skillsSet.add(normalizeSkillName(sk));
    }
  }
  for (const sub of subs) {
    for (const mod of sub.modules || []) {
      if (mod.skill) {
        skillsSet.add(normalizeSkillName(mod.skill));
      }
    }
  }
  if (skillsSet.size === 0) {
    skillsSet.add(normalizeSkillName(a.title));
  }
  return Array.from(skillsSet);
};
