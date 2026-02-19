import { runAction } from "../routes/integrations.js";

export async function runWorkflow(workflow, user) {
  let output = {};
  for (const node of workflow.nodes) {
    if (node.data.label === "AI Step") {
      output[node.id] = "AI-generated content placeholder";
    }
    if (node.data.label === "Action") {
      await runAction(node, output[node.id], user);
    }
  }
  return output;
}
  try {
    if (step.action === 'ai-generate') {
      return await generateCompletion(step.input.prompt);
    }
    return { status: 'tested', action: step.action };
  } catch (err) {
    console.error('Error testing step:', err);
    throw err;
  }
};

export default { runAutomation, testAutomationStep };
