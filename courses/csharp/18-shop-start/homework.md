# 📋 HW-18 · შენი საფინალო პროექტი იწყება

აირჩიე სფერო [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#domain) და ააწყე იგივე, რაც დღეს Shop-ში. სახელები — [HW-18-ში](../materials/project.html#hw-18)

## მოთხოვნები

- **სფერო** — 7-დან ერთი ან შენი იდეა (შეუთანხმე ლექტორს); პროექტი მისი სახელით, Program.cs Main-ის გარეშე
- **enum კატეგორია** (1-დან) და **კატალოგის მოდელი** `Guid Id`-ით (`private set`, `Guid.NewGuid()`)
- **static პარამეტრები** (მაგ. `ShopSettings.TaxRate`) მინიმუმ ერთი static მეთოდით · **`Data/Database`** — static, მასივით
- **სერვისი** — ნახვა (კატეგორია ქართულად) და დამატება · **მენიუ** `while (true)` + `switch`, 3–4 მზა ჩანაწერით
- საქაღალდე ჩნდება, როცა მისი პირველი ფაილი გჭირდება: `Enums` → `Models` → `Data` → `Services`

## ✓ მზადაა, როცა

პროგრამა იწყება 3–4 მზა ჩანაწერით; დამატებისას ახალი ჩანაწერი Guid id-ს იღებს და სიაში ჩანს; არარსებული კატეგორიის ნომერზე პროგრამა ამბობს „ასეთი კატეგორია არ არსებობს“; კოდში არსად წერია კატეგორია ტექსტად; ცარიელი საქაღალდე არ არის

## ⭐ ბონუსი

- მენიუში სტატისტიკა: ყოველ კატეგორიაში რამდენი ჩანაწერია (`for` + `(Category)i` cast)

## 💡 მინიშნება

ფაილების მიმდევრობა ისეთივეა, როგორიც კლასში: enum → მოდელი → static პარამეტრები → `Database` → სერვისი → მენიუ. ყოველი საქაღალდის კლასს `using ...Enums;`-ის მსგავსი ხაზი სჭირდება იქ, სადაც მას იყენებ. მენიუ მხოლოდ იძახებს სერვისს — ლოგიკა სერვისშია. Git არ არის სავალდებულო: პროექტის საქაღალდეც საკმარისია.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**. შენს სფეროში სახელები სხვაა, აგებულება კი იგივე.

```csharp Library/Models/Book.cs !
using Library.Enums;

namespace Library.Models
{
    internal class Book
    {
        public Guid Id { get; private set; }
        public string Title { get; set; }
        public int AvailableCopies { get; set; }
        public Genre Genre { get; set; }

        public Book(string title, int copies, Genre genre)
        {
            Id = Guid.NewGuid();
            Title = title;
            AvailableCopies = copies;
            Genre = genre;
        }
    }
}
```

```csharp Library/Enums/Genre.cs · LibrarySettings.cs
internal enum Genre
{
    Fiction = 1,
    Science = 2,
    History = 3,
    Children = 4,
    Tech = 5
}

internal static class LibrarySettings
{
    public static int MaxBooks = 3;
    public static int LoanDays = 14;
    public static decimal FinePerDay = 0.5m;

    public static decimal Fine(int lateDays)
    {
        if (lateDays <= 0) return 0;
        return lateDays * FinePerDay;
    }
}
```

`Database`, `BookService` და მენიუ ზუსტად Shop-ისნაირია: `Book[]` მასივი, `ShowAll` / `Add`, `GenreName` — switch expression. Shop-ის სრული კოდი: ლექციის გვერდზე „💻 კოდი“.
