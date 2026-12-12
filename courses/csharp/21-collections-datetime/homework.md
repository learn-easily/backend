# 📋 HW-21 · შენი პროექტი: List, Dictionary და „შეკვეთა“ ხაზებით

იგივე, რაც დღეს Shop-ში: `MyList` → `List`, `Dictionary`-ზე აწყობილი კალათა / დაჯავშნა და გაფორმება. შენი სფეროს დეტალები — [„📋 საფინალო პროექტის“ გვერდზე, HW-21-ში](../materials/project.html#hw-21).

## მოთხოვნები

- **`MyList` → `List<T>`**: `Database`-ის ყველა სია `List<T>`-ია, `MyList.cs` წაშლილია, `ConsoleHelper.Pick` იღებს `List<T>`-ს
- **„შეკვეთის“ ხაზი** — `Models`-ში (Shop-ში `OrderItem`: `ProductId`, `Quantity`, `UnitPrice`, `Total()`); „შეკვეთას“ აქვს `List<...>` ხაზებით, `AddItem` და `Total()`
- **`Dictionary`-ზე აწყობილი „კალათა“** შენს სფეროში (Shop — კალათა, ბიბლიოთეკა — გასატანი წიგნები, კინო — არჩეული ადგილები…): დამატება წესის შემოწმებით, ნახვა ჯამით
- **გაფორმება**: ჯერ ყველა ხაზის შემოწმება, მერე ცვლილება (მარაგი / ეგზემპლარი / ადგილი), „შეკვეთა“ `Database`-ში, „კალათა“ — `Clear()`
- **`HashSet`** ერთ ადგილას, სადაც უნიკალური მნიშვნელობები გჭირდება

## ✓ მზადაა, როცა

ერთი და იგივე ჩანაწერის მეორედ დამატება „კალათაში“ ახალ ხაზს არ ქმნის; წესის დარღვევაზე (მარაგი, ლიმიტი) ჩანს შენი exception-ის შეტყობინება; გაფორმების შემდეგ „კალათა“ ცარიელია და „შეკვეთა“ სწორი ჯამით ინახება

## ⭐ ბონუსი

- საკლასოს მსგავსად: „კალათიდან“ ამოღება და „შეკვეთების“ სია ხაზებით

## 💡 მინიშნება

ბიბლიოთეკაში „კალათა“ შეიძლება იყოს `Dictionary<Guid, int>` (წიგნის id → ეგზემპლარი), ან `HashSet<Guid>` თუ ერთი წიგნი მხოლოდ ერთხელ გაიტანება. ლიმიტის შემოწმება (`LibrarySettings.MaxBooks`) — დამატებისას: `cart.Count`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: მკითხველი ირჩევს წიგნებს და ერთად გააქვს.

```csharp Library/Services/LoanCartService.cs · Add !
private HashSet<Guid> selected = new HashSet<Guid>();

public void Add()
{
    Book? book = ConsoleHelper.Pick(Database.Books, "წიგნის");
    if (book == null) return;

    if (selected.Count >= LibrarySettings.MaxBooks)
    {
        throw new LoanLimitException(LibrarySettings.MaxBooks);
    }
    if (!selected.Add(book.Id))
    {
        Console.WriteLine("ℹ️ ეს წიგნი უკვე არჩეულია");
    }
}
```

```csharp Library/Services/LoanCartService.cs · Checkout
public void Checkout()
{
    if (selected.Count == 0) return;

    Loan loan = new Loan(Guid.Empty);
    foreach (Guid bookId in selected)
    {
        Book? book = Database.FindBook(bookId);
        if (book == null) continue;

        book.TakeCopy();
        loan.AddItem(book.Id, LibrarySettings.DueDate(DateTime.Today));
    }
    Database.Loans.Add(loan);
    selected.Clear();
    Console.WriteLine($"✅ გაიტანე {loan.Items.Count} წიგნი · დაბრუნება {loan.Items[0].DueDate:dd.MM.yyyy}");
}
```

```csharp Library/Models/LoanItem.cs
internal class LoanItem
{
    public Guid BookId { get; private set; }
    public DateTime DueDate { get; private set; }

    public LoanItem(Guid bookId, DateTime dueDate)
    {
        BookId = bookId;
        DueDate = dueDate;
    }
}
```
