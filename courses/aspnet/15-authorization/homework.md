# შენი სფერო: ვის რა შეუძლია

საშინაო · HW-15 · შენი სფერო

## მოთხოვნები

- fallback policy: ყველაფერი დაკეტილია · `AllowAnonymous` — მხოლოდ login და Scalar / OpenAPI
- `Policies` კლასი · სამი როლის policy შენი სფეროს სახელებით
- **ცხრილი README-ში:** ყოველი endpoint → ვის შეუძლია · მერე კოდი ცხრილის მიხედვით
- ცვლილებები — მხოლოდ „მენეჯერი“ · პერსონალური მონაცემი (ადამიანების სია, Email) — მხოლოდ „მენეჯერი“
- `CurrentUser` · `/api/auth/me` მისით
- R5 შენს სფეროში: `…Requirement` + `AuthorizationHandler<…, შენი „ჯგუფი“>` · endpoint „ჯგუფის წევრები“ — „მენეჯერი“ ან **ამ** „ჯგუფის“ პასუხისმგებელი · სხვა → 403

## ✓ მზადაა, როცა

სამი token-ით (სამი როლი) Scalar-ში შემოწმებულია README-ს ცხრილის ყველა ხაზი · 401 და 403 — ProblemDetails-ით · ახალი endpoint, რომელსაც არაფერი უწერია, token-ის გარეშე → 401

## ⭐ ბონუსი

- `GET /api/<ჯგუფები>/my` — ლექტორი ხედავს მხოლოდ თავის ჯგუფებს, სტუდენტი — მხოლოდ იმას, სადაც ჩარიცხულია

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): „ჩემი ჯგუფები“ — ერთი query, როლის მიხედვით სხვადასხვა ფილტრი.

```csharp Features/Groups/GetMyGroups/GetMyGroupsHandler.cs · HandleAsync !
public async Task<List<GroupResponse>> HandleAsync()
{
    IQueryable<Group> query = _db.Groups;

    if (_currentUser.Role == Role.Lecturer)
        query = query.Where(g => g.LecturerId == _currentUser.LecturerId);
    else if (_currentUser.Role == Role.Student)
        query = query.Where(g => g.Enrollments.Any(e => e.StudentId == _currentUser.StudentId));

    var groups = await query.OrderBy(g => g.StartDate).ToListAsync();
    return groups.Select(g => g.ToResponse()).ToList();
}
```

```check
? აქ რატომ არ გვჭირდება `IAuthorizationService` და `GroupLecturerHandler`?
= ჩვენ არ ვამოწმებთ, შეიძლება თუ არა **ერთი** ჯგუფის ნახვა — ჩვენ ვფილტრავთ სიას. ფილტრი SQL-ში ხდება და „სხვისი“ ჯგუფი საერთოდ არ ჩაიტვირთება
? `_currentUser.LecturerId` `Guid?`-ია. რა მოხდება, თუ ლექტორის token-ში `lecturer_id` არ წერია?
= `g.LecturerId == null` არცერთ ჯგუფს არ ემთხვევა — ცარიელი სია. უსაფრთხო შედეგია: შეცდომისას ნაკლები ჩანს და არა მეტი
```
