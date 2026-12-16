# 📋 SQL-01 · შენი ბაზა იწყება

SQL-ის საფინალო — **შენი C#-ის საფინალო პროექტის სფეროს** ბაზა (ბიბლიოთეკა, კინოთეატრი, სასტუმრო…). დღეს — პირველი ცხრილი

## მოთხოვნები

- **ბაზა** შენი სფეროს სახელით (მაგ. `library`) — იმავე Docker-ის SQL Server-ში (`CREATE DATABASE library; GO USE library;`)
- **კატალოგის ცხრილი** C#-ის კატალოგის კლასიდან (Shop-ში `Product` → `products`): ყველა property — სვეტად
- **id** — `uniqueidentifier PRIMARY KEY DEFAULT NEWSEQUENTIALID()`
- **სწორი ტიპები**: ფული — `numeric`, თარიღი — `date` / `datetime2`, ტექსტი — `nvarchar(n)` ან `nvarchar(max)`, რაოდენობა — `int`
- **წესები**: `NOT NULL` სავალდებულოზე, მინიმუმ ორი `CHECK` (C#-ის წესებიდან: მარაგი ≥ 0, ფასი > 0…), ერთი `UNIQUE`, ერთი `DEFAULT`
- სკრიპტი ფაილად: `01-tables.sql`

## ✓ მზადაა, როცა

სკრიპტი ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; C#-ის კლასის ყველა მონაცემს შესაბამისი სვეტი აქვს; კატეგორია / ჟანრი ჯერ ტექსტად ან enum-ის ნომრად — 04-ზე ცხრილად ვაქცევთ

## ⭐ ბონუსი

- მეორე ცხრილი — შენი სფეროს `users` (`email` UNIQUE, `password_hash`, `role` CHECK-ით)

## 💡 მინიშნება

C# → SQL Server: `Guid` → `uniqueidentifier`, `string` → `nvarchar(n)` / `nvarchar(max)`, `decimal` → `numeric(12,2)`, `int` → `int`, `bool` → `bit`, `DateTime` → `datetime2`. სახელები — პატარა ასოებით და ქვედა ტირეთი: `AvailableCopies` → `available_copies`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: `Book` → `books`.

```tsql library/01-tables.sql !
CREATE TABLE books (
    id               uniqueidentifier PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
    title            nvarchar(200)    NOT NULL,
    author           nvarchar(150)    NOT NULL,
    isbn             nvarchar(13)     UNIQUE,
    genre            nvarchar(30)     NOT NULL,
    published_year   int              CHECK (published_year BETWEEN 1450 AND 2100),
    available_copies int              NOT NULL DEFAULT 1 CHECK (available_copies >= 0),
    added_at         datetime2        NOT NULL DEFAULT SYSUTCDATETIME()
);
```
