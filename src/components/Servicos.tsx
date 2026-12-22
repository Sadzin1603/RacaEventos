const SERVICOS = [
  ['Casamentos', 'Da cerimônia ao after, trilha personalizada que acompanha cada momento do seu grande dia.'],
  ['Eventos corporativos', 'A atmosfera certa para confraternizações, lançamentos de produto e festas institucionais.'],
  ['Festas privadas', 'Sets construídos para a sua pista, com leitura de público e energia constante do início ao fim.'],
  ['Open format', 'House, pop, funk, eletrônico e tudo que o momento pedir.'],
]

const EQUIPAMENTOS = [
  ['Mixagem digital', 'Pioneer CDJ e DJM'],
  ['Som', 'Sistemas PA profissionais'],
  ['Iluminação', 'Moving heads e LED'],
  ['Backup', 'Equipamento reserva'],
]

export default function Servicos() {
  return (
    <section id="servicos" className="secao">
      <h2 className="titulo">Onde a gente toca</h2>
      <dl className="divide-y divide-linha border-y border-linha">
        {SERVICOS.map(([nome, texto]) => (
          <div key={nome} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
            <dt className="font-titulo">{nome}</dt>
            <dd className="max-w-prose leading-relaxed text-cinza">{texto}</dd>
          </div>
        ))}
      </dl>
      <h3 className="mb-6 mt-14 text-lg">O equipamento vai junto</h3>
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-4">
        {EQUIPAMENTOS.map(([nome, texto]) => (
          <li key={nome}>
            <p className="font-medium">{nome}</p>
            <p className="text-cinza">{texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
