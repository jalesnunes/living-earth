import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mountain, Waves } from "lucide-react";

const references = [
  {
    author: "Agência Nacional de Mineração.",
    year: "2025",
    title: "Sumário Mineral Brasileiro 2025.",
    url: "https://www.gov.br/anm/pt-br/assuntos/economia-mineral/publicacoes/sumario-mineral/sumario-mineral-brasileiro-2025/sumario-2025.pdf",
  },
  {
    author: "Instituto Brasileiro de Geografia e Estatística.",
    year: "2022",
    title: "Anuário Estatístico do Brasil 2022 (Vol. 82).",
    url: "https://biblioteca.ibge.gov.br/visualizacao/periodicos/20/aeb_2022.pdf",
  },
  {
    author: "Instituto Brasileiro de Geografia e Estatística.",
    year: "2023",
    title: "Sistema Brasileiro de Classificação de Relevo.",
    url: "https://www.ibge.gov.br/biblioteca/visualizacao/livros/liv102023.pdf",
  },
  {
    author: "Instituto Brasileiro de Geografia e Estatística.",
    year: "2025",
    title: "Em revisão do IBGE, Mata Atlântica perde 1,0% de área; Cerrado ganha 1,8%.",
    url: "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/45170-em-revisao-do-ibge-mata-atlantica-perde-1-0-de-area-cerrado-ganha-1-8",
  },
  {
    author: "Ministério da Integração e do Desenvolvimento Regional.",
    year: "2025",
    title: "Plano Nacional de Proteção e Defesa Civil (2025–2035).",
    url: "https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil/pndc/pn-pdc",
  },
  {
    author: "Ministério Público Federal.",
    year: "n.d.",
    title: "O desastre: Caso Samarco.",
    url: "https://www.mpf.mp.br/atuacao/como-e-a-atuacao-do-mpf/casos-de-destaque/caso-samarco/o-desastre/o-desastre",
  },
  {
    author: "UNESCO.",
    year: "n.d.",
    title: "Espinhaço Range Biosphere Reserve.",
    url: "https://www.unesco.org/en/mab/espinhaco-range",
  },
  {
    author: "UNESCO World Heritage Centre.",
    year: "2019",
    title: "Paraty and Ilha Grande – Culture and Biodiversity.",
    url: "https://whc.unesco.org/en/list/1308/",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-a",
    title: "Geomorfologia do Brasil.",
    url: "https://sgbeduca.sgb.gov.br/media/professores/geomorfologia_do_brasil.pdf",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-b",
    title: "Terremotos.",
    url: "https://www.sgb.gov.br/terremotos",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-c",
    title: "Vulcões.",
    url: "https://www.sgb.gov.br/vulcoes",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "2023",
    title: "Os vulcões.",
    url: "https://sgbeduca.cprm.gov.br/media/professores/osvulcoes.pdf",
  },
];

