import { Link, Outlet, useSearchParams } from "react-router-dom";
import { AuthDialog } from "./AuthDialog";
import { Header } from "./Header";
import { ProductDrawer } from "./ProductDrawer";

export function Layout() {
  const [params, setParams] = useSearchParams();
  const raw = Number(params.get("produto"));
  const productId = Number.isInteger(raw) && raw > 0 ? raw : null;

  function closeDrawer() {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete("produto");
        return next;
      },
      { replace: true },
    );
  }

  return (
    <div className="layout">
      <Header />
      <div className="conteudo">
        <Outlet />
      </div>
      <footer className="rodape">
        <div className="container rodape-inner">
          <div className="rodape-marca">
            <span className="rotulo">Armazém Norte</span>
            <p>Roupas, joias e eletrônicos com a organização de um bom armazém. Escolha, guarde e encontre de novo.</p>
          </div>
          <div>
            <h2 className="rodape-titulo">Navegue</h2>
            <nav className="rodape-lista" aria-label="Links do rodapé">
              <Link to="/">Catálogo</Link>
              <Link to="/lista">Lista de desejos</Link>
              <Link to="/conta">Minha conta</Link>
            </nav>
          </div>
          <div className="rodape-nota">
            <span className="rotulo">Sobre o projeto</span>
            <p>
              Projeto acadêmico. Produtos e preços vêm da Fake Store API e servem apenas para demonstração da loja.
            </p>
          </div>
        </div>
        <div className="container rodape-base">
          <span>© {new Date().getFullYear()} Armazém Norte</span>
          <span>Tudo no seu lugar.</span>
        </div>
      </footer>
      {productId !== null && <ProductDrawer key={productId} productId={productId} onClose={closeDrawer} />}
      <AuthDialog />
    </div>
  );
}
