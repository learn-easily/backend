# TodoApp: ბევრი სტრიქონი და ტრანზაქცია — აირჩიე დონე

ყოველ პუნქტზე ლოგში ნახე: რამდენი ბრძანება წავიდა და სად არის `BEGIN` / `COMMIT`

## ნაბიჯები

- ⭐ **არქივიდან დაბრუნება** — `RestoreRecentAsync(userId)`: ბოლო 7 დღეში შექმნილი დაარქივებულები → `IsArchived = false`, **ერთი** `UPDATE`-ით
- ⭐⭐ **მახე ცოცხლად** — ჩატვირთე სია, მერე `ArchiveDoneAsync`, მერე დაბეჭდე ჩატვირთული შესრულებულის `IsArchived`. რატომ `false`? გაასწორე `ReloadAsync`-ით
- ⭐⭐⭐ **გაყოფა** — `SplitAsync(fromId, toA, toB)`: ერთი მომხმარებლის დავალებები ორ სხვაზე, მორიგეობით — tracking-ით, ერთ ტრანზაქციაში

## ✓ მზადაა, როცა

⭐ → ლოგში ერთი `UPDATE … SET "IsArchived" = FALSE`; ⭐⭐ → `ReloadAsync`-ის შემდეგ `true`; ⭐⭐⭐ → ლოგში `BEGIN`, რამდენიმე `UPDATE`, `COMMIT`; `CommitAsync`-მდე ხელით ჩაწერილი `throw` → არცერთი დავალება არ გადავიდა

## ⭐ ბონუსი

- `ChangeTracker.DebugView.LongView` — `SplitAsync`-ში `SaveChanges`-მდე დაბეჭდე: რომელ ობიექტებს რა მდგომარეობა აქვს და რა შეიცვალა

## 💡 მინიშნება

`await using IDbContextTransaction transaction = await _db.Database.BeginTransactionAsync();` — `CommitAsync`-მდე exception-ისას `using` ტრანზაქციას თვითონ აუქმებს (rollback). `ExecuteUpdateAsync(s => s.SetProperty(t => t.IsArchived, false))`.