function PlateDiagram() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-5 sm:p-7">
      <svg
        viewBox="0 0 760 330"
        role="img"
        aria-labelledby="plate-title plate-description"
        className="w-full"
      >
        <title id="plate-title">Brazil’s position on the South American Plate</title>
        <desc id="plate-description">
          A schematic cross-section shows Brazil within the South American Plate,
          the Mid-Atlantic Ridge to the east, and the Nazca Plate subducting
          beneath South America far to the west.
        </desc>
        <rect x="20" y="30" width="720" height="245" rx="18" fill="#e6e7d8" />
        <path d="M30 178 C115 168 150 158 235 165 C310 171 356 164 425 167 L525 173 L610 182 L730 191 L730 254 L30 254Z" fill="#b46c45" opacity=".75" />
        <path d="M30 218 C125 210 180 209 255 218 C330 226 393 220 455 220 L525 226 L585 231 L730 238 L730 274 L30 274Z" fill="#1e3028" opacity=".9" />
        <path d="M566 130 L585 161 L596 177 L608 156 L625 129" fill="none" stroke="#1e3028" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M690 188 L700 177 L710 188 L720 177 L730 188" fill="none" stroke="#1e3028" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M607 184 C645 191 679 202 730 216" fill="none" stroke="#52625a" strokeWidth="8" strokeLinecap="round" />
        <path d="M628 195 C661 205 692 217 730 227" fill="none" stroke="#9e794c" strokeWidth="3" strokeDasharray="7 7" />
        <path d="M530 167 C544 160 555 154 567 150" fill="none" stroke="#b46c45" strokeWidth="3" strokeDasharray="8 7" />
        <path d="M665 143 L665 93" stroke="#1e3028" strokeWidth="2" />
        <path d="M659 100 L665 90 L671 100" fill="none" stroke="#1e3028" strokeWidth="2" />
        <text x="343" y="91" textAnchor="middle" fill="#1e3028" fontSize="22" fontFamily="Georgia, serif">South American Plate</text>
        <text x="350" y="131" textAnchor="middle" fill="#1e3028" fontSize="16" fontFamily="Arial, sans-serif">Brazil — stable continental interior</text>
        <text x="117" y="153" textAnchor="middle" fill="#52625a" fontSize="14" fontFamily="Arial, sans-serif">Nazca Plate</text>
        <text x="117" y="174" textAnchor="middle" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">subduction toward the Andes</text>
        <text x="596" y="115" textAnchor="middle" fill="#52625a" fontSize="13" fontFamily="Arial, sans-serif">Andes</text>
        <text x="685" y="115" textAnchor="middle" fill="#52625a" fontSize="11" fontFamily="Arial, sans-serif">Mid-Atlantic Ridge</text>
        <text x="685" y="137" textAnchor="middle" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Atlantic Ocean</text>
        <text x="688" y="246" textAnchor="middle" fill="#f2eee6" fontSize="12" fontFamily="Arial, sans-serif">oceanic crust</text>
        <text x="45" y="300" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Schematic cross-section · not to scale</text>
        <text x="720" y="300" textAnchor="end" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">West → East</text>
      </svg>
      <figcaption className="mt-3 text-xs leading-5 text-[#52625a]">
        Brazil is far from the active Nazca–South America subduction zone. The
        South American and African plates move apart at the Mid-Atlantic Ridge,
        east of Brazil (SGB, n.d.-a).
      </figcaption>
    </figure>
  );
}

