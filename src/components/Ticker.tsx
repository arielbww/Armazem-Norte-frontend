const TEXTOS = [
  "Tudo no seu lugar",
  "Corredores 01 a 04",
  "Seleção Armazém Norte",
  "Sua lista, seu jeito",
  "Encontre e guarde",
];

export function Ticker() {
  return (
    <div className="faixa-ticker" aria-hidden="true">
      <div className="faixa-ticker-track">
        {[0, 1].map((grupo) => (
          <div className="faixa-ticker-grupo" key={grupo}>
            {TEXTOS.map((texto) => (
              <span key={texto}>{texto}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
