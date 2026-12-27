DESA STRATEGI ONLINE - SERVER DEMO

Ini bukan server Clash of Clans asli. Ini game strategi original prototype.

Jalankan di komputer/VPS:
1. Install Node.js LTS.
2. Ekstrak ZIP.
3. Buka terminal di folder project.
4. Jalankan: npm install
5. Jalankan: npm start
6. Buka http://localhost:3000

Untuk hosting publik:
- Pilih hosting/VPS yang mendukung Node.js.
- Upload folder project dan jalankan npm install serta npm start.
- Set PORT sesuai layanan hosting.
- Tambahkan HTTPS dan domain.
- File players.json demo menyimpan akun. Untuk produksi ganti database file dengan PostgreSQL/MySQL, tambahkan password, session/token, backup, validasi anti-cheat, rate limit, dan keamanan.
- Login demo hanya ID pemain, tanpa password. Jangan gunakan untuk data sensitif atau layanan publik berbayar.
