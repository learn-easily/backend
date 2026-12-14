# შენი სფერო: პროექტი და კატალოგი

საშინაო · HW-08 · შენი სფერო · backlog №1

## მოთხოვნები

- პროექტი **`<სფერო>.Api`** (მაგ. `FitHub.Api`): Controllers, DataContext, PostgreSQL, მიგრაციები. სახელები [სფეროს ცხრილიდან](../07-lms-discovery/materials/domains.html)
- **კატალოგი** (შენი „კურსი“): სრული CRUD · **R1** სახელი უნიკალურია → **409** · ცარიელი ან არასწორი → **400**
- ყველგან async, DTO (`new …Response(...)`, სიაში `Select`), `Guid` Id · Mapper LMS-ში არ გვაქვს

## ✓ მზადაა, როცა

Swagger-ში იგივე სახელით მეორე კატალოგის ჩანაწერი **409**-ს აბრუნებს, ცარიელი სახელი ან არასწორი რიცხვი **400**-ს, Update-ისას საკუთარი სახელის შენარჩუნება კი 409-ს **არ** აბრუნებს

## ⭐ ბონუსი

- სახელი შენახვამდე გაასუფთავე (`Trim()`), რომ `" Yoga "` და `"Yoga"` ორ სხვადასხვა ჩანაწერად არ ჩაითვალოს
- `GET` სიაში ახალი ჩანაწერები ზემოთ გამოიტანე (`OrderByDescending(x => x.CreatedAt)`)

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): კურსის შეცვლა. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Controllers/CoursesController.cs · Update !
[HttpPut("{id:guid}")]
public async Task<IActionResult> Update(Guid id, UpdateCourseRequest request)
{
    if (string.IsNullOrWhiteSpace(request.Title))
        return BadRequest("კურსის სახელი სავალდებულოა");
    if (request.DurationWeeks is < 1 or > 52)
        return BadRequest("ხანგრძლივობა 1-დან 52 კვირამდეა");

    var course = await _db.Courses.FindAsync(id);
    if (course is null) return NotFound();

    var title = request.Title.Trim();
    if (await _db.Courses.AnyAsync(c => c.Title == title && c.Id != id))
        return Conflict($"კურსი „{title}“ უკვე არსებობს");

    course.Title = title;
    course.Description = request.Description;
    course.DurationWeeks = request.DurationWeeks;
    await _db.SaveChangesAsync();
    return NoContent();
}
```

```check
? რატომ წერია `c.Id != id`?
= ვეძებთ **სხვა** ჩანაწერს ამავე სახელით. მის გარეშე კურსი საკუთარ თავს შეეჯახება და სახელის შეუცვლელად სხვა ველის შეცვლაც 409-ს დააბრუნებს
? სახელის უნიკალურობა კოდში ვამოწმეთ. unique index მაინც რატომ გვჭირდება?
= ორი ერთდროული მოთხოვნა შეიძლება `AnyAsync`-ს ერთად გაცდეს. unique index ბოლო დაცვაა: ბაზა დუბლიკატს მაინც არ ჩაწერს
```
