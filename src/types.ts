export interface Indicator {
  id: number;
  domainId: number;
  text: string;
  bukti1: string;
  bukti2: string;
  bukti3: string;
}

export interface Domain {
  id: number;
  name: string;
  description: string;
  shortName: string;
  color: string;
}

export interface MockFile {
  name: string;
  size: number;
  uploadedAt: string;
}

export interface IndicatorAssessment {
  level1Met: boolean;
  level2Met: boolean;
  level3Met: boolean;
  notes: string;
  files: MockFile[];
}

export interface AssessmentState {
  [indicatorId: number]: IndicatorAssessment;
}

export interface Auditor {
  name: string;
  role: string;
  nip: string;
  roleDescription: string;
  email: string;
}

export interface TimelineStep {
  day: number;
  task: string;
  date: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
}
