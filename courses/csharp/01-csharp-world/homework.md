# ინსტალაცია და ჩემი პროფილი

Visual Studio შენს კომპიუტერზე + პირველი საკუთარი პროგრამა

## მოთხოვნები

- **Visual Studio 2026** Community დააინსტალირე: ☑ .NET desktop development, ☑ ASP.NET and web development (Mac-ზე — JetBrains Rider)
- ახალი Console App: **MyProfile** (☑ Do not use top-level statements — კოდი `Main`-ში)
- ექვსი ცვლადი ექვსი ტიპით შენზე ან შენს საყვარელ ფილმზე / თამაშზე: `string`, `int`, `double`, `decimal`, `bool`, `char`
- დაბეჭდე ლამაზი ბარათი: ზემოთ და ქვემოთ ხაზი `==========`, თითო მნიშვნელობა თავის ხაზზე, სახელთან ერთად (`"ასაკი: " + age`)
- კლასის დავალებები, რაც ვერ მოასწარი — ⭐ → ⭐⭐

## ✓ მზადაა, როცა

პროექტი Visual Studio-ში იხსნება, Ctrl+F5-ით ეშვება და ბარათი სწორად ჩანს; Error List ცარიელია

## ⭐ ბონუსი

- მეორე ფილმი / თამაში: ისევ ექვსი ცვლადი (სხვა სახელებით) და ბოლოს ორი ბილეთის ჯამური ფასი: `ticket1 + ticket2`

## ამოხსნა

```csharp Program.cs · Main !
Console.OutputEncoding = System.Text.Encoding.UTF8;

string movie = "Interstellar";
int year = 2014;
double rating = 8.7;
decimal ticketPrice = 12.50m;
bool watched = true;
char genre = 'S';

Console.WriteLine("==========");
Console.WriteLine("ფილმი: " + movie);
Console.WriteLine("წელი: " + year);
Console.WriteLine("რეიტინგი: " + rating);
Console.WriteLine("ბილეთი: " + ticketPrice);
Console.WriteLine("ნანახი: " + watched);
Console.WriteLine("ჟანრი: " + genre);
Console.WriteLine("==========");
```

```note
ექვსი ცვლადი — ექვსი ტიპი. `decimal`-ს `m` სჭირდება, `char`-ს — ერთმაგი ბრჭყალი. ტექსტი და ცვლადი `+`-ით ერთდება; შემდეგ ლექციაზე ამას `$"…"`-ით უფრო ლამაზად ვისწავლით.
```
