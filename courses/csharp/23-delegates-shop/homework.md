# 📋 HW-23 · შენი პროექტი: წესები lambda-თი

იგივე, რაც დღეს Shop-ში: ერთი `Filter` ბევრი ფილტრის ნაცვლად და წესი `Func`-ით. შენი სფეროს ფილტრები და წესი [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-23), HW-23-ში ნახავ

## მოთხოვნები

- **`Filter(Func<T, bool> rule)`** შენი კატალოგის სერვისში (Shop-ში `Filter(Func<Product, bool> rule)`), რომელიც `List`-ს აბრუნებს
- **3 ფილტრი lambda-თი** — შენი სფეროს სამი ფილტრი, ერთი მათგანი მომხმარებლის არჩეულ მნიშვნელობას იყენებს (კატეგორია, ავტორი, დღე…)
- **წესი `Func`-ით** — შენი სფეროს წესი (ფასდაკლება, ჯარიმა, ფასი) `Func<decimal, decimal>`-ად `Settings`-ში; ადმინს შეუძლია მისი შეცვლა მენიუდან (მინიმუმ 2 ვარიანტი)
- **`FindAll` + `ForEach`** — ერთი ანგარიში, სადაც `Predicate` და `Action` lambda-თი გადაეცემა

## ✓ მზადაა, როცა

სამივე ფილტრი ერთსა და იმავე `Filter`-ს იძახებს და კოდში ფილტრის ციკლი მხოლოდ ერთხელ წერია; წესის შეცვლის შემდეგ ჯამი მაშინვე სხვაა, პროგრამის გადატვირთვის გარეშე

## ⭐ ბონუსი

- დალაგება `Sort`-ით და lambda-თი (საკლასოს მსგავსად) ან ორი წესის ერთად გამოყენება

## 💡 მინიშნება

ჯერ დაწერე ერთი ფილტრი ძველებურად, ციკლით და `if`-ით. მერე `if`-ის პირობა „ამოჭერი“ lambda-დ და `Filter`-ს გადაეცი. ბიბლიოთეკის ჯარიმა `Func<int, decimal>`-იც შეიძლება იყოს: დაგვიანებული დღეები შედის, თანხა გამოდის.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ფილტრები და ჯარიმის წესი.

```csharp Library/Services/BookService.cs · ShowFiltered !
public void ShowFiltered()
{
    Console.WriteLine("1. თავისუფალი  2. 2000-ის შემდეგ  3. ავტორით");
    switch (Console.ReadLine())
    {
        case "1": Print(Filter(b => b.AvailableCopies > 0), "📗 თავისუფალი"); break;
        case "2": Print(Filter(b => b.Year > 2000), "🆕 2000-ის შემდეგ"); break;
        case "3":
            Console.Write("ავტორი: ");
            string author = (Console.ReadLine() ?? "").ToLower();
            Print(Filter(b => b.Author.ToLower().Contains(author)), "✍️ ავტორით");
            break;
    }
}
```

```csharp Library/LibrarySettings.cs · ჯარიმის წესი
public static Func<int, decimal> Fine = lateDays => Math.Min(lateDays * 0.5m, 20m);

// ადმინი: „ჯარიმის გარეშე კვირა“
// LibrarySettings.Fine = lateDays => 0;
```

```csharp Library/Services/BookService.cs · Filter
private List<Book> Filter(Func<Book, bool> rule)
{
    List<Book> result = new List<Book>();
    foreach (Book b in Database.Books)
    {
        if (rule(b)) result.Add(b);
    }
    return result;
}
```
