# 📋 EF-07 · LibraryApp: მკითხველის წაშლა ტრანზაქციით

ბიბლიოთეკაში ბევრი სტრიქონის ცვლილება — ერთი ბრძანებით, და რამდენიმე ცვლილება — ერთ ტრანზაქციაში

## მოთხოვნები

- **`MemberService.RemoveAsync(memberId)`** — ერთ ტრანზაქციაში:
  1. მკითხველის ყველა დაუბრუნებელი გატანა → `ReturnedAt = now` (`ExecuteUpdateAsync`)
  2. ამ წიგნების `Status` → `Available` (`ExecuteUpdateAsync`)
  3. მკითხველის წაშლა (გატანების ისტორიაც — `Loans` → Cascade ან ჯერ `ExecuteDeleteAsync`)
- **„ვადაგადაცილებული → დაკარგული“** — 90 დღეზე მეტად ვადაგადაცილებული წიგნები → `Status = Lost`, ერთი `UPDATE`-ით; მეთოდი აბრუნებს რაოდენობას
- **მდგომარეობები** — ერთ მეთოდში დაბეჭდე ახალი წიგნის `Entry(book).State` ყოველი ნაბიჯის შემდეგ (Add → Save → შეცვლა → Remove → Save)

## ✓ მზადაა, როცა

ლოგში `RemoveAsync` — `BEGIN`, ორი `UPDATE`, `DELETE`, `COMMIT`; მე-2 და მე-3 ნაბიჯს შორის ხელით ჩაწერილი `throw` → ბაზაში არაფერი შეიცვალა (არც გატანები, არც წიგნები)

## ⭐ ბონუსი

- `ChangeTracker.Clear()` — სად დაგჭირდა `RemoveAsync`-ში და რატომ? (მინიშნება: Cascade და მეხსიერებაში დარჩენილი გატანები)

## 💡 მინიშნება

წიგნების განახლება გატანების მიხედვით — subquery `Where`-ში: `_db.Books.Where(b => b.Loans.Any(l => l.MemberId == memberId && l.ReturnedAt == null))` — მაგრამ ეს **პირველ** UPDATE-მდე უნდა გაეშვას, თორემ `ReturnedAt` უკვე შევსებულია. რიგი მნიშვნელოვანია.

## ამოხსნა

```csharp Services/MemberService.cs !
public async Task RemoveAsync(Guid memberId)
{
    await using IDbContextTransaction tx = await _db.Database.BeginTransactionAsync();

    await _db.Books
        .Where(b => b.Loans.Any(l => l.MemberId == memberId && l.ReturnedAt == null))
        .ExecuteUpdateAsync(s => s.SetProperty(b => b.Status, BookStatus.Available));

    await _db.Loans
        .Where(l => l.MemberId == memberId && l.ReturnedAt == null)
        .ExecuteUpdateAsync(s => s.SetProperty(l => l.ReturnedAt, DateTime.UtcNow));

    await _db.Loans.Where(l => l.MemberId == memberId).ExecuteDeleteAsync();
    await _db.Members.Where(m => m.Id == memberId).ExecuteDeleteAsync();

    await tx.CommitAsync();
}
```
