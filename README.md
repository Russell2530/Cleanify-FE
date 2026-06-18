# 📱 Cleanify Mobile App

![React Native](https://img.shields.io/badge/React_Native-0.81-blue)
![Expo](https://img.shields.io/badge/Expo-54-black)
![Axios](https://img.shields.io/badge/Axios-HTTP_Client-purple)
![Mobile](https://img.shields.io/badge/Platform-Mobile-success)
![License](https://img.shields.io/badge/License-Educational-success)

Aplikasi mobile pelanggan untuk **Cleanify Laundry POS Ecosystem** yang dibangun menggunakan React Native dan Expo.



---

## 📖 Deskripsi Project

Cleanify Mobile merupakan aplikasi yang digunakan oleh pelanggan laundry untuk memantau status cucian secara real-time.

Aplikasi terhubung langsung dengan Cleanify Backend API sehingga pelanggan dapat melihat perkembangan laundry tanpa harus menghubungi petugas.

---

## 🎯 Tujuan Project

* Memberikan transparansi proses laundry kepada pelanggan.
* Memudahkan pelanggan memantau status cucian.
* Menyediakan akses informasi transaksi secara real-time.
* Mengintegrasikan layanan laundry dengan aplikasi mobile.

---

## ✨ Fitur Utama

### 🔐 Authentication

* Login Customer
* Penyimpanan Token menggunakan Secure Storage
* Auto Authentication Session

### 🏠 Dashboard

* Menampilkan daftar laundry milik pelanggan
* Menampilkan status laundry terbaru
* Refresh data secara langsung dari API

### 📦 Detail Laundry

* Informasi invoice
* Detail layanan laundry
* Berat atau jumlah item
* Total pembayaran
* Metode pembayaran
* Status pembayaran

### 🚚 Tracking Status

Pelanggan dapat memantau progres laundry:

* Antrian
* Dicuci
* Disetrika
* Siap Diambil
* Diambil

### 👤 Profile

* Melihat data profil
* Mengubah nama pelanggan
* Mengubah nomor telepon
* Mengubah alamat

### 🔔 User Experience

* Loading Indicator
* Pull To Refresh
* Toast Notification
* Responsive Mobile Interface

---

## 🛠️ Tech Stack

| Technology          | Version |
| ------------------- | ------- |
| React Native        | 0.81    |
| Expo                | 54      |
| Expo Router         | 6       |
| Axios               | 1.16    |
| React Navigation    | 7       |
| Secure Store        | 15      |
| Lucide React Native | Latest  |

---

## 📂 Project Structure

```text
app/
├── (tabs)/
├── auth/
├── profile/
├── transaction/

assets/
components/
hooks/
services/
utils/
```

---

## 🔗 Backend Integration

Aplikasi ini terhubung dengan Cleanify Backend API yang menyediakan:

* Authentication API
* Profile API
* Laundry Status API
* Transaction API

Pastikan Backend API berjalan sebelum menjalankan aplikasi mobile.

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/Russell2530/Cleanify-FE.git
cd Cleanify-FE
```

### Install Dependencies

```bash
npm install
```

### Jalankan Project

```bash
npx expo start
```

---

### Android

```bash
npx expo start --android
```

### iOS

```bash
npx expo start --ios
```

### Web

```bash
npx expo start --web
```

---

## ⚙️ Environment Configuration

Sesuaikan URL API pada file konfigurasi Axios.

Contoh:

```javascript
const API_URL = "http://your-backend-url/api";
```

Jika menggunakan emulator Android:

```javascript
const API_URL = "http://10.0.2.2:8000/api";
```

Jika menggunakan perangkat fisik:

```javascript
const API_URL = "http://YOUR_LOCAL_IP:8000/api";
```

---

## 📱 Application Flow

1. Customer Login
2. Sistem menyimpan token autentikasi
3. Dashboard mengambil data laundry dari API
4. Customer memantau status laundry
5. Customer melihat detail transaksi
6. Customer mengelola profil akun

---

## 🔄 Laundry Status Workflow

```text
Antrian
   ↓
Dicuci
   ↓
Disetrika
   ↓
Siap Diambil
   ↓
Diambil
```

---

## 👨‍💻 Developer

**Rafka Noor Putra**

XI Rekayasa Perangkat Lunak (RPL)

