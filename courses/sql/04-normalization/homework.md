# 📋 SQL-04 · შენი ბაზის სრული სქემა

SQL-01–03-ის ცხრილები — 3NF-ში, კატეგორია ცხრილად, და ER დიაგრამა

## მოთხოვნები

- **კატეგორია / ჟანრი → ცხრილი** (`categories`, `genres`…): არსებული ტექსტური სვეტიდან — ახალი ცხრილი → FK სვეტი → მონაცემის გადატანა → ძველი სვეტის წაშლა (03-ის `club` → `club_id`-ის მსგავსად)
- **სტატუსი და როლი** — მნიშვნელობად რჩება (`CHECK`); კომენტარში — რატომ
- **3NF შემოწმება**: ყოველ ცხრილში იპოვე და გაასწორე ერთი ფაქტი, რომელიც ორ ადგილას წერია (თუ ასეთი არ არის — კომენტარში დაწერე, რომელ სვეტს შეამოწმებდი)
- **ერთი შეგნებული დენორმალიზაცია** — მაგ. ფასი ხაზში (`unit_price`), კომენტარით: რატომ
- **ER დიაგრამა** DBeaver-იდან (Export diagram → PNG); სკრიპტი `04-schema.sql`

## ✓ მზადაა, როცა

`01` → `02` → `03` → `04` სკრიპტები ცარიელ ბაზაზე შეცდომის გარეშე ეშვება; კატეგორიის სახელი ბაზაში ერთხელ წერია; ახალი კატეგორია ემატება ერთი `INSERT`-ით, C#-ის კოდის შეცვლის გარეშე

## ⭐ ბონუსი

- C#-ის კალათა (`Dictionary<Guid, int>`) — ცხრილად: `cart_items`, შედგენილი `PRIMARY KEY`-ით

## 💡 მინიშნება

ტექსტური სვეტიდან ახალი ცხრილის შევსება ერთი ბრძანებით: `INSERT INTO genres (name) SELECT DISTINCT genre FROM books;` — `INSERT`-ს `VALUES`-ის ნაცვლად `SELECT`-ის შედეგიც შეუძლია, `DISTINCT` კი გამეორებებს აშორებს. 3NF-ის კითხვა ყოველ სვეტზე: „ეს ფაქტი ამ ცხრილის id-ს ეკუთვნის, თუ სხვა სვეტს?“

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ჟანრი ცხრილად; `users.role` მნიშვნელობად რჩება — კოდი Member-ს და Librarian-ს სხვადასხვა მენიუს აჩვენებს.

```sql library/04-schema.sql !
CREATE TABLE genres (
    id   uuid        PRIMARY KEY DEFAULT uuidv7(),
    name varchar(50) NOT NULL UNIQUE
);

INSERT INTO genres (name) SELECT DISTINCT genre FROM books;

ALTER TABLE books ADD COLUMN genre_id uuid REFERENCES genres(id) ON DELETE RESTRICT;

UPDATE books b
SET genre_id = g.id
FROM genres g
WHERE g.name = b.genre;

ALTER TABLE books ALTER COLUMN genre_id SET NOT NULL;
ALTER TABLE books DROP COLUMN genre;
```
