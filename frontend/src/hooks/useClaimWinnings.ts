import { useState } from 'react';

export function useClaimWinnings() {
  const [pending, setPending] = useState(false);
  const claimWinnings = async () => {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPending(false);
  };
  return { claimWinnings, pending };
}
