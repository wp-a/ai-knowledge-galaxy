import { edges } from "../content/ai-knowledge.edges";
import { nodes } from "../content/ai-knowledge.nodes";
import { validateKnowledgeGraph } from "../lib/graph/schema";

validateKnowledgeGraph(nodes, edges);
console.log(`Validated ${nodes.length} nodes and ${edges.length} edges.`);
