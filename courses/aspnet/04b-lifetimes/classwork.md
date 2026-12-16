# LibraryApi — ვიზიტების მთვლელი

დავალება · LibraryApi · 🛠 პრაქტიკა 2 · ეტაპებად

## ნაბიჯები

- ⭐ `Services/VisitCounter.cs` — `int Count` და მეთოდი `Increment()` · Program.cs: `builder.Services.AddSingleton<VisitCounter>()`
- ⭐⭐ `StatsController` — constructor-ში ითხოვს `VisitCounter`-ს და `DataContext`-ს · `GET /api/stats` — ყოველ გამოძახებაზე `Increment()` და პასუხი: `{ visits, books }`
- ⭐⭐⭐ რეგისტრაცია შეცვალე `AddScoped`-ად და მერე `AddTransient`-ად — რას აჩვენებს `visits` ახლა? დააბრუნე Singleton-ზე

## ✓ მზადაა, როცა

Swagger-ში `GET /api/stats` ყოველ გამოძახებაზე `visits`-ს 1-ით ზრდის, ხოლო Scoped-ზე ყოველთვის 1-ს აჩვენებს — და შეგიძლია ახსნა, რატომ

## ⭐ ბონუსი

- `visits` აპის გადატვირთვის შემდეგ — რამდენია? რატომ? სად უნდა ინახებოდეს, რომ არ დაიკარგოს?

## 💡 მინიშნება

```csharp
public class VisitCounter
{
    public int Count { get; private set; }
    public void Increment() => Count++;
}
```

ინტერფეისი არ გვჭირდება — Container-ს კლასს პირდაპირ ვაცნობთ. StatsController ორივეს ითხოვს: Singleton მთვლელს და Scoped DataContext-ს — Container თითოეულს თავისი წესით აწვდის.
