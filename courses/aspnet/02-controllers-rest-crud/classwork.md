# BooksController — სრული CRUD

დავალება · ახალი პროექტი LibraryApi

## ნაბიჯები

- ახალი პროექტი **LibraryApi**: ☑ Use controllers, Swagger — 1 პაკეტი + 3 ხაზი
- `Models/Book.cs`: `Id` (`Guid`), `Title`, `Author`, `Year`, `Price` · სია — `Guid.NewGuid()`-ით
- `BooksController` · `static` სია 3 წიგნით
- 5 endpoint: GetAll, GetById, Create, Update, Delete — სწორი კოდებით: 200 · 201 · 204 · 404
- ყოველი endpoint დაწერისთანავე Swagger-ში გატესტეთ

## ✓ მზადაა, როცა

Swagger-ში Books ჯგუფი ჩანს და სრული სცენარი გადის: POST → GET → PUT → GET → DELETE → GET (404)

## 💡 რჩევა

ProductsController თქვენი ნიმუშია — მაგრამ ნუ გადააკოპირებთ: ყოველი endpoint თავიდან დაწერეთ და ხმამაღლა თქვით, რას აკეთებს ყოველი ხაზი. ჯერ ცდი თვითონ → გვერდით მჯდომს ჰკითხე → მერე ლექტორს. ვინც ვერ მორჩება, სახლში დაასრულებს — საშინაოში ორი ბონუსიც ემატება.
