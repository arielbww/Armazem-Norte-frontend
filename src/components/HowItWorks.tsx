import { Heart, Search, UserRound } from "lucide-react";

const PASSOS = [
  {
    icon: Search,
    titulo: "Explore os corredores",
    texto: "Navegue pelas seções ou busque pelo nome do produto. A ordem muda conforme a sua escolha.",
  },
  {
    icon: Heart,
    titulo: "Guarde o que gostou",
    texto: "Toque no coração de qualquer peça para salvá-la na sua lista de desejos.",
  },
  {
    icon: UserRound,
    titulo: "Separe por cliente",
    texto: "Cada cadastro tem a sua própria lista. Troque de cliente e cada seleção continua no seu lugar.",
  },
];

export function HowItWorks() {
  return (
    <section className="servicos" id="como-funciona" aria-labelledby="como-funciona-titulo">
      <div className="container servicos-inner">
        <div className="servicos-cabecalho">
          <span className="rotulo">03 / Como funciona</span>
          <h2 className="secao-titulo" id="como-funciona-titulo">
            Simples como um corredor bem sinalizado.
          </h2>
          <p>Sem complicação: procure, guarde e volte depois. Tudo continua organizado.</p>
        </div>
        <ol className="servicos-lista">
          {PASSOS.map((passo, index) => {
            const Icon = passo.icon;
            return (
              <li className="servico" key={passo.titulo}>
                <div className="servico-topo">
                  <span className="servico-icone">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="servico-num">0{index + 1}</span>
                </div>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
