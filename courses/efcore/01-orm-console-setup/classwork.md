# TodoApp: პირველი მონაცემი — აირჩიე დონე

ყველაფერი TodoApp-ში, `Program.cs`-ში. ყოველი ნაბიჯის შემდეგ DBeaver-ში შეამოწმე: `SELECT * FROM "TodoItems";`

## ნაბიჯები

- ⭐ **სამი დავალება** — დაამატე 3 დავალება (ერთი — უკვე შესრულებული, `IsDone = true`) და დაბეჭდე ყველა
- ⭐⭐ **მხოლოდ დარჩენილი** — დაბეჭდე მხოლოდ შეუსრულებელი დავალებები, ძველიდან ახლისკენ (`Where` + `OrderBy`)
- ⭐⭐⭐ **მეორე entity** — `Project` (`Id`, `Name`), `DbSet<Project> Projects`, ახალი მიგრაცია `AddProjects` და 2 პროექტი

## ✓ მზადაა, როცა

DBeaver-ში ჩანს ჩაწერილი დავალებები; ⭐⭐ ბეჭდავს მხოლოდ ⬜-ებს; ⭐⭐⭐-ის შემდეგ `__EFMigrationsHistory`-ში 2 სტრიქონია და ჩნდება ცხრილი `Projects`

## ⭐ ბონუსი

- `Script-Migration` — ნახე, რა SQL-ს ასრულებს `Update-Database`. იპოვე იქ შენი `CREATE TABLE`

## 💡 მინიშნება

PostgreSQL-ში EF-ის ცხრილები და სვეტები დიდი ასოებითაა (`TodoItems`, `IsDone`), ამიტომ DBeaver-ის SQL-ში ორმაგ ბრჭყალებში იწერება: `SELECT "Title" FROM "TodoItems" WHERE NOT "IsDone";`. მიგრაციის შეცდომისას — ჯერ `docker ps`: კონტეინერი გაშვებულია?
