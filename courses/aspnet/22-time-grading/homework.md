# შენი სფერო: დრო და Value Object

საშინაო · HW-22 · შენი სფერო

## მოთხოვნები

- `builder.Services.AddSingleton(TimeProvider.System)` · **ყველა** handler — `_time.GetUtcNow()`, `DateTime.UtcNow` handler-ებში აღარ არის
- შენს სფეროში წესი **ვადით** (ჯავშნის გაუქმება 24 საათით ადრე, შეკვეთის შეცვლა გაგზავნამდე…) — entity-ის მეთოდი `now` პარამეტრით, ზღვარი ერთ ადგილას
- მეორე Value Object (რეიტინგი 1–5, ფასი, პროცენტი…): `sealed record`, `private` constructor, `Create` → `Result`, EF conversion
- endpoint, რომელიც ამ VO-ს იყენებს, და R4-ის მსგავსი წესი: ვის შეუძლია
- `CLAUDE.md`-ში ახალი წესი დროზე

## ✓ მზადაა, როცა

`grep -rn "DateTime.UtcNow" Features` — ცარიელია · ზღვარზე (ზუსტად ვადაზე) შედეგი სწორია და README-ში ახსნილია, რატომ `>` ან `>=` · VO-ს არასწორი მნიშვნელობა → 400

## ⭐ ბონუსი

- დედლაინის გადაწევა: `PUT /api/assignments/{id}/deadline` — მხოლოდ **გვიან** და მომავალში (მოახლოება სტუდენტებს მოულოდნელად დაუხურავდა)

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): დედლაინის გადაწევა — წესი entity-ში.

```csharp Domain/Assignments/Assignment.cs · ExtendDeadline !
// გადაწევა — მხოლოდ გვიან და მომავალში
public Result ExtendDeadline(DateTime deadline, DateTime now)
{
    if (deadline <= Deadline || deadline <= now)
        return Result.Failure(AssignmentErrors.DeadlineNotLater);

    Deadline = deadline;
    return Result.Success();
}
```

```csharp Domain/Assignments/AssignmentErrors.cs · ნაწილი
public static readonly Error DeadlineNotLater = Error.Validation(
    "Assignment.DeadlineNotLater", "ახალი დედლაინი ძველზე გვიან და მომავალში უნდა იყოს");
```

```check
? `ExtendDeadline` `Update`-ისგან რით განსხვავდება, თუ ორივე დედლაინს ცვლის?
= `Update` დედლაინს ნებისმიერ მომავალ დროზე აყენებს — მოახლოებაც შეიძლება · `ExtendDeadline` მხოლოდ გადაწევს: სტუდენტისთვის ვადა არასოდეს მცირდება
? `deadline <= now` შემოწმება რატომ სჭირდება, თუ `deadline > Deadline` უკვე მოწმდება?
= ძველი დედლაინი შეიძლება უკვე გასული იყოს — მაშინ „გვიან“ წარსულშიც შეიძლება იყოს · ორივე პირობა: გვიან **და** მომავალში
```
