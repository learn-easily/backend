# Shop: კიდევ სამი ტესტი — აირჩიე დონე

ყველაფერი `Shop.Tests`-ში. ყოველ ტესტში — სამი კომენტარი: `// Arrange`, `// Act`, `// Assert`

## ნაბიჯები

- ⭐ **`Order.Total`** — ახალი `OrderTests`: შეკვეთა ორი ხაზით (`AddItem`), ჯამი 205
- ⭐⭐ **`Cart.Clear`** — `CartTests`-ში: კალათაში რაღაცაა, `Clear()` → `Assert.Empty(cart.Items)`
- ⭐⭐⭐ **`InStock()`** — ახალი `ExtensionsTests`: სია მარაგით და მის გარეშე → `Assert.Single(products.InStock())`. ეს ტესტი ჩავარდება? გადახედე, `ShopExtensions` `public` არის თუ არა

## ✓ მზადაა, როცა

Test Explorer-ში ყველა მწვანეა; განზრახ „გატეხე“ წესი (მაგ. `Total`-ში `+=`-ის ნაცვლად `=`) — შესაბამისი ტესტი წითლდება; გაასწორე — ისევ მწვანე

## ⭐ ბონუსი

- 🧪 **`[Theory]` კატეგორიისთვის** — `CategoryName`-ის მსგავსი წესი Core-ში (switch expression) და `[InlineData(Category.Food, "🍎 საკვები")]`

## 💡 მინიშნება

ტესტის სახელი — სამი ნაწილი: `მეთოდი_სიტუაცია_შედეგი` (`Total_TwoItems_SumsPrices`). ერთი ტესტი — ერთი წესი. თუ ტესტში ორი Act გაქვს — ორ ტესტად დაყავი.
