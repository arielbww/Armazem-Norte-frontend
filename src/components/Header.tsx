import { Heart, Search } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AISLE_NAV } from "../format";
import { useWishlist } from "../state/Wishlist";
import { UserMenu } from "./UserMenu";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { savedIds } = useWishlist();
  const onCatalog = location.pathname === "/";
  const query = onCatalog ? (params.get("q") ?? "") : "";
  const activeAisle = onCatalog ? params.get("corredor") : null;

  function search(value: string) {
    const next = new URLSearchParams(onCatalog ? params : undefined);
    if (value) next.set("q", value);
    else next.delete("q");
    navigate({ pathname: "/", search: next.toString() }, { replace: onCatalog });
  }

  return (
    <div className="topo-fixo">
      <div className="faixa">
        <div className="faixa-inner container">
          <span>
            <strong>Armazém Norte</strong> / curadoria de corredores
          </span>
          <span className="faixa-direita">Quatro corredores · sua lista, seu jeito</span>
        </div>
      </div>

      <header className="topo">
        <Link className="marca" to="/" aria-label="Armazém Norte, página inicial">
          <span className="marca-selo" aria-hidden="true">
            N
          </span>
          <span className="marca-texto">
            <span className="marca-nome">ARMAZÉM NORTE</span>
            <span className="marca-apoio">EST. 2026 · NORTE</span>
          </span>
        </Link>

        <nav className="nav-principal" aria-label="Navegação principal">
          {AISLE_NAV.map((aisle) => (
            <Link
              key={aisle.key}
              className={`nav-link${activeAisle === aisle.key ? " ativo" : ""}`}
              to={`/?corredor=${encodeURIComponent(aisle.key)}`}
            >
              {aisle.label}
            </Link>
          ))}
        </nav>

        <div className="acoes">
          <form className="busca" role="search" onSubmit={(event) => event.preventDefault()}>
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => search(event.target.value)}
              placeholder="Buscar produto"
              aria-label="Buscar por produto"
            />
          </form>

          <UserMenu />

          <NavLink
            className={({ isActive }) => `acao-link${isActive ? " ativo" : ""}`}
            to="/lista"
            aria-label={`Lista de desejos${savedIds.size ? `, ${savedIds.size} itens` : ""}`}
          >
            <Heart size={20} aria-hidden="true" />
            {savedIds.size > 0 && (
              <span className="contagem" aria-hidden="true">
                {savedIds.size}
              </span>
            )}
          </NavLink>
        </div>
      </header>
    </div>
  );
}
