# 📋 EF-10 · შენი C#-ის საფინალო პროექტი — ბაზაზე

შენი C#-ის საფინალო (`database.json`) — PostgreSQL-ზე. ეს EF Core-ის საფინალოა

## მოთხოვნები

- **გზა აირჩიე და დაასაბუთე** README-ში: Code First (მოდელებიდან, როგორც Shop) ან Database First (შენი SQL-ის საფინალო ბაზის scaffold, EF-09) — და ერთი წინადადებით, რატომ
- `DataContext` Core პროექტში, სერვისები — კონსტრუქტორით; `Database` static კლასი აღარ არის
- enum-ები ტექსტად, ფული — `HasPrecision`, თარიღები — UTC, unique Email
- „შეკვეთის“ განთავსება — **ერთი** `SaveChanges` (შეკვეთა + ხაზები + მარაგი / ადგილი)
- C#-ის 5 ანგარიში (HW-20 / 22) — ბაზაში, projection-ით; არცერთში მთელი ცხრილი მეხსიერებაში
- ძველი `database.json`-ის ერთჯერადი იმპორტი
- **ყველა** C#-ის ტესტი (HW-26) — მწვანე, ტესტების შეცვლის გარეშე (ან README-ში: რომელი და რატომ შეიცვალა)

## ✓ მზადაა, როცა

პროგრამა ზუსტად ისე მუშაობს, როგორც `database.json`-ით, ოღონდ მონაცემი ბაზაშია; DBeaver-ში ჩანს ცხრილები და ჩანაწერები; Test Explorer — ყველა მწვანე

## ⭐ ბონუსი

- „შეკვეთის“ გაუქმება — მარაგის დაბრუნება + სტატუსი, ერთ ტრანზაქციაში (EF-07)

## 💡 მინიშნება

ჯერ მოდელები: ყოველ კლასს `Id` აქვს? კონსტრუქტორის პარამეტრები property-ების სახელებს ემთხვევა? სია ობიექტში (`List<…>`) — ცალკე entity თუ owned? `DateTime.Now` → `UtcNow`. მერე `DataContext` და მიგრაცია — და მხოლოდ ამის შემდეგ სერვისები, თითო-თითოდ.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: `LibraryService` — `Database`-ის ნაცვლად `DataContext`.

```csharp Library.App/Services/LoanService.cs !
public async Task BorrowAsync(Guid bookId)
{
    User member = Session.CurrentUser!;
    Book? book = await _db.Books.FindAsync(bookId);
    if (book == null) throw new BookNotFoundException(bookId);

    book.Borrow();                                // წესი — Book-ში, უცვლელი (C# 15)
    Loan loan = new Loan(member.Id, book.Id, DateOnly.FromDateTime(DateTime.Today).AddDays(14));
    _db.Loans.Add(loan);

    await _db.SaveChangesAsync();                 // სტატუსი + გატანა — ერთ ტრანზაქციაში
    Console.WriteLine($"📚 {book.Title} · დააბრუნე {loan.DueDate:dd.MM.yyyy}-მდე");
}
```
