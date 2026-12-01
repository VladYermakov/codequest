export type ChallengeValue = string | number | boolean | Array<string | number>;

export interface ChallengeVariant {
  inputs: Record<string, ChallengeValue>;
  expected: string;
}

export interface PythonChallenge {
  title: string;
  summary: string;
  task: string;
  starter: string;
  expected: string;
  variants?: ChallengeVariant[];
  group?: string;
  taskHtml?: string;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
}

export interface StudentProgress {
  username: string;
  completed_ids: number[];
  completed_count: number;
  score: number;
}
