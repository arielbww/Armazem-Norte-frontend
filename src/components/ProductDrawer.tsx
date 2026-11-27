import { Star, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { useProduct } from "../hooks/queries";
import { aisleOf, formatPrice, formatRate, shelfCode } from "../format";
import { useAuth } from "../state/AuthContext";
import { useWishlist } from "../state/Wishlist";

interface ProductDrawerProps {
  productId: number;
  onClose: () => void;
}

export function ProductDrawer({ productId, onClose }: ProductDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { data: product, isError, error, refetch } = useProduct(productId);
  const { user, openAuth } = useAuth();
  const { savedIds, toggle, isBusy } = useWishlist();

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const saved = product ? savedIds.has(product.id) : false;
  const aisle = product ? aisleOf(product.category) : null;

  return (
    <dialog
      ref={ref}
      className="gaveta"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="gaveta-corpo">
        <div className="gaveta-topo">
          <span className="rotulo">Ficha do produto</span>
          <button type="button" className="icone-botao" onClick={() => ref.current?.close()} aria-label="Fechar detalhes">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {isError && !product && (
          <div className="gaveta-estado">
            <h2 id={titleId} className="gaveta-titulo">
              Produto indisponível
            </h2>
            <p>{error.message}</p>
            <button type="button" className="btn" onClick={() => void refetch()}>
              Tentar de novo
            </button>
          </div>
        )}

        {!product && !isError && (
          <div className="gaveta-estado" aria-busy="true">
            <h2 id={titleId} className="so-leitor">
              Carregando produto
            </h2>
            <div className="card-midia gaveta-painel esqueleto-bloco" />
            <div className="esqueleto-linha" />
            <div className="esqueleto-linha curta" />
          </div>
        )}

        {product && aisle && (
          <>
            <div className="card-midia gaveta-painel">
              <img src={product.image} alt={product.title} />
              <span className="card-codigo">{shelfCode(product)}</span>
            </div>
            <p className="gaveta-corredor">
              Corredor {aisle.number || "?"} · {aisle.label}
            </p>
            <h2 id={titleId} className="gaveta-titulo">
              {product.title}
            </h2>
            <p className="gaveta-nota">
              <Star size={17} aria-hidden="true" fill="currentColor" />
              {formatRate(product.rating.rate)} de 5 · {product.rating.count} avaliações
            </p>
            <span className="gaveta-preco">{formatPrice(product.price)}</span>
            <p className="gaveta-descricao">{product.description}</p>
            <dl className="gaveta-ficha">
              <div>
                <dt>Corredor</dt>
                <dd>{String(aisle.number || 0).padStart(2, "0")} · {aisle.label}</dd>
              </div>
              <div>
                <dt>Código da prateleira</dt>
                <dd>{shelfCode(product)}</dd>
              </div>
              <div>
                <dt>Avaliações</dt>
                <dd>{product.rating.count}</dd>
              </div>
            </dl>
            <button
              type="button"
              className={`btn gaveta-acao${saved ? "" : " btn-primario"}`}
              disabled={isBusy(product.id)}
              onClick={() => {
                if (!user) {
                  onClose();
                  openAuth("login");
                  return;
                }
                toggle(product);
              }}
            >
              {saved ? "Retirar da lista de desejos" : "Salvar na lista de desejos"}
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
