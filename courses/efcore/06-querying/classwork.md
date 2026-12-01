# TodoApp: მოთხოვნები ლოგის თვალით — აირჩიე დონე

ყველაფერი `ReportService`-ში. ყოველ მეთოდზე ლოგში დაითვალე `Executed DbCommand`-ები

## ნაბიჯები

- ⭐ **ToQueryString** — ვადაგადაცილებულების მოთხოვნის SQL დაბეჭდე `ToQueryString()`-ით, ბაზაში გაგზავნამდე. იპოვე მასში `"DueDate" <` და `"Status" <>`
- ⭐⭐ **N+1 ცოცხლად** — დაწერე „მომხმარებლები და ღია დავალებები“ ჯერ ციკლით (`foreach` + `CountAsync` თითოზე) და დაითვალე მოთხოვნები; მერე `LoadAsync()` — ერთი მოთხოვნა projection-ით
- ⭐⭐⭐ **FromSql** — `SearchSqlAsync(text)`: ძებნა PostgreSQL-ის `ILIKE`-ით `FromSql`-ში, შედეგი — `Include(t => t.Category)` და `OrderBy`-ით გაგრძელებული

## ✓ მზადაა, როცა

⭐ → SQL კონსოლშია, `Executed DbCommand` კი — არა; ⭐⭐ → ციკლით 1 + N მოთხოვნა, `LoadAsync` → **ერთი** `SELECT` subquery-ით; ⭐⭐⭐ → ლოგში შენი `SELECT *` subquery-ად ჩასმული, `ILIKE @p0`-ით

## ⭐ ბონუსი

- `AsNoTracking`-იანი სიიდან აიღე დავალება, შეცვალე `Title` და `SaveChangesAsync` — შეინახა? რატომ?

## 💡 მინიშნება

`ToQueryString()` `IQueryable`-ზე იძახება — `ToListAsync`-მდე. `FromSql`-ში `SELECT *` ყველა სვეტს უნდა აბრუნებდეს, რომ EF-მა `TodoItem` ააწყოს; პარამეტრი — `{pattern}`, არა `'` + text + `'`.
