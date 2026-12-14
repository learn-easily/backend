# შენი სფერო: login და JWT

საშინაო · HW-17 · შენი სფერო

## მოთხოვნები

- `JwtOptions` (Issuer, Audience, Key ≥ 32, ExpiresMinutes) · `ValidateOnStart` · Key — User Secrets-ში
- `TokenService` — claims: `sub`, `email`, `role`
- `POST /api/auth/login` → `{ token, expiresAt }` · არასწორი email ან პაროლი → **401** (ერთი შეცდომა)
- `ErrorType.Unauthorized` → 401 `ToProblem`-ში
- `AddJwtBearer` (`MapInboundClaims = false`) · `UseAuthentication` → `UseAuthorization`
- `GET /api/auth/me` — `RequireAuthorization()`

## ✓ მზადაა, როცა

Scalar-ში: token-ის გარეშე `/me` → **401** · login → token → Bearer-ით `/me` → **200** შენი მომხმარებლით · token-ის ერთი სიმბოლოს შეცვლა → **401**

## ⭐ ბონუსი

- token ჩასვი jwt.io-ზე: რა ჩანს payload-ში? რატომ არ წერია იქ პაროლი?
- `ExpiresMinutes: 1` — ერთ წუთში იგივე token-ით `/me` → 401

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): login.

```csharp Features/Auth/Login/LoginHandler.cs !
using Lms.Api.Auth;
using Lms.Api.Data;
using Lms.Api.Domain.Common.Result;
using Lms.Api.Domain.Users;
using Microsoft.EntityFrameworkCore;

namespace Lms.Api.Features.Auth.Login;

public class LoginHandler
{
    private readonly DataContext _db;
    private readonly PasswordHasher _hasher;
    private readonly TokenService _tokens;

    public LoginHandler(DataContext db, PasswordHasher hasher, TokenService tokens)
    {
        _db = db;
        _hasher = hasher;
        _tokens = tokens;
    }

    public async Task<Result<LoginResponse>> HandleAsync(LoginRequest request)
    {
        var email = Email.Create(request.Email);
        if (email.IsFailure)
            return Result<LoginResponse>.Failure(UserErrors.InvalidCredentials);

        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email.Value);

        // email არ არსებობს თუ პაროლი არასწორია — პასუხი ერთნაირია
        if (user is null || !_hasher.Verify(request.Password, user.PasswordHash))
            return Result<LoginResponse>.Failure(UserErrors.InvalidCredentials);

        AccessToken token = _tokens.Create(user);
        var response = new LoginResponse(token.Token, token.ExpiresAt);
        return Result<LoginResponse>.Success(response);
    }
}
```

```check
? token ნებისმიერს შეუძლია წაიკითხოს. მაშინ რატომ ენდობა სერვერი?
= ხელმოწერის გამო: payload-ის შეცვლა ხელმოწერას აფუჭებს, ახლის შექმნას კი Key სჭირდება, რომელიც მხოლოდ სერვერმა იცის
? `UseAuthorization` რომ `UseAuthentication`-მდე იყოს, რა მოხდება?
= authorization ყოველთვის ანონიმურ მომხმარებელს დაინახავს: სწორი token-ითაც 401
```
