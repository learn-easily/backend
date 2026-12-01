# TodoApp: მიგრაციების ციკლი — აირჩიე დონე

ყოველი მიგრაციის შემდეგ — DBeaver-ში `__EFMigrationsHistory` და ცხრილის სვეტები (F5)

## ნაბიჯები

- ⭐ **შენიშვნა** — `TodoItem`-ს დაუმატე `string? Notes`; მიგრაცია `AddNotes` → `Update-Database`. ჯერ წაიკითხე მიგრაციის ფაილი: nullable სვეტს `defaultValue` რატომ არ აქვს?
- ⭐⭐ **უკან** — `AddNotes` გააუქმე: ბაზა წინა მიგრაციამდე, მიგრაცია წაშალე და `Notes` კლასიდანაც ამოიღე
- ⭐⭐⭐ **ახალი კატეგორია** — `HasData`-ში მეოთხე კატეგორია „სპორტი“ → მიგრაცია `AddSportCategory`. `Script-Migration`-ით ნახე მისი SQL და მერე გაუშვი

## ✓ მზადაა, როცა

⭐ → `TodoItems`-ს `Notes` სვეტი აქვს; ⭐⭐ → სვეტი გაქრა, `__EFMigrationsHistory`-ში `AddNotes` აღარ არის, ფაილიც წაშლილია; ⭐⭐⭐ → მიგრაციაში მხოლოდ `InsertData`, `Categories`-ში 4 სტრიქონი

## ⭐ ბონუსი

- `Update-Database 0` — რა დარჩება ბაზაში? (მერე `Update-Database` — ყველაფერი ბრუნდება, მონაცემის გარდა. რატომ?)

## 💡 მინიშნება

`Remove-Migration` მხოლოდ **გამოუყენებელ** მიგრაციას შლის — თუ შეცდომას გიწერს „has already been applied“, ჯერ `Update-Database ReplaceIsDoneWithStatus`. `Script-Migration ა ბ` — SQL მიგრაცია ა-ს შემდეგიდან ბ-ს ჩათვლით.
