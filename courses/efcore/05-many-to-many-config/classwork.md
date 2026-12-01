# TodoApp: თეგები, შემმოწმებელი, კონფიგურაცია — აირჩიე დონე

ყველაფერი TodoApp-ში. მიგრაციის შემდეგ — DBeaver-ის დიაგრამა

## ნაბიჯები

- ⭐ **თეგით ფილტრი** — `GetByTagAsync(userId, tagName)`: დავალებები, რომლებსაც ეს თეგი აქვთ (`t.Tags.Any(...)`); მენიუში — პუნქტი „#თეგით“
- ⭐⭐ **შესამოწმებელი** — `GetToReviewAsync(reviewerId)`: შესრულებული დავალებები, სადაც **შენ** ხარ შემმოწმებელი, მფლობელის სახელით
- ⭐⭐⭐ **შენიშვნა** — `TodoItem.Notes` (`string?`, max 1000): ჯერ attribute-ით, მიგრაცია წაიკითხე, გააუქმე (`Remove-Migration`), მერე იგივე Fluent API-ით `TodoItemConfiguration`-ში. მიგრაციები ერთნაირია?

## ✓ მზადაა, როცა

⭐ → ლოგში `EXISTS (SELECT 1 FROM "TodoItemTags" …)`; ⭐⭐ → ლოგში JOIN `"ReviewerId"`-ით, არა `"UserId"`-ით; ⭐⭐⭐ → ორივე გზა ერთსა და იმავე `AddColumn`-ს წერს: `character varying(1000)`, NULL

## ⭐ ბონუსი

- `AssignmentConfiguration`-ში წაშალე `HasKey` და სცადე `Add-Migration` — რას ამბობს EF? (მინიშნება: entity-ს გასაღები სჭირდება)

## 💡 მინიშნება

„აქვს თუ არა სიაში“ — `Any`: `Where(t => t.Tags.Any(g => g.Name == tagName))`. მეორე კავშირით ფილტრი — უბრალოდ მისი FK: `t.ReviewerId == reviewerId`; მფლობელის სახელისთვის — `Include(t => t.User)`.
