# Blokees Battle Sheet (Android)

Aplikasi web (folder `www/`) dibungkus dengan Capacitor menjadi APK Android.

## Build lewat GitHub Actions
1. Salin semua isi folder ini ke root repo `charsheetfgb`, lalu commit dan push ke branch `main`.
2. Buka tab **Actions** di GitHub. Workflow **Build Android APK** jalan otomatis (atau pilih *Run workflow*).
3. Setelah selesai, unduh `BlokeesBattleSheet-debug-apk` dari bagian **Artifacts**, ekstrak, dan pasang `app-debug.apk` di Android (izinkan instalasi dari sumber tidak dikenal).

## Catatan
- Folder `android/` dibuat otomatis oleh workflow, jadi tidak perlu di-commit.
- Data tersimpan di localStorage perangkat. Gunakan *Salin kode cadangan* untuk memindahkan data.
- Jika `package-lock.json` sudah ada di repo, workflow tetap berjalan dengan `npm install`.
