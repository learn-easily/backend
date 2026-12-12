# 📋 HW-16 · შენი საფინალო პროექტი იწყება

აირჩიე სფერო [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#domain) და გააკეთე იგივე, რაც დღეს Shop-ში: დაგეგმვა, საქაღალდეები, static პარამეტრები და enum-ები. შენი სფეროს სახელები იმავე გვერდზე, HW-16-ში ნახავ

## მოთხოვნები

- **სფერო** — აირჩიე 7-დან ერთი, ან საკუთარი იდეა (შეუთანხმე ლექტორს)
- **დაგეგმე კოდამდე** (ქაღალდზე ან სქემად): კატალოგის მოდელი (`Product`), „შეკვეთა“ (`Order`) და მისი ხაზი (`OrderItem`), `User`: რა ველები აქვს თითოეულს და ვინ ვის ეკუთვნის (`Order.UserId`). კლიენტი ცალკე კლასი არ არის, ის `User`-ია როლით
- **პროექტი** შენი სფეროს სახელით, საქაღალდეები `Models`, `Enums`, `Services`, `Data`
- **ორი enum**: კატეგორია (ნომრებით, 1-დან) და სტატუსი; კატეგორიის ქართული სახელი — static მეთოდით, switch expression-ით
- **static კლასი** შენი სფეროს პარამეტრებით (მაგ. `ShopSettings.TaxRate`) და მინიმუმ ერთი static მეთოდით, რომელიც მათ იყენებს
- Program.cs-ში (Main-ის გარეშე) — შემოწმება: ყველა კატეგორია ქართულად და static მეთოდის 2–3 გამოძახება

## ✓ მზადაა, როცა

სქემა მზადაა; საქაღალდეები შექმნილია; კოდში არსად წერია სტატუსი ან კატეგორია ტექსტად (`"Pending"`); static მეთოდი სწორ პასუხს აბრუნებს

## ⭐ ბონუსი

- კიდევ ერთი enum შენი სფეროდან (მაგ. გადახდის გზა, ოთახის ტიპი, აბონემენტი) და მისი ქართული სახელები

## 💡 მინიშნება

ფაილების მიმდევრობა ისეთივეა, როგორიც კლასში: ჯერ `Enums`, მერე static კლასი. ყოველი საქაღალდის კლასს `using ...Enums;`-ის მსგავსი ხაზი სჭირდება იქ, სადაც მას იყენებ. Git არ არის სავალდებულო: პროექტის საქაღალდეც საკმარისია.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**. შენს სფეროში სახელები სხვაა, აგებულება კი იგივე.

```csharp Library/Enums/Genre.cs · LoanStatus.cs !
internal enum Genre
{
    Fiction = 1,
    Science = 2,
    History = 3,
    Children = 4,
    Tech = 5
}

internal enum LoanStatus
{
    Active,
    Returned,
    Overdue
}
```

```csharp Library/LibrarySettings.cs
internal static class LibrarySettings
{
    public static int MaxBooks = 3;
    public static int LoanDays = 14;
    public static decimal FinePerDay = 0.5m;

    public static decimal Fine(int lateDays)
    {
        if (lateDays <= 0) return 0;
        return lateDays * FinePerDay;
    }
}
```
