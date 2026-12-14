# შენი სფერო: წესები ტესტებით

საშინაო · HW-27 · შენი სფერო

## მოთხოვნები

- `…Tests` პროექტი (xUnit) solution-ში · reference — API-ის პროექტზე
- `TestData` — ფიქსირებული „ახლა“ და helper-ები (`NewGroup()`-ის მსგავსად)
- ტესტი **ყველა** წესზე, რაც შენს entity-ებსა და Value Object-ებშია · Result-ის `Error`-ის შემოწმებით (არა მხოლოდ `IsFailure`)
- ყოველ რიცხვით / დროის წესზე — **ზღვრები** `[Theory]`-ით (ზღვარი და ზღვარი ± 1)
- ვადის წესი (HW-22) — `FakeTimeProvider` + `Advance`
- გარე client (HW-26) — fake `HttpMessageHandler`: წარმატება + მინიმუმ ორი შეცდომა
- სახელები: `Method_Situation_Result`

## ✓ მზადაა, როცა

Run All — მწვანე, 5 წამზე ნაკლებ დროში · README-ში: ორი წესი, რომელიც შეგნებულად „გატეხე“ (`>` → `>=`) და რომელი ტესტი გაწითლდა

## ⭐ ბონუსი

- „ერთხელ“-ის წესი (HW-23): ჩანაწერი მონიშნულია → მეორედ აღარ მუშავდება · ვადის გადაწევა → ისევ მუშავდება

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): დედლაინის გადაწევა შეხსენებას ანულებს — ახალ ვადამდე ახალი შეხსენება.

```csharp Lms.Tests/Domain/AssignmentTests.cs · ნაწილი !
// გადაწევის შემდეგ — ახალი შეხსენება
[Fact]
public void ExtendDeadline_Later_ResetsReminder()
{
    var assignment = NewAssignment();
    assignment.MarkReminderSent(Deadline.AddHours(-20));

    var result = assignment.ExtendDeadline(Deadline.AddDays(2), Deadline.AddHours(-1));

    Assert.True(result.IsSuccess);
    Assert.Null(assignment.ReminderSentAt);
}
```

```check
? ამ ტესტს `FakeTimeProvider` რატომ არ სჭირდება?
= entity-ს დრო პარამეტრად გადაეცემა (`now`) — ტესტი მას პირდაპირ აწვდის · `FakeTimeProvider` მაშინ გვჭირდება, როცა კოდი დროს თვითონ ითხოვს (handler, job)
? `ExtendDeadline` რომ `ReminderSentAt`-ს არ ანულებდეს, სხვა რომელი ტესტი გაწითლდებოდა?
= არცერთი — სწორედ ამიტომ სჭირდება ამ ქცევას საკუთარი ტესტი: ტესტით დაუფარავი წესი ჩუმად შეიძლება გაქრეს
```
