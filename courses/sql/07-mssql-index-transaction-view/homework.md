# 📋 SQL-07 · შენი ბაზა — production-ისთვის

ინდექსი, „შეკვეთის“ განთავსება ტრანზაქციით და ერთი ანგარიში VIEW-ად

## მოთხოვნები

- ფაილი `07-production.sql`:
  - **ინდექსები** — ყველა FK სვეტზე და ერთ სვეტზე, რომლითაც შენი აპლიკაცია ეძებს (სახელი, სათაური…)
  - **ტრანზაქცია** — „შეკვეთის“ განთავსება: შეკვეთა + ხაზები + მარაგის / ადგილის შემცირება — `BEGIN TRY` / `BEGIN TRANSACTION` … `COMMIT`, `CATCH`-ში `ROLLBACK`
  - **ROLLBACK-ის შემოწმება** — იგივე ტრანზაქცია, რომელიც მარაგზე მეტს ითხოვს: CHECK ჩავარდება და არაფერი უნდა შეიცვალოს (კომენტარში — შეცდომის ტექსტი)
  - **VIEW** — ერთი ანგარიში, რომელსაც ადმინი ყველაზე ხშირად გახსნიდა (მაგ. „ვადაგადაცილებული“, „დღის გაყიდვები“)

## ✓ მზადაა, როცა

`01` → … → `07` ცარიელ ბაზაზე ეშვება; ჩავარდნილი ტრანზაქციის შემდეგ შეკვეთების რაოდენობა და მარაგი იგივეა, რაც მანამდე; `SELECT * FROM შენი_view` სწორ შედეგს აბრუნებს

## ⭐ ბონუსი

- window function შენს სფეროში: ყველაზე პოპულარული ჩანაწერი **თითოეულ** კატეგორიაში (`ROW_NUMBER() OVER (PARTITION BY …)`)

## 💡 მინიშნება

ახლად შექმნილი შეკვეთის id შემდეგ INSERT-ში — ცხრილის ცვლადით: `DECLARE @order TABLE (id uniqueidentifier);` → `INSERT INTO orders (…) OUTPUT inserted.id INTO @order VALUES (…);` → `INSERT INTO order_items … SELECT (SELECT id FROM @order), …`. `@order` — დროებითი „ცხრილი“, რომელიც მხოლოდ ამ batch-ში ცოცხლობს. მარაგის `CHECK (stock >= 0)` (SQL-01) თავისით ჩააგდებს ტრანზაქციას, თუ მარაგი არ ყოფნის.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: წიგნის გატანა ტრანზაქციით და ვადაგადაცილებული გატანები.

```tsql library/07-indexes.sql
CREATE INDEX ix_loans_user_id      ON loans (user_id);
CREATE INDEX ix_loan_items_book_id ON loan_items (book_id);
CREATE INDEX ix_books_title        ON books (title);
```

```tsql library/07-production.sql !
DECLARE @loan TABLE (id uniqueidentifier);
BEGIN TRY
    BEGIN TRANSACTION;
    INSERT INTO loans (user_id, due_date)
    OUTPUT inserted.id INTO @loan
    VALUES ((SELECT id FROM users WHERE email = 'nino@mail.ge'), DATEADD(day, 14, CAST(GETDATE() AS date)));
    INSERT INTO loan_items (loan_id, book_id)
    SELECT (SELECT id FROM @loan), b.id FROM books b WHERE b.isbn = '9780261103573';
    UPDATE books SET available_copies = available_copies - 1 WHERE isbn = '9780261103573';
    COMMIT;
END TRY
BEGIN CATCH
    ROLLBACK;
    THROW;   -- შეცდომა გადაეცემა გამომძახებელს (C#-ის throw;)
END CATCH;
GO
CREATE VIEW overdue_loans AS
SELECT u.email, l.due_date
FROM loans l JOIN users u ON u.id = l.user_id
WHERE l.returned_at IS NULL AND l.due_date < CAST(GETDATE() AS date);
```