export default function PlateTectonicsEarthquakesVolcanoesPage() {
  return (
    <main className="min-h-screen bg-[#f2eee6] text-[#1e3028]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
        <Link href="/" className="font-serif text-xl">Terra Viva</Link>
        <Link href="/" className="flex items-center gap-2 text-sm text-[#52625a] transition-colors hover:text-[#b46c45]">
          <ArrowLeft size={16} />
          Back home
        </Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-12 pt-12">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
          Brazil · Earth structure and hazards
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[.95] tracking-[-.04em] sm:text-8xl">
          Plates, earthquakes, and volcanoes.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#52625a]">
          Brazil sits on ancient continental crust, away from the boundaries
          that generate the strongest earthquakes and active volcanoes in South
          America. Its rocks and mountain systems still shape water, livelihoods,
          trade, and regional identity.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Interior of the South American Plate"],
            ["02", "Low, but real, earthquake hazard"],
            ["03", "No active volcanoes today"],
          ].map(([number, label]) => (
            <div key={number} className="border-t border-[#1e3028]/20 pt-4">
              <p className="font-mono text-xs text-[#b46c45]">{number}</p>
              <p className="mt-2 font-serif text-xl">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Tectonic setting
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
              Far from the plate edges.
            </h2>
            <p className="mt-5 leading-7 text-[#52625a]">
              Brazil lies within the South American Plate, on a passive
              continental margin. The nearest major active boundary is the
              convergent margin along the Andes, where the oceanic Nazca Plate
              descends beneath South America. To the east, South America and
              Africa separate along the Mid-Atlantic Ridge, far offshore.
              Because the country is not on either boundary, Brazil has no
              active plate-boundary volcano arc and has much lower seismic
              hazard than Chile or Peru (SGB, n.d.-a).
            </p>
            <p className="mt-4 leading-7 text-[#52625a]">
              The Atlantic coast is a passive margin rather than a subduction
              zone. A destructive tsunami generated by a nearby plate-boundary
              earthquake is therefore unlikely; Brazil’s more frequent
              disaster risks are associated with heavy rain, floods, drought,
              and slope failures.
            </p>
          </div>
          <PlateDiagram />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Earthquakes
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
              Intraplate quakes can still cause damage.
            </h2>
            <p className="mt-5 leading-7 text-[#52625a]">
              Stresses travel through old faults inside the plate, producing
              occasional intraplate earthquakes. The largest recorded in Brazil
              reached magnitude 6.2 in 1955, about 370 km north of Cuiabá, in
              Mato Grosso. A magnitude 5.2 earthquake affected Ceará in 1980.
              In 2007, a magnitude 4.9 earthquake near Itacarambi, Minas Gerais,
              damaged homes, destroyed six houses, and killed a child (SGB,
              n.d.-b).
            </p>
          </div>

          <div className="rounded-2xl bg-[#1e3028] p-7 text-[#f2eee6]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#d7aa8b]">
                  Watch · 4 minutes
                </p>
                <h3 className="mt-3 font-serif text-3xl">How earthquakes happen</h3>
              </div>
              <Waves className="text-[#e4c9a7]" size={22} />
            </div>
            <p className="mt-4 text-sm leading-6 text-[#f2eee6]/75">
              A geophysicist from Brazil’s Geological Survey explains seismic
              waves and why an earthquake can be felt far from its source.
            </p>
            <div className="mt-6 overflow-hidden rounded-xl border border-white/15">
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube-nocookie.com/embed/uuncZpk50N4"
                title="Earthquakes explained by a geophysicist from Brazil's Geological Survey"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-xs text-[#f2eee6]/60">
              Source: Serviço Geológico do Brasil (SGB), via YouTube.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-7 sm:grid-cols-[1fr_1fr] sm:p-9">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
              Preparedness
            </p>
            <h3 className="mt-3 font-serif text-2xl">What the government does</h3>
          </div>
          <p className="leading-7 text-[#52625a]">
            Brazil’s National Civil Protection and Defense Plan (2025–2035)
            organizes prevention, mitigation, preparedness, response, and
            recovery across federal, state, and local agencies. It is an
            all-hazards framework rather than an earthquake-only program. In
            practice, citizens should follow local Civil Defense alerts, know
            safer places in their homes and workplaces, and secure heavy
            furniture; local guidance matters because building and ground
            conditions vary (Ministério da Integração e do Desenvolvimento
            Regional, 2025).
          </p>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
            Rocks and resources
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 className="font-serif text-4xl tracking-[-.03em]">
                Ancient rocks, modern economy.
              </h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                Brazil’s old basement includes granite and gneiss; the south
                contains extensive basalt left by ancient fissure eruptions.
                Long weathering of these rocks helped form productive soils.
                Major mineral resources include iron ore, bauxite (aluminum
                ore), gold, and niobium. Mining supports jobs in extraction,
                processing, engineering, and rail and port logistics, but
                benefits and costs are unevenly distributed.
              </p>
              <p className="mt-4 leading-7 text-[#52625a]">
                In 2024, Brazilian iron products generated US$40.2 billion in
                exports. China received 49.7% of their export value, followed
                by the United States (15.2%), Malaysia (4.0%), and Argentina
                (2.9%) (Agência Nacional de Mineração [ANM], 2025).
              </p>
            </div>

            <div className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6 sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                    Iron products · 2024
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">Export destinations</h3>
                </div>
                <p className="text-right text-xs leading-5 text-[#52625a]">
                  Share of export value
                  <br />
                  Source: ANM (2025)
                </p>
              </div>
              <div className="mt-7 space-y-4">
                {[
                  ["China", 49.7],
                  ["United States", 15.2],
                  ["Malaysia", 4],
                  ["Argentina", 2.9],
                ].map(([country, value]) => (
                  <div key={country}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{country}</span>
                      <span className="font-mono text-xs text-[#52625a]">{value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#1e3028]/10">
                      <div
                        className="h-full rounded-full bg-[#b46c45]"
                        style={{ width: String(value) + "%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-[#52625a]">
                China alone accounted for about half of Brazil’s iron-product
                export value in 2024.
              </p>
            </div>
          </div>
          <div className="mt-10 border-l-2 border-[#b46c45] pl-5">
            <h3 className="font-serif text-2xl">Economic gains carry real risks.</h3>
            <p className="mt-3 max-w-3xl leading-7 text-[#52625a]">
              Mines can bring wages, public revenue, and transport investment.
              They can also alter landscapes, use large amounts of water, and
              create tailings that require long-term safety management. The 2015
              Fundão dam failure in Mariana released mine waste into the Rio
              Doce basin, causing severe environmental and social damage and
              killing 19 people (Ministério Público Federal, n.d.).
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Mountain ranges
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl tracking-[-.03em] sm:text-5xl">
              Older, lower, and deeply connected to daily life.
            </h2>
          </div>
          <Mountain className="hidden text-[#9e794c] sm:block" size={34} />
        </div>
        <p className="mt-6 max-w-3xl leading-7 text-[#52625a]">
          Brazil’s mountains are ancient compared with the Andes. Weathering
          has lowered many peaks, but steep escarpments, valleys, and ridges
          still shape rainfall, watersheds, settlement, and travel (IBGE, 2023).
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              name: "Serra do Mar",
              elevation: "Pico Paraná · 1,922 m",
              structure: "A long Atlantic-facing mountain system and fault-block escarpment, extending from Santa Catarina toward Rio de Janeiro.",
              effect: "Moist ocean air rises over the slopes, supporting heavy rain and Atlantic Forest. The steep terrain channeled historic routes and still shapes road and rail corridors.",
            },
            {
              name: "Serra da Mantiqueira",
              elevation: "Pedra da Mina · 2,798 m",
              structure: "A high crystalline mountain range along the São Paulo–Minas Gerais–Rio de Janeiro region; its peaks include the Itatiaia massif.",
              effect: "High elevations create cooler environments and headwaters. Mountain passes connect valleys and have long influenced settlement, farming, and tourism.",
            },
            {
              name: "Serra do Espinhaço",
              elevation: "Peaks reach about 2,017 m",
              structure: "A Precambrian mountain belt running for more than 1,000 km through Minas Gerais and Bahia, with quartzite ridges and high plateaus.",
              effect: "It divides the São Francisco basin from rivers flowing toward the Atlantic and affects rainfall: the eastern side is generally wetter than the western side.",
            },
          ].map((range) => (
            <article key={range.name} className="flex flex-col rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-6">
              <p className="font-mono text-[10px] uppercase tracking-[.15em] text-[#b46c45]">Mountain range</p>
              <h3 className="mt-3 font-serif text-3xl">{range.name}</h3>
              <p className="mt-2 text-sm font-semibold text-[#52625a]">{range.elevation}</p>
              <p className="mt-5 text-sm leading-6 text-[#52625a]">{range.structure}</p>
              <p className="mt-4 border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">{range.effect}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-[#1e3028] p-7 text-[#f2eee6] sm:p-9">
          <p className="font-mono text-xs uppercase tracking-[.16em] text-[#d7aa8b]">
            Landforms and routes
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-[#f2eee6]/85">
            The Serra do Mar was both a barrier and a corridor. During the
            colonial gold cycle, the Caminho do Ouro linked Minas Gerais to
            Paraty; steep passes made the crossing difficult, and changes in
            official routes shifted trade toward other ports. Today, highways
            and railways cross the escarpment through engineered corridors.
            Mountain landscapes also shape regional identities, festivals,
            farming, conservation, and tourism (UNESCO World Heritage Centre,
            2019).
          </p>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
            Volcanoes
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 className="font-serif text-4xl tracking-[-.03em]">
                No active volcanoes in Brazil.
              </h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                Brazil has no active or dormant volcanoes. Its volcanic record
                is ancient: massive basalt lava flows spread across the south
                during the Mesozoic, and the offshore Trindade Island preserves
                extinct volcanic landforms. The extinct Paredão cone is
                estimated to have last erupted roughly 200,000 years ago (SGB,
                n.d.-c; SGB, 2023).
              </p>
            </div>
            <div className="space-y-4">
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                  Ancient flood-basalt province
                </p>
                <h3 className="mt-2 font-serif text-2xl">Paraná–Etendeka</h3>
                <p className="mt-3 text-sm leading-6 text-[#52625a]">
                  Fissure eruptions produced broad basalt layers across southern
                  Brazil and neighboring countries. Weathered basalt contributes
                  to fertile soils that support agriculture. These are ancient
                  lava fields, not active volcanoes or a present-day threat.
                </p>
              </article>
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                  Offshore volcanic island
                </p>
                <h3 className="mt-2 font-serif text-2xl">Trindade · Paredão</h3>
                <p className="mt-3 text-sm leading-6 text-[#52625a]">
                  Trindade is volcanic in origin, with an eroded extinct cone.
                  The island’s geology contributes to its dramatic landscape
                  and scientific interest; there are no known historical
                  eruptions or current volcanic hazards in Brazil.
                </p>
              </article>
            </div>
          </div>
          <p className="mt-8 border-l-2 border-[#b46c45] pl-5 text-sm leading-6 text-[#52625a]">
            The SGB describes ancient Brazilian volcanism and confirms that
            Brazil has no active volcanoes. The ancient basalt province is
            important for geology, soils, and landscape, rather than present-day
            eruption risk (SGB, n.d.-c).
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex items-end justify-between gap-6 border-b border-[#1e3028]/15 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              References
            </p>
            <h2 className="mt-3 font-serif text-4xl">Research notes · APA</h2>
          </div>
          <a href="https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil/saiba-como-agir" target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-xs font-semibold text-[#52625a] hover:text-[#b46c45] sm:inline-flex">
            Civil Defense guidance <ArrowUpRight size={14} />
          </a>
        </div>
        <ol className="mt-8 space-y-5">
          {references.map((reference) => (
            <li key={reference.url} className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              {reference.author} ({reference.year}). <em>{reference.title}</em>{" "}
              <a href={reference.url} target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                {reference.url}
              </a>
            </li>
          ))}
          <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
            OpenAI. (2026). <em>ChatGPT</em> [Large language model].{" "}
            <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" className="underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
              https://chatgpt.com/
            </a>
          </li>
        </ol>
        <p className="mt-8 max-w-3xl border-l-2 border-[#b46c45] pl-4 text-xs leading-5 text-[#52625a]">
          AI-use note: ChatGPT helped organize this research draft and suggest
          sources. Verify the linked sources and revise the wording in your own
          voice before submitting.
        </p>
      </section>

      <footer className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-xs text-[#52625a] md:flex-row md:items-center md:justify-between">
        <span>Terra Viva · Brazil</span>
        <Link href="/processes/maps-location-cartographers" className="hover:text-[#b46c45]">
          Previous field note · Maps and place
        </Link>
        <span>Earth science project · 2026</span>
      </footer>
    </main>
  );
}