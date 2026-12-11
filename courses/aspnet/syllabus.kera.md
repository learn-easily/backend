# ASP.NET Core Web API

**ტექნოლოგიები:** .NET 10, ASP.NET Core Web API (Controllers → Minimal API), EF Core 10, PostgreSQL (Docker-ში — SQL-ის კურსიდან ნაცნობი), Redis, Scalar / OpenAPI, Angular, Claude Code

**პროექტი:** 01–05 — ShopApi (კლასში) და LibraryApi (სტუდენტები). 06-დან — **KERA**, რესტორნის სისტემა (მენიუ, მაგიდები, ჯავშნები, შეკვეთები, ჩეკი, შეფასებები), რომელსაც ლექტორი კლასში აწყობს; სტუდენტი იმავე თემებს სახლში თავის არჩეულ სფეროში წერს. ბოლოს KERA-ს Angular-ის frontend ემატება და DevOps-ის კურსში სრული აპლიკაცია სერვერზე იშვება.

| დანიშნულება | Package |
| --- | --- |
| ბაზა | `Npgsql.EntityFrameworkCore.PostgreSQL`, `Microsoft.EntityFrameworkCore.Tools` |
| Mapping | `Riok.Mapperly` |
| API დოკუმენტაცია | `Microsoft.AspNetCore.OpenApi`, `Scalar.AspNetCore` |
| ვალიდაცია | `FluentValidation` |
| Mediator (pipeline behaviors) | `MediatR` 12.x — ბოლო უფასო (MIT) ვერსია |
| პაროლის hash | `Konscious.Security.Cryptography.Argon2` |
| JWT | `Microsoft.AspNetCore.Authentication.JwtBearer` |

---

{{SHARED}}

## DDD და KERA-ს დასაწყისი (4 ლექცია)

### 06. DDD: ბიზნესის ენიდან კოდამდე

რა არის Domain-Driven Design; როგორ ვესაუბრებით ბიზნესს; ubiquitous language; როგორ ვგეგმავთ პროექტს და როგორ აისახება ეს კოდში. მაგალითი — რესტორანი KERA: მფლობელთან საუბარი, რა სჭირდება დარბაზს, სამზარეულოს და სტუმარს.

📚 აუხსნის, რა არის DDD და რატომ იწყება პროექტი ბიზნესის გაგებით
📚 ისწავლის ბიზნესთან საუბარს და საერთო ენის (ubiquitous language) შექმნას
📚 დაინახავს, როგორ აისახება ბიზნესის ენა კოდში
🛠 KERA | კოდი ჯერ არა — KERA-ს ხედვა: რას აკეთებს სისტემა და ვისთვის
🛠 ლექსიკონი: მენიუ, კერძი, მაგიდა, ჯავშანი, შეკვეთა, ჩეკი, no-show…


### 07. KERA-ს აღმოჩენა: ენა, აქტორები, პროცესები, წესები

DDD KERA-ზე: ლექსიკონი, აქტორები, პროცესები (ჯავშნიდან ჩეკამდე), ბიზნესის წესები (R1–R8) → დომენის რუკა და backlog; სტუდენტი ირჩევს საკუთარ სფეროს საშინაოებისთვის.

📚 ჩამოწერს აქტორებს, პროცესებს და ბიზნესის წესებს
📚 გაარჩევს წესს სურვილისგან
📚 ააწყობს დომენის რუკას და backlog-ს story-ებით
🛠 KERA | აქტორები: მენეჯერი, მიმტანი, სტუმარი
🛠 წესები R1–R8: R1 კერძის სახელი და მაგიდის ნომერი უნიკალურია · R2 ერთ email-ზე ერთი ადამიანი · R3 ჯავშანი · R4 შეკვეთა · R5 ვის რისი შეცვლა შეუძლია · R6 no-show · R7 გაუქმება და შეფასება · R8 ჩეკი
🛠 backlog: story-ები პრიორიტეტით
🛠 სტუდენტი ირჩევს თავის სფეროს (ფიტნესი, ავტოსკოლა, კლინიკა…)


### 08. KERA: პროექტის აწყობა და პირველი feature

KERA-ს პროექტი; story №1 „მენეჯერი კერძს მენიუში ამატებს“ ნაცნობი გზით (Controller, DataContext, DTO, Mapper, async); R1 და R2; რა გვტკივა ამ მიდგომაში.

