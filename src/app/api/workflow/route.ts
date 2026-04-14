import { NextResponse } from "next/server";
import { runWorkflow } from "@/application/orchestrators/workflow-orchestrator";
import { workflowRequestSchema } from "@/lib/schemas/workflow";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = workflowRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const result = await runWorkflow(parsed.data.prompt);

  return NextResponse.json({
    planning: result.planning,
    nodes: result.nodes,
    status: "running",
  });
}
