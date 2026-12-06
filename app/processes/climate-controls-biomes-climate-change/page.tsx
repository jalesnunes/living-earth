import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CloudSun, Leaf, PawPrint, Wind } from "lucide-react";

const references = [
  {
    author: "Alvares, C. A., Stape, J. L., Sentelhas, P. C., de Moraes Gonçalves, J. L., & Sparovek, G.",
    year: "2013",
    title: "Köppen’s climate classification map for Brazil.",
    publication: "Meteorologische Zeitschrift, 22(6), 711–728.",
    url: "https://doi.org/10.1127/0941-2948/2013/0507",
  },
  {
    author: "Centers for Disease Control and Prevention.",
    year: "2025",
    title: "Brazil. CDC Yellow Book 2026: Health information for international travel.",
    url: "https://portugues.cdc.gov/yellow-book/hcp/americas-caribbean/brazil.html",
  },
  {
    author: "Empresa Brasileira de Pesquisa Agropecuária.",
    year: "n.d.-a",
    title: "Copaíba: Copaifera langsdorffii.",
    url: "https://www.embrapa.br/en/web/agencia-de-informacao-tecnologica/tematicas/manejo-florestal/manejo-florestal-nao-madeireiro/copaiba",
  },
  {
    author: "Empresa Brasileira de Pesquisa Agropecuária.",
    year: "n.d.-b",
    title: "Tambaqui.",
    url: "https://www.embrapa.br/en/web/pesca-e-aquicultura/aquagenomica/especies/tambaqui",
  },
  {
    author: "Empresa Brasileira de Pesquisa Agropecuária.",
    year: "n.d.-c",
    title: "Pirarucu.",
    url: "https://www.embrapa.br/en/web/pesca-e-aquicultura/aquagenomica/especies/pirarucu",
  },
  {
    author: "Food and Agriculture Organization of the United Nations.",
    year: "1990",
    title: "Roots, tubers, plantains and bananas in human nutrition: Toxic substances and antinutritional factors.",
    url: "https://www.fao.org/4/t0207e/t0207e08.htm",
  },
  {
    author: "Instituto Brasileiro de Geografia e Estatística.",
    year: "n.d.",
    title: "Biomas brasileiros.",
    url: "https://educa.ibge.gov.br/jovens/conheca-o-brasil/territorio/18307-biomas-brasileiros.html",
  },
  {
    author: "Ministério da Ciência, Tecnologia e Inovação.",
    year: "2024",
    title: "First Biennial Transparency Report of Brazil to the United Nations Framework Convention on Climate Change.",
    url: "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/sirene/publicacoes/relatorios-bienais-de-transparencia-btrs/BRA_BTR1_2024_ENG.pdf",
  },
  {
    author: "G20 Brasil.",
    year: "2024",
    title: "Queimadas e crise do clima: seca de 2023/2024 é a mais severa da história recente, apontam registros.",
    url: "https://www.gov.br/g20/pt-br/noticias/queimadas-e-crise-do-clima-seca-de-2023-2024-e-a-mais-severa-da-historia-recente-apontam-registros",
  },
  {
    author: "Ministério da Agricultura, Pecuária e Abastecimento.",
    year: "n.d.",
    title: "Frutas brasileiras com indicação geográfica.",
    url: "https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/indicacao-geografica/arquivos-publicacoes-ig/catalogo-frutas-brasileiras-com-indicacao-geografica/@@download/file/FRUTAS%20BRASILEIRAS%20COM%20INDICACAO%20GEOGRAFICA.pdf",
  },
  {
    author: "Museu Nacional, Universidade Federal do Rio de Janeiro.",
    year: "n.d.",
    title: "Hura crepitans.",
    url: "https://www.museunacional.ufrj.br/hortobotanico/arvoresearbustos/huracrepitans.html",
  },
  {
    author: "Lopes, M. M., & Nascimento, E. de L.",
    year: "2024",
    title: "Climatology of tornado occurrences in southern Brazil.",
    publication: "Ciência e Natura, 46, e84051.",
    url: "https://doi.org/10.5902/2179460X84051",
  },
  {
    author: "National Oceanic and Atmospheric Administration.",
    year: "n.d.",
    title: "Global atmospheric circulations.",
    url: "https://www.noaa.gov/jetstream/global/global-atmospheric-circulations",
  },
  {
    author: "National Oceanic and Atmospheric Administration, National Environmental Satellite, Data, and Information Service.",
    year: "2024",
    title: "Record-breaking hurricanes tracked by NOAA satellites: The only known hurricane in the South Atlantic—Catarina (2004).",
    url: "https://www.nesdis.noaa.gov/news/record-breaking-hurricanes-tracked-noaa-satellites",
  },
  {
    author: "Nascimento, M. G., Herdies, D. L., & de Souza, D. O.",
    year: "2016",
    title: "The South American water balance: The influence of low-level jets.",
    publication: "Journal of Climate, 29(4), 1429–1449.",
    url: "https://doi.org/10.1175/JCLI-D-15-0065.1",
  },
  {
    author: "Pan American Health Organization.",
    year: "2024",
    title: "Flooding in Brazil—2024.",
    url: "https://www.paho.org/en/health-emergencies/flooding-brazil-2024",
  },
  {
    author: "Royal Meteorological Society.",
    year: "2016",
    title: "An introduction to atmospheric circulation [Video]. YouTube.",
    url: "https://www.youtube.com/watch?v=fDs9MiHk3G8",
  },
  {
    author: "OpenAI.",
    year: "2026",
    title: "ChatGPT [Large language model].",
    url: "https://chatgpt.com/",
  },
];

