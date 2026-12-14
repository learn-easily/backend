# შენი სფერო: Result → HTTP და მომხმარებლები

საშინაო · HW-11 · შენი სფერო

## მოთხოვნები

- `Domain/Common/Result/Error.cs`: `ErrorType` (Validation · NotFound · Conflict) და `Error.Validation / NotFound / Conflict` factory-ები · ყველა `…Errors` სწორი ტიპით · + `<კატალოგი>.NotFound`
- `Extensions/ResultExtensions.cs`: `ToOk`, `ToCreated`, `ToNoContent`, `ToProblem`
- კატალოგის **ყველა** handler აბრუნებს `Result` / `Result<T>`-ს · endpoint-ი თარგმნის ერთი ხაზით
- `Domain/Users`: `User` (FirstName, LastName, Email, Role) · `Role` — შენი სფეროს სამი როლი · `Email` Value Object (`sealed record`) · `UserErrors`
- `DataContext`: `Email` → `HasConversion` + unique index · `Role` → `HasConversion<string>()` · `JsonStringEnumConverter` · მიგრაცია
- `POST /api/users` (R2 → 409) · `GET /api/users` · `GET /api/users/{id}`

## ✓ მზადაა, როცა

handler-ებში აღარ წერია `Results.` · Scalar-ში არასწორი email → **400**, იგივე email სხვა რეგისტრით → **409**, არარსებული Id → **404** — სამივე body-ით (`code`, `message`), როლი კი პასუხში სიტყვით ჩანს

## ⭐ ბონუსი

- `GET /api/users?role=…` — მხოლოდ ერთი როლის მომხმარებლები
- ძებნა (`Ctrl+Shift+F`): სადმე ისევ ხომ არ წერია `Results.BadRequest` ან `Results.NotFound` handler-ში?

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ერთი მომხმარებლის წაკითხვა. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Features/Users/GetUserById/GetUserByIdHandler.cs · HandleAsync !
public async Task<Result<UserResponse>> HandleAsync(Guid id)
{
    var user = await _db.Users.FindAsync(id);
    if (user is null)
        return Result<UserResponse>.Failure(UserErrors.NotFound);

    var response = new UserResponse(user.Id, user.FirstName, user.LastName,
        user.Email.Value, user.Role);
    return Result<UserResponse>.Success(response);
}
```

```csharp Features/Users/GetUserById/GetUserByIdEndpoint.cs
using Lms.Api.Extensions;

namespace Lms.Api.Features.Users.GetUserById;

public static class GetUserByIdEndpoint
{
    public static void Map(IEndpointRouteBuilder app)
    {
        app.MapGet("/{id:guid}", async (Guid id, GetUserByIdHandler handler) =>
        {
            var result = await handler.HandleAsync(id);
            return result.ToOk();
        });
    }
}
```

```csharp Domain/Users/UserErrors.cs
using Lms.Api.Domain.Common.Result;

namespace Lms.Api.Domain.Users;

public static class UserErrors
{
    public static readonly Error NameRequired = Error.Validation(
        "User.NameRequired", "სახელი და გვარი სავალდებულოა");
    public static readonly Error InvalidRole = Error.Validation(
        "User.InvalidRole", "როლი: Manager, Lecturer ან Student");
    public static readonly Error EmailRequired = Error.Validation(
        "User.EmailRequired", "Email სავალდებულოა");
    public static readonly Error EmailInvalid = Error.Validation(
        "User.EmailInvalid", "Email-ის ფორმატი არასწორია");
    public static readonly Error NotFound = Error.NotFound(
        "User.NotFound", "მომხმარებელი ვერ მოიძებნა");
    public static readonly Error EmailTaken = Error.Conflict(
        "User.EmailTaken", "ამ Email-ით მომხმარებელი უკვე არსებობს");
}
```

```check
? `Email`-ს რატომ აქვს `FromDatabase` და არა მხოლოდ `Create`?
= ბაზაში მხოლოდ უკვე შემოწმებული email ხვდება. EF-ს წაკითხვისას ხელახლა შემოწმება და `Result` არ სჭირდება — მას მზა `Email` უნდა
? `u.Email == user.Email` — ბაზა ორ `Email` ობიექტს როგორ ადარებს?
= `HasConversion`-ის წყალობით EF ორივეს სტრიქონად აქცევს და SQL-ში სტრიქონებს ადარებს
```
