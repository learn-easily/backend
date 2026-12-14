# შენი სფერო: ადგილებიანი ერთეული და ჩაწერა

საშინაო · HW-12 · შენი სფერო

## მოთხოვნები

- `Domain/<ერთეული>/` — შენი „ჯგუფი“ (rich entity): კატალოგის Id, „ლექტორის“ Id (`User` შესაბამისი როლით), სახელი, დაწყება (`DateOnly`), ადგილები · `Create` → `Result`
- შენი „ჩარიცხვა“ — ერთეულის **შიგნით**: `private` სია + `IReadOnlyList` · `internal` constructor · `DbSet` **არ** აქვს
- `Enroll(...)` — **R3** შენს სფეროში: ადგილი · ერთხელ · მხოლოდ დაწყებამდე · ყველა შეცდომა → **409**
- slice-ები: შექმნა (კატალოგი არ არის → 404 · „ლექტორი“ არ არის → 404, სხვა როლია → 400) · ერთის წაკითხვა `Include`-ით · ჩაწერა
- `DataContext`: შიგნით **Cascade**, გარეთ **Restrict** · ჩაწერის Id → `ValueGeneratedNever()` · მიგრაცია
- კატალოგის წაშლა, თუ ერთეული აქვს → **409**

## ✓ მზადაა, როცა

Scalar-ში 2 ადგილიან ერთეულში მესამე ჩაწერა **409**-ს აბრუნებს, იგივე ადამიანის მეორედ ჩაწერა — **409**, და კოდში არსად წერია `_db.<ჩაწერები>`

## ⭐ ბონუსი

- `Unenroll(studentId)` — ჩაწერის გაუქმება root-ის მეთოდით (მხოლოდ დაწყებამდე)
- `GET /api/<ერთეულები>/{id}` პასუხში ლექტორის სახელიც დააბრუნე და არა მხოლოდ Id

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ჯგუფის წაკითხვა. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Features/Groups/GetGroupById/GetGroupByIdHandler.cs · HandleAsync !
public async Task<Result<GroupResponse>> HandleAsync(Guid id)
{
    var group = await _db.Groups
        .Include(g => g.Enrollments)
        .FirstOrDefaultAsync(g => g.Id == id);
    if (group is null)
        return Result<GroupResponse>.Failure(GroupErrors.NotFound);

    return Result<GroupResponse>.Success(group.ToResponse());
}
```

```csharp Features/Groups/GroupMapper.cs
using Lms.Api.Domain.Groups;

namespace Lms.Api.Features.Groups;

public static class GroupMapper
{
    public static GroupResponse ToResponse(this Group group)
    {
        return new GroupResponse(group.Id, group.CourseId, group.LecturerId, group.Name,
            group.StartDate, group.Capacity, group.FreeSeats,
            group.Enrollments.Select(e => e.StudentId).ToList());
    }
}
```

```check
? `GetGroupById`-საც რატომ სჭირდება `Include`?
= პასუხში `freeSeats` და `studentIds` ჩარიცხვებიდან ითვლება. `Include`-ის გარეშე სია ცარიელია: `freeSeats` = `capacity`, `studentIds` = `[]`
? ბონუსი: `Unenroll` რატომ უნდა იყოს root-ის მეთოდი და არა handler-ში `Remove`?
= ჩარიცხვა მხოლოდ root-ით იცვლება. გაუქმებასაც წესი აქვს (მხოლოდ დაწყებამდე), და ის ერთ ადგილას უნდა იყოს
```
