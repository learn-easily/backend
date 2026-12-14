# შენი სფერო: Repository, ახალი aggregate და AI

საშინაო · HW-20 · შენი სფერო

## მოთხოვნები

- Repository შენს aggregate-ზე (HW-12): `GetAsync` (ყოველთვის სრული) + `Add` · ყველა handler, რომელიც მის მეთოდებს იძახებს — მხოლოდ მისით
- ახალი **ცალკე** aggregate, რომელიც შენს aggregate-ს Id-ით იცნობს (შენი სფეროს „დავალება“: ჯავშანი, შეკვეთა, ვიზიტი…) · rich entity, `…Errors`
- R4-ის მსგავსი წესი: ამ ობიექტს ქმნის/ცვლის მხოლოდ **კონკრეტული** მფლობელი → 403 handler-ში
- ერთი სია `PagedResponse<T>`-ით: `OrderBy` → `Skip` → `Take`, `pageSize` ≤ 50
- `CLAUDE.md` შენი პროექტის წესებით · **ერთი** slice ხელით (ნიმუში) · **ორი** slice Claude Code-ით
- README-ში: Claude Code-ის prompt-ები და **review**: რა გაასწორე და რატომ

## ✓ მზადაა, როცა

სხვისი ობიექტი → **403** · `pageSize=1000` → 50 ჩანაწერი მაქსიმუმ · `grep -rn "Include(" Features` — ცარიელია · README-ში მინიმუმ ორი რეალური შენიშვნა AI-ის კოდზე

## ⭐ ბონუსი

- `GET /api/me/…` — მიმდინარე მომხმარებლის ყველა ობიექტი, უახლოესი ზემოთ
- `?search=` ფილტრი სიაზე — `Where` **`CountAsync`-მდე**

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): სტუდენტის დავალებები ყველა მისი ჯგუფიდან — ერთი query, subquery-ით.

```csharp Features/Assignments/GetMyAssignments/GetMyAssignmentsHandler.cs !
using Lms.Api.Auth;
using Lms.Api.Data;
using Lms.Api.Domain.Common.Result;
using Microsoft.EntityFrameworkCore;

namespace Lms.Api.Features.Assignments.GetMyAssignments;

public class GetMyAssignmentsHandler
{
    private readonly DataContext _db;
    private readonly CurrentUser _currentUser;

    public GetMyAssignmentsHandler(DataContext db, CurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    // სტუდენტის ყველა ჯგუფის დავალება — უახლოესი დედლაინი ზემოთ
    public async Task<Result<List<AssignmentResponse>>> HandleAsync()
    {
        var studentId = _currentUser.Id;
        var groupIds = _db.Groups
            .Where(g => g.Enrollments.Any(e => e.StudentId == studentId))
            .Select(g => g.Id);

        var items = await _db.Assignments
            .Where(a => groupIds.Contains(a.GroupId))
            .OrderBy(a => a.Deadline)
            .Select(a => new AssignmentResponse(a.Id, a.GroupId, a.Title, a.Description, a.Deadline))
            .ToListAsync();
        return Result<List<AssignmentResponse>>.Success(items);
    }
}
```

```check
? `groupIds` `ToListAsync`-ის გარეშეა. რამდენი მოთხოვნა მიდის ბაზაში?
= ერთი: `groupIds` ჯერ `IQueryable`-ია, EF მას subquery-დ ჩასვამს (`WHERE "GroupId" IN (SELECT …)`)
? აქ ჯგუფი Repository-ით რატომ არ იტვირთება?
= ეს მხოლოდ კითხვაა (query): ჯგუფის მეთოდებს არ ვიძახებთ · Repository — aggregate-ისთვის, რომელსაც ვცვლით ან რომლის წესს ვიძახებთ
```
