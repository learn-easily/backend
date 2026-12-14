# შენი სფერო: ვალიდაცია

საშინაო · HW-19 · შენი სფერო

## მოთხოვნები

- FluentValidation · validator **ყველა** Create/Update request-ზე და login-ზე, request-ის გვერდით
- ზღვრები entity-ის კონსტანტებიდან (არა ხელით ჩაწერილი რიცხვები)
- `Validation/ValidationFilter.cs` — generic endpoint filter → `Results.ValidationProblem`
- ყველა შესაბამის endpoint-ზე `.AddEndpointFilter<ValidationFilter<…>>()` · validator-ები DI-ში ცხადად
- entity-ის შემოწმებები **რჩება**

## ✓ მზადაა, როცა

Scalar-ში ფორმა სამი არასწორი ველით → **400** და `errors`-ში სამივე ველი ერთად · სწორი ფორმა → handler მუშაობს როგორც ადრე

## ⭐ ბონუსი

- `WithMessage("…")` — ქართული შეცდომის ტექსტები
- `Must(...)` — საკუთარი წესი (მაგ. დაწყების თარიღი შაბათ-კვირას არ უნდა მოდიოდეს)

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): მომხმარებლის validator.

```csharp Features/Users/CreateUser/CreateUserValidator.cs !
using FluentValidation;
using Lms.Api.Domain.Users;

namespace Lms.Api.Features.Users.CreateUser;

// ფორმა: ცარიელი, სიგრძე, ფორმატი — ყველა ველი ერთად
public class CreateUserValidator : AbstractValidator<CreateUserRequest>
{
    public CreateUserValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(50);
        RuleFor(x => x.LastName).NotEmpty().MaximumLength(50);
        RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(Email.MaxLength);
        RuleFor(x => x.Role).IsInEnum();
        RuleFor(x => x.Password).NotEmpty().MinimumLength(User.MinPasswordLength);
    }
}
```

```csharp Validation/ValidationFilter.cs
using FluentValidation;

namespace Lms.Api.Validation;

// endpoint filter: handler-მდე ამოწმებს request-ს · ყველა ველის შეცდომა ერთად → 400
public class ValidationFilter<TRequest> : IEndpointFilter
{
    private readonly IValidator<TRequest> _validator;

    public ValidationFilter(IValidator<TRequest> validator)
    {
        _validator = validator;
    }

    public async ValueTask<object?> InvokeAsync(EndpointFilterInvocationContext context,
        EndpointFilterDelegate next)
    {
        TRequest? request = context.Arguments.OfType<TRequest>().FirstOrDefault();
        if (request is null)
            return await next(context);

        var result = await _validator.ValidateAsync(request);
        if (!result.IsValid)
            return Results.ValidationProblem(result.ToDictionary(),
                extensions: new Dictionary<string, object?> { ["code"] = "Validation" });

        return await next(context);   // ← აქ მუშაობს endpoint და handler
    }
}
```

```check
? `Email`-ის ფორმატს validator-იც ამოწმებს და `Email.Create`-იც. ზედმეტი არ არის?
= validator ფორმისთვისაა: ყველა შეცდომა ერთად, handler-მდე · `Email.Create` Value Object-ის გარანტიაა: `Email` ტიპის ცვლადი ყოველთვის სწორია, საიდანაც არ უნდა შეიქმნას
? ჯგუფი სავსეა. ამას validator-ში შევამოწმებთ?
= არა: ეს ბიზნესის წესია და ჯგუფის მდგომარეობაზეა დამოკიდებული (ბაზა) — entity/handler
```
