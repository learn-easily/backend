# portfolio — საკუთარი 404 და განახლება

საიტი სერვერზე უკვე მუშაობს. ახლა: არარსებულ გვერდზე — თქვენი 404, და ცვლილების ატვირთვა

## მოთხოვნები

- portfolio-ში საკუთარი `404.html` (თქვენი სტილით, ლინკით მთავარ გვერდზე) → SFTP-ით `/var/www/portfolio`-ში
- server block-ში `error_page 404 /404.html;` → `nginx -t` → `reload`
- portfolio-ში რამე შეცვალეთ (ტექსტი, ფერი, ახალი პროექტი) → შეცვლილი ფაილი SFTP-ით ჩაანაცვლეთ (Replace)
- `access.log`-ში იპოვეთ ორი ხაზი: თქვენი 404 მოთხოვნა და შეცვლილი გვერდის მოთხოვნა

## ✓ მზადაა, როცა

`http://<IP>/blabla` აჩვენებს **თქვენს** 404 გვერდს (არა Nginx-ის თეთრ გვერდს), ცვლილება ბრაუზერში ჩანს (`Ctrl+F5`), `access.log`-ში ჩანს `404`-იანი მოთხოვნა

## ⭐ ბონუსი

- `404.html`-ის სტილი ცალკე CSS ფაილშია — დარწმუნდით, რომ `/blabla/xyz`-ზეც სწორად ჩანს (მინიშნება: CSS-ის ბმული `/style.css`, დახრილი ხაზით დასაწყისში)

## ამოხსნა

```nginx /etc/nginx/sites-available/portfolio !
server {
    listen 80 default_server;
    server_name _;

    root /var/www/portfolio;
    index index.html;

    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

```console Termius · lms-server
$ ls /var/www/portfolio
404.html  index.html  projects.html  style.css
$ sudo nginx -t && sudo systemctl reload nginx
$ sudo tail -n 5 /var/log/nginx/access.log
85.117.x.x - - [..] "GET /blabla HTTP/1.1" 404 640
```

`error_page 404 /404.html;` — როცა `try_files` 404-მდე მივა, Nginx ბრაუზერს `/404.html`-ის შიგთავსს აძლევს. სტატუსი ისევ **404** რჩება (ლოგში ჩანს) — ბრაუზერი და საძიებო სისტემები ხედავენ, რომ გვერდი არ არსებობს, მომხმარებელი კი — თქვენს ლამაზ გვერდს.

CSS-ის ბმული `404.html`-ში `/style.css` უნდა იყოს (არა `style.css`): `/blabla/xyz`-ზე ფარდობითი `style.css` ბრაუზერს `/blabla/style.css`-ს მოაძებნინებს — და ის არ არსებობს.
