# შენი სფერო: ვის რა შეუძლია

საშინაო · HW-18 · შენი სფერო

## მოთხოვნები

- ცხრილი „ვინ რას“ შენს სფეროში (რესურსი · წაკითხვა · ცვლილება) — `homework` ფაილის თავში კომენტარად
- fallback policy (მხოლოდ შესული) · login და Scalar — `AllowAnonymous`
- policy-ები სამ როლზე · ცვლილებები — მხოლოდ ადმინი · მომხმარებლები — მხოლოდ ადმინი (MapGroup-ზე)
- `CurrentUser` (Id, Role, IsManager) · `ErrorType.Forbidden` → 403
- შენი „ჯგუფის“ ნახვა: ადმინი — ყველა, დანარჩენი — მხოლოდ თუ წევრია (`IsMember`) → სხვისზე **403**

## ✓ მზადაა, როცა

სამი სხვადასხვა როლის token-ით Scalar-ში ცხრილის ყველა ხაზი ემთხვევა: სადაც „არა“ წერია → **403**, token-ის გარეშე → **401**, login კი token-ის გარეშეც მუშაობს

## ⭐ ბონუსი

- `GET /api/me/groups` — მიმდინარე მომხმარებლის ჯგუფები (ლექტორს — სადაც ასწავლის, სტუდენტს — სადაც ჩარიცხულია)
- ახალ endpoint-ს წესი არ მიუწერო და შეამოწმე: ღიაა თუ დაკეტილი?

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ჯგუფის ნახვა.

```csharp Features/Groups/GetGroupById/GetGroupByIdHandler.cs !
using Lms.Api.Auth;
using Lms.Api.Data;
using Lms.Api.Domain.Common.Result;
using Lms.Api.Domain.Groups;
using Microsoft.EntityFrameworkCore;

namespace Lms.Api.Features.Groups.GetGroupById;

public class GetGroupByIdHandler
{
    private readonly DataContext _db;
    private readonly CurrentUser _currentUser;

    public GetGroupByIdHandler(DataContext db, CurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    public async Task<Result<GroupResponse>> HandleAsync(Guid id)
    {
        var group = await _db.Groups
            .Include(g => g.Enrollments)
            .FirstOrDefaultAsync(g => g.Id == id);
        if (group is null)
            return Result<GroupResponse>.Failure(GroupErrors.NotFound);

        // resource-based: მენეჯერი ყველას ხედავს, დანარჩენი — მხოლოდ საკუთარ ჯგუფს
        if (!_currentUser.IsManager && !group.IsMember(_currentUser.Id))
            return Result<GroupResponse>.Failure(GroupErrors.NotYourGroup);

        var response = new GroupResponse(group.Id, group.CourseId, group.LecturerId, group.Name,
            group.StartDate, group.Capacity, group.FreeSeats,
            group.Enrollments.Select(e => e.StudentId).ToList());
        return Result<GroupResponse>.Success(response);
    }
}
```

```check
? ახალ endpoint-ს `RequireAuthorization` დაგავიწყდა. ღიაა?
= არა: fallback policy მას „მხოლოდ შესულისთვის“ ხურავს. ღია endpoint-ს `AllowAnonymous()` ცხადად სჭირდება
? 404 თუ 403: სტუდენტი სხვის ჯგუფს ითხოვს. რომელი და რატომ?
= ჯგუფი არსებობს, მაგრამ მისი არ არის → 403. 404 მხოლოდ მაშინ, როცა ჯგუფი საერთოდ არ არის
```
