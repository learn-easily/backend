# 📋 EF-06 · LibraryApp: ანგარიშები ბაზაში

ადმინის ანგარიშები — ბაზაში დათვლილი, მხოლოდ საჭირო სვეტებით

## მოთხოვნები

- **`ReportService`** — ყველა მეთოდი projection-ით record-ში (`Models/Reports.cs`), `Include`-ის გარეშე:
  1. ჟანრები: წიგნების რაოდენობა და გატანილი ეგზემპლარები
  2. ვადაგადაცილებული გატანები: წიგნი, მკითხველი, ვადა, დღეები
  3. ყველაზე აქტიური 3 მკითხველი (გატანების რაოდენობით)
  4. წიგნები, რომლებიც არავის წაუღია (`!b.Loans.Any()`)
- **წიგნების სია გვერდებად** — 10 თითო, `n` / `p`, „გვერდი X / Y“
- **ერთი N+1** შენს კოდში — იპოვე (ციკლი, რომელიც თითოზე ბაზას მიმართავს) და გაასწორე; კომენტარში: რამდენი მოთხოვნა იყო და რამდენი გახდა
- ყველა საჩვენებელი სია — `AsNoTracking`

## ✓ მზადაა, როცა

ლოგში თითო ანგარიში — **ერთი** `SELECT`; გვერდებზე `LIMIT` / `OFFSET`; არცერთ ანგარიშში არ იტვირთება მთელი `Book` / `Loan` ობიექტი

## ⭐ ბონუსი

- „მკითხველების რეიტინგი“ SQL-ით — `Database.SqlQuery<T>`-ით და `RANK() OVER` (SQL 07)

## 💡 მინიშნება

ჯერ დაალაგე, მერე projection: `OrderByDescending(m => m.Loans.Count()).Take(3).Select(m => new MemberActivity(m.Name, m.Loans.Count()))`. დღეები ვადიდან: ჯერ `DueDate` წამოიღე, სხვაობა C#-ში დაითვალე — `today.DayNumber - dueDate.DayNumber`.

## ამოხსნა

```csharp Services/ReportService.cs !
public async Task<List<OverdueLoan>> OverdueAsync()
{
    DateOnly today = DateOnly.FromDateTime(DateTime.Today);
    return await _db.Loans
        .AsNoTracking()
        .Where(l => l.ReturnedAt == null && l.DueDate < today)
        .OrderBy(l => l.DueDate)
        .Select(l => new OverdueLoan(l.Book.Title, l.Member.Name, l.DueDate))
        .ToListAsync();
}

public async Task<List<MemberActivity>> TopMembersAsync()
{
    return await _db.Members
        .OrderByDescending(m => m.Loans.Count())
        .Take(3)
        .Select(m => new MemberActivity(m.Name, m.Loans.Count()))
        .ToListAsync();
}
```
