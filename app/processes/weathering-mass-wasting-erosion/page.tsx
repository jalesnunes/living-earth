import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Layers3, Mountain, Waves } from "lucide-react";

const references = [
  {
    author: "Agência Nacional de Águas e Saneamento Básico.",
    year: "n.d.",
    title: "Rio Amazonas.",
    url: "https://www.gov.br/ana/pt-br/panorama-das-aguas/divisoes-hidrograficas/rios-do-brasil/rio-amazonas",
  },
  {
    author: "Companhia de Desenvolvimento dos Vales do São Francisco e do Parnaíba.",
    year: "n.d.",
    title: "Controle de processos erosivos.",
    url: "https://www.gov.br/codevasf/pt-br/assuntos/revitalizacao-de-bacias-hidrograficas/recuperacao-hidroambiental/controle-de-processos-erosivos",
  },
  {
    author: "Centro Nacional de Monitoramento e Alertas de Desastres Naturais.",
    year: "2023",
    title: "Estudo do Cemaden e do Inpe identifica pela primeira vez a ocorrência de uma região árida no país.",
    url: "https://www.gov.br/cemaden/pt-br/assuntos/noticias-cemaden/estudo-do-cemaden-e-do-inpe-identifica-pela-primeira-vez-a-ocorrencia-de-uma-regiao-arida-no-pais",
  },
  {
    author: "Centro Nacional de Monitoramento e Alertas de Desastres Naturais.",
    year: "n.d.",
    title: "O alerta.",
    url: "https://www2.cemaden.gov.br/o-alerta/",
  },
  {
    author: "Departamento Nacional de Infraestrutura de Transportes.",
    year: "n.d.",
    title: "Hidrovia do São Francisco.",
    url: "https://www.gov.br/dnit/pt-br/assuntos/aquaviario/intervencao-em-hidrovias/hidrovias-1/hidrovia-do-sao-francisco",
  },
  {
    author: "Empresa Brasileira de Pesquisa Agropecuária.",
    year: "n.d.-a",
    title: "Controle da erosão.",
    url: "https://www.embrapa.br/web/agencia-de-informacao-tecnologica/tematicas/sistema-plantio-direto/fundamentos/beneficios/ao-solo/controle-da-erosao",
  },
  {
    author: "Empresa Brasileira de Pesquisa Agropecuária.",
    year: "n.d.-b",
    title: "Formação do solo tropical.",
    url: "https://www.embrapa.br/web/agencia-de-informacao-tecnologica/tematicas/solos-tropicais/formacao-do-solo-tropical",
  },
  {
    author: "Instituto Brasileiro de Geografia e Estatística.",
    year: "2019",
    title: "Rio São Francisco faz ligação estratégica entre regiões do país e pede passagem.",
    url: "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/23113-rio-sao-francisco-faz-ligacao-estrategica-entre-regioes-do-pais-e-pede-passagem",
  },
  {
    author: "Ministério da Integração e do Desenvolvimento Regional.",
    year: "2022",
    title: "Defesa Civil Nacional se mobiliza para prestar auxílio a Petrópolis (RJ) após fortes chuvas no município.",
    url: "https://www.gov.br/mdr/pt-br/noticias/defesa-civil-nacional-se-mobiliza-para-prestar-auxilio-a-petropolis-rj-apos-fortes-chuvas-no-municipio",
  },
  {
    author: "Ministério do Meio Ambiente e Mudança do Clima.",
    year: "2026",
    title: "MMA apresenta avanços e perspectivas para reduzir efeitos da mudança do clima.",
    url: "https://www.gov.br/mma/pt-br/noticias/mma-apresenta-avancos-e-perspectivas-para-reduzir-efeitos-da-mudanca-do-clima",
  },
  {
    author: "Secretaria do Meio Ambiente e Infraestrutura do Rio Grande do Sul.",
    year: "n.d.",
    title: "Areais.",
    url: "https://sema.rs.gov.br/areais",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-a",
    title: "Apoio a municípios da região Norte do Brasil.",
    url: "https://www.sgb.gov.br/apoio-regiao-norte-brasil",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-b",
    title: "Intemperismo e erosão.",
    url: "https://sgbeduca.sgb.gov.br/jovens_geociencias_intemperismo_erosao.html",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-c",
    title: "A Bacia do Paraná.",
    url: "https://sgbeduca.sgb.gov.br/adultos_geociencias_bacia_parana.html",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-d",
    title: "Varvitos: um registro geológico ano a ano.",
    url: "https://sgb.gov.br/varvitos-um-registro-geologico-ano-a-ano",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-e",
    title: "Cartografia de perigo geológico.",
    url: "https://sgb.gov.br/pt/cartografia-de-perigo-geologico",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "n.d.-f",
    title: "Carste de Lagoa Santa.",
    url: "https://www.sgb.gov.br/geossit/geossitios/ver/2053",
  },
  {
    author: "Serviço Geológico do Brasil.",
    year: "2023",
    title: "Risk of soil erosion by water in Brazil: 2000–2021.",
    url: "https://www.sgb.gov.br/isagro/media/downloads/indicadores_erosao/tn_04_risk_water_erosion_brazil_2000_2021_setptember2023.pdf",
  },
  {
    author: "UNESCO World Heritage Centre.",
    year: "2024",
    title: "Lençóis Maranhenses National Park.",
    url: "https://whc.unesco.org/en/list/1611/",
  },
  {
    author: "United States Geological Survey.",
    year: "1998",
    title: "Exchanges of sediment between the flood plain and channel of the Amazon River in Brazil.",
    url: "https://pubs.usgs.gov/publication/70021078",
  },
];

