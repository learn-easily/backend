# შენი სფერო: სცენარები — და Backend-ის ჩაბარება

საშინაო · HW-28 · შენი სფერო · **Backend-ის საბოლოო ნამუშევარი**

## მოთხოვნები

- `…ApiFactory`: `WebApplicationFactory<Program>` + Testcontainers (PostgreSQL) + მიგრაციები
- `ConfigureTestServices`: დრო → `FakeTimeProvider` · Redis → გარეშე · გარე API → fake handler · ფონური სამუშაოები → გამორთული
- JWT — ნამდვილი `TokenService`-ით, სამივე როლისთვის
- სცენარები (Act — HTTP, Assert — სტატუსი + `code` + ბაზა):
  - შენი მთავარი „ჩარიცხვის“ სცენარი: წარმატება → 2xx + ბაზა · წესი დაირღვა → 409
  - resource-based (R4-ის შენი ვერსია) → 403
  - ვადის წესი: `Time.Advance` → 409 (ცალკე კლასში)
  - ვალიდაცია → 400, `errors`-ში ყველა ველი
  - token-ის გარეშე → 401 · არასწორი როლი → 403
  - login-ის ლიმიტი → 429 (ცალკე კლასში)
- README: რა ტესტდება unit-ით და რა integration-ით შენს პროექტში

## ✓ მზადაა, როცა

`dotnet test` (ან Run All) — ყველა მწვანე, Docker-ის გარდა არაფერს ითხოვს · ტესტები ნებისმიერი რიგით გაშვებისას მწვანეა

**ჩაბარება:** repo-ს ბმული + README (story-ები, წესები, endpoint → ვის შეუძლია, ქეში, გარე API, ტესტები) + 5-წუთიანი დემო Scalar-ით

## ⭐ ბონუსი

- **GitHub Actions:** ყოველ push-ზე `dotnet test` (Ubuntu runner-ზე Docker უკვე არის — Testcontainers იმუშავებს)

## ამოხსნა

ნიმუში (ბონუსის ამოხსნა): workflow — restore, build, test.

```yaml .github/workflows/tests.yml
name: tests

on:
  push:
    branches: [ main ]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '10.0.x'
      - run: dotnet restore
      - run: dotnet build --no-restore
      - run: dotnet test --no-build --verbosity normal
```

```check
? CI-ში `Jwt:Key` საიდან მოდის, თუ User Secrets იქ არ არის?
= factory თვითონ აყენებს (`UseSetting("Jwt:Key", …)`) — სატესტო გასაღები, რომელიც მხოლოდ ტესტისთვისაა. production-ის საიდუმლო CI-ს ტესტებს არ სჭირდება
? რატომ `--no-build` ტესტზე?
= build წინა ნაბიჯმა უკვე გააკეთა; ხელახლა build ტყუილად დროს წაიღებდა. ჩავარდნილი build-ი ტესტამდე ჩერდება — შეცდომა უფრო გასაგებია
```
