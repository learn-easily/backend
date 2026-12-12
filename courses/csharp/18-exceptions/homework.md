# 📋 HW-18 · შენი პროექტი შეცდომებს უძლებს

იგივე, რაც დღეს Shop-ში გავაკეთეთ, შენს სფეროში. შენი სფეროს exception-ების სახელები [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-18), HW-18-ში ნახავ

## მოთხოვნები

- **საქაღალდე `Exceptions`** და შენი სფეროს exception-ები (Shop-ში: `OutOfStockException`, `InvalidQuantityException`). თითოეული `Exception`-ისგან მემკვიდრეობს და შეტყობინებაში ჩანს, რა მოხდა
- **წესი მოდელში**: მეთოდი, რომელიც მონაცემს ცვლის (Shop-ში `RemoveStock`), წესის დარღვევაზე `throw`-ს აკეთებს. მარაგი / ადგილები / ეგზემპლარები `{ get; private set; }`
- **მენიუში ახალი პუნქტი**, რომელიც ამ მეთოდს იძახებს (Shop-ში „გაყიდვა“), და **დაჭერა მენიუში**: `try` / `catch` შენს exception-ებზე
- **`TryParse`** ყველა რიცხვის შეყვანაზე: მენიუ არასოდეს ვარდება

## ✓ მზადაა, როცა

შეეცადე „გატეხო“ შენი პროგრამა: ასოები რიცხვის ნაცვლად, უარყოფითი რიცხვი, ძალიან დიდი რაოდენობა. ყოველ შემთხვევაში ჩანს გასაგები შეტყობინება და მენიუ გრძელდება

## ⭐ ბონუსი

- კიდევ ერთი exception შენი სფეროს წესიდან (მაგ. ბიბლიოთეკაში `LoanLimitException` — უკვე 3 წიგნი აქვს), რომელიც საკლასოს მსგავსად მენიუში იჭერ

## 💡 მინიშნება

ყოველი exception-ის კლასი 9 ხაზია: `internal class ... : Exception`, კონსტრუქტორი და `: base($"...")`. წესების მიმდევრობა: ჯერ „არასწორი შეყვანა“ (≤ 0), მერე „არ ჰყოფნის“. `catch (Exception)` ცარიელი ტანით არასდროს.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: წიგნის გატანა ეგზემპლარს ამცირებს.

```csharp Library/Models/Book.cs · TakeCopy !
public int AvailableCopies { get; private set; }

public void TakeCopy()
{
    if (AvailableCopies == 0)
    {
        throw new NoCopiesLeftException(Title);
    }
    AvailableCopies--;
}
```

```csharp Library/Exceptions/NoCopiesLeftException.cs
namespace Library.Exceptions
{
    internal class NoCopiesLeftException : Exception
    {
        public NoCopiesLeftException(string title)
            : base($"„{title}“ — თავისუფალი ეგზემპლარი აღარ არის")
        {
        }
    }
}
```

```csharp Library/Services/BookService.cs · Lend
public void Lend()
{
    ShowAll();
    Console.Write("\nწიგნის ნომერი: ");
    if (!int.TryParse(Console.ReadLine(), out int number) || number < 1 || number > Database.BookCount)
    {
        Console.WriteLine("❌ ასეთი წიგნი არ არის");
        return;
    }

    Book book = Database.GetBook(number - 1);
    book.TakeCopy();
    Console.WriteLine($"✅ გაიტანე „{book.Title}“ · დარჩა {book.AvailableCopies}");
}
```

```csharp Library/Program.cs · მენიუ
try
{
    switch (choice)
    {
        case "1": bookService.ShowAll(); break;
        case "2": bookService.Add(); break;
        case "3": bookService.Lend(); break;
        default: Console.WriteLine("❌ ასეთი პუნქტი არ არის"); break;
    }
}
catch (NoCopiesLeftException ex)
{
    Console.WriteLine($"📚 {ex.Message}");
}
```
