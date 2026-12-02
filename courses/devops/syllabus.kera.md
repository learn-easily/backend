# DevOps Crash Course: GitHub to DigitalOcean

**ტექნოლოგიები:** Git და GitHub, GitHub Pages, Linux (Ubuntu 24.04), SSH და Termius, DigitalOcean Droplet, Nginx, .NET 10 runtime და systemd, PostgreSQL, Redis, Docker და Docker Compose, DNS და Let's Encrypt, GitHub Actions, GHCR, cloud-init

**პროექტი:** 02–05 — my-portfolio და Angular აპი (სტატიკური საიტები: ჯერ GitHub Pages, მერე საკუთარ სერვერზე). 06-დან — **KERA** (რესტორნის სისტემა: მენიუ, მაგიდები, ჯავშნები, შეკვეთები), რომელიც ASP.NET-ის კურსზე იწერება: ჯერ API ხელით, მერე Docker-ით, დომენით და HTTPS-ით, CI/CD-ით; ბოლო ლექციაზე KERA-ს Angular-ის frontend ემატება და მთელი სისტემა ახალ სერვერზე გადადის. KERA-ს მონაცემები მხოლოდ ბაზაში არ არის — კერძების ფოტოები ფაილებად ინახება, ამიტომ ყოველ ნაბიჯზე ვფიქრობთ, სად ცხოვრობს ფაილი და როგორ გადარჩება. ლექტორი KERA-ს კლასში აჩვენებს; სტუდენტი იმავე ნაბიჯებს თავის პროექტზე იმეორებს.

| დანიშნულება | ინსტრუმენტი |
| --- | --- |
| კოდი და ისტორია | Git, GitHub |
| სერვერი | DigitalOcean Droplet (Ubuntu 24.04), SSH, Termius |
| ვებ-სერვერი და reverse proxy | Nginx |
| აპის გაშვება | systemd → Docker, Docker Compose |
| ბაზა და ქეში | PostgreSQL, Redis |
| დომენი და HTTPS | DNS, Let's Encrypt (`certbot`) |
| ავტომატიზაცია | GitHub Actions, GHCR, cloud-init |

---

{{SHARED}}

### 06. KERA API სერვერზე — ხელით

swap 1 GB-იან სერვერზე (`free -h`, `htop`); ASP.NET Core runtime და PostgreSQL სერვერზე; `dotnet publish` და მიგრაციები; პროცესები (`ps aux | grep`, `kill`); systemd სერვისი; Nginx, როგორც reverse proxy; კერძების ფოტოების საქაღალდე სერვერზე: სად ინახება, ვის აქვს ჩაწერის უფლება (`chown`, systemd-ის `User=`), `client_max_body_size` ფოტოს ატვირთვისთვის; 502 Bad Gateway, 413 Request Entity Too Large და `journalctl`. ლექციის ბოლოს — რამდენი ხელით ნაბიჯი დაგვჭირდა და რატომ გვჭირდება Docker.

## კონტეინერები (2 ლექცია)

### 07. Docker — აპი გარემოსთან ერთად

image და container, კონტეინერი vs ვირტუალური მანქანა; `docker run` (port-ები, გარემოს ცვლადები, volume); კონტეინერების მართვა; ცოცხალი ცდა: კონტეინერის წაშლის შემდეგ ატვირთული ფოტო ქრება → volume; KERA-ს multi-stage Dockerfile და `.dockerignore`.

### 08. Docker Compose — KERA + ბაზა + Redis სერვერზე

`compose.yaml`: api, PostgreSQL და Redis — services, ports, environment, volumes (ბაზა და ფოტოები ცალ-ცალკე); სერვისებს შორის კავშირი სახელით, `healthcheck`, `restart`; საიდუმლოებები `.env`-ში; სერვერზე გაშვება, Nginx → კონტეინერი; backup: ბაზა `pg_dump`-ით + ფოტოების volume.

## Production და ავტომატიზაცია (4 ლექცია)

### 09. დომენი, HTTPS და საიდუმლოებები

DNS ჩანაწერები (A, CNAME) და `dig`; საიტები `server_name`-ით; HTTPS Let's Encrypt-ით და ავტომატური განახლება; ASP.NET Core-ის კონფიგურაციის რიგი; საიდუმლოებები: `user-secrets` შენთან, `.env` სერვერზე (JWT გასაღები, SMTP, Redis); HTTPS proxy-ს უკან.

### 10. CI/CD — თეორია და CI პრაქტიკაში

CI/CD pipeline: build → test → artifact → deploy; Continuous Integration vs Continuous Delivery vs Continuous Deployment და მათი პრინციპები; GitHub Actions: workflow, trigger, job, runner, step; CI ყოველ Pull Request-ზე (build + KERA-ს unit და integration ტესტები), ჩავარდნილი CI-ის ლოგი; branch protection.

### 11. CD — merge → KERA სერვერზე

build GitHub-ზე, სერვერი მხოლოდ იღებს; image GHCR-ში `latest` და `sha` tag-ებით; GitHub Secrets და ცალკე deploy გასაღები; `deploy.yml`: merge → build → GHCR → SSH → `compose pull` + `up -d`; რატომ არ იკარგება ფოტოები და ბაზა ახალ ვერსიაზე გადასვლისას; rollback წინა ვერსიაზე.

### 12. ფინალი — მთელი სისტემა ახალ სერვერზე

KERA-ს Angular frontend სისტემაში: multi-stage Dockerfile (node → nginx), `/api` proxy CORS-ის გარეშე, Compose და CD ორი image-ით; სერვერის გამოცვლა: cloud-init, კოდი vs მდგომარეობა (`.env`, ბაზა, ფოტოები, DNS, სერტიფიკატი), ბაზის გადატანა `pg_dump`-ით და ფოტოების `rsync`-ით, DNS და HTTPS, შემოწმება; გავლილი გზა და DevOps-ის რუკა Junior → Middle → Senior.
