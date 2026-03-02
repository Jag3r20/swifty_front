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
  },
  {
    id: 'strojirenstvi-komponenty',
    category: 'STROJÍRENSKÝ ZÁVOD',
    title: 'Výrobce přesných komponentů',
    image: '/fotecky/projekt-3.jpg',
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
  },
  {
    id: 'vyrobni-zavod-prevodovky',
    category: 'VÝROBNÍ ZÁVOD',
    title: 'Výrobce průmyslových převodovek',
    image: '/projekty/projekt5/img1.jpg',
    showcase: {
      title: 'KOMPLETNÍ POVRSTVENÍ ZÁKLADU ZA 2 DNY',
      duration: '2 dny',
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
      { title: 'Typ', description: 'Základní stěrka + EPT' },
    ],
  },
  {
    id: 'logisticky-areal',
    category: 'LOGISTICKÝ AREÁL',
    title: 'Skladový a logistický komplex',
    image: '/projekty/projekt6/img1.jpg',
    showcase: {
      title: 'SANACE 30 BM TRHLIN VČETNĚ NÁTĚRŮ ZA 2 DNY',
      duration: '2 dny',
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
      { title: 'Úspora', description: 'Minimální prostoje' },
    ],
  },
]
