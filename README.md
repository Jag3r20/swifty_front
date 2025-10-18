# Podlahy Swifty

Moderní webová aplikace pro správu a prezentaci podlahových řešení postavená na Nuxt.js s Vuetify UI frameworkem.

## 🚀 Rychlý Start

### Požadavky

- **Node.js** 18+ 
- **npm** nebo **yarn**
- **Git**

### Instalace a spuštění

1. **Naklonujte repository**
   ```bash
   git clone https://gitlab.sociya.cz/apps/podlahy-swifty/fronted-web.git
   cd podlahy-swifty
   ```

2. **Nainstalujte závislosti**
   ```bash
   npm install
   ```

3. **Spusťte vývojový server**
   ```bash
   npm run dev
   ```

Aplikace bude dostupná na: http://localhost:3000

## 📦 Technologie a závislosti

### Hlavní technologie
- **Nuxt 4** - Vue.js framework pro produkční aplikace
- **Vue 3** - Progresivní JavaScript framework
- **Vuetify 3** - Material Design komponentový framework
- **TypeScript** - Type-safe JavaScript
- **Sass/SCSS** - CSS preprocessor podpora

### UI a ikony
- **Material Design Icons** - Kompletní sada ikon
- **Google Fonts** - Open Sans font family

### Funkce
- **Analytics composable** - Připravená integrace analytik
- **Cookie consent** - GDPR-kompatibilní komponenta pro souhlas s cookies
- **Responzivní navigace** - Mobilně přívětivé navigační rozložení
- **Docker podpora** - Kontejnerizace pro vývoj i produkci

## 🛠️ Vývoj

### Dostupné skripty

```bash
# Vývojový server (http://localhost:3000)
npm run dev

# Build pro produkci
npm run build

# Generování statické stránky
npm run generate

# Náhled produkčního buildu
npm run preview
```

## 📁 Struktura projektu

```
podlahy-swifty/
├── app/                    # Hlavní aplikační složka
│   ├── components/         # Znovupoužitelné Vue komponenty
│   │   ├── CookiesConsent.vue
│   │   └── NavigationLayout.vue
│   ├── composables/        # Vue composables
│   │   ├── useAnalytics.ts
│   │   └── windowSize.js
│   ├── layouts/           # Layout komponenty
│   │   └── default.vue
│   ├── pages/             # File-based routing
│   │   ├── about/
│   │   ├── contact/
│   │   └── index.vue
│   ├── assets/            # Statické assety
│   │   └── css/
│   │       └── global.css
│   └── plugins/           # Nuxt pluginy
│       └── vuetify.js
├── public/                # Veřejné soubory
│   ├── favicon.ico
│   └── robots.txt
├── nuxt.config.ts         # Nuxt konfigurace
├── package.json           # Závislosti a skripty
├── tsconfig.json          # TypeScript konfigurace
├── Dockerfile             # Docker image definice
└── docker-compose.yml     # Docker Compose konfigurace
```

### Klíčové soubory
- **`nuxt.config.ts`** - Hlavní konfigurace Nuxt.js
- **`app/plugins/vuetify.js`** - Vuetify téma a konfigurace
- **`app/assets/css/global.css`** - Globální styly
- **`app/components/`** - Znovupoužitelné komponenty
- **`app/pages/`** - Stránky aplikace (file-based routing)

## 👨‍💻 Vývojářské pokyny

### Konvence kódu
- **TypeScript** - Používejte TypeScript pro všechny nové soubory
- **Vue 3 Composition API** - Preferujte Composition API před Options API
- **Vuetify komponenty** - Používejte Vuetify komponenty místo custom HTML
- **Scoped styly** - Používejte `<style scoped>` pro komponenty

### Struktura komponent
```vue
<template>
  <!-- Template s Vuetify komponentami -->
</template>

<script setup lang="ts">
// TypeScript Composition API
</script>

<style scoped>
/* Scoped styly */
</style>
```

