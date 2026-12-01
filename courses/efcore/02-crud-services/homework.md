# 📋 EF-02 · LibraryApp: BookService და მენიუ

LibraryApp (EF-01) მენიუთი იმართება, ბაზის კოდი — სერვისშია

## მოთხოვნები

- **`Services/BookService`** — `DataContext` კონსტრუქტორით, ყველა მეთოდი async:
  - `GetAllAsync` — სათაურით დალაგებული
  - `SearchAsync(text)` — სათაურში **ან** ავტორში, ასოს ზომის მიუხედავად
  - `AddAsync(title, author, year, copies)`
  - `BorrowAsync(id)` — ეგზემპლარი −1; თუ 0-ია — `false` და არაფერი არ იცვლება
  - `ReturnAsync(id)` — ეგზემპლარი +1
  - `DeleteAsync(id)`
- **მენიუ** `Program.cs`-ში: სია, ძებნა, დამატება, გატანა, დაბრუნება, წაშლა, `0` — გასვლა; წიგნს — **სიის ნომრით** ირჩევ
- რიცხვები (`year`, `copies`, ნომერი) — `int.TryParse`-ით: ასოებზე პროგრამა არ ჩერდება

## ✓ მზადაა, როცა

`Program.cs`-ში არცერთი `db.` არ წერია; 0 ეგზემპლარიანი წიგნის გატანა „❌ ხელმისაწვდომი არ არის“-ს ბეჭდავს; მენიუდან შეცვლილი რაოდენობა DBeaver-შიც ჩანს

## ⭐ ბონუსი

- „ხელმისაწვდომი წიგნები“ — მხოლოდ `AvailableCopies > 0`; და ავტორების სია გამეორების გარეშე (`Select` + `Distinct`)

## 💡 მინიშნება

შეცვლას `Update()` არ სჭირდება: `FindAsync` → property-ის შეცვლა → `SaveChangesAsync`. ძებნა ორ სვეტში — `||` პირობაში: `Where(b => b.Title.ToLower().Contains(t) || b.Author.ToLower().Contains(t))`.

## ამოხსნა

ორი მეთოდი — დანარჩენი TodoService-ის ნიმუშითაა.

```csharp Services/BookService.cs !
public async Task<List<Book>> SearchAsync(string text)
{
    string t = text.ToLower();
    return await _db.Books
        .Where(b => b.Title.ToLower().Contains(t) || b.Author.ToLower().Contains(t))
        .OrderBy(b => b.Title)
        .ToListAsync();
}

public async Task<bool> BorrowAsync(Guid id)
{
    Book? book = await _db.Books.FindAsync(id);
    if (book == null || book.AvailableCopies == 0) return false;

    book.AvailableCopies--;
    await _db.SaveChangesAsync();
    return true;
}
```
