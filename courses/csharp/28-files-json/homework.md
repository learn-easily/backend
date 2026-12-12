# 📋 HW-28 · შენი პროექტი ახსოვს ყველაფერს

იგივე, რაც დღეს Shop-ში: ბაზა ფაილში და დოკუმენტი `StringBuilder`-ით. შენი სფეროს დოკუმენტი [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-28), HW-28-ში

## მოთხოვნები

- **`database.json`** — მთელი `Database` ერთ ფაილში: `record DatabaseData(...)` ყველა სიით; `Load()` გაშვებისას, `Save()` ყოველი მოქმედების შემდეგ
- **`[JsonInclude]`** ყველა `private set` property-ზე, რომელიც უნდა შეინახოს (`Id` — `Entity`-ში); ერთი გამოთვლილი property `[JsonIgnore]`-ით
- **seed მხოლოდ ცარიელ ბაზაზე** — მზა ჩანაწერები და ადმინი ემატება მხოლოდ მაშინ, როცა ფაილი ჯერ არ არსებობს / ცარიელია
- **შენი სფეროს დოკუმენტი** (Shop-ში — ჩეკი) `StringBuilder`-ით, ფაილში (`Path.Combine`, `Directory.CreateDirectory`)
- **ერთი `using`** — `StreamWriter`-ით რაიმე ჟურნალი (log)

## ✓ მზადაა, როცა

ყველაფერი, რაც პროგრამაში გააკეთე, თავიდან გაშვების შემდეგაც ადგილზეა (მომხმარებლები, ჩანაწერები, „შეკვეთები“, ცვლილებები); JSON-ში პაროლი არ ჩანს; seed-ის ჩანაწერები ყოველ გაშვებაზე აღარ მრავლდება

## ⭐ ბონუსი

- საკლასოს მსგავსად: enum-ები ტექსტად JSON-ში ან ბაზის ასლი

## 💡 მინიშნება

ფაილი პროექტის `bin/Debug/net10.0/`-შია — იქ ნახავ. თუ JSON-იდან რაღაც ცარიელი ბრუნდება (0, null, ახალი Guid) — იმ property-ს `private set` აქვს და `[JsonInclude]` აკლია.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ბაზა და გატანის ფურცელი.

```csharp Library/Data/Database.cs · Save / Load !
public static void Save()
{
    LibraryData data = new LibraryData(Books, Loans, Users);
    File.WriteAllText(FilePath, JsonSerializer.Serialize(data, options));
}

public static void Load()
{
    if (!File.Exists(FilePath)) return;

    LibraryData? data = JsonSerializer.Deserialize<LibraryData>(File.ReadAllText(FilePath), options);
    if (data == null) return;

    Books = data.Books;
    Loans = data.Loans;
    Users = data.Users;
}
```

```csharp Library/Data/LibraryData.cs
internal record LibraryData(List<Book> Books, List<Loan> Loans, List<User> Users);
```

```csharp Library/Services/LoanCartService.cs · გატანის ფურცელი
private void WriteSlip(Loan loan)
{
    StringBuilder sb = new StringBuilder();
    sb.AppendLine("📚 ბიბლიოთეკა — გატანის ფურცელი");
    sb.AppendLine($"თარიღი: {loan.CreatedAt:dd.MM.yyyy}");
    foreach (LoanItem item in loan.Items)
    {
        string title = Database.FindBook(item.BookId)?.Title ?? "?";
        sb.AppendLine($"• {title} — დააბრუნე {item.DueDate:dd.MM.yyyy}-მდე");
    }

    Directory.CreateDirectory("slips");
    File.WriteAllText(Path.Combine("slips", $"{loan.Id}.txt"), sb.ToString());
}
```