### Pojmenování
- **Komponenty:** PascalCase (`MyComponent.vue`)
- **Proměnné:** camelCase (`myVariable`)
- **Konstanty:** UPPER_SNAKE_CASE (`MY_CONSTANT`)

### Git workflow
- **Branches:** `feature/název-funkce`, `bugfix/název-opravy`
- **Commits:** Popisné commit zprávy v češtině
- **Pull requests:** Povinné code review před mergem

## 🎨 Design System

### Barevná paleta
Aplikace používá následující barevnou paletu definovanou v `app/plugins/vuetify.js`:

```css
Primary:   #FF7E47  /* Oranžová - hlavní akce a CTA */
Secondary: #909CC2  /* Modro-šedá - sekundární prvky */
Background: #F5F5F5 /* Světle šedá - pozadí stránek */
Surface:   #1C1D21  /* Tmavě šedá - karty a povrchy */
Text:      #000000  /* Černá - hlavní text */
```

### Typografie
- **Font:** Open Sans (Google Fonts)
- **Váhy:** 400 (Regular), 600 (SemiBold), 700 (Bold)

### Komponenty
- **Border radius:** 80px (xl) pro zaoblené rohy
- **Elevation:** 2 pro karty a povrchy
- **Material Design Icons** pro všechny ikony

### Přizpůsobení
- **Globální styly:** `app/assets/css/global.css`
- **Vuetify téma:** `app/plugins/vuetify.js`
- **Komponenty:** Použijte `<style scoped>` v komponentách

## 📱 Funkce aplikace

### Základní funkce
- **Responzivní design** - Mobile-first přístup s Vuetify
- **SEO optimalizace** - Vestavěná správa meta tagů
- **Výkonnostní optimalizace** - Automatické rozdělování kódu a optimalizace
- **Type Safety** - Plná podpora TypeScript
- **Moderní nástroje** - Vite pro rychlý vývoj a buildování

### UI/UX funkce
- **Material Design** - Konzistentní design systém
- **Dark/Light mode** - Podpora pro oba režimy zobrazení
- **Accessibility** - Podpora pro screen readery a klávesnicovou navigaci
- **Cookie consent** - GDPR-kompatibilní správa cookies
- **Analytics** - Integrované sledování uživatelského chování

### Vývojářské funkce
- **Hot reload** - Okamžité obnovování při změnách
- **TypeScript** - Type checking a IntelliSense
- **ESLint** - Kontrola kvality kódu
- **Docker** - Kontejnerizace pro konzistentní prostředí

## 🎨 Design a Figma

