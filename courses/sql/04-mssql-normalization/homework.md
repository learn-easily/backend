# 📋 SQL-04 · შენი ბაზის სრული სქემა

SQL-01–03-ის ცხრილები — 3NF-ში, კატეგორია ცხრილად, და ER დიაგრამა

## მოთხოვნები

- **კატეგორია / ჟანრი → ცხრილი** (`categories`, `genres`…): არსებული ტექსტური სვეტიდან — ახალი ცხრილი → FK სვეტი → მონაცემის გადატანა → ძველი სვეტის წაშლა (03-ის `club` → `club_id`-ის მსგავსად)
- **სტატუსი და როლი** — მნიშვნელობად რჩება (`CHECK`); კომენტარში — რატომ
- **3NF შემოწმება**: ყოველ ცხრილში იპოვე და გაასწორე ერთი ფაქტი, რომელიც ორ ადგილას წერია (თუ ასეთი არ არის — კომენტარში დაწერე, რომელ სვეტს შეამოწმებდი)
- **ერთი შეგნებული დენორმალიზაცია** — მაგ. ფასი ხაზში (`unit_price`), კომენტარით: რატომ
- **ER დიაგრამა** SSMS-იდან (Database Diagrams → Copy Diagram to Clipboard → PNG); სკრიპტი `04-schema.sql`

## ✓ მზადაა, როცა

`01` → `02` → `03` → `04` სკრიპტები ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; კატეგორიის სახელი ბაზაში ერთხელ წერია; ახალი კატეგორია ემატება ერთი `INSERT`-ით, C#-ის კოდის შეცვლის გარეშე

## ⭐ ბონუსი

- C#-ის კალათა (`Dictionary<Guid, int>`) — ცხრილად: `cart_items`, შედგენილი `PRIMARY KEY`-ით

## 💡 მინიშნება

ტექსტური სვეტიდან ახალი ცხრილის შევსება ერთი ბრძანებით: `INSERT INTO genres (name) SELECT DISTINCT genre FROM books;` — `INSERT`-ს `VALUES`-ის ნაცვლად `SELECT`-ის შედეგიც შეუძლია, `DISTINCT` კი გამეორებებს აშორებს. 3NF-ის კითხვა ყოველ სვეტზე: „ეს ფაქტი ამ ცხრილის id-ს ეკუთვნის, თუ სხვა სვეტს?“

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ჟანრი ცხრილად; `users.role` მნიშვნელობად რჩება — კოდი Member-ს და Librarian-ს სხვადასხვა მენიუს აჩვენებს.

```tsql library/04-schema.sql !
CREATE TABLE genres (
    id   uniqueidentifier PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
    name nvarchar(50)     NOT NULL UNIQUE
);

INSERT INTO genres (name) SELECT DISTINCT genre FROM books;

ALTER TABLE books ADD genre_id uniqueidentifier;
GO

UPDATE b
SET genre_id = g.id
FROM books b
JOIN genres g ON g.name = b.genre;

ALTER TABLE books ALTER COLUMN genre_id uniqueidentifier NOT NULL;
ALTER TABLE books ADD FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE NO ACTION;
ALTER TABLE books DROP COLUMN genre;
```
