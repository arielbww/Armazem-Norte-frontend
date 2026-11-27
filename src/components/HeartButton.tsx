import { Heart, Trash2 } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "../state/Wishlist";
import type { Product } from "../types";

interface HeartButtonProps {
  product: Pick<Product, "id" | "title">;
  variant?: "coracao" | "lista";
}

export function HeartButton({ product, variant = "coracao" }: HeartButtonProps) {
  const { savedIds, toggle, remove, isBusy } = useWishlist();
  const [stamp, setStamp] = useState(false);
  const saved = savedIds.has(product.id);
  const busy = isBusy(product.id);

  if (variant === "lista") {
    return (
      <button
        type="button"
        className="acao-painel"
        onClick={() => remove(product.id, product.title)}
        disabled={busy}
        aria-label={`Retirar ${product.title} da lista de desejos`}
      >
        <Trash2 size={19} aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`acao-painel${stamp ? " carimbo" : ""}`}
      aria-pressed={saved}
      disabled={busy}
      aria-label={`Lista de desejos: ${product.title}`}
      onClick={() => {
        if (!saved) setStamp(true);
        toggle(product);
      }}
      onAnimationEnd={() => setStamp(false)}
    >
      <Heart size={19} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
