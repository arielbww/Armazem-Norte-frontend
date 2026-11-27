import { ArrowUpRight, Star } from "lucide-react";
import { aisleOf, formatPrice, formatRate, shelfCode } from "../format";
import type { Product } from "../types";
import { HeartButton } from "./HeartButton";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
  variant?: "coracao" | "lista";
  onOpen: (id: number) => void;
}

export function ProductCard({ product, featured = false, variant = "coracao", onOpen }: ProductCardProps) {
  return (
    <article className={`card${featured ? " destaque" : ""}`}>
      <button type="button" className="card-abrir" onClick={() => onOpen(product.id)}>
        <span className="card-midia">
          <img src={product.image} alt="" loading="lazy" />
          <span className="card-codigo">{shelfCode(product)}</span>
          {featured && <span className="card-selo">Em destaque</span>}
          <span className="card-ver">
            Ver detalhes <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </span>
        <span className="card-info">
          <span className="card-categoria">{aisleOf(product.category).label}</span>
          <span className="card-titulo">{product.title}</span>
          <span className="card-rating">
            <Star size={13} aria-hidden="true" fill="currentColor" />
            {formatRate(product.rating.rate)} <span>({product.rating.count})</span>
          </span>
        </span>
      </button>
      <span className="card-preco">{formatPrice(product.price)}</span>
      <HeartButton product={product} variant={variant} />
    </article>
  );
}
