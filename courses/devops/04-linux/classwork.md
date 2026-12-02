# Linux-ის ქვესტი

დავალება · საკუთარი user + ფაილები + სკრიპტი

## ნაბიჯები

- თუ ლექციაზე ვერ მოასწარით: user + `sudo` + გასაღები (`~/.ssh/authorized_keys`, `chmod 600` / `700`) → Termius-ში ახალი Host თქვენი user-ით
- თქვენი user-ით: `mkdir -p ~/linux-quest/notes` და `mkdir -p ~/linux-quest/scripts` → `cd ~/linux-quest`
- `nano notes/commands.txt` — 5 ბრძანება, თითოეული თქვენი ახსნით → `cat`-ით შეამოწმეთ
- `cp notes/commands.txt notes/backup.txt` → `mv notes/backup.txt notes/old.txt` → `ls notes`
- `scripts/info.sh` (`echo "ვინ ვარ:"`, `whoami`, `date`) → `./scripts/info.sh` → Permission denied → გაასწორეთ
- `ls -l scripts` — ახსენით გვერდით მჯდომს, რას ნიშნავს თითოეული ასო

## ✓ მზადაა, როცა

Termius-ით პირდაპირ თქვენი user-ით შედიხართ, `ls -la ~/linux-quest/notes` აჩვენებს `commands.txt`-ს და `old.txt`-ს, ხოლო `./scripts/info.sh` ბეჭდავს თქვენს სახელს და თარიღს

## ⭐ ბონუსი

- root-ით შექმენით user `intern` — **sudo-ს გარეშე**. `su - intern` → `sudo ls /root` → რას გპასუხობთ? → `ls /home/<თქვენი სახელი>` → რატომ ვერ ხედავს? → `exit` → `sudo deluser --remove-home intern`

## 💡 მინიშნება

```bash
pwd                 # სად ვარ?
ls -la              # რა არის აქ (ფარული ფაილებითაც)
cd ~                # სახლში დაბრუნება
ls -l <ფაილი>       # ვისია და რა უფლებებია
```

`Tab` — სახელის ავტოშევსება. `↑` — წინა ბრძანება. დაიკარგეთ? `pwd`. Permission denied? `ls -l`.
