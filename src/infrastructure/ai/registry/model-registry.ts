import { modelConfig, type ModelCapability, type ProviderConfig } from "@/config/model-providers";
import type {
  ImageGenerationModel,
  ModelRegistry,
  ReasoningModel,
  VideoGenerationModel,
  VisionModel,
} from "@/domain/providers/interfaces";
import { LangChainOpenAIProvider } from "@/infrastructure/ai/providers/langchain-openai-provider";
import { MockImageProvider, MockReasoningProvider, MockVideoProvider } from "@/infrastructure/ai/providers/mock-provider";

function findProvider(capability: ModelCapability, preset = "default"): ProviderConfig {
  const presetBinding = modelConfig.presets[preset] ?? modelConfig.presets.default;
  const providerId =
    capability === "reasoning"
      ? presetBinding.reasoning
      : capability === "vision"
        ? presetBinding.vision
        : capability === "image"
          ? presetBinding.image
          : presetBinding.video;

  if (!providerId) {
    throw new Error(`No provider configured for ${capability} in preset ${preset}.`);
  }

  const provider = modelConfig.providers.find((item) => item.id === providerId && item.enabled);
  if (!provider) {
    throw new Error(`Provider ${providerId} is not enabled.`);
  }

  return provider;
}

function resolveApiKey(provider: ProviderConfig) {
  if (!provider.apiKeyEnv) return undefined;
  return process.env[provider.apiKeyEnv];
}

function resolveBaseUrl(provider: ProviderConfig) {
  if (provider.baseUrlEnv && process.env[provider.baseUrlEnv]) {
    return process.env[provider.baseUrlEnv];
  }

  return provider.baseUrl;
}

function resolveModel(provider: ProviderConfig) {
  if (provider.modelEnv && process.env[provider.modelEnv]) {
    return process.env[provider.modelEnv] as string;
  }

  return provider.model;
}

function createReasoningProvider(provider: ProviderConfig): ReasoningModel {
  if (provider.kind === "mock") {
    return new MockReasoningProvider(provider.model);
  }

  return new LangChainOpenAIProvider({
    modelId: resolveModel(provider),
    baseUrl: resolveBaseUrl(provider),
    apiKey: resolveApiKey(provider),
    timeout: provider.timeoutMs,
  });
}

function createVisionProvider(provider: ProviderConfig): VisionModel {
  if (provider.kind === "mock") {
    return new MockReasoningProvider(provider.model);
  }

  return new LangChainOpenAIProvider({
    modelId: resolveModel(provider),
    baseUrl: resolveBaseUrl(provider),
    apiKey: resolveApiKey(provider),
    timeout: provider.timeoutMs,
  });
}

function createImageProvider(provider: ProviderConfig): ImageGenerationModel {
  return new MockImageProvider(provider.model);
}

function createVideoProvider(provider: ProviderConfig): VideoGenerationModel {
  return new MockVideoProvider(provider.model);
}

export class ConfigDrivenModelRegistry implements ModelRegistry {
  reasoning(preset?: string): ReasoningModel {
    return createReasoningProvider(findProvider("reasoning", preset));
  }

  vision(preset?: string): VisionModel {
    return createVisionProvider(findProvider("vision", preset));
  }

  image(preset?: string): ImageGenerationModel {
    return createImageProvider(findProvider("image", preset));
  }

  video(preset?: string): VideoGenerationModel {
    return createVideoProvider(findProvider("video", preset));
  }
}

export const modelRegistry = new ConfigDrivenModelRegistry();
