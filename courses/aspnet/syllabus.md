# ASP.NET Core Web API

**ტექნოლოგიები:** .NET 10, ASP.NET Core Web API (Controllers → Minimal API), EF Core 10, PostgreSQL (Docker-ში — SQL-ის კურსიდან ნაცნობი), Scalar / OpenAPI, Angular, Claude Code

**პროექტი:** 01–05 — ShopApi (კლასში) და LibraryApi (სტუდენტები). 06-დან — **LMS** (კურსები, მომხმარებლები, ჯგუფები, ჩარიცხვა, დავალებები, ნამუშევრები, ქულები), რომელსაც ლექტორი კლასში აწყობს; სტუდენტი იმავე თემებს სახლში თავის არჩეულ სფეროში წერს. ბოლოს LMS-ს Angular-ის frontend ემატება და DevOps-ის კურსში სრული აპლიკაცია სერვერზე იშვება.

| დანიშნულება | Package |
| --- | --- |
| ბაზა | `Npgsql.EntityFrameworkCore.PostgreSQL`, `Microsoft.EntityFrameworkCore.Tools` |
| Mapping | `Riok.Mapperly` |
| API დოკუმენტაცია | `Microsoft.AspNetCore.OpenApi`, `Scalar.AspNetCore` |
| ვალიდაცია | `FluentValidation` |
| პაროლის hash | `Konscious.Security.Cryptography.Argon2` |
| JWT | `Microsoft.AspNetCore.Authentication.JwtBearer` |
| Email | `MailKit` |

**LMS-ის დომენი** (`Domain/`, საქაღალდე aggregate-ზე):

| საქაღალდე | რა არის შიგნით |
| --- | --- |
| `Domain/Common/Result` | `Error.cs` (`Error`, `ErrorType`) · `Result.cs` (`Result`, `Result<T>`) |
| `Extensions` | `ResultExtensions` — Result → HTTP (`Domain`-ის გარეთ) |
| `Domain/Users` | `User`, `Role` (Manager · Lecturer · Student), `Email` (Value Object), `UserErrors` |
| `Domain/Courses` | `Course`, `CourseErrors` |
| `Domain/Groups` | `Group`, `Enrollment`, `GroupErrors` |
| `Domain/Assignments` | `Assignment`, `AssignmentErrors` |
| `Domain/Submissions` | `Submission`, `Score` (Value Object), `SubmissionErrors` |

**წესები:** R1 კურსის სახელი უნიკალურია, 1–52 კვირა · R2 ერთ email-ზე ერთი მომხმარებელი · R3 ჯგუფში ≤ 20 ადგილი, სტუდენტი ერთხელ, ჩარიცხვა მხოლოდ დაწყებამდე · R4 დავალებას აძლევს და აფასებს მხოლოდ ჯგუფის ლექტორი · R5 ნამუშევარს აბარებს მხოლოდ ჩარიცხული სტუდენტი, დედლაინამდე · R6 ქულა 1–12.

---

## API-ის საფუძვლები (7 ლექცია)

### 01. Backend და API — როგორ მუშაობს საიტი

თეორიული ლექცია, გუნდური რაუნდებით და ინტერაქტიული სლაიდებით. რა არის Backend და რატომ არსებობს; Frontend-ის და Backend-ის საქმე; API და Endpoint; ერთი კლიკის მოგზაურობა — Request → Backend → ბაზა → Response; JSON და სტატუს კოდები.

📚 აუხსნის, რატომ ვერ იარსებებს მაღაზია Backend-ის გარეშე და რა არის Frontend-ის, რა — Backend-ის საქმე
📚 გაარჩევს API-ს და Endpoint-ს
📚 რიგზე აალაგებს ერთი კლიკის მოგზაურობას და წაიკითხავს JSON-ს და სტატუს კოდებს


### 01b. REST და პირველი Web API

REST — რესურსი მისამართში, მოქმედება მეთოდით; 5 მეთოდი და წარმატების კოდები; PUT vs PATCH (გუნდური რაუნდი: „ააწყვე REST მისამართი“); რატომ ASP.NET Core Web API; პირველი პროექტი Visual Studio-ში და პირველი endpoint.

📚 დაწერს სწორ მეთოდს, მისამართს და კოდს ნებისმიერ მოქმედებაზე
📚 შექმნის ASP.NET Core Web API პროექტს Visual Studio-ში და გაუშვებს
🛠 ProductsApi | პროექტი `ProductsApi` (ASP.NET Core Web API)
🛠 `GET /api/products` — პროდუქტების სია მეხსიერებიდან (`Guid` id)
🛠 `.http` ფაილით და ბრაუზერით შემოწმება


### 02. Controller, CRUD და Swagger

