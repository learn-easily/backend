# TodoApp: მენიუ იზრდება — აირჩიე დონე

ყველაფერი `TodoService`-ში + თითო პუნქტი მენიუში. `LogTo` ჩართული დატოვე და ნახე, რა SQL მიდის

## ნაბიჯები

- ⭐ **დარჩა N** — `CountOpenAsync()`: შეუსრულებლების რაოდენობა; მენიუს ყოველ ჩვენებაზე თავში — „⬜ დარჩა: 3“
- ⭐⭐ **გასუფთავება** — `ClearDoneAsync()`: ყველა შესრულებულის წაშლა **ერთი** ბრძანებით (`ExecuteDeleteAsync`), აბრუნებს წაშლილების რაოდენობას
- ⭐⭐⭐ **ბოლო კვირა** — `GetRecentAsync()`: ბოლო 7 დღეში შექმნილი დავალებები, ახლიდან ძველისკენ

## ✓ მზადაა, როცა

კონსოლის ლოგში ⭐ → `SELECT count(*) …`, ⭐⭐ → ერთი `DELETE … WHERE "IsDone"` (არა თითო DELETE თითო სტრიქონზე), ⭐⭐⭐ → `WHERE "CreatedAt" >= @…`

## ⭐ ბონუსი

- ძებნა PostgreSQL-ის `ILIKE`-ით: `EF.Functions.ILike(t.Title, $"%{text}%")` — შეადარე SQL ლოგში `ToLower().Contains`-ს

## 💡 მინიშნება

`CountAsync`-ს პირობა პირდაპირ გადაეცემა: `CountAsync(t => !t.IsDone)`. თარიღი პირობაში — ჯერ ცვლადში: `DateTime from = DateTime.UtcNow.AddDays(-7);`, მერე `Where(t => t.CreatedAt >= from)`.
