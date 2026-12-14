# შენი სფერო: ერთი ფორმა ყველა შეცდომაზე

საშინაო · HW-13 · შენი სფერო

## მოთხოვნები

- `ToProblem()` (10-იდან) → `Results.Problem(...)`: `status`, `detail`, `code` — სხვა ფაილი ამისთვის არ იცვლება
- შეამოწმე, რომ **ყველა** handler აბრუნებს `Result` / `Result<T>`-ს და handler-ებში `Results.` აღარ არის (11-ის „ჩარიცხვის“ slice-ებიც)
- `GlobalExceptionHandler`: 500 დეტალების გარეშე + `LogError` · concurrency → 409 · unique (23505) → 409 · handler-ებში `try/catch` აღარ არის
- `AddProblemDetails`, `UseExceptionHandler`, `UseStatusCodePages` — სწორი რიგით · 503-იც ProblemDetails-ით

## ✓ მზადაა, როცა

Scalar-ში 400, 404, 405, 409, 500 და 503 — **ერთი ფორმის** JSON-ია (`status`, `detail`/`title`, `traceId`, ჩვენებზე `code`) · `Ctrl+Shift+F` „`Results.BadRequest`“ / „`catch (`“ handler-ებში — 0 · 500-ის `traceId` კონსოლის ლოგშიც ჩანს

## ⭐ ბონუსი

- Development-ში 500-ს `detail`-ად exception-ის ტექსტი (`IHostEnvironment`), production-ში — არა
- `Error.Validation`-ს რამდენიმე ველის შეცდომა: `ValidationProblem` (`errors: { "title": [...] }`) — მომავალი ლექციის (FluentValidation) მოსამზადებლად

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): 500-ის დეტალები მხოლოდ Development-ში.

```csharp Middleware/GlobalExceptionHandler.cs · 500 !
public GlobalExceptionHandler(IProblemDetailsService problemDetailsService,
    ILogger<GlobalExceptionHandler> logger, IHostEnvironment environment)
{
    _problemDetailsService = problemDetailsService;
    _logger = logger;
    _environment = environment;
}

// switch-ის ბოლო შტო:
_ => new ProblemDetails
{
    Status = StatusCodes.Status500InternalServerError,
    Title = "სერვერზე შეცდომა მოხდა",
    Detail = _environment.IsDevelopment() ? exception.Message : null
}
```

```check
? რატომ `IHostEnvironment` და არა `app.Environment`?
= handler DI-ით იქმნება და `app`-ს ვერ ხედავს; `IHostEnvironment` იგივე ინფორმაციაა, DI-ში დარეგისტრირებული. `Detail = null` ველს JSON-იდან საერთოდ ტოვებს
? Development-ში ხომ ისედაც არის Developer Exception Page — რატომ არ ჩანს?
= `UseExceptionHandler` უფრო შიგნითაა და exception-ს პირველი იჭერს; Developer Exception Page-მდე ის აღარ აღწევს. ამიტომ დეტალი თვითონ უნდა ჩავწეროთ
```