const climates = [
  { code: "Af", name: "Tropical rainforest", detail: "Hot and humid throughout the year, with no true dry season; common in much of the Amazon." },
  { code: "Am", name: "Tropical monsoon", detail: "Very wet overall, but with a short, relatively drier season; found in parts of northern Brazil." },
  { code: "Aw", name: "Tropical savanna, dry winter", detail: "Warm year-round, with a distinct rainy summer and dry winter; widespread in the Cerrado and central Brazil." },
  { code: "As", name: "Tropical savanna, dry summer", detail: "Warm climate with a comparatively drier summer; occurs in limited coastal and northeastern areas." },
  { code: "BSh", name: "Hot semiarid steppe", detail: "High temperatures and low, irregular rainfall; characteristic of much of the Caatinga interior." },
  { code: "Cfa / Cfb", name: "Humid subtropical, no dry season", detail: "Four more distinct seasons in the South; Cfa has hot summers, while Cfb has milder summers, especially at higher elevations." },
  { code: "Cwa / Cwb / Cwc", name: "Humid subtropical highland, dry winter", detail: "A pronounced dry winter and rainy summer; summer warmth decreases with elevation from Cwa to Cwb and Cwc." },
  { code: "Csa / Csb", name: "Temperate with dry summer", detail: "Small localized areas with a relatively dry summer; warm-summer Csa and milder-summer Csb types." },
];

const biomes = [
  { name: "Amazon", tone: "Wet tropical forest", detail: "Vast river basin and rainforest; seasonal floods, forest products, fishing, and diverse Indigenous and riverine cultures." },
  { name: "Cerrado", tone: "Tropical savanna", detail: "Grasslands, shrublands, and woodland; a major agricultural region and the headwaters of many Brazilian rivers." },
  { name: "Caatinga", tone: "Seasonally dry woodland", detail: "Brazil’s semiarid region, with drought-adapted plants and communities shaped by seasonal water scarcity." },
  { name: "Atlantic Forest", tone: "Coastal forest mosaic", detail: "A highly diverse forest along the populated coast, now fragmented by cities, farms, and infrastructure." },
  { name: "Pantanal", tone: "Tropical wetland", detail: "A vast floodplain where annual water cycles support ranching, fishing, tourism, and wildlife." },
  { name: "Pampa", tone: "Temperate grassland", detail: "Open grasslands in the far south, long associated with livestock, ranching traditions, and distinctive regional identity." },
];

