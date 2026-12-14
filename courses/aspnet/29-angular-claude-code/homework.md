# შენი სფერო: frontend AI-სთან — ჩონჩხი და პირველი გვერდები

საშინაო · HW-25 · შენი სფერო

## მოთხოვნები

- API-ში: **CORS** — origin-ები კონფიგურაციიდან, `UseCors()` სწორ ადგილას, `WithExposedHeaders`
- ახალი რეპო: Angular 21 (`ng new …`) + **`CLAUDE.md`** შენი წესებით + `docs/openapi.json`
- ყოველი feature — **plan mode** → გეგმა → შესწორება → კოდი → ბრაუზერი → commit
- ჩონჩხი: login, layout (მენიუ როლით), JWT interceptor (მხოლოდ შენს API-ზე, 401 → logout), guard-ები
- ProblemDetails: `Problem`-ის ერთი ჩვენება · 400-ის `errors` → ფორმის ველები
- გვერდები: შენი მთავარი რესურსის სია + შექმნის ფორმა · „ჩარიცხვის“ შენი ვერსია (ღილაკი → API-ის წესი → 409 ჩანს)
- `REVIEW.md`: AI-ის კოდში ნაპოვნი **3 შეცდომა** მაინც — რა იყო, როგორ იპოვე, რა დაამატე `CLAUDE.md`-ში

## ✓ მზადაა, როცა

`npx ng build` — შეცდომის გარეშე · DevTools → Network: preflight 204, `Authorization` მიდის · 400 — ველზე, 409 — ფორმის თავზე · API გამორთულია → გასაგები შეტყობინება, არა თეთრი ეკრანი

## ⭐ ბონუსი

- 401-ის ნაცვლად token-ის ვადის წინასწარი შემოწმება: `exp`-მდე 1 წუთით ადრე → „სესია მთავრდება“

## ამოხსნა

ლექტორის LMS-ში (ნიმუში): CORS — LMS / 25 (`Program.cs`), frontend — LMS / 25 (`lms-web/…` ფაილები).

```typescript core/auth.guard.ts · roleGuard
export function roleGuard(...roles: Role[]): CanMatchFn {
  return () => {
    const role = inject(AuthService).role();
    return role !== null && roles.includes(role) ? true : inject(Router).createUrlTree(['/']);
  };
}
```

```check
? რატომ არ არის guard დაცვა?
= guard ბრაუზერში მუშაობს — მომხმარებელს შეუძლია გამორთოს, localStorage-ში role შეცვალოს ან API პირდაპირ გამოიძახოს. დაცვა — API-ის policy-ები; guard მხოლოდ იმას მალავს, რაც მაინც 403-ს დააბრუნებდა
```
