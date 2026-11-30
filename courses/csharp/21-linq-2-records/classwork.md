# Shop: ტოპ-5 და საკუთარი extension — აირჩიე დონე

ყველაფერი იმავე Shop-ში: `ReportService`-ში ახალი ანგარიში, `ShopExtensions`-ში ახალი მეთოდი

## ნაბიჯები

- ⭐ **ტოპ-5 გაყიდვადი** — `record TopProduct(string Name, int Sold)`; ყველა ხაზი (`SelectMany`) → `GroupBy(item => item.ProductId)` → `Select` (`Name` — `FindProduct`-ით, `Sold` — `Sum` რაოდენობის) → `OrderByDescending` → `Take(5)`. ადმინის მენიუში: `11. ტოპ-5`
- ⭐⭐ **`ForUser`** — `ShopExtensions`-ში `IEnumerable<Order> ForUser(this IEnumerable<Order> orders, Guid userId)`; „ჩემი შეკვეთები“ ახლა: `Database.Orders.ForUser(user.Id)`
- ⭐⭐⭐ **გვერდების ნავიგაცია** — `ShowPaged`-ში ციკლი: `n` — შემდეგი, `p` — წინა, `0` — გასვლა. გვერდი საზღვრებს არ სცდება

## ✓ მზადაა, როცა

ყავა × 5 და ყავა × 3 ორ შეკვეთაში → ტოპ-5-ში ერთი ხაზი „ყავა 1 კგ — 8 ცალი“; `ForUser` ყველგან მუშაობს, სადაც `IEnumerable<Order>` გაქვს; ბოლო გვერდზე `n` არაფერს ცვლის

## ⭐ ბონუსი

- 📅 **თვის შემოსავალი** — `GroupBy(o => o.CreatedAt.Month)` და `record MonthRevenue(int Month, decimal Total)`

## 💡 მინიშნება

`GroupBy`-ის შემდეგ ყოველი `g` ჯგუფია: `g.Key` — რითაც დააჯგუფე (აქ ProductId), `g.Sum(...)` — ჯგუფის ელემენტების ჯამი. extension-ის კლასი უნდა იყოს `static`, მეთოდიც `static`, და პირველ პარამეტრს `this`.
