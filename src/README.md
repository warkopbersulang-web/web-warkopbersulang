# Warkop Absen - Updated src scaffold
This scaffold upgrades your existing project to include:
- Login (Firebase optional) with fallback to LocalStorage
- Dashboard with Absen (photo + geolocation) saving to Firestore or localStorage
- Keuangan page (pemasukan/pengeluaran) + barang menu that auto-adds income
- Admin page that lists all attendance (from Firestore or localStorage)
- Simple Navbar and PrivateRoute

How to use:
1. Replace your `src/` with the files in this zip (backup your old src first).
2. Install dependencies:
   npm install firebase react-router-dom
3. (Optional) Configure Firebase: edit `src/firebase.js` with your Firebase web app config.
   If you don't configure Firebase, the app will run in local mode using localStorage.
4. Run dev: npm start
5. Build for production: npm run build
6. Deploy build/ to Netlify (upload folder `build`).
