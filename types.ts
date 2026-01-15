
export interface AnalysisResult {
  personality: {
    traits: string[];
    description: string;
    strengths: string[];
    weaknesses: string[];
  };
  destiny: {
    career: string;
    wealth: string;
    health: string;
    overview: string;
  };
  past: {
    summary: string;
    keyMilestones: string[];
  };
  romance: {
    compatibility: string;
    relationshipStyle: string;
    advice: string;
  };
  facialFeatures: {
    eyes: string;
    nose: string;
    mouth: string;
    forehead: string;
    jaw: string;
  };
}

export enum AppState {
  HOME = 'HOME',
  CAPTURE = 'CAPTURE',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT'
}
