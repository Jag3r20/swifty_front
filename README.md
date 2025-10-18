# Frontend Boilerplate

Moderní Nuxt.js frontend boilerplate s Vuetify UI frameworkem, připravený pro rychlý vývoj webových aplikací.

## 🚀 Rychlý Start

### Počáteční nastavení (při klonování tohoto boilerplate)

1. **Naklonujte repository**
   ```bash
   git clone https://gitlab.sociya.cz/apps/frontend-boilprint.git
   cd frontend-boilprint
   ```

2. **Aktualizujte Git remote origin**
   ```bash
   # Odstraňte původní remote
   git remote remove origin
   
   # Přidejte své vlastní repository jako origin
   git remote add origin <vaše-nové-repo-url>
   
   # Nahrajte do svého repository
   git push -u origin master
   ```

3. **Aktualizujte package.json**
   - Změňte pole `name` z "nuxt-app" na název vašeho projektu
   - Aktualizujte další informace specifické pro projekt

4. **Nainstalujte závislosti**
   ```bash
   npm install
   ```

5. **Spusťte vývojový server**
   ```bash
   npm run dev
   ```

## 📦 Co je zahrnuto

- **Nuxt 4** - Vue.js framework pro produkční aplikace
- **Vuetify 3** - Material Design komponentový framework
- **TypeScript** - Type-safe JavaScript
- **Sass/SCSS** - CSS preprocessor podpora
- **Material Design Icons** - Kompletní sada ikon
- **Analytics composable** - Připravená integrace analytik
- **Cookie consent** - GDPR-kompatibilní komponenta pro souhlas s cookies
- **Responzivní navigace** - Mobilně přívětivé navigační rozložení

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

### Struktura projektu

```
app/
├── components/          # Znovupoužitelné Vue komponenty
│   ├── CookiesConsent.vue
│   └── NavigationLayout.vue
├── composables/         # Vue composables
│   ├── useAnalytics.ts
│   └── windowSize.js
├── layouts/            # Layout komponenty
│   └── default.vue
├── pages/              # File-based routing
│   ├── about/
│   ├── contact/
│   └── index.vue
├── assets/             # Statické assety
│   └── css/
│       └── global.css
└── plugins/            # Nuxt pluginy
    └── vuetify.js
```

## 🎨 Přizpůsobení

### Stylování
- Globální styly: `app/assets/css/global.css`
- Přizpůsobení Vuetify tématu: `app/plugins/vuetify.js`
- Styly specifické pro komponenty: Použijte `<style scoped>` v komponentách

### Analytika
- Nakonfigurujte analytiku v `app/composables/useAnalytics.ts`
- Aktualizujte tracking ID a události podle potřeby

### Navigace
- Upravte navigaci v `app/components/NavigationLayout.vue`
- Aktualizujte routy v adresáři `app/pages/`

## 📱 Funkce

- **Responzivní design** - Mobile-first přístup s Vuetify
- **SEO připraveno** - Vestavěná správa meta tagů
- **Optimalizováno pro výkon** - Automatické rozdělování kódu a optimalizace
- **Type Safety** - Plná podpora TypeScript
- **Moderní nástroje** - Vite pro rychlý vývoj a buildování

## 🚀 Nasazení

### Generování statické stránky
```bash
npm run generate
```
Nasaďte složku `.output/public` na jakýkoliv statický hosting.

### Server-Side Rendering
```bash
npm run build
```
Nasaďte složku `.output` na Node.js server.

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

## 📚 Dokumentace

- [Nuxt.js Dokumentace](https://nuxt.com/docs)
- [Vuetify Dokumentace](https://vuetifyjs.com/)
- [Vue.js Dokumentace](https://vuejs.org/)

## 📄 Licence

Tento projekt je licencován pod MIT licencí - viz LICENSE soubor pro detaily.