### Figma design
Projekt je založen na designu z Figma:
- **Figma link:** [https://www.figma.com/design/7eV2Otax4BsFH2OoMCzNPI/Untitled?node-id=101-32&t=ylqdLOBFHKu8LX6q-1](https://www.figma.com/design/7eV2Otax4BsFH2OoMCzNPI/Untitled?node-id=101-32&t=ylqdLOBFHKu8LX6q-1)
- **Design systém:** Implementace Material Design s vlastní barevnou paletou
- **Komponenty:** Všechny UI komponenty jsou implementovány podle Figma designu

### Implementace designu
- **Vuetify komponenty** - Základní komponenty z Vuetify
- **Custom styling** - Přizpůsobení podle Figma specifikací
- **Responzivní breakpointy** - Mobile-first přístup
- **Animace** - Smooth transitions a hover efekty

## 🚀 Nasazení

### Vývojové prostředí
```bash
npm run dev
```
Spustí vývojový server s hot reload na http://localhost:3000

### Produkční build
```bash
npm run build
```
Vytvoří optimalizovaný build pro produkci

### Statické generování
```bash
npm run generate
```
Generuje statické stránky do složky `.output/public`

### Náhled produkce
```bash
npm run preview
```
Spustí náhled produkčního buildu

## 🐳 Docker

Tento projekt obsahuje kompletní Docker konfiguraci pro vývoj i produkci.

### Požadavky

- **Docker Desktop** - Ujistěte se, že máte nainstalovaný a spuštěný Docker Desktop
- **Docker Compose** - Obvykle je součástí Docker Desktop

### Spuštění s Docker

#### Vývojové prostředí (Development)

```bash
# Spuštění vývojového serveru s hot reload
docker-compose --profile dev up --build

# Nebo kratší verze
docker-compose -f docker-compose.yml --profile dev up --build
```

Aplikace bude dostupná na: http://localhost:3000

#### Produkční prostředí (Production)

```bash
# Spuštění produkční verze
docker-compose --profile prod up --build

# Nebo kratší verze
docker-compose -f docker-compose.yml --profile prod up --build
```

### Docker příkazy

```bash
# Zastavení všech kontejnerů
docker-compose down

# Zastavení a odstranění volumes
docker-compose down -v

# Zobrazení logů
docker-compose logs -f

# Zobrazení logů pro konkrétní službu
docker-compose logs -f app-dev

# Vstup do běžícího kontejneru
docker-compose exec app-dev sh

# Rebuild bez cache
docker-compose build --no-cache
```

### Struktura Docker konfigurace

- **`Dockerfile`** - Multi-stage build s třemi fázemi:
  - `deps` - Instalace závislostí
  - `builder` - Build aplikace
  - `dev` - Vývojové prostředí s hot reload
  - `runner` - Produkční prostředí

- **`docker-compose.yml`** - Definice služeb:
  - `app-dev` - Vývojový server s volume mountem
  - `app-prod` - Produkční server

### Řešení problémů

#### ❌ "Cannot connect to the Docker daemon"

**Problém:** Docker Desktop není spuštěný

**Řešení:**
1. Spusťte Docker Desktop aplikaci
2. Počkejte, až se Docker Engine spustí (ikona v systémové liště se změní na zelenou)
3. Zkuste příkaz znovu

#### ❌ "Port 3000 is already in use"

**Problém:** Port 3000 je již používán jinou aplikací

**Řešení:**
```bash
# Najděte proces používající port 3000
lsof -i :3000

# Nebo na Windows
netstat -ano | findstr :3000

# Zastavte proces nebo změňte port v docker-compose.yml
```

#### ❌ "Build failed" nebo "npm install failed"

**Problém:** Problémy s instalací závislostí

**Řešení:**
```bash
# Vyčistěte Docker cache a rebuild
docker-compose down
docker system prune -f
docker-compose build --no-cache
docker-compose --profile dev up
```

#### ❌ "Permission denied" na macOS/Linux

**Problém:** Problémy s oprávněními pro volume mount

**Řešení:**
```bash
# Zkontrolujte oprávnění složky
ls -la

# Pokud je potřeba, změňte vlastníka
sudo chown -R $USER:$USER .
```

#### ❌ "Container keeps restarting"

**Problém:** Aplikace se nespouští správně

**Řešení:**
```bash
# Zkontrolujte logy pro chyby
docker-compose logs app-dev

# Vstupte do kontejneru a zkontrolujte stav
docker-compose exec app-dev sh
```

### Výhody Docker setupu

- **Konzistentní prostředí** - Stejné prostředí pro všechny vývojáře
- **Rychlý start** - Žádná potřeba instalace Node.js lokálně
- **Izolace** - Aplikace běží v izolovaném prostředí
- **Snadné nasazení** - Stejný image pro vývoj i produkci
- **Hot reload** - Automatické obnovování při změnách kódu (v dev módu)

### Tipy pro vývoj

- Používejte `--profile dev` pro vývoj s hot reload
- Volume mount `.:/app` zajišťuje, že změny v kódu se okamžitě projeví
- Volume `/app/node_modules` zabraňuje přepsání node_modules z hostitele
- Pro produkční testování použijte `--profile prod`

## 🚀 Pro-Level Nuxt Implementation To-Do List

### 1️⃣ Analytics: GA4
- Nainstalujte `@nuxtjs/google-gtag` modul
- Přidejte své GA4 Measurement ID do konfigurace
- Automatické sledování pageviewů
- Definujte vlastní události (kliky na tlačítka, odesílání formulářů, stahování)
- (Volitelné) Integrace s Google Tag Manager pro složitější události

**Tip:** Začněte se základním sledováním pageviewů, pak přidejte události podle toho, které interakce jsou nejdůležitější.

### 2️⃣ User Behavior: Hotjar
- Zaregistrujte se na Hotjar a získejte tracking ID
- Přidejte Hotjar snippet do Nuxt přes plugin
- Povolte nahrávání relací pro hlavní stránky
- Nastavte heatmapy pro klíčové stránky (homepage, formuláře, landing pages)
- Povolte feedback ankety pokud chcete zpětnou vazbu od uživatelů

**Tip:** Nenahrávejte každou stránku - začněte s hlavními stránkami, abyste se vyhnuli zbytečnému přetížení daty.

### 3️⃣ Error & Performance Monitoring: Sentry
- Nainstalujte `@sentry/nuxt` modul
- Přidejte své Sentry DSN do konfigurace
- Zachycujte chyby jak na straně klienta, tak serveru
- Povolte sledování verzí pro identifikaci problémových verzí
- (Volitelné) Sledujte výkonnostní metriky jako pomalé načítání stránek

**Tip:** Nastavte notifikace pro chyby, abyste je mohli opravit dříve, než si jich uživatelé všimnou.

### 4️⃣ SEO Optimalizace
- Nainstalujte `@nuxtjs/seo` a nakonfigurujte základní meta tagy (title, description, open graph)
- Nainstalujte `@nuxtjs/sitemap` a generujte sitemap.xml
- Nakonfigurujte robots.txt modul (povolte/zakážte stránky podle potřeby)
- Použijte `@nuxt/image` pro optimalizované obrázky a lazy loading
- Zajistěte správnou strukturu nadpisů (H1-H6) a alt atributy na obrázcích

**Tip:** Použijte kombinaci automatizovaného SEO (moduly) + manuálních vylepšení (kvalita obsahu, nadpisy, URL).

## 🔧 Řešení problémů

### Časté problémy

#### ❌ "Cannot find module" chyby
```bash
# Vyčistěte node_modules a reinstalujte
rm -rf node_modules package-lock.json
npm install
```

#### ❌ Vuetify komponenty se nezobrazují
- Zkontrolujte, že je Vuetify plugin správně nakonfigurován v `nuxt.config.ts`
- Ujistěte se, že importujete Vuetify styly v `app/plugins/vuetify.js`

#### ❌ TypeScript chyby
```bash
# Restartujte TypeScript server v IDE
# Nebo spusťte
npm run dev
```

#### ❌ Port 3000 je obsazen
```bash
# Najděte proces používající port
lsof -i :3000
# Nebo změňte port v nuxt.config.ts
```

### Docker problémy
- **Build failed:** Zkuste `docker-compose build --no-cache`
- **Permission denied:** Na macOS/Linux spusťte `sudo chown -R $USER:$USER .`
- **Container restarting:** Zkontrolujte logy pomocí `docker-compose logs app-dev`

## 📚 Užitečné odkazy

### Dokumentace
- [Nuxt.js Dokumentace](https://nuxt.com/docs)
- [Vuetify Dokumentace](https://vuetifyjs.com/)
- [Vue.js Dokumentace](https://vuejs.org/)
- [TypeScript Dokumentace](https://www.typescriptlang.org/docs/)

### Nástroje
- [Figma Design](https://www.figma.com/design/7eV2Otax4BsFH2OoMCzNPI/Untitled?node-id=101-32&t=ylqdLOBFHKu8LX6q-1)
- [Material Design Icons](https://pictogrammers.com/library/mdi/)
- [Google Fonts](https://fonts.google.com/)

## 👥 Tým a kontakt

- **Projekt:** Podlahy Swifty
- **Technologie:** Nuxt.js + Vuetify + TypeScript
- **Design:** Figma

## 📄 Licence

Tento projekt je licencován pod MIT licencí - viz LICENSE soubor pro detaily.
