# TodoReader: scaffold და შედარება — აირჩიე დონე

ახალი პროექტი TodoReader, იმავე `todo` ბაზაზე. ორი პროექტი გვერდიგვერდ გახსენი

## ნაბიჯები

- ⭐ **scaffold** — package-ები და `Scaffold-DbContext` (LMS / 08). დაითვალე: რამდენი კლასი შეიქმნა? რომელი ცხრილისთვის **არ** შეიქმნა და რატომ?
- ⭐⭐ **შედარების ცხრილი** — 5 განსხვავება TodoApp-ის ხელით დაწერილ და scaffold-ის კოდს შორის (ტიპი, სახელი, კონფიგურაციის ადგილი…) და თითოეულზე: რატომ
- ⭐⭐⭐ **ჩაწერა TodoReader-იდან** — ახალი დავალება: ჯერ `Id`-ის გარეშე (რა მოხდა?), მერე `Guid.CreateVersion7()`-ით. TodoApp-ში გამოჩნდა?

## ✓ მზადაა, როცა

⭐ → 6 კლასი, `TodoItemTags` — კლასის გარეშე (მხოლოდ ორი FK — N–N); ⭐⭐ → ცხრილი 5 სტრიქონით; ⭐⭐⭐ → პირველი ცდა: მეორე დავალებაზე `duplicate key` (ორივეს `Guid.Empty`), მეორე — TodoApp-ის სიაში ჩანს

## ⭐ ბონუსი

- `-Tables`-ის გარეშე scaffold — `__EFMigrationsHistory`-საც დააგენერირებს? რატომ ჯობს `-Tables`?

## 💡 მინიშნება

რაც შედარებაში მოძებნე: `TodoStatus` vs `string`; `TodoItems` / `ReviewTasks` vs `TodoItemUsers` / `TodoItemReviewers`; `Data/Configurations` vs ერთი `OnModelCreating`; `List<T>` vs `virtual ICollection<T>`; `= string.Empty` vs `= null!`; seed (`HasData`) — არ არის.
