# შენი სფერო: წესები ტესტებით

საშინაო · HW-23 · შენი სფერო

## მოთხოვნები

- `…Tests` პროექტი (xUnit) solution-ში · reference — API-ის პროექტზე
- `TestData` — ფიქსირებული „ახლა“ და helper-ები (`NewGroup()`-ის მსგავსად)
- ტესტი **ყველა** წესზე, რაც შენს entity-ებსა და Value Object-ებშია · Result-ის `Error`-ის შემოწმებით (არა მხოლოდ `IsFailure`)
- ყოველ რიცხვით / დროის წესზე — **ზღვრები** `[Theory]`-ით (ზღვარი და ზღვარი ± 1)
- ვადის წესი (HW-18) — `FakeTimeProvider` + `Advance`
- გარე client (HW-22) — fake `HttpMessageHandler`: წარმატება + მინიმუმ ორი შეცდომა
- სახელები: `Method_Situation_Result`

## ✓ მზადაა, როცა

Run All — მწვანე, 5 წამზე ნაკლებ დროში · README-ში: ორი წესი, რომელიც შეგნებულად „გატეხე“ (`>` → `>=`) და რომელი ტესტი გაწითლდა

## ⭐ ბონუსი

- `ValidationBehavior`-ის unit ტესტი: fake validator + `next`, რომელიც არ უნდა გამოიძახოს

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): behavior — ჩვეულებრივი კლასია: validator — ნამდვილი, `next` — lambda, რომელიც ითვლის, გამოიძახეს თუ არა.

```csharp Lms.Tests/Behaviors/ValidationBehaviorTests.cs !
public class ValidationBehaviorTests
{
    [Fact]
    public async Task InvalidCommand_ReturnsValidationError_WithoutCallingHandler()
    {
        var behavior = new ValidationBehavior<CreateCourseCommand, Result<CourseResponse>>([new CreateCourseValidator()]);
        bool handlerCalled = false;
        RequestHandlerDelegate<Result<CourseResponse>> next = delegate
        {
            handlerCalled = true;
            return Task.FromResult(Result<CourseResponse>.Failure(Error.None));
        };

        var result = await behavior.Handle(new CreateCourseCommand("", null, 60), next, CancellationToken.None);

        ValidationError error = Assert.IsType<ValidationError>(result.Error);
        Assert.Contains("Title", error.Errors.Keys);
        Assert.False(handlerCalled);
    }
}
```

```check
? `next = delegate { … }` — რატომ არა lambda?
= `delegate { }` (პარამეტრების სიის გარეშე) ნებისმიერ delegate-ს ერგება, რამდენი პარამეტრიც არ უნდა ჰქონდეს. MediatR-ის ვერსიებში `RequestHandlerDelegate`-ის ხელმოწერა იცვლებოდა (`CancellationToken` დაემატა) — ასე ტესტი ორივეზე კომპილირდება
? რატომ ნამდვილი `CreateCourseValidator` და არა fake?
= ის სუფთა კლასია, დამოკიდებულებების გარეშე — fake მხოლოდ სირთულეს დაამატებდა. fake გვჭირდება მხოლოდ იმისთვის, რაც ნელია ან ჩვენს კონტროლს გარეთაა (ქსელი, დრო, ბაზა)
```
