# 📋 SQL-03 · მომხმარებლები და „შეკვეთები“

შენი სფეროს ბაზას ემატება კავშირები: ვინ რა „შეუკვეთა“ (იყიდა, წაიღო, დაჯავშნა…)

## მოთხოვნები

- **`users`** — `email` (UNIQUE), `password_hash`, `role` (`CHECK`-ით, C#-ის `Role` enum-დან)
- **„შეკვეთა“** შენი სფეროდან (Shop-ში `orders`, ბიბლიოთეკაში `loans`, კინოში `bookings`…) — FK მომხმარებელზე, თარიღი
- **ხაზები** (`order_items`, `loan_items`…) — FK შეკვეთაზე და კატალოგზე (SQL-01-ის ცხრილი)
- **წაშლის ქცევა** ყველა FK-ზე — და კომენტარი, რატომ ეს
- **მონაცემი**: 3 მომხმარებელი, 4 შეკვეთა, 8+ ხაზი; სკრიპტი `03-relations.sql`

## ✓ მზადაა, როცა

`01-tables.sql` → `02-insert.sql` → `03-relations.sql` ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; DBeaver-ის დიაგრამაზე ისრები `users ← orders ← order_items → კატალოგი`; კატალოგის ჩანაწერის წაშლა, რომელიც ხაზშია, შეცდომას აბრუნებს

## ⭐ ბონუსი

- ერთი შეკვეთის ხაზში ერთი პროდუქტი ორჯერ არ უნდა იყოს — შედგენილი `PRIMARY KEY` ან `UNIQUE (order_id, product_id)`

## 💡 მინიშნება

FK-ში id-ის ხელით კოპირება საჭირო არ არის: `(SELECT id FROM users WHERE email = 'nino@mail.ge')` — ფრჩხილებში SELECT ერთ მნიშვნელობას აბრუნებს. შეკვეთის წაშლისას ხაზებიც უნდა წაიშალოს (`CASCADE`), მომხმარებლის წაშლა შეკვეთებით კი — არა (`RESTRICT`).

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: მკითხველი → გატანა → გატანილი წიგნები.

```sql library/03-relations.sql !
CREATE TABLE users (
    id            uuid         PRIMARY KEY DEFAULT uuidv7(),
    email         varchar(200) NOT NULL UNIQUE,
    password_hash text         NOT NULL,
    role          varchar(20)  NOT NULL DEFAULT 'Member' CHECK (role IN ('Member', 'Librarian'))
);
CREATE TABLE loans (
    id          uuid        PRIMARY KEY DEFAULT uuidv7(),
    user_id     uuid        NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    loaned_at   timestamptz NOT NULL DEFAULT now(),
    due_date    date        NOT NULL,
    returned_at timestamptz                       -- NULL = ჯერ არ დაბრუნებულა
);
CREATE TABLE loan_items (
    loan_id uuid NOT NULL REFERENCES loans(id) ON DELETE CASCADE,
    book_id uuid NOT NULL REFERENCES books(id) ON DELETE RESTRICT,
    PRIMARY KEY (loan_id, book_id)
);
```
