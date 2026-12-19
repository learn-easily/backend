# ⚽ ფეხბურთის კლუბი · ლიგის წესები — static და enum

ლიგის წესები ერთ ადგილას, მატჩის შედეგი — enum-ით. ვაგრძელებთ HW-14-ის კლუბს

## მოთხოვნები

- **`LeagueSettings`** — static კლასი: `PointsForWin = 3`, `PointsForDraw = 1`, `PrizeForWin = 15000`, `PrizeForDraw = 5000`, `StartBudget = 150000`. კოდში ეს რიცხვები სხვაგან აღარ უნდა ეწეროს
- **`enum MatchResult`** — `Win`, `Draw`, `Loss`
- `LeagueSettings`-ში ორი static მეთოდი switch expression-ით: `int Points(MatchResult result)` და `int Prize(MatchResult result)`
- `Club.AddResult(int scored, int conceded)`: ჯერ ადგენს `MatchResult`-ს, მერე ქულას და პრიზს იღებს `LeagueSettings`-იდან
- **`Player.Count`** — static მთვლელი: რამდენი მოთამაშე შეიქმნა. სეზონის ბოლოს: „🧑‍🤝‍🧑 ლიგაში სულ N მოთამაშეა“
- `MakeClub` ბიუჯეტს `LeagueSettings.StartBudget`-იდან იღებს

## ✓ მზადაა, როცა

სეზონი ისევე თამაშდება, როგორც HW-14-ში; `3`, `15000`, `150000` კოდში მხოლოდ `LeagueSettings`-შია; `PointsForWin`-ს 2-ზე თუ შეცვლი, ცხრილი ერთი ხაზის შეცვლით იცვლება; სეზონის ბოლოს მოთამაშეების რაოდენობა 20-ია

## ⭐ ბონუსი

- მატჩის შემდეგ ორივე კლუბის შედეგი ქართულად: „✅ მოგება“, „🤝 ფრე“, „❌ წაგება“ — `static string ResultName(MatchResult result)`
- Program.cs `Main`-ის გარეშე: შიგთავსი რჩება, `MakeClub` და `PlayMatch` ფაილის ბოლოში

## 💡 მინიშნება

`MatchResult`-ის დადგენა — ჩვეულებრივი `if` / `else if` / `else`. static მთვლელი ისევეა, როგორც `Ride.Count`: `Player`-ის კონსტრუქტორში `Count++`. მემკვიდრეები (`Goalkeeper`, `Striker`…) `base(...)`-ს იძახებენ, ამიტომ მთვლელი მათთვისაც იზრდება — თავისით.

## ამოხსნა

```csharp LeagueSettings.cs · MatchResult.cs
internal enum MatchResult
{
    Win,
    Draw,
    Loss
}

internal static class LeagueSettings
{
    public static int PointsForWin = 3;
    public static int PointsForDraw = 1;
    public static int PrizeForWin = 15000;
    public static int PrizeForDraw = 5000;
    public static int StartBudget = 150000;

    public static int Points(MatchResult result)
    {
        return result switch
        {
            MatchResult.Win => PointsForWin,
            MatchResult.Draw => PointsForDraw,
            _ => 0
        };
    }

    public static int Prize(MatchResult result)
    {
        return result switch
        {
            MatchResult.Win => PrizeForWin,
            MatchResult.Draw => PrizeForDraw,
            _ => 0
        };
    }
}
```

```csharp Club.cs · AddResult !
public void AddResult(int scored, int conceded)
{
    GoalsFor += scored;
    GoalsAgainst += conceded;

    MatchResult result;
    if (scored > conceded) result = MatchResult.Win;
    else if (scored == conceded) result = MatchResult.Draw;
    else result = MatchResult.Loss;

    Points += LeagueSettings.Points(result);
    Budget += LeagueSettings.Prize(result);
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
ახლა ლიგის წესი („მოგება — 3 ქულა“) ერთ ადგილას წერია. რეალურ ლიგაში წესები იცვლება — მაგალითად, 1995 წლამდე მოგება 2 ქულა იყო. ჩვენთან ეს ერთი ხაზის ცვლილებაა.
```