API-ის აწყობის ორი გზა და მათი შედარება; Controller-ის ანატომია და routing; `IActionResult` და სწორი სტატუს კოდები; Swagger; პროდუქტების სრული CRUD `Guid` id-ით.

📚 გაარჩევს Minimal API-ს და Controller-ს და იცის, რომელი როდის
📚 დაწერს სრულ CRUD-ს REST-ის წესებით და სწორი სტატუს კოდებით (`Guid` id)
📚 გამოიყენებს `IActionResult`-ს (Ok, NotFound, CreatedAtAction, NoContent)
📚 შეამოწმებს API-ს Swagger-ში
🛠 ShopApi | `ProductsController`
🛠 `GET /api/products` · `GET /api/products/{id}` · `GET /api/products/cheap`
🛠 `POST` · `PUT /{id}` · `DELETE /{id}` — პროდუქტების სრული CRUD (სია მეხსიერებაში)


### 03. DTO და Mapping

რატომ არ ვაბრუნებთ entity-ს პირდაპირ; Request და Response DTO-ები; ხელით დაწერილი Mapper; mapping-ის package.

📚 აუხსნის, რატომ არ ვაბრუნებთ entity-ს პირდაპირ (შიდა ველები, ზედმეტი მონაცემი)
📚 დაწერს Request და Response DTO-ებს
📚 დაწერს Mapper-ს ხელით და იცის Mapperly-ის გამოყენება
🛠 ShopApi | `CreateProductRequest`, `UpdateProductRequest`, `ProductResponse`
🛠 `ProductMapper` — `ToResponse`, `ToEntity`
🛠 ყველა endpoint DTO-ებზე


### 04. ბაზა API-ში: Dependency Injection და DbContext

API-ს ნამდვილ ბაზას ვუერთებთ (EF Core — კურსიდან ნაცნობი, ახლა DI-ით); რატომ არა `new DataContext()`; IoC და DI Container; `AddDbContext` და connection string `appsettings.json`-ში; DataContext Controller-ში constructor-ით.

📚 აუხსნის, ვინ ქმნის ობიექტებს და რატომ: IoC და DI Container
📚 მიუერთებს API-ს ნამდვილ ბაზას EF Core-ით
🛠 ShopApi | `DataContext` + `DbSet<Product>` · რეგისტრაცია `Program.cs`-ში
🛠 მიგრაცია და PostgreSQL ბაზა (Docker)
🛠 `ProductsController` სტატიკური სიის ნაცვლად `DataContext`-ით


### 04b. Lifetimes: Singleton, Scoped, Transient

მსუბუქი ლექცია ორი პრაქტიკით: ექსპერიმენტები — რამდენი DataContext იქმნება სამივე lifetime-ზე; Lifetime-ის არჩევა რეალურ სიტუაციებში (გუნდური რაუნდი); არასწორი lifetime — რას ხედავს მომხმარებელი; საკუთარი კლასის რეგისტრაცია `AddSingleton<T>()`-ით.

📚 გაარჩევს Singleton, Scoped და Transient lifetime-ებს და აუხსნის, რატომ არის DataContext Scoped
📚 დაარეგისტრირებს საკუთარ კლასს სწორი lifetime-ით
🛠 ShopApi | მთვლელი DataContext-ში — Scoped · Transient · Singleton ექსპერიმენტი
🛠 `VisitCounter` (Singleton) · `GET /api/stats`


### 05. Async / Await API-ში

async/await-ის საფუძვლები C#-იდან ნაცნობია — აქ: რატომ „იჭედება“ სერვერი სინქრონულ კოდზე, როცა ერთდროულად ბევრი მოთხოვნაა; Thread pool; async/await EF Core-ის მეთოდებით (`ToListAsync`, `SaveChangesAsync`); async endpoint-ები.

📚 აუხსნის, რატომ „იჭედება“ სერვერი სინქრონულ კოდზე (thread pool)
📚 დაწერს async endpoint-ებს EF Core-ის async მეთოდებით
🛠 ShopApi | ყველა action async: `ToListAsync`, `FindAsync`, `SaveChangesAsync`


## DDD და LMS-ის დასაწყისი (4 ლექცია)

### 06. DDD: ბიზნესის ენიდან კოდამდე

რა არის Domain-Driven Design; როგორ ვესაუბრებით ბიზნესს; ubiquitous language; როგორ ვგეგმავთ პროექტს და როგორ აისახება ეს კოდში.

📚 აუხსნის, რა არის DDD და რატომ იწყება პროექტი ბიზნესის გაგებით
📚 ისწავლის ბიზნესთან საუბარს და საერთო ენის (ubiquitous language) შექმნას
📚 დაინახავს, როგორ აისახება ბიზნესის ენა კოდში
🛠 LMS | კოდი ჯერ არა — LMS-ის ხედვა: რას აკეთებს სისტემა და ვისთვის
🛠 ლექსიკონი: კურსი, ჯგუფი, ჩარიცხვა, დავალება, ნამუშევარი, ქულა…


