import { useState } from "react";
import AgentRelay from "./relay/AgentRelay";

const AGENTS = [
  { id: "scout", name: "Scout", task: "Research", color: "#46bfa6", does: "reads and gathers what the job needs." },
  { id: "studio", name: "Studio", task: "Design", color: "#2f80d8", does: "shapes it into screens, words and visuals." },
  { id: "forge", name: "Forge", task: "Engineering", color: "#fc995c", does: "builds it and wires it into your tools." },
];

/** An example of a workflow: one job handed between agents. */
export default function RelayDemo() {
  const [id, setId] = useState(AGENTS[0].id);
  const agent = AGENTS.find((a) => a.id === id) ?? AGENTS[0];

  return (
    <div className="relay-demo">
      <small>Example workflow. Pick an agent to hand the job over.</small>
      <AgentRelay agents={AGENTS} onChange={(next) => setId(String(next))} width={356} spacing={12} duration={720} showTasks colored disabled={false} />
      <p role="status"><strong>{agent.name}</strong> {agent.does}</p>
    </div>
  );
}
