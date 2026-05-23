import Modal from '../ui/Modal';

export default function AgentReasoningModal({
  open,
  onClose,
  reasoning,
  factors = [],
  risks = []
}: {
  open: boolean;
  onClose: () => void;
  reasoning: string;
  factors?: string[];
  risks?: string[];
}) {
  return (
    <Modal open={open} onClose={onClose} title="Agent Reasoning">
      <p className="text-cream-dim">{reasoning}</p>
      <h4 className="mt-4 text-sm font-semibold text-teal">Key Factors</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-cream-dim">{factors.map((f) => <li key={f}>{f}</li>)}</ul>
      <h4 className="mt-4 text-sm font-semibold text-amber">Risks</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-cream-dim">{risks.map((r) => <li key={r}>{r}</li>)}</ul>
    </Modal>
  );
}
