# 🌾 Nellai Uzhavar Sandhai — Database-Free React App

This version uses **React + Vite + browser localStorage only**.

There is:
- No MySQL
- No Node/Express backend
- No database
- No API server

## Features

- Tamil + English
- Light + Dark theme
- Separate vegetables and fruits pages
- Product images
- Search
- Select products and quantity
- Automatic total
- Print selected items
- Admin login
- Admin rate editing
- Last edited date/time
- Add/delete products
- Change admin password
- Export/import JSON backup
- Reset to the supplied original rate list

## Important limitation

Admin changes are saved in the **browser's localStorage**.

That means if Admin changes Tomato from ₹23 to ₹25 on one computer, another phone/computer will NOT automatically see ₹25.

This is intentional because this version has no database or backend.

Use the **Export Backup** button to save the current rates as a JSON file and **Import Backup** on another browser/device.

## Default admin login

Username:

`admin`

Password:

`admin123`

The admin password can be changed from the dashboard.

## Run

Open a terminal in this project folder:

```bash
npm run install-all
npm run dev
```

Then open:

`http://localhost:5173`

Admin:

`http://localhost:5173/admin`

## Original rate list

The rate list supplied for 18.08.2026 is built directly into the React app.

For rates such as `65,60`, the complete text is displayed. For printing/calculation, the first number is used as the default calculation rate. The Admin can change both.

## Backup

Use:

**Admin → Export Backup**

to save the current rates.

Use:

**Admin → Import Backup**

to restore them in another browser.
