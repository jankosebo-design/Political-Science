# Political Science

Materiály a interaktívne hry k predmetu Political Science (Bc., Aplikovaná ekonómia).

| Týždeň | Hra | Adresa po zapnutí GitHub Pages |
|---|---|---|
| 1 · Polity, politics, policy | Bytová kríza | https://jankosebo-design.github.io/Political-Science/modul-01/bytova-kriza/ |
| 2 · Štát a moc | Leviatan | https://jankosebo-design.github.io/Political-Science/modul-02/leviatan/ |
| 3 · Hlasovacie systémy a mocenská hra | Ústava za 75 minút | https://jankosebo-design.github.io/Political-Science/modul-03/ustava75/ |
| 7 · Rozhodovanie za rizika | Republika Ister | https://jankosebo-design.github.io/Political-Science/modul-07/ister/ |

Úvodná stránka: https://jankosebo-design.github.io/Political-Science/

## Ako hra funguje (technicky)

- Je to **jeden HTML súbor** bez inštalácie (GitHub Pages, https).
- **Hostiteľ = počítač vyučujúceho na projektore.** Herný stav a body sa ukladajú v jeho prehliadači (localStorage) a na konci sa exportujú do CSV.
- **Hráči = mobily študentov** cez QR kód, bez registrácie.
- **Spojenie (od 12/2026):** správy idú cez server-sprostredkovateľa na https:
  1. **Firebase Realtime Database** (vlastná bezplatná databáza vyučujúceho, adresa v konštante `FIREBASE_DB` v `modul-03/ustava75/index.html`),
  2. ak Firebase nie je nastavená: **verejný MQTT server** (EMQX, záložne HiveMQ), bez záruky dostupnosti.
- Obsah správ je **šifrovaný** (AES-GCM); kľúč je len v QR odkaze, server vidí iba šifrované dáta.
- Pôvodné priame spojenie PeerJS/WebRTC je dostupné cez `?t=p2p`, ale na školských sieťach bez TURN servera zlyháva (príčina pomalého pripájania na hodine 1. 12. 2026).

## Nastavenie Firebase (jednorazovo, 5 minút)

1. https://console.firebase.google.com → **Create a project** (napr. `ustava75`, Google Analytics vypnúť).
2. **Build → Realtime Database → Create Database**, lokalita **Belgium (europe-west1)**, **Start in locked mode**.
3. Karta **Rules** → vložiť a **Publish**:
   ```json
   {"rules":{".read":false,".write":false,"u75":{"$room":{".read":true,".write":true}}}}
   ```
4. Adresu z karty **Data** (`https://…firebasedatabase.app`) vložiť do `FIREBASE_DB` v `modul-03/ustava75/index.html`.

Bezplatný plán (Spark) má limit 100 súčasných pripojení (40 študentov + projektor stačí).

## Jednorazové nastavenie: zapnutie GitHub Pages (asi 2 minúty)

1. Zlúčte (merge) pull request s hrou do vetvy `main`.
2. Na GitHube otvorte repozitár → **Settings** → v ľavom menu **Pages**.
3. V časti **Build and deployment** nastavte:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`, priečinok `/ (root)` → **Save**.
4. Počkajte 1–3 minúty. Hore na stránke Pages sa objaví *„Your site is live at …“*.
5. Otvorte https://jankosebo-design.github.io/Political-Science/ a overte, že sa zobrazí úvodná stránka.

> Repozitár musí zostať **verejný** (bezplatné GitHub Pages pre súkromné repozitáre nie sú dostupné). Hra neobsahuje osobné údaje; mená študentov existujú len v prehliadači vyučujúceho.

## Generálka pred hodinou (5 minút, odporúčané)

1. Na notebooku otvorte adresu hry → zobrazí sa obrazovka hostiteľa s **kódom hry** a **QR kódom**.
2. Skontrolujte stav vpravo hore: **„spojenie: pripojené“**.
3. Mobilom (ideálne na **školskej Wi-Fi** aj na **mobilných dátach**) naskenujte QR, zadajte meno a vyberte stranu. Na projektore musí pribudnúť hráč.
4. Ak sa mobil nepripojí na školskej Wi-Fi, ale na dátach áno, nech študenti hrajú na mobilných dátach (stránka má ~0,5 MB, samotná hra prenesie desiatky kB). Mobil, ktorý čaká dlhšie ako 15 s, sám zobrazí túto radu.

## Priebeh na hodine

1. **Pred hodinou:** na počítači v učebni otvorte adresu hry a prepnite na projektor (celá obrazovka F11).
2. **Pripojenie (5 min):** študenti naskenujú QR kód z projektora (alebo prepíšu odkaz `…?room=KÓD`), zadajú meno ako v Moodle a vyberú stranu (5 strán × 8 hráčov). Prvý v strane je kapitán.
3. **Hra:** vyučujúci posúva fázy tlačidlami **Ďalej ▶ / ◀ Späť** (Štart → 1 Analýza → Odhalenie → 2 Ústava → Výsledok → 3 Moc a info → Odhalenie → 4 Komisia → Realita → Výstup → Body). Podrobne v pravidlách a metodike (PDF má vyučujúci, nie je verejné, lebo obsahuje riešenia).
4. **Koniec:** vo fáze *Body* exportujte výsledky do **CSV** a nahrajte do Moodle.

### Čo keď…

- **Zatvorím omylom prehliadač na projektore?** Otvorte znova tú istú adresu: hra ponúkne *„Pokračovať v rozohratej hre?“* → OK. Stav je uložený v prehliadači.
- **Študentovi spadne mobil / zatvorí stránku?** Nech znova otvorí ten istý odkaz alebo QR; vráti sa pod tým istým menom a stranou.
- **Chcem začať novú hru?** Pri otázke *„Pokračovať…?“* zvoľte **Zrušiť**, alebo vo fáze Body tlačidlo **Nová hra**.
- **Test bez internetu na jednom počítači:** pridajte k adrese `?t=local` (hostiteľ aj hráči v kartách toho istého prehliadača).
- **Dôležité:** hru hostiteľa spúšťajte len na **jednom** počítači; študenti adresu hostiteľa neotvárajú (QR vedie na hráčsku verziu).

## Aktualizácia hry

Novú verziu stačí nahrať ako `modul-03/ustava75/index.html` (na GitHube: otvoriť súbor → ikona ceruzky alebo *Add file → Upload files*). Zmena je online do 1–3 minút.

## Obmedzenia, o ktorých treba vedieť

- Firebase (Spark) je bezplatná služba Google s limitom 100 súčasných pripojení; verejné MQTT servery sú bez záruky. Preto odporúčame 5-minútovú generálku pred hodinou.
- Overenie: záťažový test 40 súbežných hráčov (Playwright) proti lokálnej napodobenine Firebase REST aj lokálnemu MQTT serveru: všetci pripojení do 4 s, zmena fázy u všetkých do 0,3 s, po obnovení stránky hostiteľa zostali všetci pripojení. Reálne servery Firebase/EMQX z testovacieho prostredia dostupné neboli.
