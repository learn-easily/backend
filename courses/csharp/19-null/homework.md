# 📋 HW-19 · შენს პროექტში ყვითელი ხაზი აღარ არის

იგივე, რაც დღეს Shop-ში: nullable და null-ის შემოწმება შენს სფეროში. შენი სფეროს დეტალები — [„📋 საფინალო პროექტის“ გვერდზე, HW-19-ში](../materials/project.html#hw-19).

## მოთხოვნები

- **`Get...` / `Find...`** აბრუნებს `null`-ს არარსებულ ნომერზე ან სახელზე (`Product?`) — მენიუ ყოველთვის ამოწმებს
- **ძებნა სახელით** — მენიუში ახალი პუნქტი: მეთოდი `Product? FindByName(string name)` და შეტყობინება „ვერ მოიძებნა“
- **`Console.ReadLine() ?? ""`** ყველგან, სადაც ტექსტს კითხულობ
- Visual Studio-ში **არცერთი ყვითელი ხაზი** (CS8618, CS8600, CS8602…)

## ✓ მზადაა, როცა

არარსებული ნომერი და სახელი — გასაგები შეტყობინება, არა `NullReferenceException`; Error List-ში არცერთი warning

## ⭐ ბონუსი

- ერთი ადგილი, სადაც `if (x == null)` შეცვალე `?.` და `??`-ით — და კომენტარად ჩაწერე, რომელი უფრო იკითხება

## 💡 მინიშნება

`string`-ის property-ებს, რომლებიც კონსტრუქტორში ივსება, CS8618 აღარ აქვს. ის, რაც მართლა შეიძლება არ იყოს, `?`-ით მონიშნე — დანარჩენი ყველა ყვითელი ხაზი შეცდომის მინიშნებაა.

## ამოხსნა

```csharp Library/Services/BookService.cs · Lend !
public void Lend()
{
    ShowAll();
    Console.Write("\nწიგნის ნომერი: ");
    int.TryParse(Console.ReadLine(), out int number);

    Book? book = Database.GetBook(number - 1);
    if (book == null)
    {
        Console.WriteLine("❌ ასეთი წიგნი არ არის");
        return;
    }

    book.TakeCopy();
    Console.WriteLine($"✅ გაიტანე „{book.Title}“ · დარჩა {book.AvailableCopies}");
}
```

```csharp Library/Data/Database.cs · FindByName
public static Book? FindByName(string title)
{
    for (int i = 0; i < BookCount; i++)
    {
        if (Books[i].Title.ToLower() == title.ToLower()) return Books[i];
    }
    return null;
}
```
