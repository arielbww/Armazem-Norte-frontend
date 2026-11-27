import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

export function useOpenProduct() {
  const [, setParams] = useSearchParams();
  return useCallback(
    (id: number) =>
      setParams((current) => {
        const next = new URLSearchParams(current);
        next.set("produto", String(id));
        return next;
      }),
    [setParams],
  );
}
