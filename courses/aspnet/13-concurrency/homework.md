# შენი სფერო: ბოლო ადგილის დაცვა

საშინაო · HW-13 · შენი სფერო

## მოთხოვნები

- შენს ერთეულს (12-ის „ჯგუფი“) — `EnrolledCount` (იზრდება `Enroll`-ში) და `uint Version` + `IsRowVersion()`
- ჩაწერის handler: `DbUpdateConcurrencyException` → **409** (`…ChangedMeanwhile`)
- unique index (ერთეული, ადამიანი) · მიგრაცია
- თავისუფალი ადგილები `EnrolledCount`-ით

## ✓ მზადაა, როცა

ორი ერთდროული ჩაწერა ბოლო ადგილზე (მაგ. ორი ჩანართი Scalar-ში ან ორი `curl &`) ერთ **204**-ს და ერთ **409**-ს აბრუნებს, და ბაზაში ადგილზე მეტი ჩაწერა არ არის

## ⭐ ბონუსი

- ერთი ავტომატური ხელახალი ცდა: `ChangedMeanwhile`-ზე handler ერთხელ თავიდან ჩატვირთავს და ცდის
- ჩაწერის გაუქმებაც (`Unenroll`) `EnrolledCount--`-ით

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ჯგუფი ვერსიით.

```csharp Domain/Groups/Group.cs !
    // R3: ადგილი · ერთხელ · მხოლოდ დაწყებამდე
    public Result Enroll(Guid studentId, DateOnly today)
    {
        if (today >= StartDate)
            return Result.Failure(GroupErrors.AlreadyStarted);
        if (_enrollments.Any(e => e.StudentId == studentId))
            return Result.Failure(GroupErrors.AlreadyEnrolled);
        if (FreeSeats == 0)
            return Result.Failure(GroupErrors.Full);

        _enrollments.Add(new Enrollment(Id, studentId));
        EnrolledCount++;
        return Result.Success();
    }
```

```check
? `EnrolledCount` რატომ არ არის `_enrollments.Count` — ხომ ერთი და იგივეა?
= მნიშვნელობით კი, მაგრამ `EnrolledCount` ბაზის სვეტია: მისი შეცვლა ჯგუფის რიგს ცვლის, ამიტომ `xmin` (ვერსია) მოწმდება. `Count` ბაზაში არაფერს ცვლის
? კლიენტმა 409 `ChangedMeanwhile` მიიღო. რა უნდა გააკეთოს?
= თავიდან გაგზავნოს მოთხოვნა: ახლა ახალ მდგომარეობას წაიკითხავს და ან ჩაირიცხება, ან სწორ მიზეზს მიიღებს (`Group.Full`)
```
