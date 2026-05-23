import { MouseEvent, useCallback } from 'react';

type RippleTone = 'teal' | 'cream';

const toneMap: Record<RippleTone, string> = {
  teal: 'rgba(54, 186, 152, 0.25)',
  cream: 'rgba(241, 226, 209, 0.4)'
};

export function useRipple(tone: RippleTone = 'teal') {
  return useCallback((event: MouseEvent<HTMLElement>) => {
    const element = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;
    const rect = element.getBoundingClientRect();

    circle.style.cssText = `
      width:${diameter}px;
      height:${diameter}px;
      left:${event.clientX - rect.left - radius}px;
      top:${event.clientY - rect.top - radius}px;
      position:absolute;
      border-radius:50%;
      transform:scale(0);
      animation:rippleEffect .65s linear;
      pointer-events:none;
      background:${toneMap[tone]};
    `;

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  }, [tone]);
}
