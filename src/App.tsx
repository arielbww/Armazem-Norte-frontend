import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { StatePanel } from "./components/StatePanel";
import { Account } from "./pages/Account";
import { Catalog } from "./pages/Catalog";
import { Wishlist } from "./pages/Wishlist";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="lista" element={<Wishlist />} />
        <Route path="conta" element={<Account />} />
        <Route
          path="*"
          element={
            <main className="pagina pagina-estreita">
              <StatePanel title="Esta página não existe">
                <a className="btn btn-primario" href="/">
                  Voltar aos corredores
                </a>
              </StatePanel>
            </main>
          }
        />
      </Route>
    </Routes>
  );
}
