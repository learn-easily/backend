# შენი სფერო: სრული აპლიკაცია — და Frontend-ის ჩაბარება

საშინაო · HW-26 · შენი სფერო · **Full-stack-ის საბოლოო ნამუშევარი**

## მოთხოვნები

- API: frontend-ს რაც აკლია, ის **წაკითხვის** endpoint-ები (plan mode-ში იპოვე) — წვდომის შემოწმებით (შენი R5)
- ჩანართები / child route-ები შენი მთავარი რესურსისთვის
- თარიღი-დრო: გაგზავნა UTC-ში, ჩვენება ადგილობრივში
- რედაქტირებადი სია (შენი „დასწრების“ ვერსია) — `linkedSignal`, ერთი `PUT`
- ფაილი: ატვირთვა (`FormData` + პროგრესი + კლიენტის შემოწმება) · ჩამოტვირთვა (Blob, სახელი `Content-Disposition`-იდან)
- შეფასება / სტატუსის ცვლილება შენს სფეროში — API-ის წესის დარღვევა ProblemDetails-ით ჩანს
- შეტყობინებები ან სხვა „ცოცხალი“ მონაცემი — polling-ით
- `REVIEW.md`: საბოლოო review-ის სია (როლები, შეცდომები, ჩატვირთვა, დრო, build) — თითო პუნქტზე შედეგი

## ✓ მზადაა, როცა

`npx ng build` და `dotnet test` — მწვანე · ყველა როლით მთავარი სცენარი ბოლომდე გადის · სხვისი რესურსი API-ში → 403 · ატვირთული ფაილი სხვა როლით ჩამოიტვირთება სწორი სახელით

**ჩაბარება:** ორი repo-ს ბმული (API + frontend) + README (როგორ გავუშვა, როლები, სატესტო მომხმარებლები — **პაროლების გარეშე**) + 7-წუთიანი დემო ყველა როლით

## ⭐ ბონუსი

- წაუკითხავი შეტყობინებების რაოდენობა — ცალკე endpoint (`GET /api/notifications/me/unread-count`) და badge მისით
- polling ჩერდება, როცა tab დამალულია (`document.visibilityState`)

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): API — LMS / 26, frontend — LMS / 26 (`lms-web/…` ფაილები). ბონუსი — polling მხოლოდ ხილულ tab-ზე:

```typescript notifications.service.ts · constructor
constructor() {
  setInterval(() => {
    // დამალულ tab-ზე სერვერს ტყუილად არ ვაწვალებთ
    if (this.auth.isLoggedIn() && document.visibilityState === 'visible') this.list.reload();
  }, REFRESH_MS);

  // tab-ს დაუბრუნდა → მაშინვე განახლება, 60 წამის ლოდინის გარეშე
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && this.auth.isLoggedIn()) this.list.reload();
  });
}
```

```check
? რატომ ჩერდება polling დამალულ tab-ზე?
= 30 სტუდენტი × 5 გახსნილი tab × ყოველ წუთში = ტყუილი მოთხოვნები, რომლებსაც არავინ ხედავს · rate limit-საც (20) ხარჯავს · დაბრუნებისას მაშინვე ვანახლებთ — მომხმარებელი განსხვავებას ვერ ამჩნევს
```
