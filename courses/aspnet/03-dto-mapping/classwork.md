# LibraryApi — DTO და Mapping

დავალება · LibraryApi · ეტაპებად: ვინც ადრე მორჩება, შემდეგ ⭐-ზე გადადის

## ნაბიჯები

- ⭐ `Book`-ს დაამატეთ `PurchasePrice` და `CreatedAt` · `Dtos/`: **CreateBookRequest**, **UpdateBookRequest**, **BookResponse** (PurchasePrice-ის გარეშე)
- ⭐⭐ BooksController — მხოლოდ DTO-ები შემოდის და გადის, mapping ჯერ პირდაპირ Controller-ში (`new BookResponse(...)`)
- ⭐⭐⭐ mapping ერთ ადგილას: `Mappers/BookMapper` — `ToResponse`, `ToEntity`, `UpdateFrom`

## ✓ მზადაა, როცა

Swagger-ში POST-ის მაგალითს `id` და `createdAt` არ აქვს, GET-ის პასუხში `purchasePrice` არ ჩანს

## ⭐ ბონუსი

- Mapperly: BookMapper გადაწერეთ partial-ად — Controller **არ** უნდა შეიცვალოს (სახლშიც შეგიძლიათ)

## 💡 რჩევა

რიგი მნიშვნელოვანია: ჯერ DTO-ები, მერე Controller, მერე Mapper — ყოველი ეტაპი Swagger-ში გატესტეთ. ShopApi ნიმუშია — გადაწერა კი არა, ყოველი ხაზის გაგებაა მიზანი. ვინც ვერ მორჩება, სახლში დაასრულებს — საშინაო იგივე პროექტს აგრძელებს.
