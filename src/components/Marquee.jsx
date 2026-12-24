export default function Marquee() {
  const items = [
    'GALLETAS DE MANTEQUILLA · BOLSITA 15 U. POR $1',
    'DURAZNITOS A BASE DE LECHE · BOLSITA 5 U. POR $1',
    'NARANJITAS CON LLUVIA DE CHOCOLATE · BOLSITA 5 U. POR $1',
    'CHOCOS Y CAJITAS · PRÓXIMAMENTE',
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
