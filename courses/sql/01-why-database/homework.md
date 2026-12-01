# 📋 SQL-01 · შენი ბაზა იწყება

SQL-ის საფინალო — **შენი C#-ის საფინალო პროექტის სფეროს** ბაზა (ბიბლიოთეკა, კინოთეატრი, სასტუმრო…). დღეს — პირველი ცხრილი

## მოთხოვნები

- **ბაზა** შენი სფეროს სახელით (მაგ. `library`) — იმავე Docker-ის PostgreSQL-ში
- **კატალოგის ცხრილი** C#-ის კატალოგის კლასიდან (Shop-ში `Product` → `products`): ყველა property — სვეტად
- **id** — `uuid PRIMARY KEY DEFAULT uuidv7()`
- **სწორი ტიპები**: ფული — `numeric`, თარიღი — `date` / `timestamptz`, ტექსტი — `varchar(n)` ან `text`, რაოდენობა — `integer`
- **წესები**: `NOT NULL` სავალდებულოზე, მინიმუმ ორი `CHECK` (C#-ის წესებიდან: მარაგი ≥ 0, ფასი > 0…), ერთი `UNIQUE`, ერთი `DEFAULT`
- სკრიპტი ფაილად: `01-tables.sql`

## ✓ მზადაა, როცა

სკრიპტი ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; C#-ის კლასის ყველა მონაცემს შესაბამისი სვეტი აქვს; კატეგორია / ჟანრი ჯერ ტექსტად ან enum-ის ნომრად — 04-ზე ცხრილად ვაქცევთ

## ⭐ ბონუსი

- მეორე ცხრილი — შენი სფეროს `users` (`email` UNIQUE, `password_hash`, `role` CHECK-ით)

## 💡 მინიშნება

C# → PostgreSQL: `Guid` → `uuid`, `string` → `varchar(n)` / `text`, `decimal` → `numeric(12,2)`, `int` → `integer`, `bool` → `boolean`, `DateTime` → `timestamptz`. სახელები — პატარა ასოებით და ქვედა ტირეთი: `AvailableCopies` → `available_copies`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: `Book` → `books`.

```sql library/01-tables.sql !
CREATE TABLE books (
    id               uuid         PRIMARY KEY DEFAULT uuidv7(),
    title            varchar(200) NOT NULL,
    author           varchar(150) NOT NULL,
    isbn             varchar(13)  UNIQUE,
    genre            varchar(30)  NOT NULL,
    published_year   integer      CHECK (published_year BETWEEN 1450 AND 2100),
    available_copies integer      NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
    added_at         timestamptz  NOT NULL DEFAULT now()
);
```
