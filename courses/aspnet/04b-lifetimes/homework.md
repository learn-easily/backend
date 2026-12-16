# LibraryApi — სტატისტიკა და სამი Lifetime

StatsController-ი, რომელშიც სამივე Lifetime ერთად მუშაობს

## მოთხოვნები

- `VisitCounter` — **Singleton** (საკლასოდან): რამდენჯერ გაიხსნა სტატისტიკა აპის გაშვებიდან
- `PriceFormatter` — **Transient**: `string Format(decimal price)` → `"24.50 ₾"`
- `GET /api/stats` — `{ visits, books, averagePrice, mostExpensive }` · `DataContext` (Scoped) — წიგნები ბაზიდან, ფასები `PriceFormatter`-ით
- ყოველ რეგისტრაციასთან კომენტარი: **რატომ** ეს Lifetime

## ✓ მზადაა, როცა

`GET /api/stats`-ის ყოველ გამოძახებაზე `visits` 1-ით იზრდება, ფასები `₾`-ით ჩანს და სამივე რეგისტრაციას მიზეზი უწერია

## ⭐ ბონუსი

- `VisitCounter` შეცვალე Scoped-ად და ახსენი კომენტარში, რატომ აღარ მუშაობს

## ამოხსნა

```csharp Program.cs
builder.Services.AddSingleton<VisitCounter>();   // ერთი მთვლელი ყველასთვის — გაშვებიდან
builder.Services.AddTransient<PriceFormatter>(); // მსუბუქი, არაფერს ინახავს
// DataContext — AddDbContext-ით: Scoped, ერთი თითო მოთხოვნაზე
```

```csharp Controllers/StatsController.cs !
// ველები: _counter, _formatter, _db — constructor-ით, როგორც BooksController-ში
public StatsController(VisitCounter counter, PriceFormatter formatter, DataContext db)
{
    _counter = counter; _formatter = formatter; _db = db;
}

[HttpGet]
public IActionResult Get()
{
    _counter.Increment();
    var any = _db.Books.Any();
    return Ok(new
    {
        visits = _counter.Count,
        books = _db.Books.Count(),
        averagePrice = any ? _formatter.Format(_db.Books.Average(b => b.Price)) : null,
        mostExpensive = any ? _formatter.Format(_db.Books.Max(b => b.Price)) : null
    });
}
```

```csharp Services/PriceFormatter.cs
public class PriceFormatter
{
    public string Format(decimal price) => $"{price:0.00} ₾";
}
```
