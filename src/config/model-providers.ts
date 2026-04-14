import rawConfig from "../../model-providers.json";

export type ModelCapability = "reasoning" | "vision" | "image" | "video";

export type ProviderKind = "langchain-openai" | "mock";

export interface ProviderConfig {
  id: string;
  label: string;
  kind: ProviderKind;
  capability: ModelCapability[];
  baseUrl?: string;
  apiKeyEnv?: string;
  baseUrlEnv?: string;
  modelEnv?: string;
  model: string;
  enabled: boolean;
  timeoutMs?: number;
}

export interface PresetBinding {
  reasoning?: string;
  vision?: string;
  image?: string;
  video?: string;
}

export interface ModelConfigFile {
  providers: ProviderConfig[];
  presets: Record<string, PresetBinding>;
}

export const modelConfig = rawConfig as ModelConfigFile;
