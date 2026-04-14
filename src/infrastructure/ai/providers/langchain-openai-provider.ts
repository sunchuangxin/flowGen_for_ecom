import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";
import type { ReasoningModel, VisionModel } from "@/domain/providers/interfaces";
import type {
  AgentTaskInput,
  AgentTaskResult,
  ReasoningChunk,
  ReasoningInput,
  ReasoningResult,
  VisionInput,
  VisionResult,
} from "@/domain/types/model";

export class LangChainOpenAIProvider implements ReasoningModel, VisionModel {
  private readonly client: ChatOpenAI;

  constructor(
    private readonly options: {
      modelId: string;
      baseUrl?: string;
      apiKey?: string;
      timeout?: number;
    },
  ) {
    this.client = new ChatOpenAI({
      model: options.modelId,
      configuration: {
        baseURL: options.baseUrl,
        apiKey: options.apiKey,
      },
      timeout: options.timeout,
    });
  }

  async generate(input: ReasoningInput): Promise<ReasoningResult> {
    const messages = [
      ...(input.systemPrompt ? [new SystemMessage(input.systemPrompt)] : []),
      new HumanMessage(input.prompt),
    ];
    const result = await this.client.invoke(messages);

    return {
      text: typeof result.content === "string" ? result.content : JSON.stringify(result.content),
      modelId: this.options.modelId,
    };
  }

  async runAgent(input: AgentTaskInput): Promise<AgentTaskResult> {
    const result = await this.generate({
      systemPrompt: "You are an agent that plans and executes ecommerce creative tasks.",
      prompt: `${input.goal}\n\nContext:\n${input.context ?? "N/A"}`,
    });

    return result;
  }

  async *stream(input: ReasoningInput): AsyncIterable<ReasoningChunk> {
    const stream = await this.client.stream([
      ...(input.systemPrompt ? [new SystemMessage(input.systemPrompt)] : []),
      new HumanMessage(input.prompt),
    ]);

    for await (const chunk of stream) {
      const text = typeof chunk.content === "string" ? chunk.content : "";
      if (text) {
        yield { type: "text-delta", text };
      }
    }
  }

  async analyze(input: VisionInput): Promise<VisionResult> {
    const result = await this.generate({
      prompt: `${input.prompt}\n\nImage URLs:\n${input.imageUrls.join("\n")}`,
    });

    return {
      summary: result.text,
      modelId: result.modelId,
    };
  }
}