### 07. LMS-ის აღმოჩენა: ენა, აქტორები, პროცესები, წესები

DDD LMS-ზე: ლექსიკონი, აქტორები, პროცესები მოვლენებად, ბიზნესის წესები (R1–R6) → დომენის რუკა და backlog; სტუდენტი ირჩევს საკუთარ სფეროს საშინაოებისთვის.

📚 ჩამოწერს აქტორებს, პროცესებს და ბიზნესის წესებს
📚 გაარჩევს წესს სურვილისგან
📚 ააწყობს დომენის რუკას და backlog-ს story-ებით
🛠 LMS | აქტორები: მენეჯერი, ლექტორი, სტუდენტი (კოდში ერთი `User` როლით)
🛠 წესები R1–R6
🛠 backlog: 9 story რიგით
🛠 სტუდენტი ირჩევს თავის სფეროს (ფიტნესი, ავტოსკოლა, კლინიკა…)


### 08. LMS: პროექტის აწყობა და პირველი feature

LMS-ის პროექტი; story №1 „მენეჯერი ქმნის კურსს“ ნაცნობი გზით (Controller, DataContext, DTO, async); R1; Mapper LMS-ში აღარ გვაქვს (პასუხი — `new …Response`, სია — `Select`); რა გვტკივა ამ მიდგომაში.

📚 გადააქცევს story-ს კოდად: სახელები ლექსიკონიდან, შემოწმებები წესებიდან
📚 დაინახავს, რა გვტკივა „ყველაფერი Controller-ში“ მიდგომაში
🛠 LMS | პროექტი `Lms.Api`, `DataContext`, PostgreSQL, მიგრაციები
🛠 `Course` (Title, Description, DurationWeeks 1–52) · `CoursesController` — სრული CRUD
🛠 R1: კურსის სახელი უნიკალურია → 409


### 09. არქიტექტურა: Layers vs Vertical Slices

Layers და Vertical Slice Architecture; SRP და DIP; slice: Request · Handler · Endpoint; Controller-ები → Minimal API (`MapGroup`); Swagger → Scalar.

📚 შეადარებს Layers-ს და Vertical Slices-ს და იცის, რას აჯგუფებს თითოეული
📚 აუხსნის SRP-ს და DIP-ს ჩვენს კოდზე
📚 ააწყობს slice-ს: Request · Handler · Endpoint (Minimal API, `MapGroup`)
📚 გამოიყენებს Scalar-ს Swagger-ის ნაცვლად
🛠 LMS | `Features/Courses/…` — Create, GetAll, GetById, Update, Delete slice-ები
🛠 `CourseEndpoints`: handler-ების რეგისტრაცია + `MapGroup("/api/courses")`
🛠 Controllers წაშლილია · `/scalar`


## დომენის მოდელი (4 ლექცია)

### 10. Rich Entity და Result

**პრობლემა:** „1–52 კვირა“ Create-შიც და Update-შიც მეორდება, `course.DurationWeeks = -5` კი კომპილირდება და ინახება. **თემები:** `Domain/` საქაღალდე; ანემიური vs rich entity (private set, private constructor, `Create` / `Update`); Result pattern (`Result`, `Result<T>`, `Error`) — მოსალოდნელი შეცდომა exception-ის გარეშე; რომელი წესი entity-ში და რომელი handler-ში (ბაზის საჭიროება: R1). **LMS:** Course → rich · Course-ის handler-ები Result-ს ამოწმებენ.

📚 გაარჩევს ანემიურ და rich entity-ს; იცის, რატომ უნდა იცავდეს entity თავის წესებს
📚 გამოიყენებს Result pattern-ს: მოსალოდნელი შეცდომა exception-ის გარეშე
📚 იცის, რომელი წესი ეკუთვნის entity-ს და რომელი handler-ს
🛠 LMS | `Domain/Common/Result/` — `Error.cs`, `Result.cs` (`Result`, `Result<T>`)
🛠 `Domain/Courses`: `Course.Create` / `Update` + `CourseErrors` — „1–52 კვირა“ ერთ ადგილას
🛠 Course-ის handler-ები: entity-ს შეცდომა → 400 · R1 → 409 · არ არსებობს → 404


### 11. Value Object და Result → HTTP

**პრობლემა:** სისტემას მომხმარებლები სჭირდება (მენეჯერი, ლექტორი, სტუდენტი); email ნებისმიერი სტრიქონია; სტატუსს (400 / 404 / 409) ყოველი handler ხელით ირჩევს, 404 კი ცარიელია. **თემები:** `ErrorType` (Validation, NotFound, Conflict) → სტატუსი ერთ ადგილას; `ResultExtensions`: `ToOk()`, `ToCreated(uri)`, `ToNoContent()`, `ToProblem()` — handler-ი HTTP-ს აღარ იცნობს; Entity vs Value Object; `Email` (`sealed record`, EF Core `HasConversion`); `User` როლით (`Role` enum); R2 handler-ში → 409. **LMS:** მომხმარებლები.

