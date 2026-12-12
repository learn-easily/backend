# 📋 HW-17 · შენი პროექტი ცოცხლდება

იგივე, რაც დღეს Shop-ში: Guid, ბაზა, სერვისი და მენიუ. შენი სფეროს სახელები [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-17), HW-17-ში

## მოთხოვნები

- **კატალოგის მოდელი** `Guid Id`-ით (`private set`, კონსტრუქტორში `Guid.NewGuid()`); „შეკვეთის“ მოდელი `Guid Id`, `Guid UserId` და სტატუსით (თარიღი — HW-21-ზე)
- **`Data/Database`** — static კლასი მასივით, `Add...` და `Get...` მეთოდებით
- **სერვისი** — ნახვა (კატეგორია ქართულად) და დამატება; მეთოდები პარამეტრების გარეშე
- **მენიუ** Program.cs-ში: `while (true)` + `switch`, 3–4 მზა ჩანაწერით

## ✓ მზადაა, როცა

პროგრამა იწყება 3–4 მზა ჩანაწერით; დამატებისას ახალი ჩანაწერი Guid id-ს იღებს და სიაში ჩანს; არარსებული კატეგორიის ნომერზე პროგრამა ამბობს „ასეთი კატეგორია არ არსებობს“

## ⭐ ბონუსი

- მენიუში სტატისტიკა: ყოველ კატეგორიაში რამდენი ჩანაწერია (`for` + `(Category)i` cast)

## 💡 მინიშნება

ფაილების მიმდევრობა: `Models` (Guid-ით) → `Data/Database` → `Services` → Program.cs. მენიუ მხოლოდ იძახებს სერვისს — ლოგიკა სერვისშია.

## ამოხსნა

```csharp Library/Models/Book.cs !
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
```

```csharp Library/Models/Loan.cs
internal class Loan
{
    public Guid Id { get; private set; }
    public Guid UserId { get; private set; }
    public LoanStatus Status { get; private set; }

    public Loan(Guid userId)
    {
        Id = Guid.NewGuid();
        UserId = userId;
        Status = LoanStatus.Active;
    }
}
```

`Database`, `BookService` და მენიუ ზუსტად Shop-ისნაირია. სრული კოდი: ლექციის გვერდზე „💻 კოდი“.