function ErosionDiagram() {
  return (
    <figure className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
        From raindrop to gully
      </p>
      <svg
        viewBox="0 0 760 270"
        role="img"
        aria-labelledby="erosion-title erosion-description"
        className="mt-4 w-full"
      >
        <title id="erosion-title">Stages of water erosion on exposed soil</title>
        <desc id="erosion-description">
          Rain impacts bare soil, runoff removes a thin sheet, small rills form,
          and concentrated flow can enlarge them into gullies.
        </desc>
        <rect x="12" y="16" width="736" height="220" rx="16" fill="#e6e7d8" />
        <path d="M35 178 Q120 166 210 177 T390 176 T570 179 T725 174 L725 225 L35 225Z" fill="#9e794c" opacity=".8" />
        <path d="M35 202 Q120 192 210 203 T390 202 T570 204 T725 199" fill="none" stroke="#1e3028" strokeWidth="2" />
        <g stroke="#52625a" strokeWidth="3" strokeLinecap="round">
          <path d="M83 52l-8 18"/><path d="M118 44l-8 18"/><path d="M150 54l-8 18"/>
          <path d="M275 49l-8 18"/><path d="M310 42l-8 18"/><path d="M348 55l-8 18"/>
          <path d="M465 46l-8 18"/><path d="M501 54l-8 18"/><path d="M542 43l-8 18"/>
          <path d="M650 50l-8 18"/><path d="M683 42l-8 18"/>
        </g>
        <path d="M42 150 Q92 146 165 154" fill="none" stroke="#668c8b" strokeWidth="5" strokeLinecap="round" />
        <path d="M229 158 Q267 153 300 159 L333 157 Q364 158 389 163" fill="none" stroke="#668c8b" strokeWidth="5" strokeLinecap="round" />
        <path d="M412 159 C443 166 458 169 479 178 C502 186 520 183 545 187" fill="none" stroke="#668c8b" strokeWidth="5" strokeLinecap="round" />
        <path d="M580 161 C591 175 599 185 605 202 C612 218 621 219 629 202 C638 183 650 175 665 164" fill="none" stroke="#668c8b" strokeWidth="7" strokeLinecap="round" />
        <circle cx="100" cy="165" r="5" fill="#b46c45"/><circle cx="122" cy="168" r="4" fill="#b46c45"/>
        <circle cx="286" cy="168" r="5" fill="#b46c45"/><circle cx="325" cy="170" r="4" fill="#b46c45"/>
        <circle cx="486" cy="185" r="5" fill="#b46c45"/><circle cx="519" cy="190" r="4" fill="#b46c45"/>
        <text x="110" y="113" textAnchor="middle" fill="#1e3028" fontSize="15" fontFamily="Georgia, serif">Splash + sheet</text>
        <text x="302" y="113" textAnchor="middle" fill="#1e3028" fontSize="15" fontFamily="Georgia, serif">Inter-rill</text>
        <text x="492" y="113" textAnchor="middle" fill="#1e3028" fontSize="15" fontFamily="Georgia, serif">Rill</text>
        <text x="625" y="113" textAnchor="middle" fill="#1e3028" fontSize="15" fontFamily="Georgia, serif">Gully</text>
        <text x="380" y="255" textAnchor="middle" fill="#52625a" fontSize="12" fontFamily="Arial, sans-serif">More concentrated runoff → larger channels and greater soil loss</text>
      </svg>
      <figcaption className="mt-2 text-xs leading-5 text-[#52625a]">
        Erosion begins when exposed soil loses particles to raindrop impact and
        runoff. Vegetation and crop residue protect the surface (Embrapa,
        n.d.-a).
      </figcaption>
    </figure>
  );
}

