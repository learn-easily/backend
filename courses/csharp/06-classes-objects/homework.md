# ფილმების კოლექცია

ერთი კლასი — ბევრი ობიექტი და მეთოდები, რომლებიც თავის მონაცემს იცნობენ

## მოთხოვნები

- Console App **MovieCollection**, Program.cs-ში `class Movie`: `Title`, `Year`, `Rating` (`double`), `Watched` (`bool`)
- მეთოდები: `void Print()` (ერთი ხაზი), `bool IsClassic()` (2000 წლამდე), `string Verdict()` — 8+ „უნდა ნახო“, 6+ „კარგია“, სხვა — „გამოტოვე“
- `Main`-ში 4 ფილმი, ოთხივეს `Print()` და `Verdict()`, და რამდენი კლასიკაა (`if` თითოეულზე)
- კლასის დავალებები, რაც ვერ მოასწარი

## ✓ მზადაა, როცა

ყოველი ფილმი იბეჭდება თავისი შეფასებით; `Main`-ში ფილმის მონაცემი მხოლოდ ობიექტებშია

## ⭐ ბონუსი

- `void MarkWatched()` — `Watched = true` და ბეჭდავს „✓ ნანახია“; ორჯერ გამოძახებაზე — „უკვე ნანახია“

## ამოხსნა

```csharp Program.cs · Main !
Movie m1 = new Movie();
m1.Title = "Interstellar";
m1.Year = 2014;
m1.Rating = 8.7;

Movie m2 = new Movie();
m2.Title = "The Matrix";
m2.Year = 1999;
m2.Rating = 8.7;

m1.Print();
m2.Print();

int classics = 0;
if (m1.IsClassic()) classics++;
if (m2.IsClassic()) classics++;
Console.WriteLine($"კლასიკა: {classics}");
```

```csharp Program.cs · class Movie
class Movie
{
    public string Title { get; set; } = "";
    public int Year { get; set; }
    public double Rating { get; set; }
    public bool Watched { get; set; }

    public void Print()
    {
        Console.WriteLine($"{Title} ({Year}) ⭐ {Rating} — {Verdict()}");
    }

    public bool IsClassic()
    {
        return Year < 2000;
    }

    public string Verdict()
    {
        if (Rating >= 8) return "უნდა ნახო";
        if (Rating >= 6) return "კარგია";
        return "გამოტოვე";
    }
}
```

```note
`Print()` საკუთარ `Verdict()`-ს იძახებს — კლასის მეთოდებს ერთმანეთის გამოძახება შეუძლიათ. ოთხი ფილმის `if`-ები ერთნაირია — შემდეგ ლექციაზე მასივით (`Movie[]`) ერთ ციკლად იქცევა.
```
