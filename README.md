# Kişisel Bağlantı Web Sitesi

Koyu aurora animasyonlu arka plana ve sayfa ortasında yan yana dizilen kutusuz, renkli ikon bağlantılarına sahip sade kişisel web sitesi. Herhangi bir kurulum veya derleme adımı gerektirmez.

## Dosya Yapısı

- `index.html` — Profil başlığı ve yan yana sıralanan renkli ikon bağlantıları (GitHub, LinkedIn, Instagram, E-posta, Özgeçmiş)
- `styles.css` — Koyu aurora arka plan atmosferi ve renkli ikon geçiş stilleri
- `script.js` — Akıcı kuzey ışıkları (aurora) dalga ve parçacık animasyonu
- `favicon.svg` — Tarayıcı sekmesi ikonu

## Kendi Bilgilerinize Göre Düzenleme

1. **İsim ve Açıklama:** `index.html` içindeki `<title>`, `.profile-name` ve `.profile-bio` alanlarını kendi adınıza göre güncelleyin.
2. **Linkler:** `index.html` içerisindeki `<nav class="links-row">` bölümünde yer alan `href="..."` adreslerine kendi GitHub, LinkedIn, Instagram ve `mailto:` e-posta adresinizi yazın.
3. **Özgeçmiş (CV):** Klasördeki `BarisGuldas-CV.pdf` dosyasına bağlıdır; güncellediğinizde aynı dosya adıyla değiştirmeniz yeterlidir.
4. **Profil Fotoğrafı (İsteğe Bağlı):** Klasöre `profil.jpg` ekleyip `index.html` içindeki `<img class="avatar-img" ...>` yorum satırını aktif hale getirebilirsiniz.

## Kendi Domaininize Yayınlama

Site tamamen statik (`HTML + CSS + JS`) olduğu için ücretsiz ve hızlı şekilde yayınlayabilirsiniz:

- **Cloudflare Pages / Netlify / Vercel:** Bu klasörü sürükleyip bırakarak (Drag & Drop) veya GitHub deponuza bağlayarak saniyeler içinde yayınlayabilir, ardından DNS ayarlarından kendi domaininizi yönlendirebilirsiniz.
- **GitHub Pages:** Dosyaları bir GitHub deposuna yükleyip *Settings → Pages* altından aktif edebilir ve *Custom domain* alanına kendi alan adınızı girebilirsiniz.
- **Klasik Hosting (cPanel / FTP):** Tüm dosyaları doğrudan `public_html` klasörüne yüklemeniz yeterlidir.
