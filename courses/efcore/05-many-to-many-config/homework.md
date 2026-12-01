# 📋 EF-05 · LibraryApp: ავტორები და კონფიგურაცია

წიგნს რამდენიმე ავტორი ჰყავს, კონფიგურაცია ცალკე ფაილებში გადადის

## მოთხოვნები

- **`Author` ↔ `Book`** — N–N შუალედური entity-ის გარეშე: `Book.Authors`, `Author.Books`; ცხრილი — `BookAuthors`. ძველი `Book.Author` (ტექსტი) → თითო `Author` ჩანაწერად: მონაცემის მიგრაცია `Sql()`-ით (`INSERT … SELECT DISTINCT`, მერე კავშირები, მერე `DROP COLUMN`)
- **`Review`** — მკითხველი ↔ წიგნი საკუთარი ველებით: `Rating` (1–5), `Comment?`, `CreatedAt`; ერთ მკითხველს ერთ წიგნზე — ერთი რევიუ (შედგენილი გასაღები)
- **კონფიგურაცია** — `Data/Configurations`: `BookConfiguration`, `MemberConfiguration`, `ReviewConfiguration` …; `DataContext`-ში — `ApplyConfigurationsFromAssembly`
- `Title` max 200, `Isbn` unique, `Member.Email` unique, `BookStatus` — ტექსტად (`HasConversion<string>()` + მონაცემის მიგრაცია)

## ✓ მზადაა, როცა

DBeaver-ში `Books."Status"` — `Available` / `Borrowed` / `Lost`; ყველა ძველი ავტორი `Authors`-შია და წიგნებს უკავშირდება; ერთი მკითხველის მეორე რევიუ იმავე წიგნზე — `duplicate key`

## ⭐ ბონუსი

- წიგნის საშუალო რეიტინგი სიაში: `Select(b => new { b.Title, Avg = b.Reviews.Average(r => (double?)r.Rating) })`

## 💡 მინიშნება

ავტორების გადატანა ხელით, სამი SQL-ით მიგრაციაში: `INSERT INTO "Authors" ("Id", "Name") SELECT gen_random_uuid(), "Author" FROM "Books" GROUP BY "Author";` → `INSERT INTO "BookAuthors" … SELECT b."Id", a."Id" FROM "Books" b JOIN "Authors" a ON a."Name" = b."Author";` → `DropColumn`. რიგი მნიშვნელოვანია: სვეტი ბოლოს იშლება.

## ამოხსნა

```csharp Data/Configurations/BookConfiguration.cs !
public class BookConfiguration : IEntityTypeConfiguration<Book>
{
    public void Configure(EntityTypeBuilder<Book> builder)
    {
        builder.Property(b => b.Title).HasMaxLength(200);
        builder.HasIndex(b => b.Isbn).IsUnique();
        builder.Property(b => b.Status).HasConversion<string>().HasMaxLength(20);

        builder.HasMany(b => b.Authors)
            .WithMany(a => a.Books)
            .UsingEntity(j => j.ToTable("BookAuthors"));

        builder.HasOne(b => b.Genre)
            .WithMany(g => g.Books)
            .OnDelete(DeleteBehavior.SetNull);
    }
}
```
