# Boligvelgeren – EIER AS

Boligvelgeren hjelper kjøpere i et nytt boligprosjekt med å finne, sammenligne og rangere leiligheter før valgfristen. Kjøperen logger inn med BankID, filtrerer leiligheter etter pris, rom, etasje, sol og beliggenhet, og sender inn en rangering av 2–3 favoritter. Under Min side ser kjøperen køplassen, fristen og kvitteringen sin.

Prosjektet er laget som gruppeeksamen i PRO203 Smidig prosjekt, høsten 2026.

## Teknologi

| Del | Teknologi |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Data JPA, Spring Security |
| Database | PostgreSQL 16 (Docker) |
| Frontend | React, TypeScript, Vite |
| Innlogging | BankID (testmiljø) |
| Tester | JUnit 5, Mockito, AssertJ, MockMvc, JaCoCo |
| Kjøring | Docker Compose |

Løsningen er en monolitt. Backend og frontend ligger i hver sin mappe i samme repo.

```
eierASBoligvelger/
├── docker-compose.yml
├── .env.example
├── backend/     Spring Boot-applikasjonen
└── frontend/    React-applikasjonen
```

## Kom i gang

### Krav
- Docker Desktop
- Node.js (for frontend)
- Java 21 og IntelliJ (bare hvis du vil kjøre backend utenfor Docker)

### 1. Miljøvariabler
```bash
cp .env.example .env
```
Fyll inn verdiene i `.env`. Filen inneholder hemmeligheter og skal aldri committes.

### 2. Start database og backend
```bash
docker compose up --build
```
Backend kjører på http://localhost:8080. Sjekk at den svarer på http://localhost:8080/api/health.

### 3. Start frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend kjører på http://localhost:5173.

### Kjøre backend fra IntelliJ
Start bare databasen med `docker compose up -d db`, og kjør så `EierAsApplication` fra IntelliJ. Backend leser `.env` automatisk.

## Demo-oppsett

### Testdata
Når backend starter, legges testdata inn automatisk fra `data.sql`:
- Prosjektet **Lindeløkka** i Oslo
- 20 leiligheter over 5 etasjer, 4 per etasje, med ulik pris, størrelse, antall rom, sol og utsikt
- Testkjøpere med køplass

### Innlogging og testbrukere
Innloggingsdetaljer for BankID-testbrukeren står i prosjektrapporten under **Vedlegg: Testbruker for BankID**. De står med vilje ikke i repoet.

### Nullstille databasen
```bash
docker compose down -v
docker compose up --build
```
`-v` sletter databasevolumet, så testdataen lastes inn på nytt.

### Demo-skript
1. Start løsningen som beskrevet over
2. Åpne http://localhost:5173
3. Logg inn med BankID-testbrukeren
4. Se oversikten over alle leilighetene
5. Filtrer på makspris og antall rom
6. Filtrer på etasje og sol (morgen, hele dagen, kveld)
7. Åpne en leilighet og se besparelse, pris per m² og soltider
8. Marker noen leiligheter som interessante
9. Sammenlign dem side om side
10. Ranger 2–3 leiligheter og send inn
11. Gå til Min side og se køplass, frist og kvittering
12. Slett profilen fra Min side

## Tester

```bash
cd backend
./mvnw verify
```
Databasen må kjøre (`docker compose up -d db`), fordi én av testene starter hele applikasjonen.

### Testdekning (JaCoCo)
Etter `./mvnw verify` ligger rapporten i `backend/target/site/jacoco/index.html`.

## Sikkerhet og personvern
- Innlogging skjer med BankID. Det lagres ikke passord i løsningen.
- Hemmeligheter ligger i `.env`, som er ignorert av git. `.env.example` inneholder bare plassholdere.
- Database og backend er bare tilgjengelige fra `localhost`.
- Kjøperen kan slette profilen sin selv. Da slettes også interessene og rangeringen.
- CORS er begrenset til frontendens adresse.

## Kjente begrensninger
- Løsningen støtter i praksis ett boligprosjekt om gangen.
- Filtreringen skjer i minnet i backend. Det holder for et prosjekt av denne størrelsen, men bør flyttes til databasespørringer ved større datamengder.
- BankID kjører mot testmiljøet, ikke produksjon.
- Testdataen er fiktiv.