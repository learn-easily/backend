# შენი სფერო: pipeline და ლოგები

საშინაო · HW-12 · შენი სფერო

## მოთხოვნები

- `Common/Middleware/RequestTimingMiddleware.cs` — class-ად: ყოველი მოთხოვნის მეთოდი, მისამართი, სტატუსი და დრო (ms) **ერთი** message template-ით
- `MaintenanceMiddleware` — `appsettings.json`-ის `Maintenance:Enabled` → **503** + `Retry-After`, `next` არ გამოიძახება
- რიგი `Program.cs`-ში: დრო ყველაზე გარეთ (503-იც უნდა გამოჩნდეს ლოგში)
- შენი „ჩარიცხვის“ handler-ში (HW-11): წარმატება → **Information**, წესი დაირღვა → **Warning** (`code`-ით), concurrency → **Warning**
- ყველა ლოგი — message template (`{GroupId}`), **არცერთი** `$"…"`
- `appsettings.Development.json`: JSON console · EF-ის SQL-ის ლოგი (`Microsoft.EntityFrameworkCore.Database.Command`) — Warning

## ✓ მზადაა, როცა

კონსოლში ყოველ მოთხოვნაზე ერთი JSON ჩანაწერია, სადაც `Method`, `Path`, `StatusCode`, `ElapsedMs` ცალკე ველებია · `Enabled: true` (გადატვირთვის გარეშე) → 503 და ლოგშიც `→ 503` · სავსე „ჯგუფი“ → `warn`

## ⭐ ბონუსი

- ნელი მოთხოვნა: 500 ms-ზე მეტი → იგივე ჩანაწერი **Warning** დონით (ზღვარი `appsettings`-ში)
- `X-Request-Id` header: middleware ყოველ პასუხს უმატებს `context.TraceIdentifier`-ს

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ნელი მოთხოვნის Warning და `X-Request-Id`. შენს პროექტშიც იგივე ფორმა იქნება.

```csharp Common/Middleware/RequestTimingMiddleware.cs · InvokeAsync !
public async Task InvokeAsync(HttpContext context)
{
    long start = Stopwatch.GetTimestamp();
    context.Response.OnStarting(() =>
    {
        context.Response.Headers["X-Request-Id"] = context.TraceIdentifier;
        return Task.CompletedTask;
    });

    await _next(context);

    double elapsedMs = Stopwatch.GetElapsedTime(start).TotalMilliseconds;
    int slowMs = _configuration.GetValue("Logging:SlowRequestMs", 500);
    LogLevel level = elapsedMs > slowMs ? LogLevel.Warning : LogLevel.Information;
    _logger.Log(level, "{Method} {Path} → {StatusCode} ({ElapsedMs:0.0} ms)",
        context.Request.Method, context.Request.Path, context.Response.StatusCode, elapsedMs);
}
```

```check
? რატომ ვამატებთ header-ს `OnStarting`-ში და არა `await _next(context)`-ის შემდეგ?
= `_next`-ის შემდეგ პასუხი შეიძლება უკვე გაგზავნილი იყოს (endpoint-მა body დაწერა) — header-ის შეცვლა მაშინ exception-ს ისვრის. `OnStarting` სრულდება ზუსტად პასუხის გაგზავნის დაწყებამდე
? `_configuration` constructor-ში რატომ შეიძლება, `DataContext` კი — არა?
= `IConfiguration` Singleton-ია, middleware-იც ერთხელ იქმნება — სიცოცხლის ხანგრძლივობა ემთხვევა. `DataContext` Scoped-ია: ის `InvokeAsync`-ის პარამეტრად უნდა მივიღოთ
```