function ClimateMap() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6]">
      <div className="border-b border-[#1e3028]/10 p-5 sm:p-6">
        <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">Brazil · Köppen classification</p>
        <h3 className="mt-2 font-serif text-2xl">A climate map built from weather-station data.</h3>
      </div>
      <iframe
        title="Köppen climate classification map for Brazil by Alvares and colleagues"
        src="https://www.lerf.eco.br/img/publicacoes/Alvares_etal_2014.pdf#page=7&view=FitH"
        className="h-[440px] w-full bg-[#e6e7d8] sm:h-[560px]"
        loading="lazy"
      />
      <figcaption className="p-5 text-xs leading-5 text-[#52625a]">
        Figure 6 in Alvares et al. (2013) maps Brazil’s Köppen climate types using
        monthly temperature and precipitation observations from 2,950 weather
        stations. If the PDF viewer is blocked, open the source article below.
        <a className="ml-1 underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]" href="https://doi.org/10.1127/0941-2948/2013/0507" target="_blank" rel="noreferrer">View source <ArrowUpRight className="inline" size={12} /></a>
      </figcaption>
    </figure>
  );
}

function CirculationDiagram() {
  return (
    <figure className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-5 sm:p-7">
      <svg viewBox="0 0 720 245" role="img" aria-labelledby="circulation-title circulation-desc" className="w-full">
        <title id="circulation-title">Brazil’s location across the tropics and subtropics</title>
        <desc id="circulation-desc">A latitude diagram places the equator, the Intertropical Convergence Zone, Brazil’s tropical interior, and the Tropic of Capricorn from north to south.</desc>
        <rect x="8" y="8" width="704" height="225" rx="16" fill="#e6e7d8" />
        <rect x="86" y="58" width="540" height="118" rx="10" fill="#668c8b" opacity=".18" />
        <line x1="85" y1="70" x2="635" y2="70" stroke="#b46c45" strokeWidth="3" strokeDasharray="9 7" />
        <line x1="85" y1="123" x2="635" y2="123" stroke="#1e3028" strokeWidth="2" />
        <line x1="85" y1="170" x2="635" y2="170" stroke="#9e794c" strokeWidth="3" strokeDasharray="9 7" />
        <text x="102" y="58" fill="#1e3028" fontSize="14" fontFamily="Arial, sans-serif">ITCZ shifts north and south by season</text>
        <text x="102" y="116" fill="#1e3028" fontSize="14" fontFamily="Arial, sans-serif">Equator · northern Brazil</text>
        <text x="102" y="164" fill="#1e3028" fontSize="14" fontFamily="Arial, sans-serif">Tropic of Capricorn · southern Brazil</text>
        <path d="M535 34 C495 52 495 76 535 94" fill="none" stroke="#b46c45" strokeWidth="5" strokeLinecap="round" />
        <path d="M528 81 l12 13 9-15" fill="none" stroke="#b46c45" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M535 145 C575 162 575 186 535 204" fill="none" stroke="#668c8b" strokeWidth="5" strokeLinecap="round" />
        <path d="M529 191 l8 14 13-11" fill="none" stroke="#668c8b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="556" y="48" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Moist trade winds</text>
        <text x="556" y="222" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Southern westerlies</text>
        <text x="355" y="221" textAnchor="middle" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">Most of Brazil lies in the Hadley-cell tropics; the South reaches into the mid-latitudes.</text>
      </svg>
      <figcaption className="mt-2 text-xs leading-5 text-[#52625a]">
        Schematic only. Seasonal ITCZ movement and trade-wind moisture help shape
        tropical rainfall; westerly disturbances and cold fronts affect the South
        (NOAA, n.d.; Nascimento et al., 2016).
      </figcaption>
    </figure>
  );
}

