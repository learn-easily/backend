# Angular აპი სერვერზე

ორი საიტი ერთ სერვერზე: portfolio — port 80, Angular — port 8080

## მოთხოვნები

- Angular: `ng build` → SFTP → `/var/www/app`; server block `listen 8080` + `try_files … /index.html`; `ufw allow 8080/tcp`
- შიდა როუტზე **refresh** → გვერდი იხსნება, არა 404

## ✓ მზადაა, როცა

ორივე საიტი მუშაობს, refresh 404-ს არ აბრუნებს

## ⭐ ბონუსი

- portfolio-ში საკუთარი `404.html` (მე-2 ლექციიდან) + Nginx-ში `error_page 404 /404.html;` — არარსებული გვერდი თქვენს 404-ს აჩვენებს

## ამოხსნა

```nginx /etc/nginx/sites-available/app !
server {
    listen 8080;
    server_name _;

    root /var/www/app;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```console Termius · lms-server
$ sudo mkdir -p /var/www/app && sudo chown -R $USER:$USER /var/www/app
$ sudo ln -s /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
$ sudo nginx -t && sudo systemctl reload nginx
$ sudo ufw allow 8080/tcp
```

```console შენი კომპიუტერი (Angular-ის პროექტში)
$ ng build
```

Termius → **SFTP** → `dist/my-app/browser`-ის **შიგთავსი** → `/var/www/app`. ბრაუზერში `http://<IP>:8080/courses` → refresh → გვერდი იხსნება.
