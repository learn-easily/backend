# 📋 HW-22 · შენი პროექტი: მომხმარებლები და როლები

იგივე, რაც დღეს Shop-ში: რეგისტრაცია, შესვლა, hash და ორი მენიუ. შენი სფეროს როლები და მენიუს პუნქტები [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-22), HW-22-ში ნახავ

## მოთხოვნები

- **`User : Entity`** (Name, Email, PasswordHash, Role) და **enum `Role`** შენი სფეროს ორი როლით (Shop-ში `Admin`, `Customer`). „მკითხველისთვის“, „მაყურებლისთვის“ ცალკე კლასი არ იქმნება
- **`PasswordHasher`** — ლექციიდან დააკოპირე. პაროლი არსად ინახება ღიად
- **`AuthService`**: `Register` (email-ის უნიკალურობა, პაროლის მინიმალური სიგრძე), `Login` (ძებნა email-ით, `Verify`), `Logout`, `SeedAdmin`
- **`Session.CurrentUser`** და შესვლის მენიუ → შენი სფეროს ორი მენიუ როლის მიხედვით
- „შეკვეთა“ ახლა შესულ მომხმარებელს ეკუთვნის: `Guid.Empty`-ის ნაცვლად `user.Id`

## ✓ მზადაა, როცა

seed-ის ადმინით შესვლა ადმინის მენიუს აჩენს; რეგისტრაციის შემდეგ — მეორე როლის მენიუს; ერთი email ორჯერ ვერ რეგისტრირდება; არასწორ პაროლზე და არარსებულ email-ზე ერთი და იგივე შეტყობინებაა; გამოსვლის შემდეგ ისევ შესვლის მენიუ ჩანს

## ⭐ ბონუსი

- საკლასოს მსგავსად: „ჩემი შეკვეთები“ მეორე როლისთვის და სტატუსის შეცვლა ადმინისთვის

## 💡 მინიშნება

email ყოველთვის `Trim().ToLower()`-ით შეინახე და ეძებე — ასე `Ana@Mail.ge` და `ana@mail.ge` ერთი მომხმარებელია. მენიუს ორი მეთოდი `Program.cs`-ში ჩვეულებრივი მეთოდებია (05-ის მსგავსად), რომლებსაც მთავარი ციკლი იძახებს.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ბიბლიოთეკარი და მკითხველი.

```csharp Library/Program.cs · მთავარი ციკლი !
while (true)
{
    User? user = Session.CurrentUser;
    if (user == null)
    {
        Console.WriteLine("\n1. შესვლა  2. რეგისტრაცია  0. გასვლა");
        string choice = Console.ReadLine() ?? "";
        if (choice == "0") break;
        if (choice == "1") authService.Login();
        else if (choice == "2") authService.Register();
        continue;
    }

    if (user.Role == Role.Librarian) LibrarianMenu(user);
    else ReaderMenu(user);
}
```

```csharp Library/Enums/Role.cs
internal enum Role
{
    Librarian,
    Reader
}
```

```csharp Library/Program.cs · მკითხველის მენიუ
void ReaderMenu(User reader)
{
    Console.WriteLine($"\n📖 {reader.Name} · 1. კატალოგი  2. წიგნის არჩევა  3. გატანა  9. გამოსვლა");
    switch (Console.ReadLine())
    {
        case "1": bookService.ShowAll(); break;
        case "2": bookService.ShowAll(); loanCartService.Add(); break;
        case "3": loanCartService.Checkout(); break;
        case "9": authService.Logout(); break;
        default: Console.WriteLine("❌ ასეთი პუნქტი არ არის"); break;
    }
}
```

```csharp Library/Services/AuthService.cs · SeedAdmin
public void SeedAdmin()
{
    if (Database.FindUserByEmail("librarian@library.ge") != null) return;

    Database.Users.Add(new User("ბიბლიოთეკარი", "librarian@library.ge",
        PasswordHasher.Hash("library123"), Role.Librarian));
}
```
