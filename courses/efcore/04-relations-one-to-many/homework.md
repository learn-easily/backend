# 📋 EF-04 · LibraryApp: მკითხველები და გატანები

ბიბლიოთეკაში ჩნდებიან მკითხველები, წიგნები ჟანრს უკავშირდება

## მოთხოვნები

- **`Genre` → `Books`** (1–N, არასავალდებულო): `Book.GenreId?`; ჟანრის წაშლისას წიგნი რჩება ჟანრის გარეშე (SetNull)
- **`Member`** (`Name`, `Email`) ↔ **`MemberCard`** (`CardNumber`, `ValidUntil` — `DateOnly`) — 1–1
- **`Loan`** — `Member` → `Loans` (1–N) და `Book` → `Loans` (1–N): `LoanedAt` (UTC), `DueDate` (`DateOnly`), `ReturnedAt?`. მკითხველის ან წიგნის წაშლა, რომელსაც გატანები აქვს — **არ** შეიძლება (Restrict)
- მიგრაცია `AddMembersAndLoans` — წაიკითხე და შეამოწმე `onDelete`-ები
- `LoanService`: `BorrowAsync(memberId, bookId)`, `ReturnAsync(loanId)`, `GetActiveAsync()` — წიგნის სათაურით და მკითხველის სახელით (`Include`)

## ✓ მზადაა, როცა

DBeaver-ის დიაგრამაზე `Loans` ორ ცხრილზე მიუთითებს; გატანის მქონე წიგნის წაშლა `violates foreign key constraint`-ს აბრუნებს; აქტიური გატანების სია სათაურებს და სახელებს აჩვენებს (არა `null`-ებს)

## ⭐ ბონუსი

- მკითხველის „ბარათი“ შექმნისთანავე: `new Member { …, Card = new MemberCard { … } }` — ერთი `SaveChanges`, ორი INSERT

## 💡 მინიშნება

Restrict კონვენციით არ ხდება — `OnModelCreating`-ში: `modelBuilder.Entity<Loan>().HasOne(l => l.Book).WithMany(b => b.Loans).OnDelete(DeleteBehavior.Restrict);`. აქტიური — `ReturnedAt == null`.

## ამოხსნა

```csharp Models/Loan.cs
public class Loan
{
    public Guid Id { get; set; }
    public DateTime LoanedAt { get; set; }
    public DateOnly DueDate { get; set; }
    public DateTime? ReturnedAt { get; set; }

    public Guid MemberId { get; set; }
    public Member Member { get; set; } = null!;

    public Guid BookId { get; set; }
    public Book Book { get; set; } = null!;
}
```

```csharp Services/LoanService.cs !
public async Task<List<Loan>> GetActiveAsync()
{
    return await _db.Loans
        .Where(l => l.ReturnedAt == null)
        .Include(l => l.Book)
        .Include(l => l.Member)
        .OrderBy(l => l.DueDate)
        .ToListAsync();
}

// DataContext.OnModelCreating
modelBuilder.Entity<Loan>().HasOne(l => l.Member).WithMany(m => m.Loans)
    .OnDelete(DeleteBehavior.Restrict);
modelBuilder.Entity<Loan>().HasOne(l => l.Book).WithMany(b => b.Loans)
    .OnDelete(DeleteBehavior.Restrict);
modelBuilder.Entity<Book>().HasOne(b => b.Genre).WithMany(g => g.Books)
    .OnDelete(DeleteBehavior.SetNull);
```
