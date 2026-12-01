# 📋 EF-08 · LibraryReader: ბიბლიოთეკა Database First-ით

შენი LibraryApp-ის ბაზა (`library_ef`) — ახლა სხვა მხრიდან

## მოთხოვნები

- ახალი პროექტი **LibraryReader**, `Scaffold-DbContext` `library_ef`-ზე — `-Tables`-ით (მიგრაციების ცხრილის გარეშე), `-Context DataContext`
- **`COMPARE.md`** პროექტში — 6 განსხვავება LibraryApp-თან, თითოზე „რატომ“: enum-ები (`BookStatus`), N–N `Authors` (`BookAuthors`), `Review` (შედგენილი გასაღები), `Loan`-ის ორი FK, Configuration ფაილები, Id-ის გენერაცია
- **ორი მოთხოვნა** LibraryReader-ში: (1) ხელმისაწვდომი წიგნები ავტორებით (`Include(b => b.Authors)`), (2) ყველაზე აქტიური მკითხველი — projection-ით
- connection string-ის `#warning` — წაიკითხე და ერთი წინადადებით ჩაწერე `COMPARE.md`-ში, რას ნიშნავს

## ✓ მზადაა, როცა

LibraryReader ბეჭდავს იმავე წიგნებს, რასაც LibraryApp; `COMPARE.md` — 6 პუნქტი; `Migrations` საქაღალდე არ არის

## ⭐ ბონუსი

- `-DataAnnotations` ფლაგით scaffold ცალკე საქაღალდეში — რა შეიცვალა entity-ებში? რომელი ვარიანტი უფრო გეწონება და რატომ?

## 💡 მინიშნება

`-Tables Books,Authors,BookAuthors,Genres,Members,MemberCards,Loans,Reviews` — სახელები ზუსტად ისე, როგორც ბაზაშია (დიდი ასოებით). enum-ის ნაცვლად სტატუსი ტექსტია: `Where(b => b.Status == "Available")`.

## ამოხსნა

```csharp Program.cs !
using DataContext db = new DataContext();

var available = await db.Books
    .Where(b => b.Status == "Available")          // enum აღარ არის — ტექსტი
    .Include(b => b.Authors)
    .OrderBy(b => b.Title)
    .ToListAsync();

foreach (var b in available)
    Console.WriteLine($"{b.Title} — {string.Join(", ", b.Authors.Select(a => a.Name))}");

var top = await db.Members
    .OrderByDescending(m => m.Loans.Count)
    .Select(m => new { m.Name, Loans = m.Loans.Count })
    .FirstOrDefaultAsync();

Console.WriteLine($"ყველაზე აქტიური: {top?.Name} ({top?.Loans})");
```
