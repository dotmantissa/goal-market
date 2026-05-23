import Button from '../ui/Button';

export default function ClaimButton({ onClick, disabled = false }: { onClick?: () => void; disabled?: boolean }) {
  return <Button variant="primary" className="text-sm" onClick={onClick} disabled={disabled}>Claim Winnings</Button>;
}
