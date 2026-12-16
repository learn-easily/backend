# LibraryApi → ბაზა + DI

დავალება · LibraryApi · ეტაპებად: ვინც ადრე მორჩება, შემდეგ ⭐-ზე გადადის

## ნაბიჯები

- ⭐ 4 პაკეტი · `DataContext` — `DbSet<Book> Books`, constructor `DbContextOptions<DataContext>`-ით · `appsettings.json` → `ConnectionStrings:Default` (`libraryapi`) · `AddDbContext`
- ⭐⭐ BooksController — DataContext-ს **constructor-ში** ითხოვს, `static` სია წაშალე · GetAll და Create EF Core-ით · `Add-Migration InitialCreate` → `Update-Database`
- ⭐⭐⭐ დანარჩენი endpoint-ები (GetById, Update, Delete) EF Core-ით

## ✓ მზადაა, როცა

Ctrl+Shift+F → `new DataContext` — 0 შედეგი, და დამატებული წიგნი გადატვირთვის შემდეგაც ჩანს

## ⭐ ბონუსი

- `GET /api/stats` — წიგნების რაოდენობა და საშუალო ფასი (StatsController, იგივე DataContext)

## 💡 რჩევა

ShopApi-ს გზა გაიარე, ოღონდ პირდაპირ საბოლოო ვარიანტით — `new`-ის გარეშე: ჯერ DataContext და connection string (ბაზა `libraryapi` — იგივე Docker-ის PostgreSQL), მერე `AddDbContext`, მერე BooksController-ის constructor, ბოლოს მიგრაცია. DTO-ები და BookMapper წინა ლექციიდან უცვლელი რჩება. ვინც ვერ მორჩება, სახლში დაასრულებს.
