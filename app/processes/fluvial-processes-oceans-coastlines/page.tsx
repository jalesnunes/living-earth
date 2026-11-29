import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Anchor, Ship, MapPinned } from "lucide-react";

const references = [
  {
    author: "Agência Nacional de Transportes Aquaviários.",
    year: "n.d.",
    title: "Informações geográficas: fluxo de transporte em cabotagem (TKU), 2024.",
    url: "https://www.gov.br/antaq/pt-br/central-de-conteudos/informacoes-geograficas",
  },
  {
    author: "Banco Central do Brasil.",
    year: "2025",
    title: "Relatório de Política Monetária – março de 2025.",
    url: "https://www.bcb.gov.br/content/ri/relatorioinflacao/202503/rpm202503p.pdf",
  },
  {
    author: "Centro Nacional de Monitoramento e Alertas de Desastres Naturais.",
    year: "2024",
    title: "Nota Técnica nº 469/2024/SEI-CEMADEN: mapeamento das manchas de inundações e enxurradas do desastre ocorrido no Rio Grande do Sul em abril-maio/2024.",
    url: "https://www.gov.br/cemaden/pt-br/assuntos/monitoramento/notas-tecnicas/nota-tecnica-no-469-2024-sei-cemaden-mapeamento-das-manchas-de-inundacoes-e-enxurradas-do-desastre-ocorrido-no-rio-grande-do-sul-em-abril-maio-2024",
  },
  {
    author: "Departamento Nacional de Infraestrutura de Transportes.",
    year: "n.d.",
    title: "Hidrovia do Amazonas.",
    url: "https://www.gov.br/dnit/pt-br/assuntos/aquaviario/intervencao-em-hidrovias/hidrovias-1/copy_of_hidrovia-do-amazonas",
  },
  {
    author: "Dourado, F., Costa, P. J. M., Baptista, M. A., Omira, R., Cezario, A. P., Veloso, A. V., & Fatela, F.",
    year: "2022",
    title: "Possible evidence of the 1755 CE transatlantic tsunami in Brazil.",
    journal: "Journal of South American Earth Sciences, 116, Article 103823.",
    url: "https://doi.org/10.1016/j.jsames.2022.103823",
  },
  {
    author: "Ministério da Ciência, Tecnologia e Inovação.",
    year: "2024",
    title: "First Biennial Transparency Report of Brazil to the United Nations Framework Convention on Climate Change.",
    url: "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/sirene/publicacoes/relatorios-bienais-de-transparencia-btrs/BRA_BTR1_2024_ENG.pdf",
  },
  {
    author: "Ministério dos Transportes.",
    year: "2023",
    title: "Governo Federal transfere concessão da BR-163/MT para o Mato Grosso.",
    url: "https://www.gov.br/transportes/pt-br/assuntos/noticias/2023/05/governo-federal-transfere-concessao-da-br-163-mt-para-o-mato-grosso",
  },
  {
    author: "National Oceanic and Atmospheric Administration, National Environmental Satellite, Data, and Information Service.",
    year: "2024",
    title: "Record-breaking hurricanes tracked by NOAA satellites: The only known hurricane in the South Atlantic—Catarina (2004).",
    url: "https://www.nesdis.noaa.gov/news/record-breaking-hurricanes-tracked-noaa-satellites",
  },
  {
    author: "UNESCO World Heritage Centre.",
    year: "2019",
    title: "Paraty and Ilha Grande—Culture and biodiversity.",
    url: "https://whc.unesco.org/en/list/1308/",
  },
  {
    author: "National Oceanic and Atmospheric Administration, Atlantic Oceanographic and Meteorological Laboratory.",
    year: "n.d.",
    title: "Brazil Current: Interannual variability and regional impacts.",
    url: "https://www.aoml.noaa.gov/phod/research/bc/regional_impacts/",
  },
  {
    author: "Organisation for Economic Co-operation and Development.",
    year: "2022",
    title: "OECD competition assessment reviews: Brazil—Ports sector.",
    url: "https://www.oecd.org/en/publications/oecd-competition-assessment-reviews-brazil_d1694e46-en/full-report/component-8.html",
  },
  {
    author: "Pan American Health Organization.",
    year: "2024",
    title: "Flooding in Brazil—2024.",
    url: "https://www.paho.org/en/health-emergencies/flooding-brazil-2024",
  },
  {
    author: "United Nations Conference on Trade and Development.",
    year: "2025",
    title: "Maritime profile: Brazil.",
    url: "https://unctadstat.uat-unctad.org/CountryProfile/MaritimeProfile/en-GB/076/index.html",
  },
  {
    author: "OpenAI.",
    year: "2026",
    title: "ChatGPT [Large language model].",
    url: "https://chatgpt.com/",
  },
];

