import type {
  ImageGenerationModel,
  ReasoningModel,
  VideoGenerationModel,
  VisionModel,
} from "@/domain/providers/interfaces";
import type {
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

export class MockReasoningProvider implements ReasoningModel, VisionModel {
  constructor(private readonly modelId: string) {}

  async generate(input: ReasoningInput): Promise<ReasoningResult> {
    return {
      modelId: this.modelId,
      text: `Mock reasoning response for: ${input.prompt}`,
    };
  }

  async *stream(input: ReasoningInput): AsyncIterable<ReasoningChunk> {
    const text = `Mock reasoning stream for: ${input.prompt}`;
    yield { type: "text-delta", text };
  }

  async analyze(input: VisionInput): Promise<VisionResult> {
    return {
      modelId: this.modelId,
      summary: `Mock vision analysis for ${input.imageUrls.length} images.`,
    };
  }
}

export class MockImageProvider implements ImageGenerationModel {
  constructor(private readonly modelId: string) {}

  async generate(_: ImageGenerationInput): Promise<ImageGenerationResult> {
    return {
      modelId: this.modelId,
      imageUrls: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
      ],
    };
  }
}

export class MockVideoProvider implements VideoGenerationModel {
  constructor(private readonly modelId: string) {}

  async generate(_: VideoGenerationInput): Promise<VideoGenerationResult> {
    return {
      modelId: this.modelId,
      videoUrls: [],
    };
  }
}
