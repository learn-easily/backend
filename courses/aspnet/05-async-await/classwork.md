# LibraryApi → async

დავალება · LibraryApi · ეტაპებად: ვინც ადრე მორჩება, შემდეგ ⭐-ზე გადადის

## ნაბიჯები

- ⭐ BooksController — `using Microsoft.EntityFrameworkCore;` · GetAll და GetById → `async Task<IActionResult>`: `ToListAsync`, `FindAsync` + `await` · სახელები **Async-ის გარეშე**
- ⭐⭐ Create, Update, Delete → `SaveChangesAsync` + `await` · `Add` / `Remove` უცვლელია
- ⭐⭐⭐ StatsController და LoansController — `CountAsync`, `AverageAsync`, `AnyAsync`

## ✓ მზადაა, როცა

Ctrl+Shift+F → `.ToList()` და `.SaveChanges()` — 0 შედეგი, warning-ები არ არის, და Swagger-ში 5-ივე endpoint ისევ მუშაობს

## ⭐ ბონუსი

- `GetAll`-ში დაბეჭდე ნაკადის ნომერი `await`-მდე და შემდეგ — 5-ჯერ გაუშვი: რამდენჯერ შეიცვალა?
- `GetAll`-ს დაამატე `CancellationToken` და გადაეცი `ToListAsync`-ს

## 💡 რჩევა

ShopApi-ის გზა გაიარე: ჯერ `GetAll` (ერთი `await`), გაუშვი და შეამოწმე, მერე დანარჩენი. ყოველ მეთოდში სამი რამ იცვლება: `async`, `Task<IActionResult>` და `await` + Async მეთოდი. DTO-ები და BookMapper არ იცვლება — mapping გამოთვლაა, ლოდინი არ არის. ნაკადის ნომერი: `Environment.CurrentManagedThreadId`.
