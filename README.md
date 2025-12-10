# Siakad Laravel v1 - Deploy Simple

Project Laravel dengan React (Inertia.js) dan deployment otomatis ke server.

## Quick Setup

### 1. GitHub Secrets
Tambahkan di GitHub Repository → Settings → Secrets:

```
SERVER_HOST=192.168.1.100
SERVER_USER=root
SERVER_SSH_KEY=<private-ssh-key-content>
```

### 2. Deploy
```bash
git push origin main
```

Deploy akan berjalan otomatis setelah push ke branch `main`.

## Manual Deploy (jika diperlukan)

Di server:
```bash
cd /var/www/siakad_inertia
git pull origin main
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
systemctl reload nginx php8.3-fpm
```

## Server Requirements
- PHP 8.3 + FPM
- Nginx
- MySQL
- Composer
- Node.js (untuk build assets)

Untuk setup lengkap, lihat `DEPLOYMENT_GUIDE.md`
