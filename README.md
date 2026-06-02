# Neobrutalism Login Form v2.0

Sebuah modern login form dengan desain neobrutalism yang bold dan eye-catching.

## 📁 Struktur Project

```
├── index.html          # File HTML utama (struktur halaman)
├── styles.css          # File CSS (styling & animasi)
├── script.js           # File JavaScript (fungsionalitas)
└── README.md           # Dokumentasi project
```

## 📋 Daftar File

### 1. **index.html**

File HTML dengan struktur semantic yang proper:

- Meta tags untuk responsiveness dan SEO
- Semantic HTML5 elements
- Link ke external CSS dan JS
- Form dengan proper labels dan accessibility

### 2. **styles.css**

Stylesheet yang terorganisir dengan:

- Import Google Fonts (Space Grotesk, Syne Mono)
- CSS Reset dan base styles
- Component styles (card, inputs, buttons, etc.)
- Animations dan transitions
- Mobile-responsive design

### 3. **script.js**

JavaScript dengan fitur:

- Toggle password visibility dengan icon mata
- Form validation (email & password)
- Loading animation saat submit
- Success animation setelah submit
- Error message handling
- Input state management

## 🎨 Fitur Utama

- ✅ **Form Validation** - Email harus valid, password minimal 6 karakter
- ✅ **Password Toggle** - Lihat/sembunyikan password dengan tombol mata
- ✅ **Loading Animation** - Animasi dots saat proses login
- ✅ **Success State** - Animasi berhasil setelah submit
- ✅ **Error Handling** - Pesan error yang jelas dan animated
- ✅ **Responsive Design** - Bekerja di semua device
- ✅ **Smooth Animations** - Transitions dan keyframes yang halus

## 🚀 Cara Menggunakan

1. Buka file `index.html` di browser
2. Atau gunakan Live Server extension di VS Code
3. Isi email dan password (min 6 karakter)
4. Klik tombol MASUK
5. Tunggu animasi loading selesai
6. Lihat success message

## 🎯 Validasi Form

### Email

- Harus mengandung karakter `@`
- Jika kosong akan muncul error message

### Password

- Minimal 6 karakter
- Jika kurang akan muncul error message
- Bisa di-toggle untuk lihat/sembunyikan

## 🛠️ Teknologi

- **HTML5** - Semantic markup
- **CSS3** - Modern styling dengan animations
- **Vanilla JavaScript** - No frameworks
- **Google Fonts** - Space Grotesk & Syne Mono

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 💡 Tips Customization

### Mengubah Warna Utama

Edit di `styles.css`:

- `#FF5C5C` - Red accent
- `#FFF176` - Yellow background
- `#111` - Dark text

### Mengubah Font

Edit di `styles.css`:

- `'Space Grotesk'` - Font sans-serif utama
- `'Syne Mono'` - Font monospace untuk labels

### Mengubah Pesan Validasi

Edit di `script.js`:

- Error email: `'⚠ Email nggak boleh kosong!'`
- Error password: `'⚠ Password minimal 6 karakter!'`

## 📝 Lisensi

Bebas digunakan untuk keperluan personal maupun komersial.

---

**Created with ❤️ for modern web design**
