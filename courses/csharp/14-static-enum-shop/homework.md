# 📋 HW-14 · შენი საფინალო პროექტი იწყება

აირჩიე სფერო „📋 საფინალო პროექტის“ გვერდზე და გააკეთე იგივე, რაც დღეს Shop-ში გავაკეთეთ. ქვემოთ მაგალითები Shop-ისაა; შენი სფეროს სახელები იმავე გვერდზე, HW-14-ში ნახავ

## მოთხოვნები

- **სფერო** — აირჩიე 7-დან ერთი, ან საკუთარი იდეა (შეუთანხმე ლექტორს)
- **დაგეგმე კოდამდე** (ქაღალდზე ან სქემად): კატალოგის მოდელი (`Product`), „შეკვეთა“ (`Order`) და მისი ხაზი (`OrderItem`), `User`: რა ველები აქვს თითოეულს და ვინ ვის ეკუთვნის (`Order.UserId`). კლიენტი ცალკე კლასი არ არის, ის `User`-ია როლით
- **პროექტი** შენი სფეროს სახელით, საქაღალდეები `Models`, `Enums`, `Services`, `Data`
- **კატალოგის მოდელი** `Guid Id`-ით (`private set`, კონსტრუქტორში `Guid.NewGuid()`) და თარიღით (`DateTime`)
- **ორი enum**: კატეგორია (ნომრებით, 1-დან) და სტატუსი; „შეკვეთის“ მოდელი `Guid Id`, `Guid UserId`, `DateTime CreatedAt` და სტატუსით
- **static კლასი** შენი სფეროს პარამეტრებით (მაგ. `ShopSettings.TaxRate`) და მინიმუმ ერთი static მეთოდით, რომელიც მათ იყენებს
- **`Data/Database`** — static კლასი მასივით, `Add...` და `Get...` მეთოდებით
- **მენიუ**: კატალოგის ნახვა (კატეგორია ქართულად, switch expression-ით) და დამატება

## ✓ მზადაა, როცა

პროგრამა იწყება 3–4 მზა ჩანაწერით; დამატებისას ახალი ჩანაწერი Guid id-ს იღებს და სიაში ჩანს; არარსებული კატეგორიის ნომერზე პროგრამა ამბობს „ასეთი კატეგორია არ არსებობს“; კოდში არსად წერია სტატუსი ან კატეგორია ტექსტად (`"Pending"`)

## ⭐ ბონუსი

- სათაურში თარიღთან დაკავშირებული რამე, რაც შენს სფეროს აზრს აძლევს: ბიბლიოთეკაში „დაბრუნების ვადა = დღეს + 14 დღე“, კინოში „დღევანდელი სეანსები“, დარბაზში „აბონემენტი მთავრდება N დღეში“

## 💡 მინიშნება

ფაილების მიმდევრობა ისეთივეა, როგორიც კლასში: ჯერ `Enums`, მერე `Models`, მერე `Data/Database`, ბოლოს `Services` და `Program.cs`. ყოველი საქაღალდის კლასს `using Shop.Models;`-ის მსგავსი ხაზი სჭირდება იქ, სადაც მას იყენებ. Git არ არის სავალდებულო: პროექტის საქაღალდეც საკმარისია.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**. შენს სფეროში სახელები სხვაა, აგებულება კი იგივე.

```csharp Library/Models/Book.cs !
internal class Book
{
    public Guid Id { get; private set; }
    public string Title { get; set; }
    public int AvailableCopies { get; set; }
    public Genre Genre { get; set; }
    public DateTime AddedAt { get; private set; }

    public Book(string title, int copies, Genre genre)
    {
        Id = Guid.NewGuid();
        Title = title;
        AvailableCopies = copies;
        Genre = genre;
        AddedAt = DateTime.Now;
    }
}
```

```csharp Library/LibrarySettings.cs
internal static class LibrarySettings
{
    public static int MaxBooks = 3;
    public static int LoanDays = 14;
    public static decimal FinePerDay = 0.5m;

    public static DateTime DueDate(DateTime loanedAt)
    {
        return loanedAt.AddDays(LoanDays);
    }
}
```

```csharp Library/Enums/Genre.cs · LoanStatus.cs
internal enum Genre
{
    Fiction = 1,
    Science = 2,
    History = 3,
    Children = 4,
    Tech = 5
}

internal enum LoanStatus
{
    Active,
    Returned,
    Overdue
}
```

```csharp Library/Models/Loan.cs
internal class Loan
{
    public Guid Id { get; private set; }
    public Guid UserId { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public LoanStatus Status { get; private set; }

    public Loan(Guid userId)
    {
        Id = Guid.NewGuid();
        UserId = userId;
        CreatedAt = DateTime.Now;
        Status = LoanStatus.Active;
    }
}
```

`Database`, `BookService` და მენიუ ზუსტად Shop-ისნაირია. სრული კოდი: ლექციის გვერდზე „💻 კოდი“.
