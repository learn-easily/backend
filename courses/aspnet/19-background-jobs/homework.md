# შენი სფერო: ფონური სამუშაოები

საშინაო · HW-19 · შენი სფერო

## მოთხოვნები

- `Notification` (`Key` — unique) + `Notifier` · `GET /api/notifications/me` (pagination, მხოლოდ საკუთარი) · `PUT …/{id}/read`
- **ორი** შეტყობინება შენს სფეროში: ერთი — მოქმედებიდან (handler-ში, იმავე `SaveChanges`-ით), მეორე — დროიდან (ფონურად)
- `BackgroundService` + `PeriodicTimer(interval, TimeProvider)` · `IServiceScopeFactory` · ციკლი `try/catch`-ში · ინტერვალი — `JobsOptions`
- `EmailSender` (MailKit) + `SmtpOptions` · app password — **მხოლოდ** User Secrets · `Enabled: false` — მხოლოდ ლოგი
- `EmailDispatcher` — გაუგზავნელი, retry (`MaxEmailAttempts`), `SaveChanges` თითოეულის შემდეგ
- R8-ის მსგავსი „შედეგის“ წესი შენს aggregate-ში + endpoint მის სანახავად

## ✓ მზადაა, როცა

ინტერვალი 1 წუთზე → შეტყობინება ჩნდება და **მეორედ არ** ჩნდება · `Smtp:Enabled = true` → წერილი მოდის · Host-ს არასწორს თუ დაწერ, API **არ** ვარდება — ლოგშია შეცდომა და `EmailAttempts` იზრდება · `git grep` app password-ს ვერ პოულობს

## ⭐ ბონუსი

- „ობოლი“ ფაილების გასუფთავება (18): `App_Data`-ში ფაილი, რომელიც ბაზაში არცერთ `Submission`-ს არ ეკუთვნის და 1 საათზე ძველია → წაშალე

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): ფაილი იშლება მხოლოდ, თუ **ძველია** — ახლახან ატვირთულს ბაზაში ჯერ ვერ ვიპოვით (SaveChanges ჯერ არ მომხდარა).

```csharp Common/Files/OrphanFileCleaner.cs · RunOnceAsync !
private async Task RunOnceAsync(CancellationToken cancellationToken)
{
    using IServiceScope scope = _scopes.CreateScope();
    DataContext db = scope.ServiceProvider.GetRequiredService<DataContext>();
    DateTime threshold = _time.GetUtcNow().UtcDateTime.AddHours(-1);

    HashSet<string> known = (await db.Groups
        .SelectMany(g => g.Assignments).SelectMany(a => a.Submissions).Select(s => s.StoredFileName)
        .ToListAsync(cancellationToken)).ToHashSet();

    foreach (string path in Directory.EnumerateFiles(_root))
    {
        string name = Path.GetFileName(path);
        if (!known.Contains(name) && File.GetCreationTimeUtc(path) < threshold)
        {
            File.Delete(path);
            _logger.LogInformation("ობოლი ფაილი წაიშალა: {File}", name);
        }
    }
}
```

```check
? რატომ „1 საათზე ძველი“ და არა უბრალოდ „ბაზაში არ არის“?
= ატვირთვისას ფაილი ჯერ დისკზე იწერება, მერე — SaveChanges. ამ წამებში ფაილი ბაზაში ჯერ არ არის. ზღვრის გარეშე cleaner მას წაშლიდა და ახლად ჩაბარებული ნამუშევარი დაიკარგებოდა
? ყველა StoredFileName-ის მეხსიერებაში ჩატვირთვა — პრობლემა ხომ არ არის?
= LMS-ის მასშტაბზე (ათასობით ფაილი) — არა: სტრიქონების HashSet რამდენიმე MB-ია. მილიონებზე გვერდებად (Skip / Take ან სახელების ნაწილებად) უნდა შემოწმდეს
```
