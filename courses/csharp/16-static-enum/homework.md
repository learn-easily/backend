# ⚽ ფეხბურთის კლუბი · ფერადი სეზონი

კლუბსაც თავისი დამხმარე კლასი სჭირდება, მატჩის შედეგი კი enum-ია. ვაგრძელებთ HW-14-ის კლუბს

## მოთხოვნები

- **`ConsoleHelper`** — static კლასი: `Title`, `Success` (მწვანე), `Error` (წითელი) და შენი `Info` (ყვითელი)
- **`enum MatchResult`** — `Win` მოგება, `Draw` ფრე, `Loss` წაგება
- `Club.AddResult(...)`: ჯერ გაარკვიე შედეგი (`MatchResult`), მერე switch expression-ით ქულა (3 / 1 / 0) და პრიზი (15 000 / 5 000 / 0). მეთოდი შედეგს **აბრუნებს**
- `PlayMatch`: მასპინძლის შედეგი ფერადად — მოგება `Success`, ფრე `Info`, წაგება `Error`
- **`Player.Count`** — static მთვლელი. სეზონის ბოლოს: „🧑‍🤝‍🧑 ლიგაში სულ N მოთამაშეა“

## ✓ მზადაა, როცა

გაუშვი (Ctrl+F5): 6 მატჩის შემდეგ 6 ფერადი ხაზია და ფერი ანგარიშს ემთხვევა (2 : 0 → მწვანე, 1 : 1 → ყვითელი); ქულები ისევე ითვლება, როგორც HW-14-ში; ბოლოს — „სულ 20 მოთამაშეა“ (4 კლუბი × 5)

## ⭐ ბონუსი

- Program.cs `Main`-ის გარეშე: შიგთავსი რჩება, `MakeClub` და `PlayMatch` ფაილის ბოლოში. თავში — `using` შენი პროექტის სახელით

## 💡 მინიშნება

`ConsoleHelper.cs` Taxi-დან გადააკოპირე და `namespace` შენი პროექტის სახელით შეცვალე. მთვლელი `Ride.Count`-ის მსგავსია: `Player`-ის კონსტრუქტორში `Count++`. მემკვიდრეები (`Goalkeeper`, `Striker`…) `base(...)`-ს იძახებენ, ამიტომ ისინიც ითვლება — თავისით. 20-ის ნაცვლად 0 გამოვიდა? ნახე, `Count++` კონსტრუქტორში წერია თუ არა.

## ამოხსნა

```csharp MatchResult.cs
internal enum MatchResult
{
    Win,
    Draw,
    Loss
}
```

```csharp Club.cs · AddResult !
public MatchResult AddResult(int scored, int conceded)
{
    GoalsFor += scored;
    GoalsAgainst += conceded;

    MatchResult result = MatchResult.Loss;
    if (scored > conceded) result = MatchResult.Win;
    else if (scored == conceded) result = MatchResult.Draw;

    Points += PointsFor(result);
    Budget += PrizeFor(result);
    return result;
}
```

```csharp Club.cs · ქულა და პრიზი
private int PointsFor(MatchResult result)
{
    return result switch
    {
        MatchResult.Win => 3,
        MatchResult.Draw => 1,
        _ => 0
    };
}

private int PrizeFor(MatchResult result)
{
    return result switch
    {
        MatchResult.Win => 15000,
        MatchResult.Draw => 5000,
        _ => 0
    };
}
```

```csharp Program.cs · PlayMatch — შედეგი ფერადად
MatchResult result = home.AddResult(homeGoals, awayGoals);
away.AddResult(awayGoals, homeGoals);

switch (result)
{
    case MatchResult.Win:
        ConsoleHelper.Success($"{home.Name}: მოგება");
        break;
    case MatchResult.Draw:
        ConsoleHelper.Info($"{home.Name}: ფრე");
        break;
    default:
        ConsoleHelper.Error($"{home.Name}: წაგება");
        break;
}
```

```csharp ConsoleHelper.cs · Info
public static void Info(string text)
{
    Console.ForegroundColor = ConsoleColor.Yellow;
    Console.WriteLine($"ℹ️ {text}");
    Console.ResetColor();
}
```

```csharp Player.cs · მთვლელი
public static int Count { get; private set; }

public Player(string name, int price)
{
    Count++;
    // … Name, Price, Stamina — როგორც იყო
}

// Program.cs — სეზონის ბოლოს
Console.WriteLine($"🧑‍🤝‍🧑 ლიგაში სულ {Player.Count} მოთამაშეა");
```

```note
შედეგს ერთხელ ვარკვევთ, მერე კი სამ ადგილას ვიყენებთ: ქულაში, პრიზში და ფერში. ქულის წესი რომ შეიცვალოს (1995 წლამდე მოგება ხშირად 2 ქულა იყო), ერთ ხაზს შევცვლით `PointsFor`-ში.
```
