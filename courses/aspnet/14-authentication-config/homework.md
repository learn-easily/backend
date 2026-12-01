# შენი სფერო: ანგარიშები და login

საშინაო · HW-14 · შენი სფერო

## მოთხოვნები

- `JwtOptions` + `ValidateDataAnnotations` + `ValidateOnStart` · `Jwt:Key` — **მხოლოდ** User Secrets-ში (`appsettings.json`-ში და Git-ში — არა)
- `Account` (Email, PasswordHash, Role) — შენი სფეროს **სამი როლით**, მიბმული შენს ორ „ადამიანზე“ · unique Email · მიგრაცია
- `PasswordHasher` — Argon2id, salt, `FixedTimeEquals`
- პირველი „მენეჯერი“ — seed სტარტზე, მონაცემები User Secrets-იდან
- `POST /api/auth/login` → JWT · არარსებული Email და არასწორი პაროლი → **ერთნაირი** 401
- `GET /api/auth/me` · ანგარიშის შექმნა `POST /api/accounts` — ორივე მხოლოდ token-ით
- enum-ები JSON-ში ტექსტად (`JsonStringEnumConverter`)

## ✓ მზადაა, როცა

`Jwt:Key`-ის გარეშე აპლიკაცია არ ირთვება · `git grep "Jwt:Key\|ManagerPassword"` — მხოლოდ კოდში სახელად, მნიშვნელობა არსად · Scalar-ში token-ის გარეშე `/me` → 401 ProblemDetails, token-ით → 200 · DBeaver-ში პაროლი არ ჩანს

## ⭐ ბონუსი

- პაროლის შეცვლა: `POST /api/auth/change-password` (ძველი + ახალი, მხოლოდ საკუთარი)
- ვადა: `ExpiresMinutes = 1` → წუთის შემდეგ ძველი token → 401

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): პაროლის შეცვლა. `Account`-ს ემატება მეთოდი, handler-ი ამოწმებს ძველს.

```csharp Features/Auth/ChangePassword/ChangePasswordHandler.cs · HandleAsync !
public async Task<Result> HandleAsync(Guid accountId, ChangePasswordRequest request)
{
    var account = await _db.Accounts.FindAsync(accountId);
    if (account is null)
        return Result.Failure(AccountErrors.NotFound);

    if (!_hasher.Verify(request.CurrentPassword, account.PasswordHash))
        return Result.Failure(AccountErrors.InvalidCredentials);

    var check = Account.ValidatePassword(request.NewPassword);
    if (check.IsFailure)
        return check;

    account.ChangePasswordHash(_hasher.Hash(request.NewPassword));
    await _db.SaveChangesAsync();
    return Result.Success();
}
```

```check
? რატომ ვითხოვთ ძველ პაროლს, თუ მომხმარებელს token უკვე აქვს?
= token შეიძლება მოიპარონ (ღია ლეპტოპი, XSS). ძველი პაროლის გარეშე ქურდი პაროლს შეცვლიდა და ანგარიშს სამუდამოდ დაისაკუთრებდა
? პაროლის შეცვლის შემდეგ ძველი token ისევ მუშაობს?
= კი, ვადის ამოწურვამდე: JWT სერვერზე არ ინახება და მისი „გაუქმება“ არ შეიძლება. ამიტომ ვადა მოკლე უნდა იყოს. გამოსავალია refresh token ან ანგარიშზე ვერსია / SecurityStamp, რომელსაც token-ში ვწერთ და ყოველ მოთხოვნაზე ვადარებთ
```
