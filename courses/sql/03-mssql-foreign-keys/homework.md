# 📋 SQL-03 · მომხმარებლები და „შეკვეთები“

შენი სფეროს ბაზას ემატება კავშირები: ვინ რა „შეუკვეთა“ (იყიდა, წაიღო, დაჯავშნა…)

## მოთხოვნები

- **`users`** — `email` (UNIQUE), `password_hash`, `role` (`CHECK`-ით, C#-ის `Role` enum-დან)
- **„შეკვეთა“** შენი სფეროდან (Shop-ში `orders`, ბიბლიოთეკაში `loans`, კინოში `bookings`…) — FK მომხმარებელზე, თარიღი
- **ხაზები** (`order_items`, `loan_items`…) — FK შეკვეთაზე და კატალოგზე (SQL-01-ის ცხრილი)
- **წაშლის ქცევა** ყველა FK-ზე — და კომენტარი, რატომ ეს
- **მონაცემი**: 3 მომხმარებელი, 4 შეკვეთა, 8+ ხაზი; სკრიპტი `03-relations.sql`

## ✓ მზადაა, როცა

`01-tables.sql` → `02-insert.sql` → `03-relations.sql` ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; SSMS-ის დიაგრამაზე (Database Diagrams) ისრები `users ← orders ← order_items → კატალოგი`; კატალოგის ჩანაწერის წაშლა, რომელიც ხაზშია, შეცდომას აბრუნებს

## ⭐ ბონუსი

- ერთი შეკვეთის ხაზში ერთი პროდუქტი ორჯერ არ უნდა იყოს — შედგენილი `PRIMARY KEY` ან `UNIQUE (order_id, product_id)`

## 💡 მინიშნება

FK-ში id-ის ხელით კოპირება საჭირო არ არის: `(SELECT id FROM users WHERE email = 'nino@mail.ge')` — ფრჩხილებში SELECT ერთ მნიშვნელობას აბრუნებს. შეკვეთის წაშლისას ხაზებიც უნდა წაიშალოს (`CASCADE`), მომხმარებლის წაშლა შეკვეთებით კი — არა (`NO ACTION`).

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: მკითხველი → გატანა → გატანილი წიგნები.

```tsql library/03-relations.sql !
CREATE TABLE users (
    id            uniqueidentifier PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
    email         nvarchar(200)    NOT NULL UNIQUE,
    password_hash nvarchar(max)    NOT NULL,
    role          nvarchar(20)     NOT NULL DEFAULT 'Member' CHECK (role IN ('Member', 'Librarian'))
);
CREATE TABLE loans (
    id          uniqueidentifier PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
    user_id     uniqueidentifier NOT NULL REFERENCES users(id) ON DELETE NO ACTION,
    loaned_at   datetime2        NOT NULL DEFAULT SYSUTCDATETIME(),
    due_date    date             NOT NULL,
    returned_at datetime2        -- NULL = ჯერ არ დაბრუნებულა
);
CREATE TABLE loan_items (
    loan_id uniqueidentifier NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
    book_id uniqueidentifier NOT NULL REFERENCES books(id) ON DELETE NO ACTION,
    PRIMARY KEY (loan_id, book_id)
);
```
