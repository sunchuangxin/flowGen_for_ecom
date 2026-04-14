import { NextResponse } from "next/server";
import { modelRegistry } from "@/infrastructure/ai/registry/model-registry";

export async function POST(request: Request) {
  const body = (await request.json()) as { prompt?: string };
  const prompt = body.prompt?.trim();

  if (!prompt) {
    return NextResponse.json({ error: "Prompt is required." }, { status: 400 });
  }

  const planner = modelRegistry.reasoning("planner");
  const result = await planner.generate({
    prompt,
    systemPrompt: "You are FlowGen Copilot. Help users plan ecommerce creative workflows.",
  });

  return NextResponse.json(result);
}