📚 თარგმნის Result-ს HTTP პასუხად ერთ ადგილას (ErrorType → სტატუსი)
📚 გაარჩევს Entity-ს და Value Object-ს
📚 დაწერს Value Object-ს და შეინახავს მას EF Core-ით
🛠 LMS | `ErrorType` · `Extensions/ResultExtensions.cs` · Course-ის endpoint-ები ერთ ხაზზე · 404 body-ით
🛠 `Domain/Users`: `User` (FirstName, LastName, Email, Role) · `Role` · `Email` + `HasConversion` · `UserErrors`
🛠 `POST /api/users` (R2 → 409) · `GET /api/users` · `GET /api/users/{id}`


### 12. Aggregate: ჯგუფი და ჩარიცხვა

**პრობლემა:** ჩასარიცხად ჯგუფი გვჭირდება, ჯგუფს კი კურსი და ლექტორი; R3 მთელ ჯგუფს ეხება — handler-ში დაწერილ შემოწმებას სხვა slice გვერდს აუვლის. **თემები:** `Group` — rich entity თავიდანვე, კურსს და ლექტორს Id-ით იცნობს; ლექტორი = `User` როლით Lecturer (როლის შემოწმება handler-ში); Aggregate და Aggregate Root (`Group` → `Enrollment`), ცვლილება მხოლოდ root-ით, `DbSet` შვილზე არ არის; ჩატვირთვა `Include`-ით; Cascade aggregate-ის შიგნით, Restrict გარეთ. **LMS:** ჯგუფები და ჩარიცხვა (R3).

📚 აუხსნის, რა არის Aggregate და Aggregate Root და რატომ იცვლება შვილი მხოლოდ root-ით
📚 იცის, რომელი შემოწმება ეკუთვნის aggregate-ს და რომელი handler-ს
📚 დაიცავს aggregate-ის საზღვარს ბაზაში (Cascade / Restrict)
🛠 LMS | `Domain/Groups`: `Group` (CourseId, LecturerId, Name, StartDate, Capacity ≤ 20) · `GroupErrors`
🛠 `POST /api/groups` (კურსი არ არის → 404 · ლექტორი არ არის ან როლი სხვაა → 400) · `GET /api/groups/{id}`
🛠 `Enrollment` ჯგუფის შიგნით · `group.Enroll(...)` — R3: ადგილი, ერთხელ, დაწყებამდე
🛠 `POST /api/groups/{id}/enrollments` → 409 (Full, AlreadyEnrolled, AlreadyStarted)
🛠 Restrict: ჯგუფიანი კურსის წაშლა → 409


### 13. Concurrency

**პრობლემა:** ორი მენეჯერი ერთდროულად რიცხავს სტუდენტს 20-ადგილიან ჯგუფში ბოლო ადგილზე — ორივე წარმატებულია და ჯგუფში 21 სტუდენტია. **თემები:** race condition (ცოცხალი ცდა); pessimistic vs optimistic; ვერსია (`xmin`) + `DbUpdateConcurrencyException` → 409; unique index ბოლო დაცვად; რატომ ავიწყდება `Include` და რას ხსნის Repository (კოდში 20-ში). **LMS:** ჩარიცხვა ერთდროულ მოთხოვნებზე.

📚 დაინახავს race condition-ს და დაიცავს მისგან optimistic concurrency-ით
📚 გაარჩევს pessimistic და optimistic მიდგომებს
📚 იცის, რას ხსნის Repository და როდის ღირს მისი დაწერა
🛠 LMS | `Group`-ის ვერსია (`xmin`) · `DbUpdateConcurrencyException` → 409
🛠 unique index (GroupId, StudentId)


## პასუხები, შეცდომები და pipeline (2 ლექცია)

### 14. Middleware, Pipeline და Logging

**პრობლემა:** „ხანდახან ნელა მუშაობს“ — რომელი endpoint? `Stopwatch` ყველა handler-ში ასლია: რაც ყველა მოთხოვნას ეხება, handler-ის საქმე არ არის. **თემები:** მოთხოვნის გზა — middleware-ების ჯაჭვი და პასუხი უკან; `Program.cs`-ის `Use…` ხაზები middleware-ებია; `app.Use(…, next)`: წინ / შემდეგ; რიგი; short-circuit (ტექნიკური სამუშაოები → 503); საკუთარი middleware class-ად (`RequestDelegate`, `InvokeAsync`, `UseMiddleware`); Scoped სერვისი `InvokeAsync`-ში; `ILogger<T>`, დონეები, ფილტრი `appsettings`-ში; structured logging. **LMS:** მოთხოვნის დროის middleware · ლოგები ჩარიცხვაში.

