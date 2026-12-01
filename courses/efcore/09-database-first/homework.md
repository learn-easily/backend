# 📋 EF-09 · შენი SQL-ის საფინალო ბაზა — Database First

SQL-08-ზე ჩაბარებული შენი სფეროს ბაზა (`schema.sql` + `seed.sql`) — ახლა C#-იდან

## მოთხოვნები

- ახალი პროექტი (შენი სფეროს სახელით), scaffold `-Tables`-ით: ყველა შენი ცხრილი და ერთი view (SQL-07-დან) — `-Context DataContext`
- **`partial` კლასები** `Models/Partials`-ში: მინიმუმ ორი C#-ის property (მაგ. `FullName`, `IsOverdue`, `TotalPrice`) და `DataContext.Partial.cs` — `OnModelCreatingPartial`
- **სამი ანგარიში** LINQ-ით — შენი SQL-05 / SQL-06 მოთხოვნების გამეორება: „შეკვეთა“ სრულად (navigation-ებით), LEFT JOIN-ის შესატყვისი (`!x.Items.Any()`), ერთი აგრეგაცია (GroupBy ან navigation-ზე Count / Sum)
- ერთხელ შეცვალე ბაზა (სვეტი DBeaver-ში) და გაუშვი scaffold `-Force`-ით — partial კოდი უნდა გადარჩეს

## ✓ მზადაა, როცა

თითო LINQ ანგარიში იმავე შედეგს აბრუნებს, რასაც შენი SQL მოთხოვნა DBeaver-ში; `-Force`-ის შემდეგ პროექტი კომპილირდება და partial property-ები მუშაობს

## ⭐ ბონუსი

- ერთი ანგარიში view-დან და იგივე LINQ-ით — ლოგში შეადარე ორი SQL

## 💡 მინიშნება

scaffold-ის navigation-ების სახელები შეიძლება უცნაური იყოს (`OrderItemOrders`, `XNavigation`) — ჯერ წაიკითხე გენერირებული კლასები. C#-ის property `Where`-ში ვერ ითარგმნება — მოთხოვნაში სვეტებით წერე, partial property — მხოლოდ ჩატვირთვის შემდეგ.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა** (SQL-ის `library` ბაზა): partial და ანგარიში.

```csharp Models/Partials/Loan.cs
namespace LibraryDb.Models;

public partial class Loan
{
    public bool IsOverdue => ReturnedAt == null && DueDate < DateOnly.FromDateTime(DateTime.Today);
}
```

```csharp Reports/LibraryReports.cs !
// SQL-05: გატანები მკითხველით და წიგნებით
public async Task<List<LoanRow>> LoansAsync()
{
    return await _db.Loans
        .OrderBy(l => l.LoanedAt)
        .Select(l => new LoanRow(
            l.User.Email,
            l.LoanedAt,
            l.Books.Select(b => b.Title).ToList()))
        .ToListAsync();
}

// SQL-05: წიგნები, რომლებიც არავის წაუღია
public async Task<List<string>> NeverLoanedAsync()
{
    return await _db.Books
        .Where(b => !b.Loans.Any())
        .Select(b => b.Title)
        .ToListAsync();
}
```
