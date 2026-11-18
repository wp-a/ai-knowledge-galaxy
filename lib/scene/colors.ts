const palette = [
  "#7fb8ff",
  "#5d87d7",
  "#6d77c8",
  "#8d94f0",
  "#8798d3",
  "#4ea5db",
  "#9fb5f3",
  "#aec8ff",
  "#6e9fe9",
  "#9d8ef4",
  "#8bbcff",
  "#90d7ff",
  "#93a8ee",
  "#81b2ff",
  "#c0c8ff",
];

export function colorForCluster(cluster: string) {
  let hash = 0;
  for (const char of cluster) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }
  return palette[hash % palette.length];
}

export function difficultyLabel(value: string) {
  return value[0]?.toUpperCase() + value.slice(1);
}