📚 აუხსნის, როგორ გადის მოთხოვნა ASP.NET Core-ში და რატომ არის რიგი მნიშვნელოვანი
📚 დაწერს საკუთარ middleware-ს და დაარეგისტრირებს
📚 გამოიყენებს `ILogger`-ს სწორი დონეებით და structured logging-ით
🛠 LMS | `RequestTimingMiddleware` — მეთოდი, მისამართი, სტატუსი, დრო (ms)
🛠 „ტექნიკური სამუშაოები“ — middleware, რომელიც 503-ს აბრუნებს (კონფიგურაციით)
🛠 ლოგები `EnrollStudent`-ში: ჩარიცხვა → Information, ჯგუფი სავსეა → Warning


### 15. შეცდომები და პასუხები: ერთი ფორმა ყველგან

**პრობლემა:** ჩვენი შეცდომები `{ code, message }`-ია — საკუთარი ფორმა; exception → stack trace, არარსებული მისამართი → ცარიელი 404. **თემები:** ProblemDetails (RFC 9457); `ToProblem()` → `Results.Problem(...)` — ერთი მეთოდის შეცვლა, ყველა endpoint ახალ ფორმაზე; `AddProblemDetails`, `IExceptionHandler` + `UseExceptionHandler` (500 დეტალების გარეშე, ლოგი), `UseStatusCodePages` (404/405); concurrency ერთ ადგილას. **LMS:** ყველა შეცდომა ProblemDetails-ით.

📚 აუხსნის, რატომ უნდა ბრუნდებოდეს ყველა შეცდომა ერთ ფორმაში (ProblemDetails)
📚 დაამუშავებს მოულოდნელ exception-ს ცენტრალურად
🛠 LMS | `ToProblem()` → `Results.Problem(...)`: `status`, `detail`, `code`, `traceId`
🛠 `GlobalExceptionHandler` (500 + ლოგი + traceId) · concurrency → 409 ერთ ადგილას
🛠 `AddProblemDetails` + `UseStatusCodePages`


## უსაფრთხოება (3 ლექცია)

### 16. Configuration და პაროლები

**პრობლემა:** მომხმარებლები გვყავს, მაგრამ შესვლა არ შეუძლიათ: პაროლი არ აქვთ; საიდუმლოები (პაროლი, გასაღები) კოდში არ უნდა ეწეროს. **თემები:** `appsettings` და environment-ები; Options pattern (`ValidateOnStart`); User Secrets; პაროლის hash Argon2id-ით (salt, რატომ არა SHA256); `User`-ს ემატება `PasswordHash`; მომხმარებელს მენეჯერი ქმნის (თვითრეგისტრაცია არ არის); პირველი მენეჯერი — seed სტარტზე. **LMS:** პაროლები და მენეჯერის seed.

📚 გამოიყენებს Configuration-ს და Options pattern-ს; შეინახავს საიდუმლოს User Secrets-ში
📚 შეინახავს პაროლს უსაფრთხოდ (Argon2id) და აუხსნის, რატომ არ ინახება პაროლი ღიად
🛠 LMS | `User.PasswordHash` · `PasswordHasher` (Argon2id) · `POST /api/users` პაროლით
🛠 `SeedOptions` + `ValidateOnStart` · პირველი მენეჯერი სტარტზე (პაროლი User Secrets-იდან)


### 17. Authentication: JWT

**პრობლემა:** API ყველასთვის ღიაა, story-ებს კი აქტორი ჰყავს („მენეჯერი ქმნის კურსს“) — სერვერმა უნდა იცოდეს, ვინ აგზავნის მოთხოვნას. **თემები:** session vs token; JWT: header, payload (claims), signature; login → JWT; `JwtOptions`; JWT შემოწმება (`AddJwtBearer`); `UseAuthentication` pipeline-ში; `/me`; 401. **LMS:** login და მიმდინარე მომხმარებელი.

📚 აუხსნის JWT-ს: როგორ იცემა, რა წერია შიგნით, როგორ მოწმდება
📚 დაწერს login-ს და დაიცავს endpoint-ს ავთენტიფიკაციით
🛠 LMS | `POST /api/auth/login` → JWT · `GET /api/auth/me`
🛠 `JwtOptions` · `TokenService` · `AddJwtBearer` · 401


### 18. Authorization

