# 📋 SQL-07 · შენი ბაზა — production-ისთვის

ინდექსი, „შეკვეთის“ განთავსება ტრანზაქციით და ერთი ანგარიში VIEW-ად

## მოთხოვნები

- ფაილი `07-production.sql`:
  - **ინდექსები** — ყველა FK სვეტზე და ერთ სვეტზე, რომლითაც შენი აპლიკაცია ეძებს (სახელი, სათაური…)
  - **ტრანზაქცია** — „შეკვეთის“ განთავსება: შეკვეთა + ხაზები + მარაგის / ადგილის შემცირება — `BEGIN` … `COMMIT`
  - **ROLLBACK-ის შემოწმება** — იგივე ტრანზაქცია, რომელიც მარაგზე მეტს ითხოვს: CHECK ჩავარდება და არაფერი უნდა შეიცვალოს (კომენტარში — შეცდომის ტექსტი)
  - **VIEW** — ერთი ანგარიში, რომელსაც ადმინი ყველაზე ხშირად გახსნიდა (მაგ. „ვადაგადაცილებული“, „დღის გაყიდვები“)

## ✓ მზადაა, როცა

`01` → … → `07` ცარიელ ბაზაზე ეშვება; ჩავარდნილი ტრანზაქციის შემდეგ შეკვეთების რაოდენობა და მარაგი იგივეა, რაც მანამდე; `SELECT * FROM შენი_view` სწორ შედეგს აბრუნებს

## ⭐ ბონუსი

- window function შენს სფეროში: ყველაზე პოპულარული ჩანაწერი **თითოეულ** კატეგორიაში (`ROW_NUMBER() OVER (PARTITION BY …)`)

## 💡 მინიშნება

ახლად შექმნილი შეკვეთის id შემდეგ INSERT-ში — `WITH new_order AS (INSERT … RETURNING id) INSERT INTO order_items … SELECT new_order.id …`: CTE-ს `INSERT`-იც შეუძლია, `RETURNING` კი მის შედეგს აბრუნებს. მარაგის `CHECK (stock >= 0)` (SQL-01) თავისით ჩააგდებს ტრანზაქციას, თუ მარაგი არ ყოფნის.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: წიგნის გატანა ტრანზაქციით და ვადაგადაცილებული გატანები.

```sql library/07-production.sql !
CREATE INDEX ON loans (user_id);
CREATE INDEX ON loan_items (book_id);
CREATE INDEX ON books (title);

BEGIN;
WITH new_loan AS (
    INSERT INTO loans (user_id, due_date)
    VALUES ((SELECT id FROM users WHERE email = 'nino@mail.ge'), CURRENT_DATE + 14)
    RETURNING id
)
INSERT INTO loan_items (loan_id, book_id)
SELECT new_loan.id, b.id FROM new_loan JOIN books b ON b.isbn = '9780261103573';
UPDATE books SET available_copies = available_copies - 1 WHERE isbn = '9780261103573';
COMMIT;

CREATE VIEW overdue_loans AS
SELECT u.email, l.due_date
FROM loans l JOIN users u ON u.id = l.user_id
WHERE l.returned_at IS NULL AND l.due_date < CURRENT_DATE;
```
