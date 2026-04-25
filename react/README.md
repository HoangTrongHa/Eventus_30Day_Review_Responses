# Eventus 30-Day Review (Direct to Google Sheet)

Form React gui truc tiep len Google Apps Script Web App, khong can server local.

## 1) Setup Google Apps Script

1. Tao Google Sheet moi.
2. Vao `Extensions` -> `Apps Script`.
3. Dan code tu [google-apps-script/Code.gs](D:\Working\Test\react\google-apps-script\Code.gs).
4. `Deploy` -> `New deployment` -> `Web app`.
5. Chon:
   - `Execute as`: `Me`
   - `Who has access`: `Anyone`
6. Copy URL dang:
   - `https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec`

## 2) Setup frontend env

Tao file `client/.env`:

```env
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
```

## 3) Run

```bash
cd react
npm.cmd install
npm.cmd install --prefix client
npm.cmd run dev
```

Mo: `http://localhost:5173`

## Optional backend mode

Neu can backend trung gian (validate/log/local JSON), dung:

```bash
npm.cmd run dev:full
```

