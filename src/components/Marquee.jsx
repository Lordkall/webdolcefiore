export default function Marquee() {
  const items = [
    'GALLETAS DE MANTEQUILLA (15 X $1)',
    'DURAZNITOS RELLENOS (5 X $1)',
    'NARANJITAS GLASEADAS (5 X $1)',
    'CHOCOS CON TROZOS (6 X $2)',
    'CAJITAS DESDE 20 HASTA 120 GALLETAS',
    'PICKUP EN URB. EL PRADO · DELIVERY (PAGO APARTE)',
    'PAGOS EN $ Y BS. A TASA BCV DEL DÍA',
  ];

  const repeated = [...items, ...items];

  return (
    <div className="marquee" aria-label="Novedades y precios Dolce Fiore">
      <div className="marquee__track">
        {repeated.map((text, idx) => (
          <span key={idx}>
            {text} &nbsp;✦&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
