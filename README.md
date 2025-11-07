
# Article Frontend (React + Vite)

Frontend untuk "Test Frontend Sharing Vision 2023".
Fitur:
- **All Posts**: Tabs Published/Drafts/Trashed, tabel title/category/status/action (edit & trash).
- **Add New**: Form Title, Content, Category + tombol Publish & Draft.
- **Edit**: Edit Title/Content/Category + tombol Publish & Draft + Move to Trash.
- **Preview**: List blog hanya status Publish dengan pagination.

> Backend default: http://127.0.0.1:8000 (FastAPI).

## Menjalankan
```bash
npm i
npm run dev
```

## Konfigurasi
Buat file `.env` jika ingin override base URL backend:
```
VITE_API_BASE=http://127.0.0.1:8000
```
