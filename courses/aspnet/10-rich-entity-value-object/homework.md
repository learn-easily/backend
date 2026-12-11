# შენი სფერო: rich entity-ები, Email და Result → HTTP

საშინაო · HW-10 · შენი სფერო

## მოთხოვნები

- `Common/Result.cs`: `ErrorType`, `Error` (factory-ებით), `Result`, `Result<T>` — როგორც ლექციაზე
- **კატალოგი** (შენი „კურსი“) — rich entity: `private set`, `private` constructor, `Create` და `Update` აბრუნებს Result-ს · ყველა შეცდომა `…Errors` კლასში, სწორი ტიპით (`Error.Validation` / `NotFound` / `Conflict`)
- **`Email`** Value Object (`sealed record`) · ორივე როლის ადამიანი მას იყენებს · `HasConversion` DataContext-ში
- ორივე როლის ადამიანები — rich entity (`Create` იღებს `Email`-ს, არა `string`-ს)
- `Common/ResultExtensions.cs`: `ToOk`, `ToCreated`, `ToNoContent`, `ToProblem`
- **ყველა** handler აბრუნებს `Result` / `Result<T>`-ს (GetAll — სიას) · endpoint-ი თარგმნის ერთი ხაზით · არარსებული → `…Errors.NotFound` (404 body-ით)

## ✓ მზადაა, როცა

handler-ებში აღარც `IsNullOrWhiteSpace`-ია, აღარც `Trim().ToLowerInvariant()` და აღარც `Results.` · Scalar-ში არასწორი Email → **400**, დაკავებული სახელი → **409**, არარსებული Id → **404** — სამივე თავისი `code`-ით

## ⭐ ბონუსი

- ძებნა: სადმე ისევ ხომ არ წერია `new <შენი entity> {` entity-ის გარეთ? ან `Results.BadRequest` handler-ში? (`Ctrl+Shift+F`)
- R2 ორ ცხრილზე: შეიძლება თუ არა ორ სხვადასხვა როლის ადამიანს ერთი Email ჰქონდეს? თუ არა, დაამატე შემოწმება ორივე Create handler-ში

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): სტუდენტის slice-ები Result-ით. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით.

```csharp Features/Students/UpdateStudent/UpdateStudentHandler.cs · HandleAsync
public async Task<Result> HandleAsync(Guid id, UpdateStudentRequest request)
{
    var student = await _db.Students.FindAsync(id);
    if (student is null)
        return Result.Failure(StudentErrors.NotFound);

    var email = Email.Create(request.Email);
    if (email.IsFailure)
        return Result.Failure(email.Error);

    var result = student.Update(request.FirstName, request.LastName, email.Value);
    if (result.IsFailure)
        return result;

    if (await _db.Students.AnyAsync(x => x.Email == student.Email && x.Id != id))
        return Result.Failure(StudentErrors.EmailTaken);

    await _db.SaveChangesAsync();
    return Result.Success();
}
```

```csharp Features/Students/UpdateStudent/UpdateStudentEndpoint.cs · Map
app.MapPut("/{id:guid}", async (Guid id, UpdateStudentRequest request, UpdateStudentHandler handler) =>
{
    var result = await handler.HandleAsync(id, request);
    return result.ToNoContent();
});
```

```csharp Features/Students/GetStudentById/GetStudentByIdHandler.cs · HandleAsync !
public async Task<Result<StudentResponse>> HandleAsync(Guid id)
{
    var student = await _db.Students.FindAsync(id);
    if (student is null)
        return Result<StudentResponse>.Failure(StudentErrors.NotFound);

    return Result<StudentResponse>.Success(student.ToResponse());
}
```

```csharp Entities/StudentErrors.cs
public static class StudentErrors
{
    public static readonly Error NameRequired = Error.Validation(
        "Student.NameRequired", "სახელი და გვარი სავალდებულოა");
    public static readonly Error NotFound = Error.NotFound(
        "Student.NotFound", "სტუდენტი ვერ მოიძებნა");
    public static readonly Error EmailTaken = Error.Conflict(
        "Student.EmailTaken", "ამ Email-ით სტუდენტი უკვე არსებობს");
}
```

```check
? Update-ში `Email.Create` რატომ არის `FindAsync`-ის შემდეგ და არა წინ?
= ორივე სწორია: ჯერ არსებობის შემოწმება ჩვეულებრივ უფრო ლოგიკურია (არარსებულ სტუდენტზე 404 უფრო ზუსტი პასუხია, ვიდრე 400 Email-ზე), მაგრამ ბაზასთან ერთი ზედმეტი მიმართვა ჯდება. მთავარია, ყველა handler-ში ერთნაირად წერდე
? `Student.EmailTaken` რატომ არის Conflict და არა Validation?
= მოთხოვნა თავისთავად სწორია: Email-ის ფორმატი კარგია. ის ეწინააღმდეგება ბაზის **ახლანდელ** მდგომარეობას — ეს Email სხვას უკვე აქვს. ხვალ, თუ ის სტუდენტი წაიშლება, იგივე მოთხოვნა გავა → 409
```
