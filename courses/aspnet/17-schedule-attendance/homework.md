# შენი სფერო: დრო, წესები და AI

საშინაო · HW-17 · შენი სფერო

## მოთხოვნები

- Repository შენს ყველაზე დიდ aggregate-ზე: `GetAsync` (ყოველთვის სრული) + `Add` · ყველა handler, რომელიც მას **ცვლის**, მხოლოდ მისით
- aggregate-ში ახალი შვილი **დროით** (ვიზიტი, ჯავშანი, ცვლა…) + წესი, რომ ერთმანეთს არ ფარავს (`a < d && c < b`)
- იგივე წესის „გარე“ ნაწილი handler-ში (სხვა aggregate-ები) — თუ შენს სფეროში არის
- R6-ის მსგავსი წესი entity-ში (ზღვარი — კონსტანტა) · R5-ის მსგავსი შემოწმება — 15-ის requirement-ით
- root იცვლება ყოველ ცვლილებაზე (`UpdatedAt`) → concurrency
- ერთი სია `PagedResponse<T>`-ით, `PageSize` ≤ 100
- `CLAUDE.md` შენი პროექტის წესებით · **ერთი** slice ხელით (ნიმუში) · **ორი** slice Claude Code-ით
- README-ში: Claude Code-ის prompt-ები და **review**: რა გაასწორე და რატომ

## ✓ მზადაა, როცა

გადაფარვა → 409 · ზღვარზე (ზუსტად 15 / 16 წუთი) შედეგი სწორია · სხვისი „ჯგუფი“ → 403 · `grep "Include(" Features` — მხოლოდ query-ებში · README-ში მინიმუმ ორი რეალური შენიშვნა AI-ის კოდზე

## ⭐ ბონუსი

- ლექციის გადატანა: `group.RescheduleLecture(lectureId, startsAt, now)` — R4 ისევ, საკუთარ თავთან გადაფარვის გარეშე

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): გადატანისას ლექცია **საკუთარ თავს** არ ედარება, თორემ მცირე გადაწევაც გადაფარვა იქნებოდა.

```csharp Entities/Group.cs · RescheduleLecture !
public Result RescheduleLecture(Guid lectureId, DateTime startsAt, DateTime now)
{
    Lecture? lecture = _lectures.FirstOrDefault(l => l.Id == lectureId);
    if (lecture is null)
        return Result.Failure(GroupErrors.LectureNotFound);
    if (lecture.Attendances.Count > 0 || startsAt <= now)
        return Result.Failure(GroupErrors.LectureOutOfRange);

    DateTime endsAt = startsAt + (lecture.EndsAt - lecture.StartsAt);
    if (_lectures.Any(l => l.Id != lectureId && l.Overlaps(startsAt, endsAt)))
        return Result.Failure(GroupErrors.LectureOverlaps);

    lecture.MoveTo(startsAt, endsAt);   // internal მეთოდი Lecture-ში
    Touch(now);
    return Result.Success();
}
```

```check
? რატომ არ შეიძლება ლექციის გადატანა, თუ დასწრება უკვე აღრიცხულია?
= ლექცია უკვე ჩატარდა: დასწრება კონკრეტულ დროს ეკუთვნის. გადატანა ისტორიას გააყალბებდა (დაგვიანების წუთები ძველ დროზეა დათვლილი)
? handler-ში რა უნდა შემოწმდეს დამატებით?
= ლექტორის ნაწილი (R4): ახალ დროს ლექტორს სხვა ჯგუფში ლექცია ხომ არ აქვს — იგივე მოთხოვნა, რაც `ScheduleLecture`-ში
```
