# 📋 HW-21 · შენი პროექტი: საერთო მშობელი და საკუთარი სია

იგივე, რაც დღეს Shop-ში: „შეკვეთის“ მოდელი, `Entity`, `MyList<T>` და მასივების ნაცვლად ზრდადი სიები. შენი სფეროს დეტალები — [„📋 საფინალო პროექტის“ გვერდზე, HW-21-ში](../materials/project.html#hw-21).

## მოთხოვნები

- **„შეკვეთის“ მოდელი** (ახალი) — `UserId` (`Guid`, ჯერ `Guid.Empty`) და სტატუსი შენი სფეროს enum-ით (მაგ. `LoanStatus`: `Active`, `Returned`, `Overdue`)
- **`Models/Entity`** — `abstract class` `Guid Id { get; private set; } = Guid.NewGuid()`-ით. შენი კატალოგის მოდელი და „შეკვეთა“ მისგან მემკვიდრეობენ; მათში `Id` და `Guid.NewGuid()` აღარ წერია
- **`Data/MyList<T> where T : Entity`**: `Add` (ზრდადი შიდა მასივი), `Get(int index)` → `T?`, `GetById(Guid id)` → `T?`, `Count`
- **`Data/Database`**: ყველა მასივი → `MyList`: კატალოგი და „შეკვეთები“ (`MyList<Order>`-ის მსგავსად)
- **generic მეთოდი** `ConsoleHelper.Pick<T>` და მისი გამოყენება ყველგან, სადაც ნომრით ირჩევ ელემენტს

## ✓ მზადაა, როცა

ციკლით 200 ჩანაწერის დამატება არ აგდებს პროგრამას; კატალოგის სიაში „შეკვეთის“ ჩამატება წითლად ჩანს; არც ერთი კლასი არ წერს თავის `Id`-ს თვითონ

## ⭐ ბონუსი

- `Remove(Guid id)` შენს `MyList`-ში და მენიუში „წაშლა“, როგორც საკლასოში

## 💡 მინიშნება

ჯერ `Entity`, მერე მოდელებში `: Entity` და `Id`-ის წაშლა. `MyList`-ის საწყისი ზომა 4 აიღე, რომ ზრდა მალე ნახო: ჩადე `Console.WriteLine("📈 იზრდება")` `if (Count == items.Length)`-ში და დაამატე 5 ჩანაწერი.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**. `MyList<T>` და `ConsoleHelper` ზუსტად Shop-ისაა, იცვლება მხოლოდ მოდელები და `Database`.

```csharp Library/Data/MyList.cs · Add !
public void Add(T item)
{
    if (Count == items.Length)
    {
        T[] bigger = new T[items.Length * 2];
        for (int i = 0; i < Count; i++)
        {
            bigger[i] = items[i];
        }
        items = bigger;
    }
    items[Count] = item;
    Count++;
}
```

```csharp Library/Models/Book.cs · დასაწყისი
internal class Book : Entity
{
    public string Title { get; set; }
    public int AvailableCopies { get; private set; }
    public Genre Genre { get; set; }
    // Id აღარ წერია — Entity-დან მოდის
```

```csharp Library/Data/Database.cs
internal static class Database
{
    public static MyList<Book> Books { get; private set; } = new MyList<Book>();
    public static MyList<Loan> Loans { get; private set; } = new MyList<Loan>();
}
```

```csharp Library/Services/BookService.cs · Lend
Book? book = ConsoleHelper.Pick(Database.Books, "წიგნის");
if (book == null)
{
    Console.WriteLine("❌ ასეთი წიგნი არ არის");
    return;
}
book.TakeCopy();
```
