# შენი სფერო: სრული აპლიკაცია — და Frontend-ის ჩაბარება

საშინაო · HW-30 · შენი სფერო · **Full-stack-ის საბოლოო ნამუშევარი**

## მოთხოვნები

- API: frontend-ს რაც აკლია (plan mode-ში იპოვე) — ახალი ველი პასუხში ან წაკითხვის endpoint, წვდომის შემოწმებით (შენი R4)
- ჩანართები / child route-ები შენი მთავარი რესურსისთვის · `paramsInheritanceStrategy: 'always'`
- თარიღი-დრო: გაგზავნა UTC-ში (`toISOString()`), ჩვენება ადგილობრივში (`DatePipe`)
- რედაქტირებადი სია სერვერის მონაცემიდან (შენი „შეფასების“ ვერსია) — `linkedSignal`
- ფაილი: ატვირთვა (`FormData` + პროგრესი + კლიენტის შემოწმება) · ჩამოტვირთვა (Blob, სახელი `Content-Disposition`-იდან)
- ერთ ეკრანზე ორი resource → `computed`
- API-ის წესის დარღვევა (ვადა, ზღვარი, „უკვე…“) UI-ში ProblemDetails-ით ჩანს
- `REVIEW.md`: საბოლოო review-ის სია (როლები, შეცდომები, ჩატვირთვა, დრო, build) — თითო პუნქტზე შედეგი

## ✓ მზადაა, როცა

`npx ng build` და `dotnet test` — მწვანე · ყველა როლით მთავარი სცენარი ბოლომდე გადის · სხვისი რესურსი API-ში → 403 · ატვირთული ფაილი სხვა როლით ჩამოიტვირთება სწორი სახელით

**ჩაბარება:** ორი repo-ს ბმული (API + frontend) + README (როგორ გავუშვა, როლები, სატესტო მომხმარებლები — **პაროლების გარეშე**) + 7-წუთიანი დემო ყველა როლით

## ⭐ ბონუსი

- „ჩემი ქულები“ — სტუდენტის საშუალო ქულა `computed`-ით, ცალკე ბარათად
- `GET /api/me/submissions` — პოლინგი 60 წამში, მხოლოდ ხილულ tab-ზე (`document.visibilityState`)

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): API — LMS / 30, frontend — LMS / 30 (`lms-web/…` ფაილები). ბონუსი — საშუალო ქულა იმავე resource-იდან:

```typescript features/my/my-assignments.page.ts · საშუალო
// მხოლოდ შეფასებული ნამუშევრები · null — ჯერ არაფერია შეფასებული
protected readonly average = computed(() => {
  const scores = this.submissions.value()
    .map(s => s.score)
    .filter((score): score is number => score !== null);
  return scores.length === 0 ? null : scores.reduce((a, b) => a + b, 0) / scores.length;
});
```

```check
? საშუალოს რატომ ვითვლით `computed`-ით და არა ცალკე API-ით?
= მონაცემი უკვე ეკრანზეა (`submissions`) — დამატებითი მოთხოვნა ზედმეტია · `computed` თავისით განახლდება `reload()`-ის შემდეგ · თუ საშუალო ოფიციალური შედეგია (ტრანსკრიპტი), მაშინ — API-ში, წესით
? `filter`-ში `(score): score is number` რისთვისაა?
= type guard: TypeScript-ს ეუბნება, რომ ფილტრის შემდეგ მასივში მხოლოდ `number`-ია (არა `number | null`) · ამის გარეშე `reduce`-ში `a + b` კომპილაციას ვერ გაივლის
```
