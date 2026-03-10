export interface ProjectFeature {
  icon: string
  title: string
  description: string
}

export interface ProjectFooter {
  title: string
  description: string
}

export interface ProjectShowcase {
  title: string
  duration: string
  mode: string
}

export interface Project {
  id: string
  category: string
  title: string
  image: string
  showcase: ProjectShowcase
  features: ProjectFeature[]
  footer: ProjectFooter[]
  description: string
}

export const projects: Project[] = [
  {
    id: 'technicke-centrum',
    category: 'TECHNOLOGICKÉ CENTRUM',
    title: 'Výukové a laserové centrum',
    image: '/projekty/projekt1/img1.jpeg',
    showcase: {
      title: 'PENETRACE A TĚLO PODLAHY ZA JEDINÝ DEN',
      duration: '−1 den',
      mode: 'Rapid Penetrace',
    },
    features: [
      {
        icon: 'mdi-flash',
        title: 'Rapid Penetrace',
        description:
          'Penetrace i položení těla podlahy v jednom dni díky zrychlené technologii',
      },
      {
        icon: 'mdi-clock-fast',
        title: 'Úspora pracovního dne',
        description:
          'Realizace zkrácena o plný pracovní den bez kompromisů na kvalitě',
      },
      {
        icon: 'mdi-cog',
        title: 'Náročné technické zázemí',
        description:
          'Systém přizpůsobený požadavkům laserových a výukových prostor',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Leden 2026' },
      { title: 'Úspora', description: '1 pracovní den' },
    ],
    description:
      'Výukové a laserové centrum vyžadovalo přesné technické řešení s minimálním dopadem na provoz. Díky technologii Rapid Penetrace jsme zvládli penetraci i položení těla podlahy v jediném dni — o celý pracovní den rychleji než standardní postup. Výsledkem je podlaha plně přizpůsobená náročným požadavkům laserových a výukových prostor.',
  },
  {
    id: 'vyrobni-hala-ventilace',
    category: 'VÝROBNÍ HALA',
    title: 'Výrobce ventilačních systémů',
    image: '/projekty/projekt2/img1.jpeg',
    showcase: {
      title: 'DVOUKROKOVÝ SYSTÉM A FINÁL V JEDNOM DNI',
      duration: '−2 dny',
      mode: 'ScCt II + PU Coating',
    },
    features: [
      {
        icon: 'mdi-layers-triple',
        title: 'Dvoukrokový systém ScCt II',
        description:
          'Náhrada tříkrokového systému za efektivnější dvoukrokový — úspora celého dne',
      },
      {
        icon: 'mdi-format-paint',
        title: 'Zrychlený PU Coating',
        description:
          'Rychlejší tvrdnutí umožnilo finální úpravu i dopravní značení v jednom dni',
      },
      {
        icon: 'mdi-road',
        title: 'Dopravní značení',
        description:
          'Kompletní značení koridorů včetně bezpečnostních zón provedeno s finálním nátěrem',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Únor 2026' },
      { title: 'Úspora', description: '2 pracovní dny' },
    ],
    description:
      'Pro výrobce ventilačních systémů jsme nahradili tříkrokový systém efektivnějším dvoukrokovým ScCt II — úspora celého pracovního dne hned na začátku. Zrychlené tvrdnutí PU Coatingu pak umožnilo dokončit finální nátěr i kompletní dopravní značení koridorů v rámci jediného dne, čímž jsme ušetřili další den provozu navíc.',
  },
  {
    id: 'strojirenstvi-komponenty',
    category: 'STROJÍRENSKÝ ZÁVOD',
    title: 'Výrobce přesných komponentů',
    image: '/projekty/projekt3/img1.jpeg',
    showcase: {
      title: 'LOKÁLNÍ OPRAVY ZA 2 DNY MÍSTO 3',
      duration: '−1 den',
      mode: 'Zrychlený systém',
    },
    features: [
      {
        icon: 'mdi-wrench',
        title: 'Cílené lokální opravy',
        description:
          'Přesné opravy poškozených míst bez nutnosti celoplošné rekonstrukce',
      },
      {
        icon: 'mdi-clock-fast',
        title: 'Realizace za 2 dny',
        description:
          'Zrychlený systém zkrátil standardní třídenní realizaci na dva dny',
      },
      {
        icon: 'mdi-factory',
        title: 'Minimální omezení provozu',
        description:
          'Rychlá realizace minimalizovala prostoje ve výrobním závodě',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Únor 2026' },
      { title: 'Úspora', description: '1 pracovní den' },
    ],
    description:
      'Strojírenský závod potřeboval cílené lokální opravy poškozených míst bez nutnosti celoplošné rekonstrukce, která by výrobu zastavila na příliš dlouho. Zrychlený systém zkrátil standardní třídenní realizaci na dva dny — podlaha byla opravena přesně tam, kde bylo potřeba, s minimálním dopadem na chod závodu.',
  },
  {
    id: 'prumyslovy-objekt',
    category: 'PRŮMYSLOVÝ OBJEKT',
    title: 'Průmyslová výroba',
    image: '/projekty/projekt4/img1.jpeg',
    showcase: {
      title: '90 METRŮ DILATACÍ ZA DVA DNY',
      duration: '−2 dny',
      mode: 'Zrychlené tmelení',
    },
    features: [
      {
        icon: 'mdi-ruler',
        title: '90 bm dilatačních spár',
        description:
          'Kompletní oprava dilatací včetně prořezu a zatmelení',
      },
      {
        icon: 'mdi-thermometer-low',
        title: 'Realizace při 10 °C',
        description:
          'Zrychlený systém umožnil práci i v náročných teplotních podmínkách',
      },
      {
        icon: 'mdi-clock-fast',
        title: '2 dny místo 3–4',
        description:
          'Včetně kompletní přípravy dokončeno za dva pracovní dny',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Leden 2026' },
      { title: 'Úspora', description: '1–2 pracovní dny' },
    ],
    description:
      'Průmyslový objekt s 90 běžnými metry dilatačních spár vyžadoval kompletní opravu včetně prořezu a zatmelení. Realizaci navíc komplikovaly teplotní podmínky kolem 10 °C — přesto jsme díky zrychlenému systému celou zakázku včetně přípravy zvládli za dva pracovní dny místo standardních tří až čtyř.',
  },
  {
    id: 'vyrobni-zavod-prevodovky',
    category: 'VÝROBNÍ ZÁVOD',
    title: 'Výrobce průmyslových převodovek',
    image: '/projekty/projekt5/img1.jpg',
    showcase: {
      title: 'KOMPLETNÍ POVRSTVENÍ ZÁKLADU ZA 2 DNY',
      duration: '−1 den',
      mode: 'Zrychlený EPT',
    },
    features: [
      {
        icon: 'mdi-layers',
        title: 'Zrychlený EPT systém',
        description:
          'Narychlení všech složek EPT systému pro maximální efektivitu realizace',
      },
      {
        icon: 'mdi-format-paint',
        title: 'Kompletní povrstvení',
        description:
          'Základ včetně finálního nátěru spár dokončen za dva pracovní dny',
      },
      {
        icon: 'mdi-check-decagram',
        title: 'Bez kompromisů na kvalitě',
        description:
          'I přes zrychlený postup zachována plná životnost systému',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Leden 2026' },
      { title: 'Úspora', description: '1 pracovní den' },
    ],
    description:
      'Výrobce průmyslových převodovek potřeboval kompletní povrstvení základu s minimálním prostoje výroby. Urychlením všech složek EPT systému jsme zvládli základ včetně finálního nátěru spár za dva pracovní dny — plná životnost systému přitom zůstala zachována bez jakýchkoliv kompromisů na kvalitě.',
  },
  {
    id: 'logisticky-areal',
    category: 'LOGISTICKÝ AREÁL',
    title: 'Skladový a logistický komplex',
    image: '/projekty/projekt6/img1.jpg',
    showcase: {
      title: 'SANACE 30 BM TRHLIN VČETNĚ NÁTĚRŮ ZA 2 DNY',
      duration: '−1 den',
      mode: 'Zrychlený systém',
    },
    features: [
      {
        icon: 'mdi-hammer-wrench',
        title: 'Sanace trhlin',
        description:
          'Oprava 30 běžných metrů trhlin včetně kompletní přípravy povrchu',
      },
      {
        icon: 'mdi-format-paint',
        title: 'Kompletní nátěrový systém',
        description:
          'Veškeré nátěry provedeny v rámci dvoudenní realizace',
      },
      {
        icon: 'mdi-warehouse',
        title: 'Minimální zásah do provozu',
        description:
          'Rychlá realizace umožnila plynulý chod logistického areálu',
      },
    ],
    footer: [
      { title: 'Realizace', description: 'Leden 2026' },
      { title: 'Úspora', description: '1 pracovní den' },
    ],
    description:
      'Logistický areál potřeboval sanaci 30 běžných metrů trhlin bez dlouhého výpadku provozu. Kompletní příprava povrchu, oprava trhlin i veškeré nátěry byly dokončeny v rámci dvou pracovních dnů — areál tak mohl pokračovat v plném provozu s minimálním přerušením chodu skladu a logistiky.',
  },
]
