# შენი სფერო: კატალოგი rich entity-ად

საშინაო · HW-10 · შენი სფერო

## მოთხოვნები

- საქაღალდე **`Domain/`**: `Domain/Common/Result/` — `Error.cs` და `Result.cs` (`Error`, `Result`, `Result<T>`) და `Domain/<კატალოგი>/` — როგორც ლექციაზე · `Entities/` აღარ არის
- **კატალოგი** (შენი „კურსი“) — rich entity: `private set`, `private` constructor, `Create` და `Update` აბრუნებს `Result`-ს · წესები ერთ ადგილას (`Validate`)
- ყველა შეცდომა `…Errors` კლასში: `Code` + `Message`
- handler-ები entity-ს ეკითხებიან: entity-ს შეცდომა → **400** (`Error` body-ით) · R1 → **409** · არ არსებობს → **404**

## ✓ მზადაა, როცა

handler-ებში აღარც `IsNullOrWhiteSpace`-ია, აღარც `Trim()` და აღარც `new <კატალოგი> {` · Scalar-ში არასწორი მონაცემი **400**-ს აბრუნებს `code`-ით და `message`-ით

## ⭐ ბონუსი

- ძებნა (`Ctrl+Shift+F`): სადმე ისევ ხომ არ წერია `<კატალოგი>.Title = ` entity-ის გარეთ? კომპილერმა უნდა შეგაჩეროს
- შენს კატალოგს კიდევ რა წესი აქვს (07-ის R1-იდან)? დაამატე `Validate`-ში

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): კურსის შეცვლა rich entity-ით. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Features/Courses/UpdateCourse/UpdateCourseHandler.cs · HandleAsync !
public async Task<IResult> HandleAsync(Guid id, UpdateCourseRequest request)
{
    var course = await _db.Courses.FindAsync(id);
    if (course is null)
        return Results.NotFound();

    var result = course.Update(request.Title, request.Description, request.DurationWeeks);
    if (result.IsFailure)
        return Results.BadRequest(result.Error);

    if (await _db.Courses.AnyAsync(c => c.Title == course.Title && c.Id != id))
        return Results.Conflict(CourseErrors.TitleTaken);

    await _db.SaveChangesAsync();
    return Results.NoContent();
}
```

```csharp Domain/Courses/CourseErrors.cs
using Lms.Api.Domain.Common.Result;

namespace Lms.Api.Domain.Courses;

public static class CourseErrors
{
    public static readonly Error TitleRequired = new(
        "Course.TitleRequired", "კურსის სახელი სავალდებულოა");
    public static readonly Error InvalidDuration = new(
        "Course.InvalidDuration", "ხანგრძლივობა 1-დან 52 კვირამდეა");
    public static readonly Error TitleTaken = new(
        "Course.TitleTaken", "ამ სახელით კურსი უკვე არსებობს");
}
```

```check
? რატომ მოწმდება R1 `course.Update(...)`-ის **შემდეგ**?
= `Update` სახელს ასუფთავებს (`Trim`). შემოწმება გასუფთავებულ `course.Title`-ზე ხდება, ასე `" ASP.NET "` და `"ASP.NET"` ერთად ითვლება
? `Results.NotFound()` body-ს არ აბრუნებს, დანარჩენი შეცდომები კი `{ code, message }`-ით მოდის. რა პრობლემაა?
= frontend-ს ორი ფორმის გარჩევა უწევს, თანაც სტატუსს ყოველი handler ხელით ირჩევს. ამას შემდეგ ლექციაზე ერთ ადგილას გადავიტანთ
```