export default function WeatheringMassWastingErosionPage() {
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
          Brazil · Surface processes
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-6xl leading-[.95] tracking-[-.04em] sm:text-8xl">
          Weathering, rivers, and moving ground.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#52625a]">
          Rain, rivers, wind, and gravity continually reshape Brazil. These
          processes build soils and floodplains, but they can also move hillsides,
          shift riverbanks, and threaten homes, farms, roads, and water supplies.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Warm, wet climates speed chemical weathering"],
            ["02", "Floodplains and riverbanks are always changing"],
            ["03", "Desertification is a growing regional concern"],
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
              <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
                Weathering
              </p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
                Water transforms Brazil’s rocks.
              </h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                In Brazil’s tropical and subtropical regions, warmth, rainfall,
                and biological activity make chemical weathering especially
                important. It breaks down minerals and helps form deep, highly
                weathered soils (Embrapa, n.d.-b).
              </p>
            </div>
            <div className="space-y-4">
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">Hydrolysis</p>
                <p className="mt-3 leading-7 text-[#52625a]">
                  Water reacts with silicate minerals such as feldspar. The
                  reaction changes the original minerals into clay minerals and
                  releases dissolved ions. This is a major pathway for the
                  alteration of common Brazilian rocks and the formation of
                  weathered soil profiles (SGB, n.d.-b).
                </p>
              </article>
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">Carbonation</p>
                <p className="mt-3 leading-7 text-[#52625a]">
                  In limestone landscapes such as the Lagoa Santa karst in
                  Minas Gerais, carbon dioxide dissolved in rainwater forms weak carbonic
                  acid. It dissolves carbonate minerals and can enlarge cracks
                  into caves and underground drainage systems in limestone
                  regions. Carbonic acid and water also help alter minerals in
                  soils and rocks (SGB, n.d.-b; SGB, n.d.-f).
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Mass wasting
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
              When saturated slopes fail.
            </h2>
            <p className="mt-5 leading-7 text-[#52625a]">
              Intense rain can saturate steep soil and weathered rock, raise
              water pressure in the ground, and trigger landslides or debris
              flows. Cutting slopes, removing vegetation, and building on
              unstable hillsides can increase the danger.
            </p>
          </div>
          <article className="rounded-2xl bg-[#1e3028] p-7 text-[#f2eee6] sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[.16em] text-[#d7aa8b]">
              Case study · Petrópolis, Rio de Janeiro
            </p>
            <h3 className="mt-3 font-serif text-3xl">February 15, 2022</h3>
            <p className="mt-4 leading-7 text-[#f2eee6]/85">
              About 200 mm of rain fell in less than four hours. The storm
              triggered 241 reported landslides, flooding, and severe damage in
              residential neighborhoods; the disaster ultimately killed more
              than 230 people (Ministério da Integração e do Desenvolvimento
              Regional, 2022; G20, 2024).
            </p>
            <div className="mt-6 border-t border-white/20 pt-5">
              <p className="font-serif text-xl">Risk reduction after the disaster</p>
              <p className="mt-3 text-sm leading-6 text-[#f2eee6]/75">
                CEMADEN monitors vulnerable municipalities and issues alerts for
                landslides and floods. The Geological Survey maps slope hazards
                to guide planning, while federal recovery programs have funded
                slope-containment works in Petrópolis. Alerts help people act;
                long-term safety also depends on drainage, stable construction,
                land-use decisions, and relocating homes from the highest-risk
                slopes (CEMADEN, n.d.; SGB, n.d.-e; G20, 2024).
              </p>
            </div>
          </article>
        </div>
        <div className="mt-10 rounded-2xl border border-[#1e3028]/10 bg-[#e6e7d8] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-[1fr_1fr] sm:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">Watch · CEMADEN</p>
              <h3 className="mt-2 font-serif text-2xl">How Brazil monitors landslide risk</h3>
              <p className="mt-3 text-sm leading-6 text-[#52625a]">
                A short overview of GEORISK, the national system for monitoring
                and forecasting landslide risk.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#1e3028]/10 bg-white">
              <iframe
                className="aspect-video w-full"
                src="https://www.youtube-nocookie.com/embed/3huXSEXnX_E"
                title="CEMADEN launches the GEORISK landslide-risk forecasting system"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
            Water erosion
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 className="font-serif text-4xl tracking-[-.03em]">
                Runoff can reshape the ground in minutes.
              </h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                Raindrops detach soil particles (splash erosion). Runoff then
                removes a thin layer (sheet erosion), gathers into small
                channels (rills), and can cut deep gullies. Where a river bends,
                faster flow commonly erodes the outer bank while sediment
                settles on the inner bank. Removing vegetation and exposing
                soil to intense rain increases these processes (Embrapa,
                n.d.-a; SGB, n.d.-b).
              </p>
            </div>
            <ErosionDiagram />
          </div>

          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
              Two major rivers
            </p>
            <h3 className="mt-3 font-serif text-3xl">Different rivers, connected lives.</h3>
            <div className="mt-7 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">Amazon Basin</p>
                    <h4 className="mt-2 font-serif text-3xl">Amazon River</h4>
                  </div>
                  <Waves className="text-[#9e794c]" size={24} />
                </div>
                <dl className="mt-6 grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 text-sm leading-6">
                  <dt className="font-semibold">Headwaters</dt><dd className="text-[#52625a]">Andes of Peru; the exact farthest source depends on how the river system is defined.</dd>
                  <dt className="font-semibold">Length</dt><dd className="text-[#52625a]">About 6,900 km (ANA estimate).</dd>
                  <dt className="font-semibold">Mean flow</dt><dd className="text-[#52625a]">About 210,000 m³/s at the mouth; seasonal floods are much higher.</dd>
                  <dt className="font-semibold">Mouth</dt><dd className="text-[#52625a]">A broad estuary entering the Atlantic near Marajó Island; this is not a single, simple delta front.</dd>
                  <dt className="font-semibold">Channel</dt><dd className="text-[#52625a]">Complex and often anabranching: channels divide around islands and reconnect; some reaches and tributaries meander.</dd>
                </dl>
                <p className="mt-5 border-t border-[#1e3028]/10 pt-4 text-xs leading-5 text-[#52625a]">
                  Length and average discharge: ANA (n.d.). Channel descriptions:
                  Park and Latrubesse (2015); Mertes et al. (1996).
                </p>
              </article>

              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">São Francisco Basin</p>
                    <h4 className="mt-2 font-serif text-3xl">São Francisco River</h4>
                  </div>
                  <Mountain className="text-[#9e794c]" size={24} />
                </div>
                <dl className="mt-6 grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 text-sm leading-6">
                  <dt className="font-semibold">Headwaters</dt><dd className="text-[#52625a]">Serra da Canastra National Park, Minas Gerais.</dd>
                  <dt className="font-semibold">Length</dt><dd className="text-[#52625a]">About 2,700 km.</dd>
                  <dt className="font-semibold">Mean flow</dt><dd className="text-[#52625a]">Around 2,600 m³/s near the mouth in the DNIT reference; flow varies with season and reservoir operations.</dd>
                  <dt className="font-semibold">Mouth</dt><dd className="text-[#52625a]">Atlantic Ocean at the Sergipe–Alagoas border, through a changing estuary and coastal mouth.</dd>
                  <dt className="font-semibold">Channel</dt><dd className="text-[#52625a]">Its form changes by reach; meanders and floodplain channels occur, alongside regulated and dammed sections.</dd>
                </dl>
                <p className="mt-5 border-t border-[#1e3028]/10 pt-4 text-xs leading-5 text-[#52625a]">
                  Source, length, and mouth: IBGE (2019). Discharge and reaches:
                  DNIT (n.d.); channel changes: de Campos et al. (2025).
                </p>
              </article>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                Why river erosion matters
              </p>
              <h3 className="mt-3 font-serif text-3xl">Land, homes, transport, and food.</h3>
            </div>
            <div className="space-y-4 leading-7 text-[#52625a]">
              <p>
                Amazon floodplains support fishing, farming, transport, and
                riverbank settlements. Natural bank migration—known locally as
                <em> terras caídas</em> when large banks collapse—can remove
                yards, homes, fields, and access paths. Sediment bars can also
                change boat routes and landing places (SGB, n.d.-a; Park & Latrubesse, 2015; Mertes et
                al., 1996).
              </p>
              <p>
                The São Francisco supplies cities, irrigation, fisheries,
                hydropower, and navigation across a mostly semi-arid region.
                Erosion and sedimentation can damage farmland and infrastructure,
                reduce channel depth, and affect water quality. The river’s
                flood and sediment dynamics are also altered by dams, land use,
                and loss of riparian vegetation (IBGE, 2019; DNIT, n.d.).
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-[#1e3028] p-7 text-[#f2eee6] sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[.16em] text-[#d7aa8b]">
              Public response
            </p>
            <h3 className="mt-3 font-serif text-3xl">What can reduce erosion risk?</h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <p className="text-sm leading-6 text-[#f2eee6]/80">
                The Geological Survey maps riverbank hazards and visits
                communities to assess unstable slopes. Civil Defense and local
                governments can use these maps for monitoring, warning,
                temporary evacuation, and safer land-use decisions. In 2025,
                families from the Quilombo do Arapemã area in Pará received
                support for relocation after severe riverbank erosion threatened
                their homes (SGB, n.d.-a; INCRA, 2026).
              </p>
              <p className="text-sm leading-6 text-[#f2eee6]/80">
                In the São Francisco basin, Codevasf projects protect springs,
                restore native riparian vegetation, stabilize gullies and
                streambanks, and build soil-and-water conservation structures.
                These measures slow runoff and reduce sediment entering
                waterways (Codevasf, n.d.).
              </p>
            </div>
            <a href="https://www.gov.br/codevasf/pt-br/assuntos/revitalizacao-de-bacias-hidrograficas/recuperacao-hidroambiental/controle-de-processos-erosivos" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-[#f2eee6]/50 pb-1 text-xs font-semibold text-[#f2eee6] hover:text-[#e4c9a7]">
              See Codevasf erosion-control actions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Wind erosion
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
              Localized, but worth preventing.
            </h2>
          </div>
          <div className="space-y-4 leading-7 text-[#52625a]">
            <p>
              Wind erosion is uncommon nationally compared with water erosion
              (SGB, 2023).
              It is most likely where soil is dry, flat, loose, and uncovered.
              In southwest Rio Grande do Sul, sandy areas called <em>areais</em>
              occur in a landscape known for <em>arenização</em>. They are not
              a classic wind-built desert: natural sandy deposits and water
              erosion are part of the process, and land use can make exposed
              soil more vulnerable (SGB, n.d.-a; Secretaria do Meio Ambiente e
              Infraestrutura do Rio Grande do Sul [SEMA-RS], n.d.).
            </p>
            <p>
              Embrapa promotes soil-conservation practices that also reduce
              wind loss: keep living plants or crop residue on the ground,
              reduce intensive tillage, rotate crops, and use vegetated
              windbreaks where appropriate. These practices also reduce
              raindrop splash and runoff (Embrapa, n.d.-a).
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
            Deserts and desertification
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[.8fr_1.2fr]">
            <div>
              <h2 className="font-serif text-4xl tracking-[-.03em]">
                Brazil’s drylands are changing.
              </h2>
              <p className="mt-5 leading-7 text-[#52625a]">
                Brazil does not have a vast, classic erg, reg, or hamada desert.
                However, a Cemaden–INPE climate analysis found a small area
                classified as arid in northern Bahia for 1990–2020—the first
                such area identified in the country’s record. Aridity means
                long-term water deficit; desertification is broader land
                degradation in drylands, intensified by drought and
                unsustainable land use (Cemaden, 2023).
              </p>
              <p className="mt-4 leading-7 text-[#52625a]">
                The semi-arid Northeast and parts of northern Minas Gerais are
                susceptible to desertification. The federal PAB Brasil
                2025–2045 plan includes the Recaatingar program to restore
                degraded Caatinga lands and support water-saving practices
                (Ministério do Meio Ambiente e Mudança do Clima, 2026).
              </p>
            </div>
            <div className="space-y-4">
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                  Desert-like, not desert
                </p>
                <h3 className="mt-2 font-serif text-2xl">Lençóis Maranhenses</h3>
                <p className="mt-3 text-sm leading-6 text-[#52625a]">
                  This coastal dune field resembles a desert and includes
                  migrating crescent-shaped barchans. It is semi-humid, though:
                  rainy-season water fills temporary lagoons between the dunes.
                  It is an aeolian coastal landscape, not a dry erg or a
                  desertification zone (UNESCO World Heritage Centre, 2024).
                </p>
              </article>
              <article className="rounded-2xl border border-[#1e3028]/10 bg-[#f2eee6] p-6">
                <p className="font-mono text-xs uppercase tracking-[.16em] text-[#b46c45]">
                  Landscape terms
                </p>
                <h3 className="mt-2 font-serif text-2xl">Erg · reg · hamada</h3>
                <p className="mt-3 text-sm leading-6 text-[#52625a]">
                  An erg is a sand sea, a reg is a gravel-covered plain, and a
                  hamada is a rocky plateau. Brazil’s Lençóis dunes are the
                  closest visual comparison to an erg, but their rainy-season
                  lagoons and coastal setting make them a different landscape.
                  The <em>areais</em> of Rio Grande do Sul are sandy patches,
                  not a reg or a true desert.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
              Glaciers
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-.03em]">
              No modern glaciers; ancient ice left a record.
            </h2>
          </div>
          <div className="space-y-4 leading-7 text-[#52625a]">
            <p>
              Brazil has no present-day glaciers. But about 300 million years
              ago, when South America was part of Gondwana and lay closer to
              the South Pole, glaciers crossed parts of what is now southern
              Brazil. Their deposits are preserved in the Itararé Group of the
              Paraná Basin (SGB, n.d.-c).
            </p>
            <p>
              Evidence includes <em>varvites</em>—thin, alternating sediment
              layers deposited in glacial lakes—and diamictites containing a
              mixed range of clasts. Glacial striations and grooves preserve
              the direction of moving ice in some rock outcrops. These features
              now matter as evidence of ancient climate and as geological
              heritage; they do not provide modern glacier-fed water supplies
              (SGB, n.d.-d; Governo do Paraná, n.d.).
            </p>
            <div className="mt-6 flex items-start gap-4 rounded-2xl bg-[#e6e7d8] p-6">
              <Layers3 className="mt-1 shrink-0 text-[#9e794c]" size={22} />
              <p className="text-sm leading-6 text-[#52625a]">
                The Varvito Park in Itu, São Paulo, protects an accessible
                outcrop of layered glacial-lake rock and helps visitors read
                this ancient ice-age record.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#1e3028]/10 bg-[#e6e7d8]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#b46c45]">
            References
          </p>
          <h2 className="mt-3 font-serif text-4xl">Research notes · APA</h2>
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
              Park, E., &amp; Latrubesse, E. M. (2015). Surface water types and
              sediment distribution patterns at the confluence of mega rivers:
              The Solimões-Amazon and Negro Rivers junction. <em>Water Resources
              Research, 51</em>(8), 6197–6213.{" "}
              <a href="https://doi.org/10.1002/2014WR016757" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://doi.org/10.1002/2014WR016757
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              G20. (2024). <em>G20 DRR report on delivering inclusive and resilient recovery.</em>{" "}
              <a href="https://www.gov.br/g20/pt-br/trilhas/trilha-de-sherpas/reducao_do_risco_de_desastres/g20-drr-report-on-delivering-inclusive-and-resilient-recovery_compressed.pdf" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://www.gov.br/g20/pt-br/trilhas/trilha-de-sherpas/reducao_do_risco_de_desastres/g20-drr-report-on-delivering-inclusive-and-resilient-recovery_compressed.pdf
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              Instituto Nacional de Colonização e Reforma Agrária. (2026).
              Incra avança na transferência de famílias quilombolas atingidas
              por erosão fluvial em Santarém (PA).{" "}
              <a href="https://www.gov.br/incra/pt-br/assuntos/noticias/incra-avanca-na-transferencia-de-familias-quilombolas-atingidas-por-erosao-fluvial-em-santarem-pa" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://www.gov.br/incra/pt-br/assuntos/noticias/incra-avanca-na-transferencia-de-familias-quilombolas-atingidas-por-erosao-fluvial-em-santarem-pa
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              Mertes, L. A. K., Dunne, T., &amp; Martinelli, L. A. (1996).
              Channel-floodplain geomorphology along the Solimões-Amazon River,
              Brazil. <em>Geological Society of America Bulletin, 108</em>(9),
              1089–1107.{" "}
              <a href="https://doi.org/10.1130/0016-7606(1996)108%3C1089:CFGATS%3E2.3.CO;2" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://doi.org/10.1130/0016-7606(1996)108%3C1089:CFGATS%3E2.3.CO;2
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              de Campos, I. C., Paixão Pinto, R. W., Kamino, L. H. Y., Carmo,
              F. F. do, &amp; Salgado, A. A. R. (2025). Chronology of meander
              abandonment by a large river: A case study based on the São
              Francisco River, Brazil. <em>Revista Brasileira de Geomorfologia,
              26</em>(2).{" "}
              <a href="https://doi.org/10.20502/rbg.v26i2.2636" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://doi.org/10.20502/rbg.v26i2.2636
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              Governo do Estado do Paraná. (n.d.). Estrias glaciais de
              Witmarsum—Palmeira.{" "}
              <a href="https://www.patrimoniocultural.pr.gov.br/Bem-Tombado/Sitio-Geologico-Estrias-Glaciais-de-Witmarsum-Palmeira" target="_blank" rel="noreferrer" className="break-words underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://www.patrimoniocultural.pr.gov.br/Bem-Tombado/Sitio-Geologico-Estrias-Glaciais-de-Witmarsum-Palmeira
              </a>
            </li>
            <li className="border-t border-[#1e3028]/10 pt-4 text-sm leading-6 text-[#52625a]">
              OpenAI. (2026). <em>ChatGPT</em> [Large language model].{" "}
              <a href="https://chatgpt.com/" target="_blank" rel="noreferrer" className="underline decoration-[#b46c45]/50 underline-offset-2 hover:text-[#b46c45]">
                https://chatgpt.com/
              </a>
            </li>
          </ol>
          <p className="mt-8 max-w-3xl border-l-2 border-[#b46c45] pl-4 text-xs leading-5 text-[#52625a]">
            AI-use note: ChatGPT helped organize this research draft and suggest
            sources. Check the linked sources and revise the wording in your
            own voice before submitting.
          </p>
        </div>
      </section>

      <footer className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-xs text-[#52625a] md:flex-row md:items-center md:justify-between">
        <span>Terra Viva · Brazil</span>
        <Link href="/processes/plate-tectonics-earthquakes-volcanoes" className="hover:text-[#b46c45]">
          Previous field note · Tectonics and hazards
        </Link>
        <span>Earth science project · 2026</span>
      </footer>
    </main>
  );
}
