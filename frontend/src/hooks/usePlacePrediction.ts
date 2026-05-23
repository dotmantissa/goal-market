import { useState } from 'react';

export function usePlacePrediction() {
  const [pending, setPending] = useState(false);
  const placePrediction = async () => {
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setPending(false);
  };
  return { placePrediction, pending };
}
