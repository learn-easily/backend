# 📋 SQL-06 · შენი სტატისტიკა — SQL-ით

C#-ის HW-20-ის ადმინის „სტატისტიკა“ LINQ-ით მეხსიერებაში ითვლებოდა. ახლა — ბაზაში

## მოთხოვნები

- ფაილი `06-reports.sql`, ყოველ მოთხოვნას ზემოთ — LINQ-ის ანალოგი კომენტარად:
  1. **ჯამები** — რაოდენობა, ჯამი, საშუალო, მინ / მაქს ერთ მოთხოვნაში
  2. **GROUP BY** — კატეგორიების მიხედვით (კატეგორიის სახელით, ცარიელი კატეგორიაც ჩანს — `LEFT JOIN` + `count(სვეტი)`)
  3. **HAVING** — მომხმარებლები, რომლებსაც N-ზე მეტი „შეკვეთა“ აქვთ
  4. **subquery** — საშუალოზე ძვირი / მეტი (`WHERE ... > (SELECT avg ...)`)
  5. **CTE** — „ყველაზე პოპულარული“ ჩანაწერი (`WITH` + `max`)

## ✓ მზადაა, როცა

`01` → … → `06` ცარიელ ბაზაზე ეშვება; თითოეული მოთხოვნის შედეგი ემთხვევა იმას, რასაც C#-ის სტატისტიკა იმავე მონაცემზე დაბეჭდავდა

## ⭐ ბონუსი

- „ტურნირის ცხრილი“ შენი სფეროდან: მაგ. ჟანრების რეიტინგი — გატანები, უნიკალური მკითხველები (`count(DISTINCT user_id)`), წილი პროცენტებით

## 💡 მინიშნება

`CAST(avg(x) AS decimal(12,2))` — 2 ციფრი მძიმის შემდეგ (მთელ რიცხვებზე — `avg(x * 1.0)`, თორემ შედეგიც მთელია). NULL-ის ნაცვლად 0 — `coalesce(sum(x), 0)` (C#-ის `??`). LINQ → SQL: `Where` → `WHERE`, `GroupBy` → `GROUP BY`, `Where` ჯგუფებზე → `HAVING`, `Count()` → `count(*)`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: სამი ანგარიში (დანარჩენი ორი — იგივე პრინციპით).

```tsql library/06-reports.sql !
-- 2. genres.Select(g => (g.Name, books.Count(b => b.GenreId == g.Id)))
SELECT g.name, count(b.id) AS books, coalesce(sum(b.available_copies), 0) AS copies
FROM genres g
LEFT JOIN books b ON b.genre_id = g.id
GROUP BY g.name
ORDER BY books DESC;

-- 3. აქტიური მკითხველები: 2+ გატანა
SELECT u.email, count(l.id) AS loans
FROM users u
JOIN loans l ON l.user_id = u.id
GROUP BY u.email
HAVING count(l.id) >= 2;

-- 5. ყველაზე ხშირად გატანილი წიგნი
WITH counts AS (SELECT book_id, count(*) AS times FROM loan_items GROUP BY book_id)
SELECT b.title, c.times
FROM counts c JOIN books b ON b.id = c.book_id
WHERE c.times = (SELECT max(times) FROM counts);
```