**პრობლემა:** შესულ მომხმარებელს ყველაფრის გაკეთება არ უნდა შეეძლოს: კურსს, მომხმარებელს, ჯგუფს და ჩარიცხვას მხოლოდ მენეჯერი აკეთებს. **თემები:** როლები და policy-ები; `RequireAuthorization` ჯგუფებზე და endpoint-ებზე; მიმდინარე მომხმარებელი handler-ში (claims → `CurrentUser`); resource-based authorization — R4 („მხოლოდ ჯგუფის ლექტორი“); 403. **LMS:** policy-ები ყველა არსებულ endpoint-ზე.

📚 გაარჩევს authentication-ს და authorization-ს
📚 დაწერს როლებს და policy-ებს და დაიცავს endpoint-ებს
📚 გამოიყენებს resource-based authorization-ს (ჯგუფი „ჩემია“ თუ არა)
🛠 LMS | policy-ები: `ManagerOnly`, `LecturerOnly`, `StudentOnly`
🛠 კურსები, მომხმარებლები, ჯგუფები, ჩარიცხვა → მხოლოდ მენეჯერი · წაკითხვა → ყველა შესული
🛠 `CurrentUser` · R4: „მხოლოდ ამ ჯგუფის ლექტორი“ — მზა შემოწმება შემდეგი feature-ებისთვის · 403


## ვალიდაცია (1 ლექცია)

### 19. ვალიდაცია: FluentValidation

**პრობლემა:** entity პირველივე შეცდომაზე ჩერდება — ფორმას სამი არასწორი ველი აქვს, კლიენტი კი ერთს იგებს; ფორმატის შემოწმება (ცარიელი, სიგრძე) entity-მდე უნდა მოხდეს. **თემები:** რომელი შემოწმება სად: request-ის ფორმა (ვალიდაცია) vs ბიზნესის წესი (entity) vs ბაზის წესი (handler); FluentValidation (წესები, ველების შეცდომები → ValidationProblem); validator-ის ხელით გამოძახება → endpoint filter (`ValidationFilter<T>`) — ერთხელ დაწერილი, ყველა endpoint-ზე. **LMS:** validator-ები ყველა Create/Update-ზე.

📚 დაწერს ვალიდაციას FluentValidation-ით და დააბრუნებს ველების შეცდომებს ერთად
📚 გაარჩევს ვალიდაციას, ბიზნესის წესს და ბაზის წესს
📚 გამოიყენებს endpoint filter-ს და გაარჩევს მას middleware-ისგან
🛠 LMS | validator-ები: CreateCourse, UpdateCourse, CreateUser, CreateGroup, Enroll, Login
🛠 `ValidationFilter<T>` · `.AddEndpointFilter<ValidationFilter<T>>()` → 400 ValidationProblem


## LMS-ის feature-ები (4 ლექცია)

### 20. დავალებები, Repository და Claude Code

**პრობლემა:** ჯგუფის aggregate-ს ბევრი handler ტვირთავს და ყველგან სწორი `Include` სჭირდება; ახალი feature-ები უკვე ნაცნობი pattern-ით მეორდება. **თემები:** `IGroupRepository` ხელით (`GetAsync` — ყოველთვის სრული aggregate, `Add`); `Assignment` (GroupId, Title, Deadline); R4 პირველივე slice-იდან — დავალებას მხოლოდ ჯგუფის ლექტორი ქმნის; სია pagination-ით (`PagedResponse`); Claude Code: `CLAUDE.md` (VSA, Result, aggregate მხოლოდ Repository-ით, policy ყველა endpoint-ზე), პირველი slice ხელით → დანარჩენს AI წერს → review. **LMS:** დავალებები.

📚 დაწერს Repository-ს aggregate-ზე და დაინახავს, რატომ სჭირდება ახლა
📚 დაწერს სიას pagination-ით
📚 იმუშავებს Claude Code-თან: `CLAUDE.md`, დავალების მიცემა, AI-ის კოდის review
🛠 LMS | `IGroupRepository` · Enroll და GetGroupById მასზე
🛠 `Domain/Assignments`: `Assignment` · `POST /api/groups/{id}/assignments` (R4)
🛠 `GET /api/groups/{id}/assignments` — pagination-ით · `GET /api/assignments/{id}`
🛠 `CLAUDE.md` · Update/Delete და სტუდენტის „ჩემი დავალებები“ — Claude Code → review


### 21. ფაილის ატვირთვა: ნამუშევარი

**პრობლემა:** სტუდენტი ნამუშევარს ფაილად აბარებს — JSON-ით ფაილს ვერ გამოვგზავნით, ბაზაში კი ფაილის ადგილი არ არის. **თემები:** `multipart/form-data`, `IFormFile`; ზომისა და ტიპის შემოწმება; შენახვა დისკზე (სახელი Guid-ით, არა მომხმარებლის); ბაზაში — მხოლოდ მეტამონაცემები; ჩამოტვირთვა (`Results.File`); R5 — აბარებს მხოლოდ ჩარიცხული სტუდენტი, მხოლოდ საკუთარს; ხელახლა ჩაბარება. **LMS:** ნამუშევრის ატვირთვა და ჩამოტვირთვა.

