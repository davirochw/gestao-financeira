interface StatCardProps {
  icone: string;
  rotulo: string;
  valor: string;
  sub?: string;
  cor?: 'indigo' | 'green' | 'red' | 'yellow';
}

export function StatCard({ icone, rotulo, valor, sub, cor = 'indigo' }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className={`stat-card__icon stat-card__icon--${cor}`}>{icone}</div>
      <div>
        <p className="stat-card__label">{rotulo}</p>
        <p className="stat-card__value">{valor}</p>
        {sub && <p className="stat-card__sub">{sub}</p>}
      </div>
    </div>
  );
}
