# Linux-ის ქვესტი — გაგრძელება

შემდეგ ლექციაზე სერვერზე Nginx-ს ვაყენებთ — თქვენი user-ით უნდა შეხვიდეთ

## მოთხოვნები

- Termius-ით სერვერზე **თქვენი user-ით** შედიხართ (არა root-ით); `~/.ssh` — `700`, `authorized_keys` — `600`
- `~/linux-quest/notes/commands.txt` — 15 ბრძანება ამ ლექციიდან, თითოეულს თქვენი ახსნა (ოფციებიც: რას ნიშნავს `-p`, `-r`, `-a`, `-l`)
- `~/linux-quest/logs/app.log` — `echo`-თი 3 ხაზი: პირველი `>`-ით, დანარჩენი `>>`-ით → `cat`-ით სამივე ჩანს
- `~/linux-quest/scripts/backup.sh` — აკოპირებს `notes` საქაღალდეს `~/backup-notes`-ში და ბოლოს ბეჭდავს `შენახულია` → გასაშვები გახადეთ და გაუშვით
- `notes/permissions.txt` — `ls -l ~/linux-quest/scripts` და `ls -ld ~/.ssh`-ის შედეგი ჩასვით და ქართულად ახსენით, ვის რისი უფლება აქვს

## ✓ მზადაა, როცა

`whoami` Termius-ის ახალ სესიაში თქვენს სახელს აბრუნებს, `cat logs/app.log` სამ ხაზს აჩვენებს, `./scripts/backup.sh` ბეჭდავს `შენახულია` და `ls ~/backup-notes` შეიცავს `commands.txt`-ს

## ⭐ ბონუსი

- `backup.sh` ორჯერ გაუშვით — რა მოხდა `~/backup-notes`-ში? სკრიპტის დასაწყისში დაამატეთ ხაზი, რომელიც ძველ `~/backup-notes`-ს ჯერ შლის

## ამოხსნა

```console Termius · giorgi@lms-server !
$ cd ~/linux-quest
$ mkdir -p logs
$ echo "INFO app started"   >  logs/app.log
$ echo "ERROR db not found" >> logs/app.log
$ echo "INFO request done"  >> logs/app.log
$ cat logs/app.log
INFO app started
ERROR db not found
INFO request done

$ nano scripts/backup.sh
$ chmod +x scripts/backup.sh
$ ./scripts/backup.sh
შენახულია
```

```bash scripts/backup.sh
rm -r ~/backup-notes          # ბონუსი: ძველი ასლი ჯერ იშლება (პირველად შეცდომას დაწერს — ეს ნორმალურია)
cp -r ~/linux-quest/notes ~/backup-notes
echo "შენახულია"
```

```plain notes/permissions.txt
-rwxrwxr-x 1 giorgi giorgi 98 backup.sh
  ფაილი; მე, ჩემი ჯგუფი — rwx (კითხვა, ჩაწერა, გაშვება); სხვები — r-x (კითხვა, გაშვება)

drwx------ 2 giorgi giorgi 4096 .ssh
  საქაღალდე; მხოლოდ მე — rwx; ჯგუფს და სხვებს — არაფერი
```

სკრიპტში გზები `~`-ით არის დაწერილი — ასე ის მუშაობს, საიდანაც არ უნდა გაუშვათ. `>` ფაილს თავიდან წერს, `>>` — ბოლოში ამატებს.
