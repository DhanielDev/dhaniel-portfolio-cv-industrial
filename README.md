# Portofolio & CV Industrial (Siap GitHub + Cloudflare Pages)

Website portofolio pribadi, dokumentasi proyek teknis, latar belakang pendidikan, dan CV A4 siap cetak dengan gaya industrial.

## Cara Deploy Gratis ke Global lewat GitHub & Cloudflare Pages

1. Commit dan push repositori ini ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Rilis awal portofolio dan CV industrial"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
2. Buka dashboard **Cloudflare** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pilih repositori GitHub Anda dan gunakan pengaturan build berikut:
   - **Production branch**: `main`
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variable**: `NODE_VERSION = 20`
4. Klik **Save and Deploy**. Setiap kali Anda melakukan `git push` ke branch `main`, website otomatis terbarui di jaringan edge global Cloudflare.

## Berkas Konfigurasi Bawaan
- `public/_redirects`: aturan SPA fallback agar semua rute kembali ke `index.html`.
- `public/_headers`: header keamanan dan caching jangka panjang untuk aset statis.
- `src/data/portfolioData.ts`: pusat data profil, portofolio, dokumentasi proyek, pengalaman, pendidikan, sertifikasi, dan keahlian.
