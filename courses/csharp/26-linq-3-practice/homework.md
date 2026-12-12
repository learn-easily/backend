# 📋 HW-26 · შენი პროექტი: ანგარიშების მენიუ

შენი სფეროს ხუთივე ანგარიში და წესი switch expression-ით. სია [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-26), HW-26-ში

## მოთხოვნები

- **„📊 ანგარიშები“** — ქვემენიუ მხოლოდ ადმინისთვის (`ReportService.Menu()`)
- **5 ანგარიში** — შენი სფეროს ყველა ანგარიში; თითოეული — ერთი LINQ ჯაჭვი, შედეგი `record`-ით, სადაც ორზე მეტი მნიშვნელობაა
- **წესი switch expression-ით** — შენი სფეროს წესი (ფასდაკლება, ჯარიმა, ფასი) relational pattern-ებით: `>= ... =>`
- ყოველ ანგარიშს ცარიელ მონაცემზე — გასაგები შეტყობინება, არა exception

## ✓ მზადაა, როცა

ხუთივე ანგარიში მენიუდან იხსნება და სატესტო მონაცემზე სწორ პასუხს აჩვენებს (გადაამოწმე ხელით, ქაღალდზე); ანგარიშებში არ არის `foreach` + `if`, რომელიც ფილტრავს ან ითვლის

## ⭐ ბონუსი

- საკლასოს მსგავსად: საშუალო, „VIP“ ან ყველაზე პოპულარული
- 🤖 ერთი ანგარიში დააწერინე AI-ს (prompt-ში — შენი მოდელები, კითხვა, შეზღუდვები). კოდის თავში კომენტარად ჩაწერე, რა შეასწორე და როგორ შეამოწმე

## 💡 მინიშნება

ყოველ ანგარიშზე ჯერ ოთხი კითხვა: რომელი სიიდან? რას ვფილტრავ? რით ვაჯგუფებ / ვალაგებ? რას ვაბრუნებ? ჯაჭვი ზუსტად ამ რიგით იწერება.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ჯარიმა switch expression-ით და „ვადაგადაცილებული მკითხველები“.

```csharp Library/LibrarySettings.cs · ჯარიმა !
public static decimal FineFor(int lateDays)
{
    decimal fine = lateDays switch
    {
        <= 0 => 0,
        <= 7 => lateDays * 0.5m,
        <= 30 => 3.5m + (lateDays - 7) * 1m,
        _ => 20m
    };
    return Math.Min(fine, 20m);
}
```

```csharp Library/Services/ReportService.cs · ვადაგადაცილებულები
private void ShowOverdueReaders()
{
    List<string> names = Database.Loans
        .Where(loan => loan.Items.Any(item => item.DueDate < DateTime.Today))
        .Select(loan => Database.Users.FirstOrDefault(u => u.Id == loan.UserId)?.Name ?? "უცნობი")
        .Distinct()
        .ToList();

    Console.WriteLine($"⏰ ვადაგადაცილებით ({names.Count}): {string.Join(", ", names)}");
}
```
