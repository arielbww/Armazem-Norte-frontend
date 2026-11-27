import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { aisleOf, formatPrice, shelfCode } from "../format";
import type { Product } from "../types";

interface HeroProps {
  products: Product[];
  loading: boolean;
  onOpen: (id: number) => void;
}

export function Hero({ products, loading, onOpen }: HeroProps) {
  const highlights = products.slice(0, 3);
  const featured = highlights[0];

  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-copy">
        <span className="rotulo">Edição 001 · Armazém Norte</span>
        <h1 className="hero-titulo" id="hero-titulo">
          Tudo no seu <em>lugar.</em>
        </h1>
        <p className="hero-texto">
          Roupas, joias e eletrônicos organizados em corredores bem sinalizados. Escolha o que importa, guarde na sua
          lista e volte quando quiser.
        </p>
        <div className="hero-acoes">
          <a className="btn btn-primario" href="#corredores">
            Explorar corredores <ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href="#como-funciona">
            Como funciona
          </a>
        </div>
        <div className="hero-metas">
          <div className="hero-meta">
            <strong>04</strong>
            <span>Corredores</span>
          </div>
          <div className="hero-meta">
            <strong>{loading ? "—" : products.length}</strong>
            <span>Peças no catálogo</span>
          </div>
          <div className="hero-meta">
            <strong>01</strong>
            <span>Lista por cliente</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <span className="hero-marca" aria-hidden="true">
          N
        </span>
        <div className="hero-colagem">
          {highlights.length === 0 &&
            [0, 1, 2].map((index) => (
              <div key={index} className={`colagem-item colagem-${index} esqueleto-bloco`} aria-hidden="true" />
            ))}

          {highlights.map((product, index) => (
            <button
              key={product.id}
              type="button"
              className={`colagem-item colagem-${index}`}
              onClick={() => onOpen(product.id)}
              aria-label={`Ver detalhes de ${product.title}`}
            >
              <img src={product.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
              <span className="colagem-codigo">{shelfCode(product)}</span>
            </button>
          ))}
        </div>

        {featured ? (
          <button type="button" className="hero-etiqueta" onClick={() => onOpen(featured.id)}>
            Em destaque
            <strong>{formatPrice(featured.price)}</strong>
            <span>Corredor {aisleOf(featured.category).number || "?"}</span>
          </button>
        ) : (
          <span className="hero-etiqueta">
            Seleção da casa
            <strong>Armazém Norte</strong>
          </span>
        )}
      </div>
    </section>
  );
}
