import { Link } from "react-router-dom";
import { EmptyShelf } from "../components/EmptyShelf";
import { HeartButton } from "../components/HeartButton";
import { ProductCard } from "../components/ProductCard";
import { SkeletonGrid } from "../components/Skeletons";
import { StatePanel } from "../components/StatePanel";
import { useOpenProduct } from "../hooks/useDrawer";
import { useAuth } from "../state/AuthContext";
import { useWishlist } from "../state/Wishlist";

export function Wishlist() {
  const { user, openAuth } = useAuth();
  const { favorites, isLoading, isError, error, refetch } = useWishlist();
  const openProduct = useOpenProduct();

  if (!user) {
    return (
      <main className="pagina">
        <div className="pagina-cabecalho">
          <span className="rotulo">02 / Sua seleção</span>
          <h1 className="titulo-pagina">Lista de desejos</h1>
        </div>
        <StatePanel title="Entre para guardar seus favoritos" illustration={<EmptyShelf />}>
          <p>Entre na sua conta ou crie a sua para montar uma lista que fica esperando por você.</p>
          <div className="estado-acoes">
            <button type="button" className="btn btn-primario" onClick={() => openAuth("login")}>
              Entrar
            </button>
            <button type="button" className="btn" onClick={() => openAuth("register")}>
              Criar conta
            </button>
          </div>
        </StatePanel>
      </main>
    );
  }

  return (
    <main>
      <div className="pagina">
        <div className="pagina-cabecalho">
          <span className="rotulo">02 / Sua seleção</span>
          <h1 className="titulo-pagina">Minha lista de desejos</h1>
          {favorites.length > 0 && (
            <p className="resultado">
              {favorites.length} {favorites.length === 1 ? "produto guardado" : "produtos guardados"}
            </p>
          )}
        </div>
      </div>

      {isLoading && <SkeletonGrid count={4} />}

      {isError && (
        <div className="pagina">
          <StatePanel tone="erro" title="Não foi possível carregar a lista">
            <p>{error?.message}</p>
            <button type="button" className="btn btn-primario" onClick={refetch}>
              Tentar de novo
            </button>
          </StatePanel>
        </div>
      )}

      {!isLoading && !isError && favorites.length === 0 && (
        <div className="pagina">
          <StatePanel title="A prateleira está vazia" illustration={<EmptyShelf />}>
            <p>Toque no coração de um produto para guardá-lo aqui.</p>
            <Link className="btn btn-primario" to="/">
              Ver os corredores
            </Link>
          </StatePanel>
        </div>
      )}

      {!isLoading && !isError && favorites.length > 0 && (
        <div className="grade">
          {favorites.map((favorite) =>
            favorite.product ? (
              <ProductCard key={favorite.id} product={favorite.product} variant="lista" onOpen={openProduct} />
            ) : (
              <article key={favorite.id} className="card card-indisponivel">
                <div className="card-midia">
                  <span className="card-codigo">#{favorite.product_id}</span>
                </div>
                <p className="card-titulo">Produto indisponível no momento</p>
                <p className="campo-dica">Não conseguimos carregar os dados deste item agora.</p>
                <HeartButton product={{ id: favorite.product_id, title: `Produto ${favorite.product_id}` }} variant="lista" />
              </article>
            ),
          )}
        </div>
      )}
    </main>
  );
}
