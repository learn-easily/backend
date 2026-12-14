# შენი სფერო: ფაილის ატვირთვა

საშინაო · HW-21 · შენი სფერო

## მოთხოვნები

- შენს სფეროში ობიექტი **ფაილით** (ქვითარი, ფოტო, დოკუმენტი…) — ცალკე entity, ორი სახელით (კლიენტის და ჩვენი)
- `FileStorageOptions` (`RootPath`, `MaxSizeBytes`, `AllowedExtensions`) + `ValidateOnStart` · `App_Data/` — `.gitignore`-ში
- `IFileStorage` + `LocalFileStorage`: დისკზე — Guid სახელი, `Path.GetFileName`
- ატვირთვა: `IFormFile`, validator ფაილზე (`ValidationFilter<IFormFile>`), `RequestSizeLimit`, `DisableAntiforgery` · Content-Type — გაფართოებიდან
- „მხოლოდ საკუთარი“: Id token-იდან · შენი სფეროს R5-ის მსგავსი წესი (ვის შეუძლია ატვირთვა)
- ჩამოტვირთვა მხოლოდ API-ით: მფლობელი + ვინც უფლებამოსილია, დანარჩენი → 403

## ✓ მზადაა, როცა

`.exe` → 400 · 12 MB → 413 · `../../x.pdf` სახელით ატვირთვა → ფაილი მაინც `App_Data/…`-ში, Guid სახელით · სხვისი ფაილის ჩამოტვირთვა → 403 · ხელახლა ატვირთვის შემდეგ ძველი ფაილი დისკზე აღარ არის

## ⭐ ბონუსი

- „magic bytes“: PDF ფაილი `%PDF`-ით იწყება — შეამოწმე შიგთავსიც, არა მხოლოდ გაფართოება
- `GET /api/me/…` — ჩემი ატვირთული ფაილების სია

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ლექტორი ხედავს დავალების ყველა ნამუშევარს — მხოლოდ თავისი ჯგუფისას.

```csharp Features/Submissions/GetAssignmentSubmissions/GetAssignmentSubmissionsHandler.cs !
using Lms.Api.Auth;
using Lms.Api.Data;
using Lms.Api.Domain.Assignments;
using Lms.Api.Domain.Common.Result;
using Lms.Api.Domain.Groups;
using Microsoft.EntityFrameworkCore;

namespace Lms.Api.Features.Submissions.GetAssignmentSubmissions;

public class GetAssignmentSubmissionsHandler
{
    private readonly DataContext _db;
    private readonly CurrentUser _currentUser;

    public GetAssignmentSubmissionsHandler(DataContext db, CurrentUser currentUser)
    {
        _db = db;
        _currentUser = currentUser;
    }

    // დავალების ყველა ნამუშევარი — ამ ჯგუფის ლექტორს
    public async Task<Result<List<SubmissionResponse>>> HandleAsync(Guid assignmentId)
    {
        var assignment = await _db.Assignments.FindAsync(assignmentId);
        if (assignment is null)
            return Result<List<SubmissionResponse>>.Failure(AssignmentErrors.NotFound);

        var group = await _db.Groups.FindAsync(assignment.GroupId);
        if (group!.LecturerId != _currentUser.Id)
            return Result<List<SubmissionResponse>>.Failure(GroupErrors.NotYourGroup);

        var items = await _db.Submissions
            .Where(s => s.AssignmentId == assignmentId)
            .OrderBy(s => s.SubmittedAt)
            .Select(s => new SubmissionResponse(s.Id, s.AssignmentId, s.StudentId, s.FileName,
                s.Size, s.SubmittedAt))
            .ToListAsync();
        return Result<List<SubmissionResponse>>.Success(items);
    }
}
```

```check
? `SubmissionResponse`-ში `StoredName` რატომ არ არის?
= ეს შიდა დეტალია: კლიენტს დისკის სახელი არ სჭირდება და არც უნდა იცოდეს · ფაილს ის Id-ით ითხოვს (`GET /api/submissions/{id}/file`)
? ჯგუფი აქ Repository-ით რატომ არ იტვირთება?
= ჯგუფის მეთოდებს არ ვიძახებთ, მხოლოდ `LecturerId` გვჭირდება · `FindAsync` საკმარისია, ჩარიცხვების ჩატვირთვა ზედმეტია
```
