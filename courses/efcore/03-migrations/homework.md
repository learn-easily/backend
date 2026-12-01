# 📋 EF-03 · LibraryApp: მოდელი იცვლება

LibraryApp-ის ბაზაში უკვე წიგნებია — სამი მიგრაცია ისე, რომ არცერთი წიგნი და ეგზემპლარი არ დაიკარგოს

## მოთხოვნები

- **`AddIsbnAndLanguage`** — `string? Isbn` და `string Language` (სავალდებულო). ძველ წიგნებს ენად `"ka"` უნდა ჩაეწეროს — შეასწორე მიგრაციის `defaultValue`
- **`AddGenres`** — entity `Genre` (`Guid Id`, `Name`) და 4 ჟანრი `HasData`-თი (მუდმივი id-ებით). კავშირი წიგნთან — EF-04-ზე
- **`ReplaceCopiesWithStatus`** — `int AvailableCopies` → enum `BookStatus` (`Available`, `Borrowed`, `Lost`): ვისაც ეგზემპლარი 0 აქვს — `Borrowed`, დანარჩენს — `Available`. EF-ის დაგენერირებულ მიგრაციას ხელით ასწორებ (`migrationBuilder.Sql`), რომ მონაცემი გადავიდეს
- `BookService` / მენიუ — ახალ ველებზე გადაიყვანე (გატანა / დაბრუნება → სტატუსის შეცვლა)

## ✓ მზადაა, როცა

`__EFMigrationsHistory`-ში 4 სტრიქონი; ყველა ძველ წიგნს `Language = 'ka'`; 0 ეგზემპლარიანები `Borrowed`-ია; `Update-Database AddGenres` → `AvailableCopies` ბრუნდება სწორი მნიშვნელობით (1 ან 0) — შენი `Down`-იც მუშაობს

## ⭐ ბონუსი

- `Script-Migration InitialCreate` — სამივე მიგრაციის SQL ფაილად (`migrations.sql`) — ასე გადასცემ DBA-ს, თუ production-ზე ბრძანებებს ის უშვებს

## 💡 მინიშნება

სამივეზე ერთი წესი: **ჯერ წაიკითხე** დაგენერირებული მიგრაცია და მერე `Update-Database`. სვეტების სახელები `Sql()`-ში — ორმაგ ბრჭყალებში: `migrationBuilder.Sql("UPDATE \"Books\" SET \"Status\" = 1 WHERE \"AvailableCopies\" = 0;");`. enum-ის ნომრები — როგორც `BookStatus`-ში წერია.

## ამოხსნა

ყველაზე რთული — მესამე მიგრაცია (`Available = 0`, `Borrowed = 1`, `Lost = 2`).

```csharp Migrations/ReplaceCopiesWithStatus.cs !
protected override void Up(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AddColumn<int>(
        name: "Status", table: "Books", type: "integer",
        nullable: false, defaultValue: 0);

    migrationBuilder.Sql("UPDATE \"Books\" SET \"Status\" = 1 WHERE \"AvailableCopies\" = 0;");

    migrationBuilder.DropColumn(name: "AvailableCopies", table: "Books");
}

protected override void Down(MigrationBuilder migrationBuilder)
{
    migrationBuilder.AddColumn<int>(
        name: "AvailableCopies", table: "Books", type: "integer",
        nullable: false, defaultValue: 1);

    migrationBuilder.Sql("UPDATE \"Books\" SET \"AvailableCopies\" = 0 WHERE \"Status\" <> 0;");

    migrationBuilder.DropColumn(name: "Status", table: "Books");
}
```
