# შენი სფერო: ლიმიტები

საშინაო · HW-24 · შენი სფერო

## მოთხოვნები

- `login` policy — IP-ით, fixed window, 5 / წუთი
- `api` policy — token bucket მომხმარებლით · შენი „მენეჯერისთვის“ უფრო მაღალი · ანონიმურს — IP-ით, დაბალი
- ყველა endpoint — `api`-ს ქვეშ ერთ `MapGroup`-ში · login — საკუთარი
- `UseRateLimiter` — სწორ ადგილას (Authentication-ის შემდეგ)
- 429 → ProblemDetails (`code: RateLimited`) + `Retry-After`
- README: შენს სფეროში **ერთი** endpoint, რომელსაც concurrency limiter სჭირდება, და რატომ

## ✓ მზადაა, როცა

PowerShell-ის ციკლით login-ზე მე-6 ცდა → 429 + `Retry-After` · სხვადასხვა მომხმარებელი ერთმანეთის ლიმიტს არ ხარჯავს · „მენეჯერის“ ლიმიტი უფრო მაღალია

## ⭐ ბონუსი

- login-ის **ორი** ლიმიტი ერთად: IP-ით (5 / წთ) **და** Email-ით (10 / საათი) — ერთ Email-ზე ბევრი IP-დან (botnet) შეტევის წინააღმდეგ

## ამოხსნა

ნიმუში (ბონუსის ამოხსნა — LMS-ში არ შედის): ჩაშენებულ `AddPolicy`-ს request body-ს წაკითხვა არ შეუძლია (Email body-შია), ამიტომ Email-ის ლიმიტი handler-შია — `PartitionedRateLimiter` Singleton-ად.

```csharp Features/Auth/Login/LoginHandler.cs · Handle (დასაწყისი) !
// DI: services.AddSingleton(PartitionedRateLimiter.Create<string, string>(email =>
//     RateLimitPartition.GetFixedWindowLimiter(email, _ => new FixedWindowRateLimiterOptions
//     { PermitLimit = 10, Window = TimeSpan.FromHours(1) })));

string key = request.Email.Trim().ToLowerInvariant();
using RateLimitLease lease = _emailLimiter.AttemptAcquire(key);
if (!lease.IsAcquired)
    return Result<LoginResponse>.Failure(UserErrors.TooManyAttempts);   // ErrorType.TooManyRequests → 429

var email = Email.Create(request.Email);
// … დანარჩენი — უცვლელი
```

```check
? `UserErrors.TooManyAttempts`-ს რომელი `ErrorType` სჭირდება?
= ახალი — `ErrorType.TooManyRequests` → 429 `ToProblem`-ში. Conflict (409) აქ არასწორი იქნებოდა: მდგომარეობა კი არ ეწინააღმდეგება, ლიმიტი ამოიწურა
? ამ limiter-ს რა პრობლემა აქვს თავდამსხმელის მხრიდან?
= ნებისმიერს შეუძლია სხვისი Email-ით 10 ცდა გააკეთოს და ნამდვილი მფლობელი საათით დაბლოკოს (lockout DoS). ამიტომ ლიმიტი რბილია (10 / სთ) და IP-ის ლიმიტთან ერთად მუშაობს
```