📚 გადააქცევს story-ს კოდად: სახელები ლექსიკონიდან, შემოწმებები წესებიდან
📚 დაინახავს, რა გვტკივა „ყველაფერი Controller-ში“ მიდგომაში
🛠 KERA | პროექტი `Kera.Api`, `DataContext`, PostgreSQL, მიგრაციები
🛠 `MenuItem` (Name, Description, Price 0.50–500 ₾) · `MenuController` — სრული CRUD · R1: კერძის სახელი უნიკალურია → 409
🛠 `Table` (Number, Seats 1–12) — CRUD · R1: მაგიდის ნომერი უნიკალურია → 409
🛠 `Guest` და `Waiter` (FirstName, LastName, Email) — CRUD · R2: Email უნიკალურია → 409


### 09. არქიტექტურა: Layers vs Vertical Slices

Layers და Vertical Slice Architecture; SRP და DIP; slice: Request · Handler · Endpoint; Controller-ები → Minimal API (`MapGroup`); Swagger → Scalar.

📚 შეადარებს Layers-ს და Vertical Slices-ს და იცის, რას აჯგუფებს თითოეული
📚 აუხსნის SRP-ს და DIP-ს ჩვენს კოდზე
📚 ააწყობს slice-ს: Request · Handler · Endpoint (Minimal API, `MapGroup`)
📚 გამოიყენებს Scalar-ს Swagger-ის ნაცვლად
🛠 KERA | `Features/Menu/…` — Create, GetAll, GetById, Update, Delete slice-ები
🛠 `MenuEndpoints`: handler-ების რეგისტრაცია + `MapGroup("/api/menu")`
🛠 Tables, Guests და Waiters — იგივე slice-ებზე
🛠 Controllers წაშლილია · `/scalar`


## დომენის მოდელი (2 ლექცია)

### 10. Rich Entity, Value Object და Result

**პრობლემა:** ფასის წესი (0.50–500 ₾) Create-შიც და Update-შიც მეორდება, Email ოთხ ადგილას სუფთავდება, `table.Seats = 0` კი კომპილირდება; სტატუსს (400 / 404 / 409) ყოველი handler ხელით ირჩევს. **თემები:** ანემიური vs rich entity (private set, private constructor, `Create` / `Update`); Result pattern (`Result`, `Result<T>`, `Error`: Code + Message) — მოსალოდნელი შეცდომა exception-ის გარეშე; რომელი წესი entity-ში და რომელი handler-ში (ბაზის საჭიროება: R1, R2); Value Object `Email` (`sealed record`, EF Core `HasConversion`); `ErrorType` (Validation, NotFound, Conflict) → სტატუსი ერთ ადგილას; `ResultExtensions`: `ToOk()`, `ToCreated(uri)`, `ToNoContent()` — handler-ი HTTP-ს აღარ იცნობს. **KERA:** MenuItem, Table, Guest, Waiter → rich · მაგიდას ემატება ზონა (დარბაზი, ტერასა, VIP) და მიმტანი.

📚 გაარჩევს ანემიურ და rich entity-ს; იცის, რატომ უნდა იცავდეს entity თავის წესებს
📚 გამოიყენებს Result pattern-ს: მოსალოდნელი შეცდომა exception-ის გარეშე
📚 გაარჩევს Entity-ს და Value Object-ს
📚 იცის, რომელი წესი ეკუთვნის entity-ს და რომელი handler-ს
📚 თარგმნის Result-ს HTTP პასუხად ერთ ადგილას (ErrorType → სტატუსი)
🛠 KERA | `Common/Result.cs` — `ErrorType`, `Error`, `Result`, `Result<T>`
🛠 `MenuItem.Create` / `Update` + `MenuErrors` — „0.50–500 ₾“ ერთ ადგილას
🛠 `Email` Value Object + `HasConversion` · Guest, Waiter → rich
🛠 `Table.Create` / `Update` — Seats 1–12, `Zone` (Hall, Terrace, Vip), `WaiterId`
🛠 `PUT /api/tables/{id}/waiter` — მენეჯერი მაგიდას მიმტანს ანიჭებს
🛠 `ResultExtensions` · ყველა handler → `Result`, endpoint → HTTP


### 11. Aggregate და Concurrency

**პრობლემა:** R3 მთელ მაგიდას ეხება: ახალი ჯავშანი სხვა ჯავშნებს არ უნდა ფარავდეს. handler-ში დაწერილ შემოწმებას სხვა slice გვერდს აუვლის, ორი ერთდროული მოთხოვნა კი ერთსა და იმავე მაგიდას 19:00-ზე ორ სტუმარს აძლევს. **თემები:** Aggregate და Aggregate Root (`Table` → `Reservation`), ცვლილება მხოლოდ root-ით, `DbSet` შვილზე არ არის; 400 vs 409; Cascade aggregate-ის შიგნით, Restrict გარეთ (ჯავშნიანი სტუმრის წაშლა → 409); დავიწყებული `Include` და Repository pattern DDD-ში — რას ხსნის, როდის ღირს (კოდში 17-ში); race condition (ცოცხალი ცდა); pessimistic vs optimistic; `rowversion` + `DbUpdateConcurrencyException` → 409. **KERA:** მაგიდის დაჯავშნა (R3).

