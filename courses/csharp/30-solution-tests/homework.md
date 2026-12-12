# 📋 HW-30 · შენი პროექტი: სამი პროექტი და ტესტები

იგივე, რაც დღეს Shop-ში. შენი სფეროს ტესტები [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-30), HW-30-ში

## მოთხოვნები

- **solution სამ პროექტად** — `<სახელი>.Core` (class library: Models, Enums, Exceptions, Data, Extensions, წესები), `<სახელი>.App` (Console: სერვისები და მენიუ), `<სახელი>.Tests` (xUnit). App და Tests → reference Core-ზე
- **`public`** — Core-ის კლასები, რომლებსაც სხვა პროექტი იყენებს
- **ლოგიკა Console-ის გარეშე** — „კალათის“ წესები ცალკე კლასში Core-ში (Shop-ში `Cart`), წესი `Func`-ით — ცალკე static მეთოდებად (Shop-ში `Discounts`)
- **მინიმუმ 8 ტესტი** — შენი სფეროს ტესტები სიიდან; მინიმუმ ერთი `[Theory]` და ერთი `Assert.Throws`

## ✓ მზადაა, როცა

Test Explorer → Run All — ყველა მწვანე; App ისევე მუშაობს, როგორც ადრე; Core-ში არცერთი `Console.ReadLine`

## ⭐ ბონუსი

- PasswordHasher-ის სამი ტესტი (სწორი, არასწორი, ორი hash ერთი პაროლით — სხვადასხვაა)
- 🤖 AI-ს დააწერინე 3 ტესტი შენი პროექტის წესებზე (prompt-ში — ნამდვილი კოდი). თითოეული წითლად ნახე: რომელი დატოვე, რომელი გადაწერე და რატომ — კომენტარად ტესტის თავში

## 💡 მინიშნება

ჯერ შექმენი ცარიელი Class Library და ფაილები Solution Explorer-ში **გადაათრიე** (namespace-ები არ იცვლება). მერე App → Add → Project Reference → Core. წითელი ხაზები? — `internal` → `public`.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: ჯარიმა და გატანის ლიმიტი.

```csharp Library.Tests/FineTests.cs !
public class FineTests
{
    [Theory]
    [InlineData(0, 0)]
    [InlineData(4, 2)]
    [InlineData(10, 6.5)]
    [InlineData(100, 20)]
    public void FineFor_LateDays_ReturnsFine(int lateDays, double expected)
    {
        decimal fine = LibrarySettings.FineFor(lateDays);

        Assert.Equal((decimal)expected, fine);
    }
}
```

```csharp Library.Tests/LoanCartTests.cs
public class LoanCartTests
{
    [Fact]
    public void Add_FourthBook_ThrowsLoanLimit()
    {
        // Arrange
        LoanCart cart = new LoanCart();
        cart.Add(new Book("Dune", 2, Genre.Fiction));
        cart.Add(new Book("Emma", 1, Genre.Fiction));
        cart.Add(new Book("Cosmos", 3, Genre.Science));

        // Act + Assert
        Assert.Throws<LoanLimitException>(() => cart.Add(new Book("Ulysses", 1, Genre.Fiction)));
    }
}
```
