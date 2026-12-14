# შენი სფერო: გარე API

საშინაო · HW-26 · შენი სფერო

## მოთხოვნები

- აირჩიე **უფასო, გასაღების გარეშე** API, რომელიც შენს სფეროს ეხმარება (ვალუტის კურსი, ამინდი, დღესასწაულები, ქვეყნები…) · README-ში — რატომ
- `…Options` (`BaseAddress` + საჭირო პარამეტრები) + `ValidateOnStart`
- typed client · `AddHttpClient<T>` · `AddStandardResilienceHandler` შენი timeout-ებით · გარე DTO — `private`, client-ის შიგნით
- client გარე შეცდომას ჭერს — `HttpRequestException`, timeout, circuit breaker, `JsonException` → `null` (ან `Result`), API არ ვარდება
- პასუხი — `HybridCache`-ში (ვადა — README-ში დაასაბუთე) · შეცდომა — **არ** ქეშდება
- წესი შენს entity-ში, რომელიც გარე მონაცემს იყენებს (მონაცემი — პარამეტრად) · fallback გადაწყვეტილება README-ში: fail open თუ fail closed

## ✓ მზადაა, როცა

ნორმალურად — წესი მუშაობს, მეორე მოთხოვნა ქეშიდანაა · `BaseAddress` → `https://localhost:1/` → ლოგში retry-ები და `Circuit opened`, API **არ** ვარდება · `new HttpClient(` — კოდში არსად

## ⭐ ბონუსი

- **health check:** `GET /health` — ბაზა, Redis და გარე API (`AddHealthChecks`) · გარე API გაითიშა → `Degraded`, არა `Unhealthy`

## ამოხსნა

ნიმუში (ბონუსის ამოხსნა — LMS-ში არ შედის): გარე სერვისი „Degraded“-ია — API მუშაობს, უბრალოდ დღესასწაულების გარეშე.

```csharp Holidays/HolidaysHealthCheck.cs
public class HolidaysHealthCheck : IHealthCheck
{
    private readonly HolidaysClient _client;
    private readonly TimeProvider _time;

    public HolidaysHealthCheck(HolidaysClient client, TimeProvider time)
    {
        _client = client;
        _time = time;
    }

    public async Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context,
        CancellationToken cancellationToken = default)
    {
        var dates = await _client.GetAsync(_time.GetUtcNow().Year, cancellationToken);
        return dates is not null
            ? HealthCheckResult.Healthy()
            : HealthCheckResult.Degraded("დღესასწაულების სერვისი მიუწვდომელია");
    }
}
```

```check
? რეგისტრაცია და endpoint როგორ გამოიყურება?
= `builder.Services.AddHealthChecks().AddNpgSql(…).AddRedis(…).AddCheck<HolidaysHealthCheck>("holidays");` (`AspNetCore.HealthChecks.NpgSql` / `.Redis` package-ები) · `app.MapHealthChecks("/health").AllowAnonymous();`
? რატომ Degraded და არა Unhealthy?
= Unhealthy-ზე orchestrator (Docker, Kubernetes) კონტეინერს გადატვირთავს ან ტრაფიკს მოაშორებს — ჩვენი API კი გამართულია, მხოლოდ ერთი არასავალდებულო ფუნქცია აკლია. გადატვირთვა გარე სერვისს ვერ შეაკეთებს
```
