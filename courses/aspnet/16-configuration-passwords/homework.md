# შენი სფერო: პაროლები და პირველი ადმინი

საშინაო · HW-16 · შენი სფერო

## მოთხოვნები

- `User`-ს — `PasswordHash` · `User.ValidatePassword` (≥ 8) · `Create` hash-ს იღებს
- `Auth/PasswordHasher.cs` (Argon2id, salt, პარამეტრები hash-ში) · Singleton
- მომხმარებლის შექმნა პაროლით · პასუხში hash **არ** ჩანს · მიგრაცია
- `SeedOptions` (Options pattern, `ValidateDataAnnotations`, `ValidateOnStart`) · პაროლი — User Secrets-ში
- პირველი ადმინი (შენი სფეროს მთავარი როლი) — seed სტარტზე, მხოლოდ ერთხელ

## ✓ მზადაა, როცა

User Secrets-ის გარეშე აპლიკაცია **არ ირთვება** (`OptionsValidationException`), პაროლით კი ირთვება და ბაზაში ერთი ადმინია · მოკლე პაროლი → **400** · `PasswordHash` სვეტში პაროლი არ ჩანს

## ⭐ ბონუსი

- `appsettings.Development.json`-ში საკუთარი მნიშვნელობა (მაგ. ლოგის დონე) და ნახე, რომ ის მხოლოდ Development-ში მოქმედებს
- `PasswordHasher.Verify` — პატარა ცდა `Program.cs`-ში: სწორი და არასწორი პაროლი

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): პირველი მენეჯერი.

```csharp Data/ManagerSeeder.cs !
using Lms.Api.Auth;
using Lms.Api.Domain.Users;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Lms.Api.Data;

public static class ManagerSeeder
{
    // პირველი მენეჯერი: თვითრეგისტრაცია არ არის, ვიღაცამ ხომ უნდა შექმნას დანარჩენები
    public static async Task SeedManagerAsync(this WebApplication app)
    {
        using IServiceScope scope = app.Services.CreateScope();
        DataContext db = scope.ServiceProvider.GetRequiredService<DataContext>();

        if (await db.Users.AnyAsync(u => u.Role == Role.Manager))
            return;

        SeedOptions seed = scope.ServiceProvider.GetRequiredService<IOptions<SeedOptions>>().Value;
        PasswordHasher hasher = scope.ServiceProvider.GetRequiredService<PasswordHasher>();

        var email = Email.Create(seed.ManagerEmail);
        var manager = User.Create("მთავარი", "მენეჯერი", email.Value, Role.Manager,
            hasher.Hash(seed.ManagerPassword));

        db.Users.Add(manager.Value);
        await db.SaveChangesAsync();
    }
}
```

```check
? `appsettings.json`-ში `ManagerPassword` ცარიელია. საიდან მოდის ნამდვილი მნიშვნელობა?
= User Secrets-იდან (`secrets.json`, პროექტის გარეთ). კონფიგურაციის ფენებში ის `appsettings.json`-ზე მაღლა დგას და ცარიელს ფარავს
? ერთი და იგივე პაროლი ორ მომხმარებელს. მათი hash-ები ერთნაირია?
= არა: ყოველ hash-ს თავისი შემთხვევითი salt აქვს
```
