# შენი სფერო: ქეში

საშინაო · HW-25 · შენი სფერო

## მოთხოვნები

- Redis Docker-ში · `ConnectionStrings:Redis` · `AddStackExchangeRedisCache` + `AddHybridCache` (ვადები — L1 და L2)
- README: შენი სფეროს **ყველა** GET endpoint — ქეშდება თუ არა, რამდენ ხანს და **რატომ**
- მინიმუმ ორი query `GetOrCreateAsync`-ით · გასაღებები და tag-ები — `CacheKeys` / `CacheTags`-ში
- გასუფთავება: **ყველა** handler, რომელიც ქეშირებულ მონაცემს ცვლის — `RemoveByTagAsync` / `RemoveAsync` `SaveChanges`-ის შემდეგ
- მომხმარებლის შემოწმება (თუ არის) — ქეშის **გარეთ**
- ლოგი `cache miss` factory-ში

## ✓ მზადაა, როცა

ერთი GET ორჯერ → `cache miss` ერთხელ · ცვლილების შემდეგ → ისევ `cache miss` · `redis-cli KEYS *` გასაღებებს აჩვენებს · `docker stop` Redis → API მუშაობს

## ⭐ ბონუსი

- **stampede ცოცხლად:** factory-ში `await Task.Delay(2000)` + PowerShell-ით 20 ერთდროული მოთხოვნა (`Start-Job`) → ლოგში `cache miss` **ერთხელ**

## ამოხსნა

ნიმუში (ბონუსის ამოხსნა): 20 მოთხოვნა ერთდროულად — `Start-Job` თითოეულს ცალკე პროცესში უშვებს.

```powershell stampede.ps1 !
# ჯერ ქეში გაასუფთავე: redis-cli FLUSHALL + API-ის გადატვირთვა (L1)
$url = "https://localhost:7001/api/courses"
$token = "<მენეჯერის accessToken>"

$jobs = 1..20 | ForEach-Object {
    Start-Job -ScriptBlock {
        param($u, $t)
        curl.exe -s -k -o NUL -w "%{http_code} " -H "Authorization: Bearer $t" $u
    } -ArgumentList $url, $token
}

$jobs | Wait-Job | Receive-Job
# 200 × 20 · კონსოლში: "cache miss: courses → DB" — ერთხელ
```

```check
? `GetOrCreateAsync`-ის ნაცვლად `TryGet` → ბაზა → `Set` რომ დაგვეწერა, რამდენი `cache miss` იქნებოდა?
= 20-მდე: ყველა მოთხოვნა ერთდროულად ხედავს „ქეშში არ არის“ და ყველა ბაზაში მიდის. HybridCache ერთ გასაღებზე factory-ს ერთხელ უშვებს, დანარჩენები მის შედეგს ელოდება
? რატომ გვჭირდება API-ის გადატვირთვაც და არა მხოლოდ `FLUSHALL`?
= `FLUSHALL` მხოლოდ L2-ს (Redis) ასუფთავებს. L1 სერვერის მეხსიერებაშია — 1 წუთამდე ისევ იქიდან იპასუხებდა
```
