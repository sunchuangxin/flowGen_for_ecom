import type {
  AgentTaskInput,
  AgentTaskResult,
  ImageGenerationInput,
  ImageGenerationResult,
  ReasoningChunk,
  ReasoningInput,
  ReasoningResult,
  VideoGenerationInput,
  VideoGenerationResult,
  VisionInput,
  VisionResult,
} from "@/domain/types/model";

export interface ReasoningModel {
  generate(input: ReasoningInput): Promise<ReasoningResult>;
  runAgent?(input: AgentTaskInput): Promise<AgentTaskResult>;
  stream?(input: ReasoningInput): AsyncIterable<ReasoningChunk>;
}

export interface VisionModel {
  analyze(input: VisionInput): Promise<VisionResult>;
}

export interface ImageGenerationModel {
  generate(input: ImageGenerationInput): Promise<ImageGenerationResult>;
}

export interface VideoGenerationModel {
  generate(input: VideoGenerationInput): Promise<VideoGenerationResult>;
}

export interface ModelRegistry {
  reasoning(preset?: string): ReasoningModel;
  vision(preset?: string): VisionModel;
  image(preset?: string): ImageGenerationModel;
  video(preset?: string): VideoGenerationModel;
}
