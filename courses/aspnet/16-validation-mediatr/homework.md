# შენი სფერო: validator-ები და MediatR

საშინაო · HW-16 · შენი სფერო

## მოთხოვნები

- `MediatR` **12.5.0** · `FluentValidation.DependencyInjectionExtensions`
- **ყველა** slice: `…Command` / `…Query` (`IRequest<…>`) + `IRequestHandler` · endpoint → `ISender` · `Add…Handlers` აღარ არის
- validator **ყველა** Create / Update-ზე და login-ზე · ზღვრები — entity-ის კონსტანტებიდან (`Course.MaxWeeks`), არა ახალი რიცხვებით
- `ValidationError` + `ValidationBehavior` → 400 ValidationProblem (`errors` ველების მიხედვით)
- `LoggingBehavior` — request-ის სახელი, შედეგი (`OK` / `code`), დრო
- entity-ების შემოწმებები **რჩება** — validator მათ არ ცვლის

## ✓ მზადაა, როცა

სამი არასწორი ველი → **ერთ** პასუხში სამი შეცდომა · ვალიდაციაზე ჩავარდნილი request-ი handler-მდე არ მიდის (breakpoint handler-ში არ ჩერდება) · კონსოლში ყოველ request-ზე `… → OK` ან `… → <code>`

## ⭐ ბონუსი

- `TransactionBehavior` — მხოლოდ `…Command`-ებზე: `BeginTransactionAsync` → `next()` → `Result` წარმატება ? Commit : Rollback

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ტრანზაქცია ყველა command-ზე. რომელი request არის command — სახელიდან ვიგებთ.

```csharp Common/Behaviors/TransactionBehavior.cs · Handle !
public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next,
    CancellationToken cancellationToken)
{
    if (!typeof(TRequest).Name.EndsWith("Command"))
        return await next();

    await using IDbContextTransaction transaction =
        await _db.Database.BeginTransactionAsync(cancellationToken);

    TResponse response = await next();

    if (response.IsSuccess)
        await transaction.CommitAsync(cancellationToken);
    else
        await transaction.RollbackAsync(cancellationToken);

    return response;
}
```

```check
? `TransactionBehavior` რომელ რიგში უნდა დარეგისტრირდეს Logging-სა და Validation-თან მიმართებით?
= Validation-ის შემდეგ (უფრო შიგნით): ვალიდაციაზე ჩავარდნილ request-ზე ტრანზაქციის გახსნა ტყუილად ბაზას დაატვირთავდა. რიგი: Logging → Validation → Transaction → handler
? სახელით (`EndsWith("Command")`) ამოცნობა საიმედოა?
= მარტივია, მაგრამ შეთანხმებაზეა დამოკიდებული. უფრო მკაცრი გზაა marker interface (`ICommand<T> : IRequest<T>`) და behavior-ის constraint `where TRequest : ICommand<TResponse>`
```
