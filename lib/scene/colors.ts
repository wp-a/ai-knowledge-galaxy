const palette = [
  "#28d6ff",
  "#3d7cff",
  "#7a4dff",
  "#b45cff",
  "#ff3ecf",
  "#5ef0ff",
  "#9fc7ff",
  "#d7e7ff",
  "#499bff",
  "#ec7cff",
  "#66a6ff",
  "#15e6c8",
  "#c38cff",
  "#42f2ff",
  "#ff78d8",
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
