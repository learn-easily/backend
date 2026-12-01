# შენი სფერო: პროექტი, კატალოგი და ადამიანები

საშინაო · HW-08 · შენი სფერო · backlog №1–2

## მოთხოვნები

- პროექტი **`<სფერო>.Api`** (მაგ. `FitHub.Api`): Controllers, DataContext, PostgreSQL, მიგრაციები. სახელები [სფეროს ცხრილიდან](../07-lms-discovery/materials/domains.html) (რესტორანი არა — მას კლასში ვაწყობთ)
- **კატალოგი** (შენი „მენიუ“): სრული CRUD · **R1** სახელი უნიკალურია → **409** · ცარიელი ან ზღვარს გარეთ → **400** · თუ ფასი აქვს — `decimal`
- **ორი როლის ადამიანები** (შენი „სტუმარი“ და „მიმტანი“): FirstName, LastName, Email · **R2** → **409** · სრული CRUD
- ყველგან async, DTO + Mapper, `Guid` Id

## ✓ მზადაა, როცა

Swagger-ში იგივე სახელით მეორე კატალოგის ჩანაწერი და იგივე Email-ით მეორე ადამიანი **409**-ს აბრუნებს, Update-ისას საკუთარი სახელის ან Email-ის შენარჩუნება კი 409-ს **არ** აბრუნებს

## ⭐ ბონუსი

- Email შენახვამდე გაასუფთავე: `Trim()` + `ToLowerInvariant()`
- R2 ზუსტად წაიკითხე: „ერთ email-ზე **ერთი ადამიანი**“. შეიძლება თუ არა ორი სხვადასხვა როლის ადამიანს ერთი email ჰქონდეს? რა უნდა შეამოწმო?

## ამოხსნა

ლექტორის KERA-ში (ნიმუში): სტუმრის დამატება. შენს სფეროში იგივე ფორმა იქნება, შენი სახელებით. სრული კოდი — [💻 KERA · 08](../kera/08.html).

```csharp Controllers/GuestsController.cs · Create !
[HttpPost]
public async Task<IActionResult> Create(CreateGuestRequest request)
{
    if (string.IsNullOrWhiteSpace(request.FirstName) ||
        string.IsNullOrWhiteSpace(request.LastName) ||
        string.IsNullOrWhiteSpace(request.Email))
        return BadRequest("სახელი, გვარი და Email სავალდებულოა");

    var email = request.Email.Trim().ToLowerInvariant();
    if (await _db.Guests.AnyAsync(g => g.Email == email))
        return Conflict("ამ Email-ით სტუმარი უკვე არსებობს");

    var guest = request.ToEntity(email);
    _db.Guests.Add(guest);
    await _db.SaveChangesAsync();
    return CreatedAtAction(nameof(GetById),
        new { id = guest.Id }, guest.ToResponse());
}
```

```csharp Data/DataContext.cs · OnModelCreating
modelBuilder.Entity<Guest>(guest =>
{
    guest.Property(g => g.Email).HasMaxLength(200);
    guest.HasIndex(g => g.Email).IsUnique();
});
modelBuilder.Entity<Waiter>(waiter =>
{
    waiter.Property(w => w.Email).HasMaxLength(200);
    waiter.HasIndex(w => w.Email).IsUnique();
});
```

```check
? Update-ში Email-ის შემოწმება როგორ გამოიყურება?
= `AnyAsync(g => g.Email == email && g.Id != id)` — სხვა სტუმარი ამ Email-ით, საკუთარი თავის გარდა
? ⭐ ერთი email სტუმარსაც და მიმტანსაც ერთდროულად — R2 ირღვევა?
= კი: „ერთ email-ზე ერთი ადამიანი“. unique index მხოლოდ თავის ცხრილს ხედავს, ამიტომ Create-ში მეორე ცხრილიც უნდა შემოწმდეს (`_db.Waiters.AnyAsync(...)`). 14 ლექციაზე ანგარიშები ერთ ცხრილში გაერთიანდება და ეს უფრო მარტივი გახდება
```