📚 მიიღებს ფაილს API-ში და შეამოწმებს მის ზომას და ტიპს
📚 შეინახავს ფაილს უსაფრთხოდ და დააბრუნებს მას ჩამოსატვირთად
🛠 LMS | `Domain/Submissions`: `Submission` (AssignmentId, StudentId, FileName, StoredName, SubmittedAt) · `IFileStorage`
🛠 `POST /api/assignments/{id}/submissions` (`IFormFile`, ≤ 10 MB, pdf/zip/docx) · R5: მხოლოდ ჩარიცხული
🛠 `GET /api/submissions/{id}/file` — ავტორი, ჯგუფის ლექტორი, მენეჯერი · ლექტორს — დავალების ნამუშევრების სია


### 22. დრო და შეფასება

**პრობლემა:** დედლაინის წესი დროზეა დამოკიდებული: `DateTime.UtcNow`-ით მისი შემოწმება ხელით შეუძლებელია; ქულა ნებისმიერი `int`-ია. **თემები:** `TimeProvider` (`DateTime.UtcNow`-ის ნაცვლად) და რატომ; UTC და დროის ზონები; R5 — დედლაინის შემდეგ ნამუშევარი არ მიიღება; `Score` — Value Object 1–12 (R6); შეფასება — R4 (მხოლოდ ჯგუფის ლექტორი); სტუდენტი ხედავს თავის ქულებს. **LMS:** დედლაინი და შეფასება.

📚 გამოიყენებს `TimeProvider`-ს და აუხსნის, რატომ არის დრო დამოკიდებულება
📚 დაწერს Value Object-ს რიცხვზე (`Score`)
🛠 LMS | `TimeProvider` DI-ში · `Assignment.IsClosed(now)` · R5: დედლაინის შემდეგ → 409 · შეფასებულს ვეღარ ჩაანაცვლებ
🛠 `Score` (1–12) · `PUT /api/submissions/{id}/score` — R4 · `GET /api/me/submissions`


### 23. Background Jobs და Email

