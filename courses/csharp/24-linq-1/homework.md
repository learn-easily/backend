# 📋 HW-24 · შენი პროექტი: LINQ

ყველა ციკლი, რომელიც ეძებს, ფილტრავს ან ითვლის — LINQ-ით. და ადმინის „სტატისტიკა“. შენი სფეროს დეტალები — [„📋 საფინალო პროექტის“ გვერდზე, HW-24-ში](../materials/project.html#hw-24).

## მოთხოვნები

- **ძებნა** — `Find...` მეთოდები `FirstOrDefault`-ით; ჯამები (`Total`) — `Sum`-ით
- **ფილტრები** — HW-23-ის `Filter` → `Where`; `Print` იღებს `IEnumerable<T>`-ს
- **დალაგებული სია** მეორე როლისთვის — `OrderBy` + `ThenBy` (მაგ. ჟანრით, მერე სათაურით)
- **სტატისტიკა** ადმინისთვის — მინიმუმ: რაოდენობა (`Count`), ჯამი (`Sum`), საშუალო (`Average`), ყველაზე დიდი/პატარა (`OrderBy` + `First`), ერთი `Any` და ერთი `Select`

## ✓ მზადაა, როცა

კოდში აღარ არის `foreach` + `if`, რომელიც მხოლოდ ეძებს ან ფილტრავს (ბეჭდვის `foreach` რჩება); სტატისტიკა ცარიელ სიაზე არ ვარდება

## ⭐ ბონუსი

- ძებნა სახელით (`Contains`) და „ყველაზე დიდი შეკვეთა“, როგორც საკლასოში

## 💡 მინიშნება

`Average`, `First` ცარიელ სიაზე exception-ს ისვრის — ჯერ `if (!list.Any()) return;`. LINQ ჯაჭვი ბევრ ხაზზე ჩაწერე, ყოველი მეთოდი ახალ ხაზზე წერტილით — ასე წინადადებასავით იკითხება.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: სტატისტიკა და ძებნა.

```csharp Library/Services/ReportService.cs · ShowStats !
public void ShowStats()
{
    List<Book> books = Database.Books;
    if (!books.Any()) return;

    Book oldest = books.OrderBy(b => b.Year).First();

    Console.WriteLine($"წიგნები: {books.Count}");
    Console.WriteLine($"ეგზემპლარები სულ: {books.Sum(b => b.AvailableCopies)}");
    Console.WriteLine($"საშუალო წელი: {books.Average(b => b.Year):0}");
    Console.WriteLine($"ყველაზე ძველი: {oldest.Title} ({oldest.Year})");

    if (books.Any(b => b.AvailableCopies == 0))
    {
        string names = string.Join(", ", books.Where(b => b.AvailableCopies == 0).Select(b => b.Title));
        Console.WriteLine($"⚠️ ყველა გატანილია: {names}");
    }
}
```

```csharp Library/Data/Database.cs · ძებნა
public static Book? FindBook(Guid id)
{
    return Books.FirstOrDefault(b => b.Id == id);
}
```

```csharp Library/Services/BookService.cs · ShowSorted
public void ShowSorted()
{
    Print(Database.Books.OrderBy(b => b.Genre).ThenBy(b => b.Title), "📚 ჟანრით, მერე სათაურით");
}
```
