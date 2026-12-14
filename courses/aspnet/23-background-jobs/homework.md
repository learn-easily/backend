# შენი სფერო: ფონური სამუშაო

საშინაო · HW-23 · შენი სფერო

## მოთხოვნები

- `BackgroundService` შენს სფეროში (ჯავშნის შეხსენება, გადაუხდელი შეკვეთის გაუქმება, ვადაგასულის მონიშვნა…) · `AddHostedService`
- `PeriodicTimer` + `TimeProvider`, `do … while` · `try/catch` ციკლში, `OperationCanceledException` — არა
- `IServiceScopeFactory` — ყოველ ციკლზე ახალი scope
- „ერთხელ“: ველი (`…SentAt`, `…ProcessedAt`), რომელიც მეორედ დამუშავებას არ უშვებს · წესი entity-ში
- email: `SmtpOptions` (`Validate` პირობით, `ValidateOnStart`), `IEmailSender`, MailKit · `Enabled: false` — ლოგში · პაროლი — User Secrets

## ✓ მზადაა, როცა

გადატვირთვისას ლოგში ჩანს დამუშავება · მეორე ციკლზე იგივე ჩანაწერი აღარ მუშავდება · job-ში ხელოვნური exception (`throw`) → ლოგში შეცდომა, API კი მუშაობს · `appsettings.json`-ში პაროლი არ არის

## ⭐ ბონუსი

- ციკლის ინტერვალი კონფიგურაციიდან (`Jobs:ReminderIntervalMinutes`)
- ნამდვილი Gmail: app password User Secrets-ში, `Smtp:Enabled: true` — წერილი შენს ფოსტაზე

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): შეხსენების წესი entity-ში — ტესტი (27) მას ზღვრებზე შეამოწმებს.

```csharp Domain/Assignments/Assignment.cs · ნაწილი !
public DateTime? ReminderSentAt { get; private set; }   // შეხსენება — ერთხელ

public static readonly TimeSpan ReminderBefore = TimeSpan.FromHours(24);

// შეხსენება: ჯერ არ გაგზავნილა, ვადა ჯერ არ გასულა, დედლაინამდე ≤ 24 საათი
public bool NeedsReminder(DateTime now) =>
    ReminderSentAt is null && !IsClosed(now) && Deadline - now <= ReminderBefore;

public void MarkReminderSent(DateTime now)
{
    ReminderSentAt = now;
}
```

```check
? job-ის `Where` `NeedsReminder`-ს რატომ არ იძახებს, თუ პირობა იგივეა?
= `NeedsReminder` C#-ის მეთოდია — EF მას SQL-ად ვერ თარგმნის · `Where`-ში იგივე პირობა SQL-ად წერია, რომ ბაზამ გაფილტროს და ყველა დავალება მეხსიერებაში არ წამოვიდეს
? დედლაინის გადაწევისას `ReminderSentAt` რატომ ნულდება?
= ძველი შეხსენება ძველ ვადაზე იყო · ახალი ვადის წინ სტუდენტს ახალი შეხსენება უნდა მიუვიდეს
```
