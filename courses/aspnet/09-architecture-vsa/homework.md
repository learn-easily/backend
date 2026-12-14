# შენი სფერო: მთლიანად Vertical Slices-ზე

საშინაო · HW-09 · შენი სფერო

## მოთხოვნები

- **კატალოგი**: ხუთივე slice (Create · GetAll · GetById · Update · Delete), `Features/<კატალოგი>/`
- `…Endpoints.cs`: handler-ების რეგისტრაცია + `MapGroup`
- `Controllers`, `AddControllers()`, `MapControllers()` და Swashbuckle **აღარ არის**; მხოლოდ Scalar

## ✓ მზადაა, როცა

`/scalar`-ში კატალოგის ჯგუფია, 5 endpoint, და ყოველი პასუხი იგივეა, რაც Controller-ებით იყო

## ⭐ ბონუსი

- `Program.cs` 20 ხაზზე ნაკლებია: მხოლოდ `Add…Handlers()` და `Map…Endpoints()` გამოძახებები
- ჩამოწერე ერთ წინადადებაში თითო handler-ის „შეცვლის მიზეზი“ (SRP). თუ ორი გამოგივიდა, slice ზედმეტად დიდია

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): `UpdateCourse` slice და რეგისტრაცია. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Features/Courses/UpdateCourse/UpdateCourseHandler.cs
using Lms.Api.Data;
using Microsoft.EntityFrameworkCore;

namespace Lms.Api.Features.Courses.UpdateCourse;

public class UpdateCourseHandler
{
    private readonly DataContext _db;

    public UpdateCourseHandler(DataContext db)
    {
        _db = db;
    }

    public async Task<IResult> HandleAsync(Guid id, UpdateCourseRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return Results.BadRequest("კურსის სახელი სავალდებულოა");
        if (request.DurationWeeks is < 1 or > 52)
            return Results.BadRequest("ხანგრძლივობა 1-დან 52 კვირამდეა");

        var course = await _db.Courses.FindAsync(id);
        if (course is null) return Results.NotFound();

        var title = request.Title.Trim();
        if (await _db.Courses.AnyAsync(c => c.Title == title && c.Id != id))
            return Results.Conflict($"კურსი „{title}“ უკვე არსებობს");

        course.Title = title;
        course.Description = request.Description;
        course.DurationWeeks = request.DurationWeeks;
        await _db.SaveChangesAsync();
        return Results.NoContent();
    }
}
```

```csharp Features/Courses/UpdateCourse/UpdateCourseEndpoint.cs !
namespace Lms.Api.Features.Courses.UpdateCourse;

public static class UpdateCourseEndpoint
{
    public static void Map(IEndpointRouteBuilder app)
    {
        app.MapPut("/{id:guid}", async (Guid id, UpdateCourseRequest request, UpdateCourseHandler handler) =>
            await handler.HandleAsync(id, request));
    }
}
```

```csharp Features/Courses/CourseEndpoints.cs
using Lms.Api.Features.Courses.CreateCourse;
using Lms.Api.Features.Courses.GetCourses;
using Lms.Api.Features.Courses.GetCourseById;
using Lms.Api.Features.Courses.UpdateCourse;
using Lms.Api.Features.Courses.DeleteCourse;

namespace Lms.Api.Features.Courses;

public static class CourseEndpoints
{
    public static void AddCourseHandlers(this IServiceCollection services)
    {
        services.AddScoped<CreateCourseHandler>();
        services.AddScoped<GetCoursesHandler>();
        services.AddScoped<GetCourseByIdHandler>();
        services.AddScoped<UpdateCourseHandler>();
        services.AddScoped<DeleteCourseHandler>();
    }

    public static void MapCourseEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/courses").WithTags("Courses");

        CreateCourseEndpoint.Map(group);
        GetCoursesEndpoint.Map(group);
        GetCourseByIdEndpoint.Map(group);
        UpdateCourseEndpoint.Map(group);
        DeleteCourseEndpoint.Map(group);
    }
}
```

```check
? `CourseResponse` რატომ დევს `Features/Courses/`-ში და არა ერთ slice-ში?
= მას ოთხი slice აბრუნებს (Create, GetAll, GetById, Update-ის გარდა). რასაც ბევრი slice იყენებს, ის ჯგუფის საქაღალდეში დევს
? Create-ისა და Update-ის შემოწმებები ისევ მეორდება. VSA-მ ეს რატომ ვერ მოაგვარა?
= VSA ფაილებს აწყობს feature-ის მიხედვით, წესების ადგილს კი არ ცვლის. წესები, რომლებიც ბიზნესის ცნებას (კურსს) ეკუთვნის, ცალკე თემაა: შემდეგ ლექციაზე ისინი entity-ში გადავა
```
