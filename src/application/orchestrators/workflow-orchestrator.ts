import { Annotation, StateGraph } from "@langchain/langgraph";
import type { WorkflowState } from "@/domain/workflow/state";
import { modelRegistry } from "@/infrastructure/ai/registry/model-registry";
import { demoWorkflowNodes } from "@/lib/constants/demo";

const WorkflowStateAnnotation = Annotation.Root({
  projectId: Annotation<string>,
  runId: Annotation<string>,
  userPrompt: Annotation<string>,
  assets: Annotation<WorkflowState["assets"]>,
  planning: Annotation<WorkflowState["planning"] | undefined>,
  copyPlans: Annotation<WorkflowState["copyPlans"] | undefined>,
  imageResults: Annotation<WorkflowState["imageResults"] | undefined>,
  summary: Annotation<WorkflowState["summary"] | undefined>,
  status: Annotation<WorkflowState["status"]>,
});

const workflowDefinition = new StateGraph(WorkflowStateAnnotation);

export async function runWorkflow(prompt: string) {
  const planner = modelRegistry.reasoning("planner");
  const planning = await planner.generate({
    prompt,
    systemPrompt: "You are an ecommerce AI planner.",
  });

  return {
    graph: workflowDefinition,
    planning,
    nodes: demoWorkflowNodes,
  };
}
