export interface MessageLike {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface ReasoningInput {
  prompt: string;
  systemPrompt?: string;
  messages?: MessageLike[];
  metadata?: Record<string, string>;
}

export interface ReasoningChunk {
  type: "text-delta";
  text: string;
}

export interface ReasoningResult {
  text: string;
  modelId: string;
}

export interface AgentTaskInput {
  goal: string;
  context?: string;
}

export interface AgentTaskResult {
  text: string;
  modelId: string;
}

export interface VisionInput {
  prompt: string;
  imageUrls: string[];
}

export interface VisionResult {
  summary: string;
  modelId: string;
}

export interface ImageGenerationInput {
  prompt: string;
  referenceImageUrls?: string[];
}

export interface ImageGenerationResult {
  imageUrls: string[];
  modelId: string;
}

export interface VideoGenerationInput {
  prompt: string;
  imageUrls?: string[];
}

export interface VideoGenerationResult {
  videoUrls: string[];
  modelId: string;
}
