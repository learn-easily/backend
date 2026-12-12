# Shop: პარამეტრები და enum-ები — აირჩიე დონე

ყველაფერს ვამატებთ იმავე Shop-ში: `ShopSettings`-ში და `Enums`-ში. შემოწმება — Program.cs-ში

## ნაბიჯები

- ⭐ **უფასო მიტანა** — `ShopSettings`-ში `static decimal FreeDeliveryFrom = 100m` და `static bool HasFreeDelivery(decimal total)`. Program.cs-ში შეამოწმე `80` და `150`
- ⭐⭐ **გადახდის გზა** — `Enums/PaymentMethod` (`Cash = 1`, `Card`, `Wallet`) და `ShopSettings`-ში `static string PaymentName(PaymentMethod method)` — switch expression-ით, ქართულად. `for` 1-დან 3-მდე: `(PaymentMethod)i` → სახელი
- ⭐⭐ **ფასდაკლება** — `static decimal WithDiscount(decimal price, int percent)`: 0–50% ფარგლებში, სხვა პროცენტზე ფასი არ იცვლება

## ✓ მზადაა, როცა

`HasFreeDelivery(80)` → `False`, `150` → `True`; სამივე გადახდის გზა ქართულად იბეჭდება; `WithDiscount(100, 70)` → `100`; კოდში არსად წერია გადახდის გზა ტექსტად

## ⭐ ბონუსი

- ⭐⭐⭐ **ერთი ცვლილება — ყველგან** — დაბეჭდე ორი ფასი `WithTax`-ით, მერე `ShopSettings.TaxRate = 0.20m` და ისევ ორივე. რატომ შეიცვალა ორივე ერთად?

## 💡 მინიშნება

static მეთოდს ობიექტი არ სჭირდება: `ShopSettings.HasFreeDelivery(150)`. switch expression enum-ზე ზუსტად `CategoryName`-ის მსგავსია. პროცენტი წილადად: `price * percent / 100`.
