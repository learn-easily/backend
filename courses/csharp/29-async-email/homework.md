# 📋 HW-29 · შენი პროექტი: async, მეილი და გარე API

იგივე, რაც დღეს Shop-ში. შენი სფეროს მეილი და API [„📋 საფინალო პროექტის“ გვერდზე](../materials/project.html#hw-29), HW-29-ში

## მოთხოვნები

- **`database.json` async-ით** — `LoadAsync` / `SaveAsync` (`File.ReadAllTextAsync` / `WriteAllTextAsync`), `Program.cs`-ში `await`
- **MailKit** — NuGet-ით; `Services/EmailService` ლექციიდან; შენი სფეროს მეილი (მაგ. დაჯავშნის / გატანის დადასტურება)
- **პარამეტრები კოდის გარეთ** — `email.json` (Host, Port, From, AppPassword), „Copy if newer“; Git-ის გამოყენებისას — `.gitignore`-ში. ფაილი არ არის → პროგრამა მუშაობს, მეილი უბრალოდ არ იგზავნება
- **გარე API `HttpClient`-ით** — შენი სფეროს API; ინტერნეტის გარეშე პროგრამა არ ვარდება (`HttpRequestException`)
- **`Task.WhenAll`** — ერთ ადგილას, სადაც ორი ოპერაცია ერთმანეთზე არ არის დამოკიდებული

## ✓ მზადაა, როცა

მეილი ნამდვილად მოდის შენს ფოსტაზე; კოდში არსად წერია პაროლი; ინტერნეტის გამორთვის შემდეგ პროგრამა იწყება და მუშაობს; არცერთი `.Result` და `async void`

## ⭐ ბონუსი

- საკლასოს მსგავსად: მეორე ვალუტა / მონაცემი API-დან ან განახლება მენიუდან

## 💡 მინიშნება

Gmail-ის app password: Google Account → Security → 2-Step Verification (ჩართული უნდა იყოს) → App passwords. სატესტოდ ცალკე Gmail ანგარიში შექმენი, პირადი არ გამოიყენო. API-ს ჯერ ბრაუზერში გახსენი — ნახე JSON-ის ფორმა, მერე record-ები მის მიხედვით დაწერე.

## ამოხსნა

ერთ-ერთი სფერო, **ბიბლიოთეკა**: დაბრუნების შეხსენება მეილით და წიგნის აღწერა Open Library-ის API-დან.

```csharp Library/Services/BookInfoService.cs !
internal record OpenLibraryResult(List<OpenLibraryDoc> Docs);
internal record OpenLibraryDoc(string Title, int? FirstPublishYear);

internal class BookInfoService
{
    private static HttpClient http = new HttpClient();
    private static JsonSerializerOptions options = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower };

    public async Task<int?> GetFirstYearAsync(string title)
    {
        try
        {
            string url = $"https://openlibrary.org/search.json?title={Uri.EscapeDataString(title)}&limit=1";
            OpenLibraryResult? result = JsonSerializer.Deserialize<OpenLibraryResult>(await http.GetStringAsync(url), options);
            return result?.Docs.FirstOrDefault()?.FirstPublishYear;
        }
        catch (HttpRequestException) { return null; }
    }
}
```

```csharp Library/Services/EmailService.cs · შეხსენება
public async Task SendReturnReminderAsync(User reader, Book book, DateTime dueDate)
{
    if (settings == null) return;

    MimeMessage message = new MimeMessage();
    message.From.Add(new MailboxAddress("ბიბლიოთეკა", settings.From));
    message.To.Add(new MailboxAddress(reader.Name, reader.Email));
    message.Subject = "📚 დაბრუნების შეხსენება";
    message.Body = new TextPart("plain") { Text = $"„{book.Title}“ დააბრუნე {dueDate:dd.MM.yyyy}-მდე." };

    using (SmtpClient smtp = new SmtpClient())
    {
        await smtp.ConnectAsync(settings.Host, settings.Port, SecureSocketOptions.StartTls);
        await smtp.AuthenticateAsync(settings.From, settings.AppPassword);
        await smtp.SendAsync(message);
        await smtp.DisconnectAsync(true);
    }
}
```