function RouteAndCurrentDiagram() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-5 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
        A schematic, not to scale
      </p>
      <svg
        viewBox="0 0 760 430"
        role="img"
        aria-labelledby="route-title route-desc"
        className="mt-4 w-full"
      >
        <title id="route-title">Brazil’s river, road, port, and ocean links</title>
        <desc id="route-desc">
          A schematic of Brazil showing the BR-163 grain corridor to Miritituba,
          Amazon and Tapajos river transport, Atlantic ports, and the northward
          and southward ocean currents along the coast.
        </desc>
        <rect x="12" y="12" width="736" height="398" rx="18" fill="#e6e7d8" />
        <path d="M255 48 L350 55 L416 76 L467 111 L503 150 L494 190 L518 220 L507 258 L478 284 L465 322 L423 354 L380 361 L341 335 L312 307 L281 279 L260 239 L229 208 L210 169 L220 125 L205 91 Z" fill="#b46c45" opacity=".76" stroke="#1e3028" strokeWidth="3" />
        <path d="M278 115 C309 113 338 126 358 143 C376 157 397 157 415 168" fill="none" stroke="#668c8b" strokeWidth="7" strokeLinecap="round" />
        <path d="M332 189 C357 189 373 197 392 211 C408 223 419 239 430 258" fill="none" stroke="#668c8b" strokeWidth="7" strokeLinecap="round" />
        <path d="M300 275 C336 276 365 289 390 309" fill="none" stroke="#668c8b" strokeWidth="6" strokeLinecap="round" />
        <path d="M346 226 C368 208 386 187 405 165 L445 139" fill="none" stroke="#1e3028" strokeWidth="5" strokeDasharray="9 7" />
        <circle cx="445" cy="139" r="8" fill="#b46c45" stroke="#f2eee6" strokeWidth="3" />
        <circle cx="493" cy="179" r="8" fill="#b46c45" stroke="#f2eee6" strokeWidth="3" />
        <circle cx="444" cy="287" r="8" fill="#b46c45" stroke="#f2eee6" strokeWidth="3" />
        <path d="M558 90 C583 127 583 163 559 197" fill="none" stroke="#668c8b" strokeWidth="8" strokeLinecap="round" />
        <path d="M559 198 C536 232 539 268 566 303" fill="none" stroke="#9e794c" strokeWidth="8" strokeLinecap="round" />
        <path d="M550 119 l9 15 10-15 M549 270 l11 15 11-15" fill="none" stroke="#1e3028" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="77" y="104" fill="#1e3028" fontSize="15" fontFamily="Arial, sans-serif">Mato Grosso grain region</text>
        <text x="66" y="132" fill="#52625a" fontSize="13" fontFamily="Arial, sans-serif">BR-163 → Miritituba → Tapajós</text>
        <path d="M207 137 L340 220" stroke="#52625a" strokeWidth="1.5" strokeDasharray="4 5" />
        <text x="473" y="129" fill="#1e3028" fontSize="13" fontFamily="Arial, sans-serif">Miritituba</text>
        <text x="506" y="174" fill="#1e3028" fontSize="13" fontFamily="Arial, sans-serif">Atlantic coast</text>
        <text x="453" y="312" fill="#1e3028" fontSize="13" fontFamily="Arial, sans-serif">Santos / South ports</text>
        <text x="589" y="155" fill="#1e3028" fontSize="13" fontFamily="Arial, sans-serif">Brazil Current</text>
        <text x="587" y="176" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">flows south</text>
        <text x="582" y="253" fill="#1e3028" fontSize="13" fontFamily="Arial, sans-serif">North Brazil Current</text>
        <text x="588" y="274" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">flows north</text>
        <text x="375" y="395" textAnchor="middle" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Roads, waterways, and ports connect interior production to Atlantic shipping lanes.</text>
      </svg>
      <figcaption className="mt-2 text-xs leading-5 text-[#52625a]">
        The corridor and current directions are simplified for explanation and are
        not a navigation map (DNIT, n.d.; NOAA, n.d.; Ministério dos Transportes,
        2023).
      </figcaption>
    </figure>
  );
}

