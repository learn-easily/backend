# ⚽ ფეხბურთის კლუბი · მენეჯერის მენიუ — Guid და მენიუ

ახლა კლუბს შენ მართავ: მენიუთი ავარჯიშებ მოთამაშეებს და თამაშობ მატჩებს. ვაგრძელებთ HW-16-ის კლუბს

## მოთხოვნები

- **`Player.Id`** — `Guid`, `private set`, კონსტრუქტორში `Guid.NewGuid()`. `Player.Count` (HW-16) რჩება
- `Club.PrintSquad()` — ნომრიანი სია: `1  საბა 🧤 75 · ⚡ 100` (ნომერი `i + 1`)
- `Club.GetPlayer(int index)` — აბრუნებს მოთამაშეს მასივიდან; ნომერს მენიუ ამოწმებს (1–`Count`)
- **მენიუ** `while (true)` + `switch` (არჩევანი — `string`): `1 შემადგენლობა` · `2 ვარჯიში` (ნომრით არჩეული მოთამაშე → `Train()`) · `3 ამხანაგური მატჩი` (შენი კლუბი შემთხვევით კლუბთან — `MakeClub` + `PlayMatch`) · `0 გასვლა`. `Console.Clear()` და „Enter — მენიუში დაბრუნება“
- ვარჯიშის შემდეგ: „✅ საბა ივარჯიშა · id 3f2b8c1e-…“

## ✓ მზადაა, როცა

მენიუ ბრუნდება, სანამ `0`-ს არ აირჩევ; არასწორი პუნქტი → „ასეთი პუნქტი არ არის“; ნომერი `9` → „ასეთი მოთამაშე არ არის“ და პროგრამა არ ვარდება; ვარჯიშის შემდეგ შემადგენლობაში უნარი გაზრდილია, ენერგია შემცირებული; ორ მოთამაშეს სხვადასხვა id აქვს

## ⭐ ბონუსი

- 💸 `4 გაყიდვა` — `Club.Sell(int index)`: ბიუჯეტს ემატება მოთამაშის ფასი, მასივში ყველა მის შემდეგ მდგომი ერთი ადგილით მარცხნივ იწევს, `Count--`

## 💡 მინიშნება

ჩონჩხი ზუსტად Taxi-ს მენიუსნაირია: მოდელი → კლასი მეთოდებით → მენიუ, რომელიც მხოლოდ იძახებს. ნომრის შემოწმება — ჯერ `if (number < 1 || number > club.Count)`, მერე `club.GetPlayer(number - 1)`. მენიუს ხაზები `Main`-ში რჩება, თუ HW-16-ში top-level-ზე არ გადაიყვანე.

## ამოხსნა

```csharp Player.cs · Id
public Guid Id { get; private set; }

public Player(string name, int price)
{
    Count++;
    Id = Guid.NewGuid();
    // … Name, Price, Stamina — როგორც იყო
}
```

```csharp Club.cs · GetPlayer, PrintSquad !
public Player GetPlayer(int index)
{
    return squad[index];
}

public void PrintSquad()
{
    Console.WriteLine($"🏟️ {Name} · 💪 {Strength()} · {Budget} ₾");
    for (int i = 0; i < Count; i++)
    {
        Console.WriteLine($"{i + 1}  {squad[i]}");
    }
}
```

```csharp Program.cs · მენიუ
Club club = MakeClub("დინამო", 4);

while (true)
{
    Console.Clear();
    Console.WriteLine($"⚽ {club.Name} · ბიუჯეტი {club.Budget} ₾");
    Console.WriteLine("1  შემადგენლობა");
    Console.WriteLine("2  ვარჯიში");
    Console.WriteLine("3  ამხანაგური მატჩი");
    Console.WriteLine("0  გასვლა");
    Console.Write("\nარჩევანი: ");
    string choice = Console.ReadLine();

    if (choice == "0") break;

    switch (choice)
    {
        case "1":
            club.PrintSquad();
            break;
        case "2":
            club.PrintSquad();
            Console.Write($"ვინ ივარჯიშოს (1–{club.Count}): ");
            int number = int.Parse(Console.ReadLine());
            if (number < 1 || number > club.Count)
            {
                Console.WriteLine("❌ ასეთი მოთამაშე არ არის");
                break;
            }
            Player p = club.GetPlayer(number - 1);
            p.Train();
            Console.WriteLine($"✅ {p.Name} ივარჯიშა · id {p.Id}");
            break;
        case "3":
            PlayMatch(club, MakeClub("სტუმარი", Random.Shared.Next(1, 6)));
            break;
        default:
            Console.WriteLine("❌ ასეთი პუნქტი არ არის");
            break;
    }

    Console.Write("\nEnter — მენიუში დაბრუნება");
    Console.ReadLine();
}
```

```note
`break` `switch`-ის შიგნით მხოლოდ `switch`-იდან გადის — ციკლი გრძელდება. ამიტომ „ასეთი მოთამაშე არ არის“-ის შემდეგ მენიუ ისევ ჩნდება. ციკლიდან გასვლა — მხოლოდ `if (choice == "0") break;`, რომელიც `switch`-ის გარეთაა.
```
