function mcpCliCommand(verb, name) {
  const arg = /^[\w.@:/-]+$/.test(name) ? name : `"${name.replace(/(["\\$`])/g, "\\$1")}"`;
  return `claude mcp ${verb} ${arg}`;
}
function mcpDotState(projectDisabled, live) {
  if (projectDisabled) return "off";
  if (!live) return "neutral";
  if (live === "pending") return "connecting";
  if (live === "disabled") return "off";
  return live;
}
export {
  mcpDotState as a,
  mcpCliCommand as m
};