**პრობლემა:** ზოგი საქმე მოთხოვნის გარეშე უნდა მოხდეს: სტუდენტმა დედლაინამდე 24 საათით ადრე შეხსენება უნდა მიიღოს. **თემები:** `BackgroundService` და `PeriodicTimer`; Scoped სერვისი background-ში (`IServiceScopeFactory`); email MailKit-ით (C#-იდან ნაცნობია) `SmtpOptions`-ით; ერთი შეხსენება — ერთხელ (`ReminderSentAt`); შეცდომა background-ში API-ს არ აგდებს. **LMS:** დედლაინის შეხსენება email-ით.

📚 დაწერს background job-ს `BackgroundService`-ით
📚 გამოიყენებს Scoped სერვისს background-ში და გააგზავნის email-ს
🛠 LMS | `DeadlineReminderJob` (`PeriodicTimer`) · `IEmailSender` + `SmtpEmailSender` (MailKit, `SmtpOptions`)
🛠 შეხსენება ერთხელ: `Assignment.ReminderSentAt`


## Production-ისთვის: დაცვა, სისწრაფე, გარე სერვისები (3 ლექცია)

### 24. Rate Limiting

**პრობლემა:** login-ზე წამში ასობით პაროლის ცდა (brute force); ერთ კლიენტს შეუძლია მთელი სერვერი დატვირთოს. **თემები:** rate limiting-ის ოთხი ალგორითმი — fixed window, sliding window, token bucket, concurrency — და ცოცხალი შედარება; partition მომხმარებლით და IP-ით; `RequireRateLimiting` / `DisableRateLimiting`; 429 ProblemDetails-ით + `Retry-After`; რატომ არ მუშაობს ჩაშენებული limiter რამდენიმე სერვერზე. **LMS:** login-ის დაცვა, ზოგადი ლიმიტი API-ზე.

📚 გაარჩევს rate limiting-ის ალგორითმებს და აირჩევს შესაფერისს
📚 დაიცავს endpoint-ებს ლიმიტით და დააბრუნებს 429-ს სწორად
🛠 LMS | login — IP-ით · ზოგადი ლიმიტი — მომხმარებლით · 429 + `Retry-After`


### 25. Caching და Redis

**პრობლემა:** კურსების სია და ჯგუფის დეტალები წამში ბევრჯერ იკითხება, თუმცა იშვიათად იცვლება; მეხსიერებაში ქეში ორ სერვერზე ერთმანეთს არ ემთხვევა. **თემები:** რა ღირს ქეშად და რა არა; in-memory cache და მისი ზღვარი; Redis (Docker-ში); `HybridCache`: L1 + L2, stampede-ისგან დაცვა; ვადა და გასუფთავება ცვლილებისას (tags). **LMS:** კურსების სიის და ჯგუფის დეტალების ქეში.

📚 გადაწყვეტს, რა ღირს ქეშად და როდის უნდა გასუფთავდეს
📚 გამოიყენებს `HybridCache`-ს Redis-ით
🛠 LMS | Redis Docker-ში · `HybridCache` · კურსების სია და ჯგუფის დეტალები · tags-ით გასუფთავება


### 26. HttpClient და Resilience

**პრობლემა:** ლექტორი დედლაინს დღესასწაულზე ნიშნავს; დღესასწაულების სია გარე API-დან მოდის, გარე სერვისი კი შეიძლება ნელი იყოს ან გაითიშოს. **თემები:** რატომ არა `new HttpClient()` სერვერზე; `IHttpClientFactory` და typed client; BaseAddress Options-ით; `GetFromJsonAsync`, `CancellationToken`; გარე სერვისის შეცდომა → ჩვენი API არ ვარდება (fail open); resilience: retry, timeout, circuit breaker (`AddStandardResilienceHandler`); პასუხის ქეში. **LMS:** დედლაინი დღესასწაულზე არ ინიშნება.

📚 დაწერს typed HttpClient-ს და დაამუშავებს გარე სერვისის შეცდომას
📚 დაამატებს resilience-ს (retry, timeout, circuit breaker)
🛠 LMS | `HolidaysClient` · `AddStandardResilienceHandler` · დედლაინი დღესასწაულზე → 400


## ტესტები (2 ლექცია)

### 27. Unit ტესტები

**პრობლემა:** ყოველი ცვლილების შემდეგ ყველა წესის ხელით შემოწმება შეუძლებელია; Claude Code-ის კოდის review-ს მტკიცებულება სჭირდება. **თემები:** xUnit და Arrange-Act-Assert (C#-იდან ნაცნობია); რას ვტესტავთ API-ში; დომენის წესების ტესტი (Result-ის შემოწმება); `FakeTimeProvider`; fake დამოკიდებულება (HolidaysClient); ტესტის სახელები. **LMS:** დომენის წესების ტესტები.

📚 დაწერს unit ტესტებს დომენის წესებზე
📚 დატესტავს დროზე დამოკიდებულ წესს `FakeTimeProvider`-ით
🛠 LMS | `Lms.Tests` · `Email`, `Course` (R1), `Group.Enroll` (R3), `Score` (R6), დედლაინი (R5), დღესასწაული, შეხსენება · `HolidaysClient` — fake handler


### 28. Integration ტესტები

**პრობლემა:** unit ტესტი ამოწმებს წესს, მაგრამ არა იმას, რომ endpoint, auth, ვალიდაცია, ბაზა და ProblemDetails ერთად მუშაობს. **თემები:** `WebApplicationFactory`; სატესტო ბაზა (Testcontainers); რას ვცვლით ტესტში (დრო, Redis, გარე API, job); JWT ტესტში; HTTP სცენარის ტესტი; რა ვტესტავთ integration-ით და რა unit-ით. **LMS:** სრული სცენარების ტესტები — **Backend დასრულებულია**.

📚 დაწერს integration ტესტს `WebApplicationFactory`-ით
📚 გაარჩევს, რა ტესტდება unit-ით და რა integration-ით
🛠 LMS | ჩარიცხვა → 409 ბოლო ადგილზე · სხვისი ჯგუფი → 403 · ვალიდაცია → 400 · დედლაინი `Time.Advance`-ით · login → 429


## Angular Claude Code-ით (2 ლექცია)

### 29. Angular + Claude Code #1: როგორ ვმუშაობთ AI-სთან

**თემები:** როგორ ვგეგმავთ AI-სთან: `CLAUDE.md`, plan mode, OpenAPI დოკუმენტი როგორც კონტექსტი; CORS; plan mode-ში ნაპოვნი API-ის ნაკლი (`GET /api/groups`, ჯგუფის სტუდენტები); Angular-ის სტრუქტურა; login, layout, JWT interceptor, ProblemDetails-ის ჩვენება; კურსები, ჯგუფები, ჩარიცხვა. სტუდენტები კოდს კითხულობენ, ლექტორი გეგმავს და review-ს აკეთებს.


### 30. Angular + Claude Code #2

**თემები:** ჩანართები (child routes); დავალებები და დრო (UTC ↔ ადგილობრივი); ნამუშევრის ატვირთვა (FormData + პროგრესი) და ჩამოტვირთვა (Blob); შეფასება (`linkedSignal`); ბოლო review და შესწორებები; სრული აპლიკაციის დემო. **Frontend დასრულებულია** — სრული აპლიკაცია DevOps-ის კურსში იშვება სერვერზე.
