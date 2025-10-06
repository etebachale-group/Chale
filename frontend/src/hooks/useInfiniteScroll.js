"use client";
import { useEffect, useRef } from 'react';

export default function useInfiniteScroll(onEnd) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) onEnd();
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [onEnd]);
  return ref;
}
