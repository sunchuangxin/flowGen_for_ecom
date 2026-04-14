export interface AssetRef {
  id: string;
  label: string;
  url: string;
}

export interface PlanningResult {
  summary: string;
}

export interface CopyPlanResult {
  title: string;
  bullets: string[];
}

export interface ImageResult {
  title: string;
  imageUrl: string;
}

export interface SummaryResult {
  text: string;
}

export interface WorkflowState {
  projectId: string;
  runId: string;
  userPrompt: string;
  assets: AssetRef[];
  planning?: PlanningResult;
  copyPlans?: CopyPlanResult[];
  imageResults?: ImageResult[];
  summary?: SummaryResult;
  status: "idle" | "running" | "completed" | "failed";
}