export default function ClimateControlsBiomesClimateChangePage() {
  return (
    <main className="min-h-screen bg-[#f2eee6] text-[#1e3028]">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-8">
        <Link href="/" className="font-serif text-xl">Terra Viva</Link>
        <Link href="/" className="flex items-center gap-2 text-sm text-[#52625a] transition-colors hover:text-[#b46c45]"><ArrowLeft size={16} /> Back home</Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 pb-12 pt-12">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Brazil · Climate and living systems</p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[.95] tracking-[-.04em] sm:text-8xl">One country, many climates and living worlds.</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#52625a]">
          Brazil stretches from the Equator to the subtropics. Its position,
          ocean-facing winds, immense land area, and elevation create a wide
          range of weather, climate zones, biomes, and ways of life.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Tropical circulation brings heat and Atlantic moisture"],
            ["02", "Twelve Köppen subtypes describe Brazil’s climate range"],
            ["03", "Six major biomes support distinct communities and species"],
          ].map(([number, label]) => <div key={number} className="border-t border-[#1e3028]/20 pt-4"><p className="font-mono text-xs text-[#b46c45]">{number}</p><p className="mt-2 font-serif text-xl">{label}</p></div>)}
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div><div className="flex items-center gap-3 text-[#b46c45]"><Wind size={20} /><p className="font-mono text-xs uppercase tracking-[.16em]">Global position and weather patterns</p></div><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Brazil sits between the Equator and the westerlies.</h2></div>
            <div className="space-y-5 leading-7 text-[#52625a]">
              <p>Most of Brazil lies between the Equator and the Tropic of Capricorn, inside the tropical belt influenced by the Hadley circulation. Warm air rises in the tropics, and the northeast and southeast trade winds carry moisture from the Atlantic toward northern and central Brazil. Where these winds converge near the seasonal Intertropical Convergence Zone (ITCZ), rising air helps produce heavy tropical rainfall. Because the ITCZ shifts with the Sun through the year, rainfall seasons differ across the country (NOAA, n.d.).</p>
              <p>The Amazon also recycles large amounts of water through evaporation and plant transpiration. Seasonal winds and the South American low-level jet can transport water vapor from the Amazon toward central and southern South America, helping feed rainfall farther south. In southern Brazil, the country extends into the mid-latitudes, where westerly disturbances, cold fronts, and subtropical circulation bring changing weather and cooler winters (Nascimento et al., 2016).</p>
            </div>
          </div>
          <div className="mt-10"><CirculationDiagram /></div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><div className="flex items-center gap-3 text-[#b46c45]"><CloudSun size={20} /><p className="font-mono text-xs uppercase tracking-[.16em]">Severe weather</p></div><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Flood, drought, fire, and rare cyclones.</h2></div>
          <div className="space-y-5 leading-7 text-[#52625a]">
            <p><strong className="text-[#1e3028]">Floods:</strong> Heavy rain can overflow rivers and inundate cities. In April–May 2024, severe flooding in Rio Grande do Sul affected hundreds of municipalities. By June 10, PAHO reported 173 deaths, 38 people missing, and more than 423,000 displaced (Pan American Health Organization [PAHO], 2024).</p>
            <p><strong className="text-[#1e3028]">Drought and wildfires:</strong> The Amazon experienced an exceptional drought in 2023–2024, with low river levels and widespread fire risk. Satellite monitoring reported about 11 million hectares burned in the Amazon from January 1 to September 22, 2024. Fires also affected the Cerrado and Pantanal. Fire is part of some ecosystems’ natural cycles, but severe drought, land clearing, and human-set fires can cause destructive, smoky conditions (G20 Brasil, 2024).</p>
            <p><strong className="text-[#1e3028]">Tropical cyclones:</strong> Hurricanes are exceptionally rare in the South Atlantic. In March 2004, Cyclone Catarina made landfall in Santa Catarina as a Category 2 hurricane. It remains the only known hurricane recorded in the South Atlantic (National Oceanic and Atmospheric Administration’s National Environmental Satellite, Data, and Information Service [NOAA NESDIS], 2024).</p>
            <p><strong className="text-[#1e3028]">Tornadoes and hail:</strong> Severe thunderstorms can produce hail, damaging winds, and occasional tornadoes, particularly in southern Brazil. A 2024 climatology documented tornado reports concentrated in Rio Grande do Sul, Santa Catarina, and southwestern Paraná; records remain incomplete, so the true frequency is uncertain (Lopes & Nascimento, 2024).</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">Köppen climate classification</p><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Tropical climates dominate, with subtropical climates in the South.</h2><p className="mt-5 leading-7 text-[#52625a]">Alvares and colleagues classified Brazil using station observations. The map shows regional patterns; climate boundaries are gradual, and the smaller C types cover limited areas (Alvares et al., 2013).</p></div>
            <ClimateMap />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {climates.map((climate) => <article key={climate.code} className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-5"><p className="font-mono text-xs uppercase tracking-[.12em] text-[#b46c45]">{climate.code}</p><h3 className="mt-2 font-serif text-xl">{climate.name}</h3><p className="mt-3 text-sm leading-6 text-[#52625a]">{climate.detail}</p></article>)}
          </div>
          <p className="mt-5 text-xs leading-5 text-[#52625a]">Brazil’s Köppen map includes 12 subtypes: Af, Am, Aw, As, BSh, Cfa, Cfb, Cwa, Cwb, Cwc, Csa, and Csb. The codes above group related types to keep the map legend readable (Alvares et al., 2013).</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><div className="flex items-center gap-3 text-[#b46c45]"><Leaf size={20} /><p className="font-mono text-xs uppercase tracking-[.16em]">Biomes and people</p></div><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Six biomes, many ways of living.</h2><p className="mt-5 leading-7 text-[#52625a]">IBGE recognizes six major continental biomes. They do not define hard cultural borders: people, languages, markets, rivers, and migration connect regions across them (IBGE, n.d.).</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {biomes.map((biome) => <article key={biome.name} className="rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-5"><p className="font-mono text-[.65rem] uppercase tracking-[.14em] text-[#b46c45]">{biome.tone}</p><h3 className="mt-2 font-serif text-2xl">{biome.name}</h3><p className="mt-3 text-sm leading-6 text-[#52625a]">{biome.detail}</p></article>)}
          </div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6"><h3 className="font-serif text-2xl">Do biomes unite or divide?</h3><p className="mt-3 leading-7 text-[#52625a]">They can do both. Distinct climates and ecosystems support different livelihoods—fishing, forest gathering, farming, ranching, and tourism—and help shape regional identities. At the same time, rivers, food systems, conservation, and shared exposure to drought, fire, or floods connect people across biome boundaries. Conflict can arise when land use, mining, farming, conservation, and Indigenous or traditional rights compete for space.</p></article>
          <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6"><h3 className="font-serif text-2xl">Climate change raises the stakes.</h3><p className="mt-3 leading-7 text-[#52625a]">Heat and rainfall shifts can intensify drought, fire weather, and flood risk. The 2023–2024 drought and fires and the 2024 southern floods show why biome protection and climate adaptation affect health, food production, water, and regional economies (Ministério da Ciência, Tecnologia e Inovação [MCTI], 2024; PAHO, 2024).</p></article>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div><div className="flex items-center gap-3 text-[#b46c45]"><Leaf size={20} /><p className="font-mono text-xs uppercase tracking-[.16em]">Native plants</p></div><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Plants provide food, materials, and medicine.</h2></div>
            <div className="space-y-5 leading-7 text-[#52625a]">
              <p><strong className="text-[#1e3028]">Açaí and guaraná:</strong> Amazonian plants and products central to regional diets and livelihoods. Guaraná is also used in beverages and other commercial products; its cultivation is tied to Sateré-Mawé cultural history (Ministério da Agricultura, Pecuária e Abastecimento, n.d.; IBGE, n.d.).</p>
              <p><strong className="text-[#1e3028]">Copaíba:</strong> Native copaíba trees produce an oil-resin used in traditional practices and in cosmetic and pharmaceutical products (Empresa Brasileira de Pesquisa Agropecuária [Embrapa], n.d.-a).</p>
              <p><strong className="text-[#1e3028]">Hazards:</strong> The native assacu tree (<em>Hura crepitans</em>) has a highly irritating, poisonous latex; it should not be handled casually (Museu Nacional, n.d.). Cassava is a culturally important staple food, but raw or inadequately processed roots can contain cyanogenic compounds that release hydrogen cyanide. Traditional processing reduces this risk, so cassava should be eaten prepared as food, not raw (Food and Agriculture Organization of the United Nations [FAO], 1990).</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div><div className="flex items-center gap-3 text-[#b46c45]"><PawPrint size={20} /><p className="font-mono text-xs uppercase tracking-[.16em]">Native animals</p></div><h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">Wildlife supports food, livelihoods, and tourism.</h2></div>
          <div className="space-y-5 leading-7 text-[#52625a]">
            <p><strong className="text-[#1e3028]">Tambaqui</strong> and <strong className="text-[#1e3028]">pirarucu</strong> are native Amazonian fish that provide food and support fisheries and aquaculture. Embrapa describes tambaqui as Brazil’s leading native farmed fish and pirarucu as a valuable species for sustainable aquaculture (Embrapa, n.d.-b, n.d.-c). Native bees and other wildlife also support pollination, forest regeneration, and ecotourism.</p>
            <p>Brazil’s large-scale cattle, horse, and poultry farming relies mainly on domesticated species introduced from elsewhere; there is no native large animal widely used as a farm or transport animal in the way horses or cattle are. Native wildlife’s value is strongest in food systems, fishing, ecosystem services, and tourism.</p>
            <p><strong className="text-[#1e3028]">Animals to respect:</strong> Venomous snakes, especially jararacas and related <em>Bothrops</em> species, are a real hazard in many regions. Scorpions and some spiders can also cause serious injury. The CDC notes that most Brazilian snakebite cases are associated with <em>Bothrops</em> snakes; deaths are rare, but bites require prompt medical care (Centers for Disease Control and Prevention [CDC], 2025).</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#1e3028] text-[#f2eee6]">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-[.7fr_1.3fr]">
          <div><p className="font-mono text-xs uppercase tracking-[.2em] text-[#d5a27b]">Watch · atmosphere</p><h2 className="mt-4 font-serif text-4xl">How global winds shape weather.</h2></div>
          <div><div className="aspect-video overflow-hidden rounded-2xl border border-[#f2eee6]/15 bg-black"><iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/fDs9MiHk3G8" title="Royal Meteorological Society: An introduction to atmospheric circulation" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><p className="mt-3 text-xs leading-5 text-[#d7d8cb]">Royal Meteorological Society video introduces the global circulation cells, trade winds, ITCZ, and Coriolis effect. Apply those patterns to Brazil’s location in the tropical and subtropical belts.</p></div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">References</p><h2 className="mt-3 font-serif text-4xl">Research notes · APA</h2>
          <ol className="mt-8 space-y-5">{references.map((reference) => <li key={reference.url} className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">{reference.author} ({reference.year}). <em>{reference.title}</em>{"publication" in reference && <> <em>{reference.publication}</em></>}{" "}<a href={reference.url} target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">{reference.url}</a></li>)}</ol>
          <p className="mt-8 max-w-3xl border-l-2 border-[#b46c45] pl-4 text-xs leading-5 text-[#52625a]">AI-use note: ChatGPT helped organize this research draft and suggest sources. Verify details against the linked sources and revise the wording in your own voice before submitting.</p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-xs text-[#52625a] md:flex-row md:items-center md:justify-between"><span>Terra Viva · Brazil</span><Link href="/processes/fluvial-processes-oceans-coastlines" className="hover:text-[#b46c45]">Previous field note · Fluvial processes and coasts</Link><span>Earth science project · 2026</span></footer>
    </main>
  );
}