function PartnerTable() {
  const partners = [
    ["China", "28%", "24%"],
    ["United States", "12%", "16%"],
    ["European Union", "14%", "18%"],
    ["Argentina", "4%", "5%"],
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6]">
      <div className="grid grid-cols-[1.2fr_.8fr_.8fr] bg-[#1e3028] px-5 py-4 font-mono text-[.65rem] uppercase tracking-[.12em] text-[#f2eee6] sm:text-xs">
        <span>Partner</span><span>Exports</span><span>Imports</span>
      </div>
      {partners.map(([name, exports, imports]) => (
        <div key={name} className="grid grid-cols-[1.2fr_.8fr_.8fr] border-t border-[#1e3028]/10 px-5 py-4 text-sm">
          <span className="font-semibold">{name}</span><span>{exports}</span><span>{imports}</span>
        </div>
      ))}
      <p className="border-t border-[#1e3028]/10 px-5 py-4 text-xs leading-5 text-[#52625a]">
        Shares of total goods exports and imports in 2024, rounded. Brazil traded
        about US$337 billion in exports and US$263 billion in imports that year
        (Banco Central do Brasil, 2025).
      </p>
    </div>
  );
}

export default function FloodingTradeOceansCoastsPage() {
  return (
    <main className="min-h-screen bg-[#f2eee6] text-[#1e3028]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
        <Link href="/" className="font-serif text-xl">Terra Viva</Link>
        <Link href="/" className="flex items-center gap-2 text-sm text-[#52625a] transition-colors hover:text-[#b46c45]">
          <ArrowLeft size={16} /> Back home
        </Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-12 pt-12">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
          Brazil · Water, coasts, and connection
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[.95] tracking-[-.04em] sm:text-8xl">
          Rivers, routes, and the Atlantic edge.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#52625a]">
          Water connects Brazil’s interior to the world. Floodplains sustain
          communities and ecosystems, while roads, navigable rivers, ports, and
          ocean currents shape where people live and how goods move.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Floods return seasonally, and extreme events can overwhelm cities"],
            ["02", "River-road-port corridors link farms and mines to global markets"],
            ["03", "The Atlantic shapes weather, trade, coastlines, and identity"],
          ].map(([number, label]) => (
            <div key={number} className="border-t border-[#1e3028]/20 pt-4">
              <p className="font-mono text-xs text-[#b46c45]">{number}</p>
              <p className="mt-2 font-serif text-xl">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Flooding</p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Water rises in both predictable and dangerous ways.</h2>
            </div>
            <div className="space-y-5 leading-7 text-[#52625a]">
              <p>
                Flooding is a recurring hazard in Brazil, but its timing and
                impacts differ by region. Amazon communities experience a yearly
                flood pulse: river levels rise during the rainy season and cover
                low floodplain forests and settlements. In the Pantanal, seasonal
                overflow sustains wetlands and ranching, while intense rain can
                cause damaging floods in cities and smaller basins.
              </p>
              <p>
                The April–May 2024 disaster in Rio Grande do Sul was an extreme
                example. Prolonged heavy rain caused widespread river flooding
                and flash floods across hundreds of municipalities. PAHO reported
                173 deaths, 38 missing people, and more than 423,000 displaced
                residents as of June 10, 2024. CEMADEN later mapped inundation
                extents using river gauges, terrain data, satellite imagery, and
                hydraulic modeling (PAHO, 2024; CEMADEN, 2024).
              </p>
              <p>
                Brazil prepares through rainfall and river monitoring, risk
                forecasts, civil-defense alerts, evacuation planning, and flood
                mapping. CEMADEN works with local networks and communicates risk
                forecasts; ANA operates national hydrological monitoring. These
                tools help communities prepare, but the 2024 disaster also showed
                that warnings, drainage, land-use planning, and response capacity
                need to work together.
              </p>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["Amazon Basin", "Annual river rise; homes, docks, and farms adapt to seasonal water."],
              ["Pantanal", "Flood pulses sustain wetlands but can isolate roads and settlements."],
              ["Rio Grande do Sul", "The 2024 extreme floods affected urban and rural river basins."],
            ].map(([place, detail]) => (
              <article key={place} className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-5">
                <h3 className="font-serif text-2xl">{place}</h3>
                <p className="mt-3 text-sm leading-6 text-[#52625a]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Trade routes</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Geology and relief set the cost of connection.</h2>
            <p className="mt-5 leading-7 text-[#52625a]">
              Brazil’s large interior depends on a combination of highways,
              railways, river navigation, pipelines, and coastal shipping. The
              routes cross plateaus, escarpments, floodplains, and tropical
              landscapes, each with different construction and maintenance
              challenges.
            </p>
          </div>
          <RouteAndCurrentDiagram />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#b46c45]"><MapPinned size={22} /><p className="font-mono text-xs uppercase tracking-[.16em]">Land and river corridors</p></div>
            <h3 className="mt-4 font-serif text-3xl">From grain belts to port terminals.</h3>
            <p className="mt-4 leading-7 text-[#52625a]">
              The BR-163 is a major north–south highway corridor connecting
              Mato Grosso’s agricultural region toward Pará. Grain moves by road
              to Miritituba, then by barge on the Tapajós and Amazon system to
              maritime terminals. Brazil also uses the Tietê–Paraná waterway and
              the Paraguay–Paraná system for regional cargo. Rivers can move
              heavy loads efficiently, but drought, low water, floods, and
              navigation bottlenecks make service less predictable than a map
              suggests (DNIT, n.d.; Ministério dos Transportes, 2023).
            </p>
            <p className="mt-4 leading-7 text-[#52625a]">
              The Brazilian Highlands and steep coastal ranges require road and
              rail cuts, tunnels, bridges, and energy-intensive climbs. In the
              Amazon, broad rivers and floodplains offer natural transport routes,
              while seasonal high water, wetlands, unstable banks, and long
              distances complicate fixed infrastructure. These physical
              conditions can raise costs and concentrate access around corridors
              and ports.
            </p>
          </article>
          <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#b46c45]"><Anchor size={22} /><p className="font-mono text-xs uppercase tracking-[.16em]">Advantages and trade-offs</p></div>
            <h3 className="mt-4 font-serif text-3xl">Reach markets, with costs along the way.</h3>
            <ul className="mt-4 space-y-3 leading-7 text-[#52625a]">
              <li><strong className="text-[#1e3028]">Advantages:</strong> waterways and ocean shipping move large volumes with lower fuel use per ton; ports link distant production to overseas customers; cabotage links Brazilian ports along the coast.</li>
              <li><strong className="text-[#1e3028]">Disadvantages:</strong> road freight is vulnerable to congestion, poor pavement, long distances, and seasonal washouts; port queues and dredging can add cost; highways and terminals can fragment habitats and increase pressure on forests.</li>
              <li><strong className="text-[#1e3028]">Why geology matters:</strong> relief, soil stability, river depth, and flood behavior determine where routes can be built and maintained. A river is not automatically a reliable shipping channel year-round.</li>
            </ul>
            <p className="mt-4 text-sm leading-6 text-[#52625a]">
              Water transport carries the overwhelming majority of Brazil’s
              international goods trade by volume; domestic cabotage also moves
              cargo between coastal ports (OECD, 2022; ANTAQ, n.d.).
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Trade partners · 2024</p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">China leads Brazil’s goods trade.</h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                Brazil’s 2024 goods exports were about US$337 billion and imports
                about US$263 billion. China was the leading partner, followed by
                the United States, the European Union, and Argentina among the
                major partners reported by the Central Bank (Banco Central do
                Brasil, 2025).
              </p>
              <p className="mt-4 text-sm leading-6 text-[#52625a]">
                These are shares of total goods exports and imports, rounded;
                categories and partner groupings can differ between statistical
                reports.
              </p>
            </div>
            <PartnerTable />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Oceans, currents, and islands</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Brazil faces the South Atlantic.</h2>
          </div>
          <div className="space-y-5 leading-7 text-[#52625a]">
            <p>
              Brazil’s coast borders the Atlantic Ocean for nearly 8,500 km (Ministério da Ciência, Tecnologia e Inovação [MCTI], 2024).
              The Brazil Current carries warm, salty water south along the east
              coast. Farther north, the North Brazil Current flows generally
              northwest. Near the subtropical South Atlantic, the warm Brazil
              Current meets the cooler Malvinas/Falkland Current. These currents
              influence sea-surface temperatures, marine ecosystems, and the
              movement of heat and moisture; winds and atmospheric circulation
              also shape coastal rainfall (NOAA, n.d.; MCTI, 2024).
            </p>
            <p>
              Ocean proximity supports ports, fishing, tourism, offshore energy,
              and coastal cities. It also exposes low-lying shores to storm
              surge, erosion, saltwater intrusion, and sea-level rise. Brazil’s
              international cargo moves mainly by sea through Atlantic ports;
              cabotage connects ports inside the country. Brazil’s large islands
              add distinct livelihoods and identities: Marajó is shaped by
              Amazon estuary communities and ranching; Fernando de Noronha is
              known for conservation and tourism; Ilha Grande combines Atlantic
              Forest, fishing heritage, and tourism (UNESCO World Heritage Centre,
              2019).
            </p>
            <p>
              The coastline is varied rather than uniformly smooth: it includes
              sandy beaches and dunes, mangroves and estuaries, lagoons, rocky
              headlands, cliffs, and sheltered bays. Estuaries and bays provide
              natural harbors and productive habitats, while exposed sandy
              coasts are vulnerable to erosion and development pressure. Brazil’s
              coastal zone includes estuaries, lagoons, mangroves, beaches, and
              rocky shores (MCTI, 2024). This physical diversity supports trade
              and tourism but also makes coastal management locally specific.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#1e3028] text-[#f2eee6]">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.2em] text-[#d5a27b]">Cyclones and tsunamis</p>
            <h2 className="mt-4 font-serif text-4xl">Rare events still matter.</h2>
          </div>
          <div className="space-y-5 leading-7 text-[#d7d8cb]">
            <p>
              Hurricanes are very unusual in the South Atlantic. In March 2004,
              Cyclone Catarina made landfall in Santa Catarina as a Category 2
              hurricane—the only known South Atlantic hurricane to do so. It
              damaged homes, agriculture, and infrastructure. Brazil’s ocean
              basin usually has conditions that inhibit hurricanes, but
              Catarina shows that the risk is not zero (NOAA NESDIS, 2024).
            </p>
            <p>
              Brazil has no frequent destructive tsunami record. However,
              researchers have examined whether the 1755 Lisbon earthquake and
              tsunami crossed the Atlantic and affected parts of Brazil’s
              northern and northeastern coast. A 2022 study found a possible
              coastal deposit in Pernambuco, but the authors describe its link
              to the tsunami as tentative because its age is uncertain. It is
              best presented as a hypothesis under investigation, not a
              confirmed Brazilian disaster (Dourado et al., 2022).
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Field note</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">A country connected by water.</h2>
            <p className="mt-5 leading-7 text-[#52625a]">
              Floods can be both a natural seasonal process and a disaster.
              Brazil’s geography provides valuable river and ocean corridors,
              but the same landscapes create changing risks and uneven access.
            </p>
          </div>
          <div className="rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#b46c45]"><Ship size={22} /><p className="font-mono text-xs uppercase tracking-[.16em]">Takeaway</p></div>
            <p className="mt-5 font-serif text-2xl leading-snug">
              “The route to a port is shaped by more than distance: rivers,
              slopes, floodplains, currents, and coastlines all influence how
              people and goods move.”
            </p>
            <Link href="https://www.gov.br/portos-e-aeroportos/pt-br/assuntos/dados-de-transportes/sistema-de-transportes/hidrovias" target="_blank" className="mt-6 inline-flex items-center gap-2 text-sm text-[#52625a] hover:text-[#b46c45]">
              Explore Brazil’s inland waterways <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">References</p>
          <h2 className="mt-3 font-serif text-4xl">Research notes · APA</h2>
          <ol className="mt-8 space-y-5">
            {references.map((reference) => (
              <li key={reference.url} className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
                {reference.author} ({reference.year}). <em>{reference.title}</em>{" "}
                {"journal" in reference && <em>{reference.journal}</em>}{" "}
                <a href={reference.url} target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">{reference.url}</a>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl border-l-2 border-[#b46c45] pl-4 text-xs leading-5 text-[#52625a]">
            AI-use note: ChatGPT helped organize this research draft and suggest
            sources. Verify details against the linked sources and revise the
            wording in your own voice before submitting.
          </p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-xs text-[#52625a] md:flex-row md:items-center md:justify-between">
        <span>Terra Viva · Brazil</span>
        <Link href="/processes/weathering-mass-wasting-erosion" className="hover:text-[#b46c45]">
          Previous field note · Weathering and erosion
        </Link>
        <span>Earth science project · 2026</span>
      </footer>
    </main>
  );
}
