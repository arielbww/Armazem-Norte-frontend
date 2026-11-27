import { ArrowUpRight } from "lucide-react";
import { aisleOf, sortCategories } from "../format";

interface AisleSignsProps {
  categories: string[] | undefined;
  loading: boolean;
  selected: string | null;
  onSelect: (category: string | null) => void;
}

export function AisleSigns({ categories, loading, selected, onSelect }: AisleSignsProps) {
  const sorted = categories ? sortCategories(categories) : [];

  return (
    <section className="corredores-secao" id="corredores" aria-labelledby="corredores-titulo">
      <div className="corredores-intro">
        <div>
          <span className="rotulo">01 / Navegue</span>
          <h2 className="secao-titulo" id="corredores-titulo">
            Escolha seu corredor
          </h2>
        </div>
        <p>Quatro seções, organizadas para você encontrar rápido o que procura.</p>
      </div>

      <nav className="corredores-grade" aria-label="Corredores">
        <button type="button" className="placa" aria-pressed={selected === null} onClick={() => onSelect(null)}>
          <span className="placa-topo">
            <span className="placa-num">00</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
          <span className="placa-nome">Tudo</span>
          <span className="placa-pe">Todos os corredores</span>
        </button>

        {loading &&
          [1, 2, 3, 4].map((item) => (
            <div key={item} className="placa placa-esqueleto" aria-hidden="true">
              <span className="placa-topo">
                <span className="placa-num">0{item}</span>
              </span>
              <span className="placa-nome">Carregando</span>
              <span className="placa-pe">Aguarde</span>
            </div>
          ))}

        {sorted.map((category) => {
          const aisle = aisleOf(category);
          return (
            <button
              key={category}
              type="button"
              className="placa"
              aria-pressed={selected === category}
              onClick={() => onSelect(category)}
            >
              <span className="placa-topo">
                <span className="placa-num">{String(aisle.number || 0).padStart(2, "0")}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
              <span className="placa-nome">{aisle.label}</span>
              <span className="placa-pe">Ver produtos</span>
            </button>
          );
        })}
      </nav>
    </section>
  );
}
