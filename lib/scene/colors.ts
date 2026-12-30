const clusterColors: Record<string, string> = {
  "AI Foundations": "#7cc4ff",
  "Math for ML": "#63a4ff",
  "Python and PyTorch": "#ff9e64",
  "Deep Learning": "#8b9dff",
  "Transformer and LLM Basics": "#a78bfa",
  "Prompt Engineering": "#f59e8b",
  "Embeddings and Vector Search": "#4fd1c5",
  RAG: "#38bdf8",
  "AI Agents": "#60e6b8",
  "Fine-tuning and Alignment": "#c084fc",
  "Reinforcement Learning": "#f472b6",
  "LLM Inference and Serving": "#fbbf24",
  Evaluation: "#93c5fd",
  "MLOps and AI Systems": "#5eead4",
  "Multimodal AI": "#e879f9",
  "Safety and Security": "#fb7185",
  "Research Reading": "#cbd5f5",
};

const fallbackPalette = Object.values(clusterColors);

export function colorForCluster(cluster: string) {
  const mapped = clusterColors[cluster];
  if (mapped) {
    return mapped;
  }

  let hash = 0;
  for (const char of cluster) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return fallbackPalette[hash % fallbackPalette.length];
}

export function difficultyLabel(value: string) {
  return value[0]?.toUpperCase() + value.slice(1);
}
