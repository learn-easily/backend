# 📋 EF-01 · LibraryApp: პირველი ცხრილი EF Core-ით

ახალი კონსოლის პროექტი **LibraryApp** — ბიბლიოთეკა, რომელიც EF Core-ის საშინაოებში გაიზრდება

## მოთხოვნები

- ბაზა `library_ef` — იმავე Docker-ის PostgreSQL-ში (SQL-ის კურსის `library` ბაზას არ შეეხო)
- entity **`Book`**: `Guid Id`, `Title`, `Author`, `PublishedYear`, `AvailableCopies`, `AddedAt` (`DateTime`, UTC)
- `DataContext` + `DbSet<Book> Books`, მიგრაცია `InitialCreate`
- `Program.cs`: 5 წიგნის დამატება, მერე სია — სათაურით დალაგებული; ბოლოს — რამდენი ეგზემპლარია ჯამში (`Sum`)

## ✓ მზადაა, როცა

DBeaver-ში `library_ef` → `Books` 5 სტრიქონით და `__EFMigrationsHistory`; კონსოლი ბეჭდავს დალაგებულ სიას და ჯამს

## ⭐ ბონუსი

- მეორე გაშვებაზე წიგნები აღარ უნდა გაორმაგდეს: დაამატე მხოლოდ მაშინ, თუ ცხრილი ცარიელია (`Any()`)

## 💡 მინიშნება

ნაბიჯები იგივეა, რაც TodoApp-ში: package-ები → entity → `DataContext` (connection string-ში `Database=library_ef`) → `Add-Migration InitialCreate` → `Update-Database` → კოდი. თუ Package Manager Console-ში „No DbContext was found“ — ზემოთ Default project-ში სწორი პროექტია არჩეული?

## ამოხსნა

```csharp Models/Book.cs
namespace LibraryApp.Models;

public class Book
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public int PublishedYear { get; set; }
    public int AvailableCopies { get; set; }
    public DateTime AddedAt { get; set; }
}
```

```csharp Program.cs !
using LibraryApp.Data;
using LibraryApp.Models;

using DataContext db = new DataContext();

if (!db.Books.Any())
{
    db.Books.Add(new Book { Title = "Dune", Author = "Frank Herbert", PublishedYear = 1965, AvailableCopies = 3, AddedAt = DateTime.UtcNow });
    db.Books.Add(new Book { Title = "The Hobbit", Author = "J.R.R. Tolkien", PublishedYear = 1937, AvailableCopies = 2, AddedAt = DateTime.UtcNow });
    // … კიდევ სამი
    db.SaveChanges();
}

List<Book> books = db.Books.OrderBy(b => b.Title).ToList();
foreach (Book b in books)
    Console.WriteLine($"{b.Title} — {b.Author}, {b.PublishedYear} · {b.AvailableCopies} ც.");

Console.WriteLine($"სულ ეგზემპლარი: {db.Books.Sum(b => b.AvailableCopies)}");
```
