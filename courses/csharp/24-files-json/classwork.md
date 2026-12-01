# Shop: JSON-ი და ფაილები ადმინისთვის — აირჩიე დონე

ყველაფერი იმავე Shop-ში: `Database`-ის პარამეტრები და ადმინის ორი ახალი პუნქტი

## ნაბიჯები

- ⭐ **enum ტექსტად** — `database.json`-ში ახლა `"Category": 2` წერია. `options`-ს დაუმატე `Converters = { new JsonStringEnumConverter() }` — და გაუშვი თავიდან: `"Category": "Books"`. ძველი ფაილი წაშალე (ან ჯერ ნახე, რა მოხდება)
- ⭐⭐ **ჩეკების სია** — ადმინის მენიუში `11. ჩეკები`: `Directory.GetFiles("receipts")` → თითოეულის სახელი (`Path.GetFileName`). საქაღალდე ჯერ არ არსებობს? — „ჩეკები ჯერ არ არის“
- ⭐⭐⭐ **ბაზის ასლი** — ადმინის მენიუში `12. ასლი`: `File.Copy` `database.json`-ის `backups/database-yyyyMMdd-HHmm.json`-ში. საქაღალდე — `Directory.CreateDirectory`

## ✓ მზადაა, როცა

`database.json` ადამიანისთვის იკითხება (კატეგორიები და სტატუსები სიტყვებით); ჩეკების სიაში ყველა გაფორმებული შეკვეთაა; ასლი ორჯერ ერთ წუთში — მეორეზე შეცდომა? დაფიქრდი, რატომ, და გაასწორე

## ⭐ ბონუსი

- 🧾 **ჩეკის ჩვენება** — ჩეკების სიიდან ნომრით არჩევა და `File.ReadAllText`-ით ეკრანზე გამოტანა

## 💡 მინიშნება

`JsonStringEnumConverter` `System.Text.Json.Serialization`-შია. `File.Copy(from, to)` არსებულ ფაილს არ გადაწერს — მესამე პარამეტრი `overwrite: true`, ან წამებიც ჩაწერე სახელში (`HHmmss`).
