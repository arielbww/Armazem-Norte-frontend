export function CardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`card card-esqueleto${featured ? " destaque" : ""}`} aria-hidden="true">
      <div className="card-midia" />
      <div className="esqueleto-linha" />
      <div className="esqueleto-linha curta" />
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grade" role="status" aria-label="Carregando produtos">
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} featured={index === 0} />
      ))}
    </div>
  );
}
