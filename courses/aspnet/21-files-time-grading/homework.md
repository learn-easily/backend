# შენი სფერო: ფაილი, დრო და შეფასება

საშინაო · HW-18 · შენი სფერო

## მოთხოვნები

- შენს aggregate-ში ახალი შვილი **ვადით** (განაცხადი, შეკვეთა, ჯავშანი…) და მისი შვილი **ფაილით**
- `FileStorageOptions` (`RootPath`, `MaxSizeBytes`, `AllowedExtensions`) + `ValidateOnStart` · `App_Data/` — `.gitignore`-ში
- ატვირთვა: validator (ზომა, გაფართოება) · დისკზე — Guid სახელი · Content-Type — გაფართოებიდან · `DisableAntiforgery`
- „მხოლოდ საკუთარი“: Id token-იდან (`CurrentUser`)
- ჩამოტვირთვა: მხოლოდ API-ით · ვის შეუძლია — ცხრილი README-ში
- `TimeProvider` **ყველა** handler-ში, სადაც დროა · `CLAUDE.md`-ში — წესად
- ვადის წესი (R7-ის მსგავსი) + გადაწევა მხოლოდ „მენეჯერისგან“
- მეორე Value Object შენს სფეროში (ქულა, რეიტინგი, ფასი…) + EF conversion

## ✓ მზადაა, როცა

`.exe`, ცარიელი და ზედმეტად დიდი ფაილი → 400 · `../x.pdf` სახელით ატვირთული ფაილი დისკზე Guid-ად ინახება · სხვისი ფაილის ჩამოტვირთვა → 403 · `grep -r "DateTime.UtcNow" Features` — 0 · VO-ს არასწორი მნიშვნელობა → 400

## ⭐ ბონუსი

- **magic bytes:** გაფართოება `.pdf`-ია, მაგრამ შიგნით PDF-ია? ფაილის პირველი ბაიტები — `%PDF`

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): გაფართოება მხოლოდ სახელია — შიგთავსს პირველი ბაიტები ამოწმებს.

```csharp Common/Files/FileSignatures.cs !
public static class FileSignatures
{
    private static readonly Dictionary<string, byte[]> Signatures = new()
    {
        [".pdf"] = "%PDF"u8.ToArray(),
        [".zip"] = [0x50, 0x4B, 0x03, 0x04],   // PK..
        [".docx"] = [0x50, 0x4B, 0x03, 0x04]   // docx-იც zip-ია
    };

    public static async Task<bool> MatchesAsync(Stream content, string extension, CancellationToken cancellationToken)
    {
        if (!Signatures.TryGetValue(extension, out byte[]? signature))
            return false;

        byte[] header = new byte[signature.Length];
        int read = await content.ReadAtLeastAsync(header, header.Length, throwOnEndOfStream: false, cancellationToken);
        content.Position = 0;   // შენახვისთვის — თავიდან
        return read == header.Length && header.SequenceEqual(signature);
    }
}
```

```check
? სად უნდა გამოიძახო `MatchesAsync` — validator-ში თუ handler-ში?
= handler-ში, `SaveAsync`-მდე: ის Stream-ს კითხულობს (async, I/O), validator კი მხოლოდ ფორმას ამოწმებს (ზომა, სახელი). შედეგი — `FileErrors.ContentMismatch` → 400
? `content.Position = 0` ყოველთვის იმუშავებს?
= მხოლოდ, თუ Stream seekable-ია. `IFormFile.OpenReadStream()` ASP.NET-ში buffered-ია და seekable — აქ იმუშავებს. network stream-ზე (`CanSeek == false`) ჯერ ბუფერში უნდა გადაიწეროს
```
