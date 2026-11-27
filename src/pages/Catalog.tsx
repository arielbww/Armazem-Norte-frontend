import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AisleSigns } from "../components/AisleSigns";
import { Hero } from "../components/Hero";
import { HowItWorks } from "../components/HowItWorks";
import { ProductCard } from "../components/ProductCard";
import { SkeletonGrid } from "../components/Skeletons";
import { StatePanel } from "../components/StatePanel";
import { Ticker } from "../components/Ticker";
import { aisleOf, normalize } from "../format";
import { useCategories, useProducts } from "../hooks/queries";
import { useOpenProduct } from "../hooks/useDrawer";
import type { Product } from "../types";

type Order = "padrao" | "menor" | "maior" | "nota";

const ORDERS: Array<{ value: Order; label: string }> = [
  { value: "padrao", label: "Ordem original" },
  { value: "menor", label: "Menor preço" },
  { value: "maior", label: "Maior preço" },
  { value: "nota", label: "Mais bem avaliados" },
];

function arrange(products: Product[], query: string, order: Order): Product[] {
  const term = normalize(query);
  const filtered = term
    ? products.filter((product) =>
        normalize(`${product.title} ${product.description} ${aisleOf(product.category).label}`).includes(term),
      )
    : products;

  const sorted = [...filtered];
  if (order === "menor") sorted.sort((a, b) => a.price - b.price);
  if (order === "maior") sorted.sort((a, b) => b.price - a.price);
  if (order === "nota") sorted.sort((a, b) => b.rating.rate - a.rating.rate);
  return sorted;
}

export function Catalog() {
  const [params, setParams] = useSearchParams();
  const openProduct = useOpenProduct();
  const category = params.get("corredor");
  const query = params.get("q") ?? "";
  const rawOrder = params.get("ordem");
  const order: Order = ORDERS.some((item) => item.value === rawOrder) ? (rawOrder as Order) : "padrao";

  const categories = useCategories();
  const products = useProducts(category ?? undefined);

  const visible = useMemo(() => arrange(products.data ?? [], query, order), [products.data, query, order]);

  function update(changes: Record<string, string | null>) {
    setParams((current) => {
      const next = new URLSearchParams(current);
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value);
        else next.delete(key);
      }
      return next;
    });
  }

  const aisle = category ? aisleOf(category) : null;
  const inicio = !category && !query;
  const total = visible.length;
  const summary = [
    `${total} ${total === 1 ? "produto" : "produtos"}`,
    aisle ? `no corredor ${aisle.number || "?"}, ${aisle.label}` : "em todos os corredores",
    query ? `para "${query}"` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main>
      {inicio ? (
        <>
          <Hero products={products.data ?? []} loading={products.isLoading} onOpen={openProduct} />
          <Ticker />
        </>
      ) : (
        <div className="pagina">
          <div className="pagina-cabecalho">
            <span className="rotulo">02 / Coleção</span>
            <h1 className="titulo-pagina">{aisle ? aisle.label : "Resultados da busca"}</h1>
            <p className="apoio">
              {aisle ? `Corredor ${aisle.number || "?"} · seleção do Armazém Norte` : `Busca por "${query}"`}
            </p>
          </div>
        </div>
      )}

      <AisleSigns
        categories={categories.data}
        loading={categories.isLoading}
        selected={category}
        onSelect={(value) => update({ corredor: value })}
      />

      <div className="barra">
        <div className="barra-inner container">
          <p className="resultado" role="status">
            {products.isSuccess ? summary : "\u00a0"}
          </p>
          <div className="ordem">
            <label htmlFor="ordem">Ordenar por</label>
            <select id="ordem" value={order} onChange={(event) => update({ ordem: event.target.value })}>
              {ORDERS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {products.isLoading && <SkeletonGrid />}

      {products.isError && (
        <div className="pagina">
          <StatePanel tone="erro" title="Não foi possível carregar os produtos">
            <p>{products.error.message}</p>
            <button type="button" className="btn btn-primario" onClick={() => void products.refetch()}>
              Tentar de novo
            </button>
          </StatePanel>
        </div>
      )}

      {products.isSuccess && total === 0 && (
        <div className="pagina">
          <StatePanel title="Nada por aqui">
            <p>Nenhum produto combina com os filtros atuais.</p>
            <button type="button" className="btn" onClick={() => update({ q: null, corredor: null })}>
              Limpar busca e corredor
            </button>
          </StatePanel>
        </div>
      )}

      {products.isSuccess && total > 0 && (
        <div className="grade">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} featured={index === 0} onOpen={openProduct} />
          ))}
        </div>
      )}

      <HowItWorks />
    </main>
  );
}
