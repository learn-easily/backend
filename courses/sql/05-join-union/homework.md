# 📋 SQL-05 · შენი ბაზა — JOIN-ით

შენი სფეროს ბაზაზე (SQL-01–04) — ოთხი მოთხოვნა, რომელსაც შენი C#-ის აპლიკაციის ეკრანი დასჭირდებოდა

## მოთხოვნები

- ფაილი `05-joins.sql`, ყოველ მოთხოვნას ზემოთ კომენტარი — რომელ ეკრანს / კითხვას პასუხობს:
  1. **„შეკვეთა“ სრულად** — მომხმარებლის email, თარიღი, ხაზები კატალოგის სახელით (3–4 ცხრილი)
  2. **LEFT JOIN** — „რაც არავის უყიდია / წაუღია / დაუჯავშნია“
  3. **კატეგორიით** — კატალოგი კატეგორიის სახელით (04-ის ცხრილიდან) და ერთი ფილტრით
  4. შენი არჩევანით — ან `UNION`, ან ერთი ცხრილი ორჯერ
- ყველა ცხრილს — alias; `SELECT *` — არა, მხოლოდ საჭირო სვეტები

## ✓ მზადაა, როცა

`01` → … → `05` სკრიპტები ცარიელ ბაზაზე ეშვება; მე-2 მოთხოვნა მართლა აბრუნებს ერთ ჩანაწერს მაინც (თუ არა — დაამატე კატალოგში ჩანაწერი, რომელიც არავის უყიდია)

## ⭐ ბონუსი

- C#-ის LINQ ანალოგი 1-ლი მოთხოვნისთვის — კომენტარში (`Join` ან `SelectMany`)

## 💡 მინიშნება

LEFT JOIN-ში „არ აქვს“ = მარჯვენა ცხრილის PK `IS NULL`. თუ მარჯვენა ცხრილზე სხვა პირობაც გინდა — ის `ON`-ში დაწერე და არა `WHERE`-ში, თორემ LEFT JOIN INNER-ად იქცევა.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: სამი მოთხოვნა (მეოთხე — იგივე პრინციპით).

```sql library/05-joins.sql !
-- 1. გატანები: მკითხველი და წიგნები
SELECT u.email, l.loaned_at, b.title
FROM loans l
JOIN users u       ON u.id = l.user_id
JOIN loan_items li ON li.loan_id = l.id
JOIN books b       ON b.id = li.book_id
ORDER BY l.loaned_at;

-- 2. წიგნები, რომლებიც არავის წაუღია
SELECT b.title
FROM books b
LEFT JOIN loan_items li ON li.book_id = b.id
WHERE li.loan_id IS NULL;

-- 3. დაუბრუნებელი წიგნები ჟანრით
SELECT b.title, g.name AS genre, l.due_date
FROM loan_items li
JOIN loans l  ON l.id = li.loan_id
JOIN books b  ON b.id = li.book_id
JOIN genres g ON g.id = b.genre_id
WHERE l.returned_at IS NULL;
```
