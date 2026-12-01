# LeagueApp: ლიგა C#-იდან — აირჩიე დონე

ყველაფერი `Reports/LeagueReports.cs`-ში; ყოველ პასუხს შეადარე SQL-ის კურსის შედეგს

## ნაბიჯები

- ⭐ **მატჩები** — `MatchesAsync()`: თარიღი, მასპინძელი, ანგარიში, სტუმარი (SQL 05-ის „clubs ორჯერ“ — აქ `HomeClub` / `AwayClub`)
- ⭐⭐ **გოლის გარეშე** — მოთამაშეები, რომლებსაც გოლი არ გაუტანიათ, გვარით (SQL 05-ის `LEFT JOIN … IS NULL`)
- ⭐⭐⭐ **ბაზა იცვლება** — DBeaver-ში `clubs`-ს დაუმატე `nickname`, Dinamo-ს — „ლომები“; ხელახალი scaffold `-Force`-ით; `Models/Partials/Club.cs`-ში `DisplayName` („Dinamo Tbilisi „ლომები““) და გამოიყენე ცხრილში

## ✓ მზადაა, როცა

⭐ → 7 მატჩი, ბოლო „–:–“; ⭐⭐ → Beridze, Japaridze, Kiladze, Tsintsadze; ⭐⭐⭐ → `Club.cs`-ში `Nickname` გაჩნდა, `Player.FullName` და `Club.DisplayName` ადგილზეა, პროგრამა კომპილირდება

## ⭐ ბონუსი

- ტრანსფერი LeagueApp-იდან ტრანზაქციით (07!): scaffold-ში დაამატე `transfers` და ჩაწერე Chikovani-ს დაბრუნება Dila Gori-ში — ისტორია + `ClubId` ერთად

## 💡 მინიშნება

`!p.Goals.Any()` — SQL-ში `NOT EXISTS`. `-Force` გენერირებულ ფაილებს გადაწერს — ამიტომ **არასდროს** ცვლი `Models/Club.cs`-ს ხელით; შენი კოდი — მხოლოდ `partial`-ში, სხვა ფაილში.
