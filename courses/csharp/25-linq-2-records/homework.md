# 📋 HW-25 · შენი პროექტი: ანგარიში, გვერდები, extension

იგივე, რაც დღეს Shop-ში. შენი სფეროს ანგარიში და extension [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-25), HW-25-ში ნახავ

## მოთხოვნები

- **ანგარიში `GroupBy`-ით** — შენი სფეროს მესამე ანგარიში (Shop-ში „საუკეთესო მყიდველი“); შედეგი — `record` (მაგ. `record TopCustomer(string Name, decimal Spent)`), დალაგებული
- **გვერდები** — „შეკვეთების“ სია `Skip` / `Take`-ით, 5 თითო გვერდზე, უახლესი პირველი
- **extension method** — `Extensions` საქაღალდეში შენი სფეროს extension (Shop-ში `products.InStock()`), და ერთი `ToMoney()` (ან `ToDate()`) ფორმატისთვის
- **`Distinct`** — სადაც უნიკალური მნიშვნელობები გჭირდება (HashSet-ის ნაცვლად, თუ გქონდა)

## ✓ მზადაა, როცა

ანგარიში 3+ „შეკვეთაზე“ სწორ რიგს აჩვენებს; 7 „შეკვეთა“ → 2 გვერდი, არარსებულ გვერდზე — შეტყობინება; extension იძახება როგორც ჩვეულებრივი მეთოდი: `books.Available()`

## ⭐ ბონუსი

- ტოპ-5 `Take(5)`-ით ან „თვის შემოსავალი“ `GroupBy(... .Month)`-ით

## 💡 მინიშნება

„საუკეთესო მყიდველი“: `Database.Orders.GroupBy(o => o.UserId)` → `Select(g => new TopCustomer(სახელი, g.Sum(o => o.Total())))`. სახელს `Database.Users.FirstOrDefault(u => u.Id == g.Key)?.Name`-ით იღებ.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ჟანრების სტატისტიკა და `Available()`.

```csharp Library/Services/ReportService.cs · ჟანრები !
public void ShowGenres()
{
    List<GenreStat> stats = Database.Loans
        .SelectMany(loan => loan.Items)
        .Join(Database.Books,
              item => item.BookId,
              book => book.Id,
              (item, book) => book.Genre)
        .GroupBy(genre => genre)
        .Select(g => new GenreStat(g.Key, g.Count()))
        .OrderByDescending(s => s.Loans)
        .ToList();

    stats.ForEach(s => Console.WriteLine($"{s.Genre}: {s.Loans} გატანა"));
}
```

```csharp Library/Models/GenreStat.cs
internal record GenreStat(Genre Genre, int Loans);
```

```csharp Library/Extensions/LibraryExtensions.cs
internal static class LibraryExtensions
{
    public static IEnumerable<Book> Available(this IEnumerable<Book> books)
    {
        return books.Where(b => b.AvailableCopies > 0);
    }
}
```
