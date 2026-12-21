# LMS — read-only რეჟიმი და ლოგები

დავალება · ლექტორის LMS (ლექციის შემდეგ ატვირთული) · ეტაპებად: ვინც ადრე მორჩება, შემდეგ ⭐-ზე გადადის

## ნაბიჯები

- ⭐ **Read-only რეჟიმი** `MaintenanceMiddleware`-ში: `appsettings.json` → `"Maintenance": { "Enabled": false, "ReadOnly": false }`. როცა `ReadOnly` ჩართულია: `GET` გადის (`await _next`), `POST` / `PUT` / `PATCH` / `DELETE` → **503** + `Retry-After` და შეტყობინება „ახლა მხოლოდ დათვალიერებაა შესაძლებელი“. `Enabled` ისევ ყველაფერს კეტავს
- ⭐⭐ `CreateCourseHandler`-ში `ILogger<CreateCourseHandler>`: კურსი შეიქმნა → **Information** (`{CourseId}`, `{Title}`) · `Course.Create` ან დაკავებული სათაური → **Warning** (`{ErrorCode}`) · მხოლოდ message template, **არცერთი** `$"…"`
- ⭐⭐⭐ Maintenance-მა დაბლოკილი მოთხოვნა დალოგოს **Warning**-ით: `{Method} {Path}` და რეჟიმი (`Enabled` / `ReadOnly`)

## ✓ მზადაა, როცა

`ReadOnly: true` (გაჩერების გარეშე, შეინახე) → Scalar-ში `GET /api/courses` → 200, `POST /api/courses` → 503 · კონსოლში Timing-ის ხაზი `→ 503` · ახალი კურსი → `info` კურსის Id-ით · იგივე სათაური მეორედ → `warn` შეცდომის კოდით

## ⭐ ბონუსი

- `Retry-After`-ის წამები `appsettings.json`-დან: `Maintenance:RetryAfterSeconds` (არ წერია → 600)

## 💡 რჩევა

მეთოდის შემოწმებას string-ით ნუ წერთ — `HttpMethods.IsGet(context.Request.Method)` არსებობს. 503-ის შემდეგ `return` არ დაგავიწყდეთ: თორემ `_next` მაინც გამოიძახება. `ILogger` middleware-ის constructor-ში შეიძლება (Singleton-ია), handler-ში კი `DataContext`-ის გვერდით. ვინც ვერ მორჩება, სახლში დაასრულებს — საშინაო შენს პროექტში იგივე თემაა.