📚 აუხსნის, რა არის Aggregate და Aggregate Root და რატომ იცვლება შვილი მხოლოდ root-ით
📚 გაარჩევს 400-ს და 409-ს
📚 დაინახავს race condition-ს და დაიცავს მისგან optimistic concurrency-ით
📚 იცის, რას ხსნის Repository და როდის ღირს მისი დაწერა
🛠 KERA | `Reservation` მაგიდის შიგნით (GuestId, StartsAt, PartySize, 2 საათი) · `table.Reserve(...)`
🛠 R3: სტუმრები ≤ ადგილები · ჯავშნები დროში არ ფარავს ერთმანეთს · მინიმუმ 1 საათით ადრე, მაქსიმუმ 30 დღით წინ
🛠 `POST /api/tables/{id}/reservations` → 409 (TooSmall, Overlap, TooLate, TooFar)
🛠 `RowVersion` მაგიდაზე · `DbUpdateConcurrencyException` → 409
🛠 Restrict სტუმარზე · ჯავშნიანი სტუმრის / მაგიდის წაშლა → 409


## პასუხები, შეცდომები და pipeline (2 ლექცია)

### 12. Middleware, Pipeline და Logging

**პრობლემა:** „საღამოს, როცა ყველა ჯავშნის, ნელა მუშაობს“ — რომელი endpoint? `Stopwatch` ყველა handler-ში 20 ასლია: რაც ყველა მოთხოვნას ეხება, handler-ის საქმე არ არის. **თემები:** მოთხოვნის გზა — middleware-ების ჯაჭვი და პასუხი უკან; `Program.cs`-ის `Use…` ხაზები middleware-ებია; `app.Use(…, next)`: წინ / შემდეგ; რიგი მნიშვნელოვანია; short-circuit (ტექნიკური სამუშაოები → 503); საკუთარი middleware class-ად (`RequestDelegate`, `InvokeAsync`, `UseMiddleware`); DI ხაფანგი: Scoped სერვისი `InvokeAsync`-ში, არა constructor-ში; `ILogger<T>`, დონეები, ფილტრი `appsettings`-ში; structured logging (message template vs interpolation, JSON console). **KERA:** მოთხოვნის დროის middleware · ლოგები დაჯავშნის handler-ში.

📚 აუხსნის, როგორ გადის მოთხოვნა ASP.NET Core-ში და რატომ არის რიგი მნიშვნელოვანი
📚 დაწერს საკუთარ middleware-ს და დაარეგისტრირებს
📚 გამოიყენებს `ILogger`-ს სწორი დონეებით და structured logging-ით
🛠 KERA | `RequestTimingMiddleware` — ყოველი მოთხოვნის ლოგი: მეთოდი, მისამართი, სტატუსი, დრო (ms)
🛠 „ტექნიკური სამუშაოები“ — middleware, რომელიც 503-ს აბრუნებს (კონფიგურაციით)
🛠 ლოგები `ReserveTable`-ში: დაჯავშნა → Information, დრო დაკავებულია → Warning
🛠 JSON console logging Development-ში


### 13. შეცდომები და პასუხები: ერთი ფორმა ყველგან

**პრობლემა:** ჩვენი შეცდომები `{ code, message }`-ია — საკუთარი, არასტანდარტული ფორმა; exception → stack trace, არარსებული მისამართი → ცარიელი 404 — frontend-ს ოთხი სხვადასხვა ფორმის გარჩევა უწევს. **თემები:** ProblemDetails (RFC 9457) — ერთი ფორმა ყველა შეცდომაზე, წყაროს მიუხედავად; `ToProblem()` → `Results.Problem(...)` — ერთი მეთოდის შეცვლა, ყველა endpoint ახალ ფორმაზე; `AddProblemDetails`, `IExceptionHandler` + `UseExceptionHandler` (500 დეტალების გარეშე production-ში, ლოგი), `UseStatusCodePages` (404/405); concurrency ერთ ადგილას. **KERA:** ყველა შეცდომა ProblemDetails-ით · try/catch handler-ებში აღარ არის.

