# 📋 SQL-02 · შენი ბაზა ივსება

შენი სფეროს კატალოგის ცხრილი (SQL-01) — მონაცემით და მოთხოვნებით

## მოთხოვნები

- **15+ ჩანაწერი** კატალოგში — ერთი `INSERT`-ით, რამდენიმე `VALUES`-ით; ცოცხალი მონაცემი (სხვადასხვა ფასი, თარიღი, კატეგორია)
- **5 მოთხოვნა** ფაილში `02-queries.sql`, თითოეულს ზემოთ კომენტარი — რას პასუხობს:
  1. ფილტრი ორი პირობით (`AND`)
  2. დალაგება ორი სვეტით
  3. ძებნა სახელით (`ILIKE`)
  4. გვერდი — მეორე, 5 თითოზე (`LIMIT` / `OFFSET`)
  5. ერთი `UPDATE` — `WHERE`-ით და `RETURNING`-ით
- **ერთი შეცდომა** — `INSERT`, რომელიც შენს CHECK-ს არღვევს (კომენტარში — შეცდომის ტექსტი)

## ✓ მზადაა, როცა

სკრიპტები ცარიელ ბაზაზე თანმიმდევრობით ეშვება (`01-tables.sql` → `02-insert.sql` → `02-queries.sql`); თითოეული მოთხოვნა იმას აბრუნებს, რასაც კომენტარი ამბობს

## ⭐ ბონუსი

- C#-ის LINQ ანალოგი თითოეული მოთხოვნის კომენტარში (`Where(...).OrderBy(...)`)

## 💡 მინიშნება

ტექსტი SQL-ში — ერთმაგ ბრჭყალებში: `'Dune'`. თარიღი — `'2026-12-01'`. ტექსტში აპოსტროფი? — გააორმაგე: `'O''Brien'`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: მოთხოვნები.

```sql library/02-queries.sql !
-- 1. თავისუფალი Fiction წიგნები
SELECT title, author FROM books
WHERE genre = 'Fiction' AND available_copies > 0;

-- 2. ჟანრით, მერე სათაურით
SELECT genre, title FROM books ORDER BY genre, title;

-- 3. ძებნა ავტორით
SELECT title, author FROM books WHERE author ILIKE '%tolkien%';

-- 4. მეორე გვერდი
SELECT title FROM books ORDER BY title LIMIT 5 OFFSET 5;

-- 5. ახალი ეგზემპლარები
UPDATE books SET available_copies = available_copies + 2
WHERE isbn = '9780261103573'
RETURNING title, available_copies;
```