📚 აუხსნის, რატომ უნდა ბრუნდებოდეს ყველა შეცდომა ერთ ფორმაში (ProblemDetails)
📚 იცის, რატომ ცვლის ერთი მეთოდი (`ToProblem`) მთელი API-ის შეცდომების ფორმას
📚 დაამუშავებს მოულოდნელ exception-ს ცენტრალურად
🛠 KERA | `ToProblem()` → `Results.Problem(...)`: `status`, `detail`, `code`, `traceId`
🛠 `GlobalExceptionHandler` (500 + ლოგი + traceId) · concurrency → 409 ერთ ადგილას
🛠 `AddProblemDetails` + `UseStatusCodePages` — 404/405 იგივე ფორმით


## უსაფრთხოება (2 ლექცია)

### 14. Authentication და Configuration

**პრობლემა:** API ყველასთვის ღიაა, story-ებს კი აქტორი ჰყავს („სტუმარი მაგიდას ჯავშნის“, „მენეჯერი კერძს ამატებს“); JWT-ს გასაღები და ვადა კოდში არ უნდა ეწეროს. **თემები:** `appsettings` და environment-ები; Options pattern (`JwtOptions`, `ValidateOnStart`); User Secrets; ანგარიშები — სტუმარი **თვითონ რეგისტრირდება**, მიმტანის ანგარიშს მენეჯერი ქმნის, პირველი მენეჯერი seed-ით; პაროლის hash Argon2id-ით (C#-ში PBKDF2 გამოვიყენეთ — რატომ არის Argon2id უფრო ძლიერი); login → JWT; JWT შემოწმება (`AddJwtBearer`), claims; `UseAuthentication` pipeline-ში; 401 ProblemDetails-ით. **KERA:** რეგისტრაცია, ანგარიშები სამ როლზე, login.

📚 გამოიყენებს Configuration-ს და Options pattern-ს; შეინახავს საიდუმლოს User Secrets-ში
📚 შეინახავს პაროლს უსაფრთხოდ (Argon2id)
📚 აუხსნის JWT-ს: როგორ იცემა, რა წერია შიგნით, როგორ მოწმდება
🛠 KERA | `Account` (Email, PasswordHash, Role) — მიბმული Guest-ზე / Waiter-ზე
🛠 პირველი მენეჯერი — seed სტარტზე (პაროლი User Secrets-იდან)
🛠 `POST /api/auth/register` — სტუმრის რეგისტრაცია (Guest + Account ერთად)
🛠 `POST /api/auth/login` → JWT · `GET /api/auth/me` · მენეჯერი ქმნის მიმტანის ანგარიშს
🛠 `JwtOptions` + `ValidateOnStart` · `AddJwtBearer` · 401 ProblemDetails-ით


### 15. Authorization

**პრობლემა:** შესულ მომხმარებელს ყველაფრის გაკეთება არ უნდა შეეძლოს: მენიუს და მაგიდებს მხოლოდ მენეჯერი მართავს, სტუმარი მხოლოდ თავის სახელზე ჯავშნის, მენიუ კი შესვლის გარეშეც უნდა ჩანდეს. **თემები:** როლები და policy-ები; `RequireAuthorization` ჯგუფებზე და endpoint-ებზე, `AllowAnonymous` საჯარო მენიუზე; მიმდინარე მომხმარებელი handler-ში (claims → `CurrentUser`) — GuestId body-დან კი არა, token-იდან; resource-based authorization — R5 („ჯავშანს აუქმებს მხოლოდ მისი მფლობელი“, „შეკვეთას ცვლის მხოლოდ ამ მაგიდის მიმტანი“) მოთხოვნით, რომელიც მომდევნო feature-ებში გამოიყენება; 403 ProblemDetails-ით. **KERA:** policy-ები ყველა არსებულ endpoint-ზე.

📚 გაარჩევს authentication-ს და authorization-ს
📚 დაწერს როლებს და policy-ებს და დაიცავს endpoint-ებს
📚 გამოიყენებს resource-based authorization-ს (ჯავშანი „ჩემია“ თუ არა)
🛠 KERA | policy-ები: `ManagerOnly`, `Staff` (მენეჯერი + მიმტანი), `GuestOnly`
🛠 მენიუ: წაკითხვა → ყველა (`AllowAnonymous`) · ცვლილება → მხოლოდ მენეჯერი · მაგიდები, მიმტანები → მხოლოდ მენეჯერი
🛠 `CurrentUser` — მიმდინარე მომხმარებელი claims-იდან handler-ში · ჯავშანი მხოლოდ საკუთარ სახელზე
🛠 R5: `DELETE /api/reservations/{id}` — მხოლოდ მფლობელი ან მენეჯერი · „მხოლოდ ამ მაგიდის მიმტანი“ — მზა შემოწმება შემდეგი feature-ებისთვის · 403 ProblemDetails-ით


## ვალიდაცია და MediatR (1 ლექცია)

### 16. ვალიდაცია და MediatR

**პრობლემა:** ვალიდაცია (ცარიელი ველები, ფორმატი, სიგრძე) entity-მდე უნდა მოხდეს და ყველა ველის შეცდომა ერთად უნდა დაბრუნდეს; validator-ის ხელით გამოძახება ყველა handler-ში მეორდება. **თემები:** FluentValidation (წესები, შეცდომები ველების მიხედვით → ValidationProblem); MediatR 12.x: `IRequest`, `IRequestHandler`, `ISender` — slice-ები MediatR-ზე; pipeline behavior: `ValidationBehavior` და `LoggingBehavior` ერთ ადგილას; middleware vs pipeline behavior: რომელი რისთვის. **KERA:** validator-ები ყველა Create/Update-ზე · ყველა slice MediatR-ზე.

📚 დაწერს ვალიდაციას FluentValidation-ით და დააბრუნებს ველების შეცდომებს
📚 აუხსნის, რა არის mediator და რას აძლევს VSA-ს
📚 გამოიყენებს pipeline behavior-ს და გაარჩევს მას middleware-ისგან
🛠 KERA | validator-ები: CreateMenuItem, UpdateMenuItem, CreateTable, ReserveTable, Register, Login…
🛠 ყველა slice MediatR-ზე: `IRequest<Result<T>>`, `IRequestHandler`, endpoint → `ISender`
🛠 `ValidationBehavior` — ვალიდაცია ყველა request-ზე ავტომატურად → ValidationProblem
🛠 `LoggingBehavior` — request-ის სახელი და დრო


## KERA-ს feature-ები (3 ლექცია)

### 17. კალათა და შეკვეთა + Claude Code

**პრობლემა:** სტუმარი მაგიდასთან ზის და შეკვეთა უნდა გააკეთოს: კალათაში კერძებს ამატებს, რაოდენობას ცვლის, მერე აგზავნის სამზარეულოში. შეკვეთა ახალი aggregate-ია, რომელსაც ბევრი handler ტვირთავს — ყველგან სწორი `Include` სჭირდება; feature-ები მეორდება ნაცნობი pattern-ით. **თემები:** `IOrderRepository` და `ITableRepository` ხელით (`GetAsync`, `Add`), Reserve მასზე; R4 (შეკვეთა მხოლოდ საკუთარ, დაწყებულ ჯავშანზე; „stop-list“-ის კერძი არ ემატება; იგივე კერძი → რაოდენობა იზრდება; გაგზავნილი შეკვეთა აღარ იცვლება); ფასი შეკვეთის მომენტში ინახება (snapshot) — მენიუს ფასი მერე რომ შეიცვალოს, ძველი შეკვეთა არ იცვლება; R5 პირველივე slice-იდან — სტატუსს (მზადდება → მიტანილია) ცვლის მხოლოდ ამ მაგიდის მიმტანი; Claude Code: `CLAUDE.md` (VSA, MediatR, Result, aggregate მხოლოდ Repository-ით, ყველა endpoint policy-ით), პირველი slice ხელით → დანარჩენს AI წერს → review; სია pagination-ით (Skip/Take, `PagedResponse`). **KERA:** კალათა, შეკვეთა, სტატუსები.

📚 დაწერს Repository-ს aggregate-ზე და დაინახავს, რატომ სჭირდება ახლა
📚 იმუშავებს Claude Code-თან: `CLAUDE.md`, დავალების მიცემა, AI-ის კოდის review
📚 დაწერს სიას pagination-ით
🛠 KERA | `IOrderRepository`, `ITableRepository` (GetAsync — ყოველთვის სრული aggregate, Add) · Reserve მასზე
🛠 `Order` → `OrderItem` (MenuItemId, Name და Price — snapshot, Quantity) · `MenuItem.IsAvailable` (stop-list)
🛠 `POST /api/orders` · `POST /api/orders/{id}/items` · `DELETE …/items/{itemId}` · `POST /api/orders/{id}/submit` — R4
🛠 `PUT /api/orders/{id}/status` — R5: მხოლოდ ამ მაგიდის მიმტანი · `GET /api/orders?status=` — pagination-ით
🛠 `CLAUDE.md` პროექტის წესებით · დანარჩენ slice-ებს Claude Code წერს → review


### 18. ფაილები, დრო, ჩეკი და შეფასება

**პრობლემა:** მენიუს კერძს ფოტო სჭირდება; ჯავშნის გაუქმების წესი დროზეა დამოკიდებული და `DateTime.UtcNow`-ით შეუმოწმებელია; ვიზიტი ჩეკით უნდა დაიხუროს, შეფასება კი მხოლოდ შემდგარ ვიზიტზე უნდა იყოს შესაძლებელი. **თემები:** ფაილის ატვირთვა (`IFormFile`, ზომა და ტიპი — მხოლოდ jpg/png/webp, შენახვა დისკზე) და გაცემა; `TimeProvider` (`DateTime.UtcNow`-ის ნაცვლად); R7 (გაუქმება ვიზიტამდე მინიმუმ 2 საათით ადრე, მენეჯერს ნებისმიერ დროს; შეფასება 1–5 — Value Object, ერთხელ, ვიზიტიდან 7 დღის განმავლობაში); R8 (ჩეკი: Σ ფასი × რაოდენობა + 10% მომსახურება; ჩეკის შემდეგ ვიზიტი „შემდგარია“). **KERA:** კერძის ფოტო, გაუქმება, ჩეკი, შეფასება (R5: მხოლოდ საკუთარ ვიზიტზე).

📚 ატვირთავს და გასცემს ფაილს უსაფრთხოდ (ზომა, ტიპი, შენახვის ადგილი)
📚 გამოიყენებს `TimeProvider`-ს, რომ დროზე დამოკიდებული წესი შემოწმებადი იყოს
📚 დაწერს მეორე Value Object-ს (შეფასება)
🛠 KERA | `POST /api/menu/{id}/photo` — მხოლოდ მენეჯერი · `GET /api/menu/{id}/photo`
🛠 R7: `DELETE /api/reservations/{id}` — 2 საათზე ნაკლები დარჩა → 409 (მენეჯერისთვის არა)
🛠 R8: `POST /api/orders/{id}/close` → ჩეკი (ჯამი, მომსახურება 10%, სულ) · ჯავშანი → Completed
🛠 `Rating` Value Object (1–5) · `POST /api/reservations/{id}/review` — მხოლოდ საკუთარ შემდგარ ვიზიტზე, ერთხელ


### 19. Background Jobs და no-show

**პრობლემა:** ზოგი საქმე მოთხოვნის გარეშე უნდა მოხდეს: სტუმარს ჯავშანი უნდა შეახსენო, 15 წუთით დაგვიანებული ჯავშანი უნდა გაუქმდეს და მაგიდა გათავისუფლდეს, მენეჯერს კი დღის ბოლოს შეჯამება სჭირდება. **თემები:** `BackgroundService` და `PeriodicTimer`; Scoped სერვისი background-ში (`IServiceScopeFactory`); შეტყობინებები ბაზაში და email-ით (MailKit C#-იდან ნაცნობია — აქ `SmtpOptions`-ით და ფონურად); R6 (15 წთ-ზე მეტი დაგვიანება = no-show, მაგიდა თავისუფლდება; მე-3 no-show-ზე სტუმარს ონლაინ ჯავშანი ებლოკება); დღის შეჯამება. **KERA:** შეტყობინებები (ბაზა + email), no-show, დღის რეპორტი.

📚 დაწერს ფონურ სამუშაოს `BackgroundService`-ით
📚 გამოიყენებს Scoped სერვისს (DataContext) background-ში `IServiceScopeFactory`-ით
📚 გააგზავნის email-ს SMTP-ით (MailKit)
🛠 KERA | `Notification` ბაზაში · `GET /api/notifications/me`
🛠 `ReminderService` (`PeriodicTimer`) — ვიზიტამდე 2 საათით ადრე შეხსენება email-ით
🛠 R6: `NoShowService` — 15 წთ-ზე მეტი დაგვიანება → NoShow, მაგიდა თავისუფალია · მე-3 no-show → `Guest.IsBlocked`, ჯავშანი → 409
🛠 დღის რეპორტი მენეჯერს: ჯავშნები, no-show-ები, ჩეკების ჯამი


## Production-ისთვის: დაცვა, სისწრაფე, გარე სერვისები (3 ლექცია)

### 20. Rate Limiting

**პრობლემა:** login-ზე წამში ასობით პაროლის ცდა (brute force); ერთ ანგარიშს შეუძლია ასობით ყალბი ჯავშანი გააკეთოს და რესტორანი „დაიკავოს“; საჯარო მენიუს ერთი კლიენტი მთელ სერვერს ტვირთავს. **თემები:** rate limiting-ის ოთხი ალგორითმი — fixed window, sliding window, token bucket, concurrency — და ცოცხალი შედარება ბევრი მოთხოვნით; partition მომხმარებლით და IP-ით (მენეჯერს და სტუმარს სხვადასხვა ლიმიტი, ანონიმურს — IP-ით); `RequireRateLimiting` / `DisableRateLimiting`; 429 ProblemDetails-ით + `Retry-After`; რატომ არ მუშაობს ჩაშენებული limiter რამდენიმე სერვერზე. **KERA:** login-ის და ჯავშნის დაცვა, ზოგადი ლიმიტი API-ზე.

📚 გაარჩევს rate limiting-ის ალგორითმებს და იცის, რომელი როდის
📚 დაიცავს endpoint-ებს ლიმიტით მომხმარებლის / IP-ის მიხედვით
📚 დააბრუნებს 429-ს სწორად (ProblemDetails, `Retry-After`)
🛠 KERA | `AddRateLimiter`: policy-ები `login` (IP-ით, მკაცრი), `reserve` (მომხმარებლით) და `api`
🛠 `POST /api/auth/login`, `POST /api/auth/register` → `RequireRateLimiting("login")`
🛠 `POST …/reservations` → `reserve` · საჯარო მენიუ → IP-ით · მენეჯერს უფრო მაღალი ლიმიტი
🛠 429 → ProblemDetails + `Retry-After` header

### 21. Caching და Redis

**პრობლემა:** მენიუს ყველა სტუმარი ხსნის (შესვლის გარეშეც), თუმცა ის დღეში ერთხელ თუ იცვლება — ბაზა ზედმეტად იტვირთება; მეხსიერებაში ქეში ორ სერვერზე ერთმანეთს არ ემთხვევა. **თემები:** რა ღირს ქეშად და რა არა (მენიუ — კი, მაგიდის თავისუფალი დრო — ფრთხილად); in-memory cache და მისი ზღვარი; Redis (Docker-ში) — distributed cache; `HybridCache`: L1 მეხსიერება + L2 Redis, stampede-ისგან დაცვა; ვადა და გასუფთავება ცვლილებისას (tags); ქეში და მონაცემის „სიძველე“: stop-list-ის კერძი ქეშიდან არ უნდა ჩანდეს. **KERA:** მენიუს და მაგიდების სიის ქეში.

📚 გადაწყვეტს, რა მონაცემი ღირს ქეშად და რამდენ ხანს
📚 გაარჩევს in-memory და distributed cache-ს და იცის, როდის სჭირდება Redis
📚 გამოიყენებს `HybridCache`-ს და გაასუფთავებს ქეშს ცვლილებისას
🛠 KERA | Redis Docker-ში · `AddStackExchangeRedisCache` + `AddHybridCache`
🛠 `GetMenu`, `GetTables` → `HybridCache.GetOrCreateAsync` (tag-ებით)
🛠 კერძის Create / Update / Delete / ფოტო / stop-list → `RemoveByTagAsync("menu")` — ქეში სუფთავდება
🛠 ლოგში ჩანს: პირველი მოთხოვნა ბაზიდან, შემდეგი ქეშიდან

### 22. HttpClient და Resilience

**პრობლემა:** სტუმარი ჯავშნის დღესასწაულზე, როცა რესტორანი დაკეტილია; ტურისტს მენიუს ფასი დოლარში ან ევროში უნდა; ორივე მონაცემი გარე API-დან მოდის (დღესასწაულები, ეროვნული ბანკის კურსები), და გარე სერვისი შეიძლება ნელი იყოს ან გაითიშოს. **თემები:** `HttpClient` C#-იდან ნაცნობია — აქ: რატომ არა `new HttpClient()` სერვერზე (socket exhaustion, DNS); `IHttpClientFactory` და typed client; BaseAddress Options-ით; `GetFromJsonAsync`, `CancellationToken`; გარე სერვისის შეცდომა → `Result`, ჩვენი API არ ვარდება; resilience: retry, timeout, circuit breaker (`AddStandardResilienceHandler`); პასუხის ქეში Redis-ში. **KERA:** დღესასწაულზე ჯავშანი არ მიიღება (ჩვენება) · ფასები USD/EUR-ში ეროვნული ბანკის კურსით (საკლასო).

📚 გამოიყენებს `IHttpClientFactory`-ს და typed client-ს
📚 დაამუშავებს გარე სერვისის შეცდომას ისე, რომ API არ დაეცეს
📚 დაამატებს retry-ს, timeout-ს და circuit breaker-ს
🛠 KERA | `HolidaysClient` (typed client) + `HolidaysOptions` (BaseAddress)
🛠 `AddStandardResilienceHandler` — retry, timeout, circuit breaker
🛠 დღესასწაულები წლის მიხედვით — `HybridCache`-ში (Redis) · `table.Reserve(...)` — ახალი წესი: დღესასწაულზე → 409
🛠 `NbgRatesClient` — ეროვნული ბანკის კურსები, დღეში ერთხელ ქეშში · `GET /api/menu?currency=USD`

## ტესტები (2 ლექცია)

### 23. Unit ტესტები

**პრობლემა:** ყოველი ცვლილების შემდეგ ყველა წესის ხელით შემოწმება Scalar-ში შეუძლებელია; Claude Code-ის კოდის review-ს მტკიცებულება სჭირდება. **თემები:** xUnit და Arrange-Act-Assert C#-იდან ნაცნობია — მოკლე გამეორება; რას ვტესტავთ API-ში; დომენის წესების ტესტი (Result-ის შემოწმება); `FakeTimeProvider` დროზე დამოკიდებული წესებისთვის; fake დამოკიდებულება (HolidaysClient); ტესტის სახელები და სტრუქტურა. **KERA:** ტესტ-პროექტი, დომენის წესების ტესტები.

📚 დაწერს unit ტესტებს დომენის წესებზე
📚 შეამოწმებს დროზე დამოკიდებულ წესს `FakeTimeProvider`-ით
📚 ჩაანაცვლებს გარე დამოკიდებულებას fake-ით
🛠 KERA | `Kera.Tests` პროექტი (xUnit)
🛠 `Email`, `MenuItem`, `Table.Reserve` (R3), `Order` (R4), `Rating`, გაუქმება (R7) — ტესტები
🛠 R8 (ჩეკი) — `[Theory]` რამდენიმე შემთხვევით

### 24. Integration ტესტები

**პრობლემა:** unit ტესტი ამოწმებს წესს, მაგრამ არა იმას, რომ endpoint, auth, ვალიდაცია, ბაზა და ProblemDetails ერთად მუშაობს. **თემები:** `WebApplicationFactory`; სატესტო ბაზა; JWT ტესტში; HTTP სცენარის ტესტი; რა ვტესტავთ integration-ით და რა unit-ით. **KERA:** სრული სცენარების ტესტები — **Backend დასრულებულია**.

📚 ააწყობს integration ტესტს `WebApplicationFactory`-ით და სატესტო ბაზით
📚 გაარჩევს, რა ტესტდება unit-ით და რა integration-ით
🛠 KERA | `KeraApiFactory` — სატესტო ბაზით და JWT-ით
🛠 სცენარი: დაჯავშნა → 201 · იგივე დრო → 409 · სხვისი ჯავშნის გაუქმება → 403
🛠 ვალიდაციის შეცდომა → 400 ProblemDetails `errors`-ით · login-ის ლიმიტი → 429
🛠 Backend დასრულებულია

## Angular Claude Code-ით (2 ლექცია)

### 25. Angular + Claude Code #1: როგორ ვმუშაობთ AI-სთან

**თემები:** როგორ ვგეგმავთ AI-სთან: `CLAUDE.md`, plan mode, OpenAPI დოკუმენტი როგორც კონტექსტი; CORS; Angular-ის სტრუქტურა; რეგისტრაცია, login, layout, JWT interceptor, ProblemDetails-ის ჩვენება; სტუმრის მხარე. სტუდენტები კოდს კითხულობენ, ლექტორი გეგმავს და review-ს აკეთებს.

🛠 KERA | CORS API-ში
🛠 Angular: სტრუქტურა, რეგისტრაცია, login, layout, JWT interceptor, ProblemDetails-ის ჩვენება
🛠 გვერდები: საჯარო მენიუ (ფოტოებით, ვალუტით), მაგიდის დაჯავშნა, ჩემი ჯავშნები

### 26. Angular + Claude Code #2

**თემები:** კალათა და შეკვეთა; პერსონალის მხარე: მაგიდების დაფა, შეკვეთების სტატუსები, მენიუს მართვა ფოტოს ატვირთვით, ჩეკი; შეფასებები და შეტყობინებები; ბოლო review და შესწორებები; სრული აპლიკაციის დემო. **Frontend დასრულებულია** — სრული აპლიკაცია DevOps-ის კურსში იშვება სერვერზე.

🛠 KERA | Angular: კალათა და შეკვეთა, მაგიდების დაფა, შეკვეთების სტატუსები, მენიუს მართვა, ჩეკი, შეფასებები, შეტყობინებები
🛠 ბოლო შესწორებები · სრული აპლიკაციის დემო · მზადაა DevOps-ში გასაშვებად
