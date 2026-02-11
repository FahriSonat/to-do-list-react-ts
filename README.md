# 📝 React TypeScript Yapılacaklar Listesi

Modern, özellik zengin ve profesyonel bir todo list uygulaması. React ve TypeScript ile geliştirilmiştir.

![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-3178c6?logo=typescript)

## ✨ Tüm Özellikler

### 🎯 Temel Özellikler
- ✅ **Görev Yönetimi**: Ekleme, düzenleme, silme ve tamamlama
- 💾 **Kalıcı Veri**: localStorage ile otomatik kaydetme
- 🎨 **Modern UI**: Responsive ve kullanıcı dostu arayüz
- ⚡ **Hızlı Performans**: React optimizasyonları

### 🚀 Gelişmiş Özellikler
- 🎯 **Öncelik Seviyeleri**: Düşük, Orta, Yüksek (renk kodlu)
- 📁 **6 Kategori**: Kişisel, İş, Alışveriş, Sağlık, Eğitim, Diğer
- 📅 **Tarih Yönetimi**: Son tarih ve gecikme uyarıları
- 🔍 **Anlık Arama**: Görevlerde hızlı arama
- 🔀 **Akıllı Filtreleme**: Durum ve kategoriye göre
- 📊 **Esnek Sıralama**: Tarih, öncelik, kategoriye göre
- 📈 **Canlı İstatistikler**: Toplam, tamamlanan, aktif görevler
- 🎨 **Animasyonlar**: Smooth geçişler ve hover efektleri

### 💪 TypeScript Avantajları
- 🛡️ **Tip Güvenliği**: Compile-time hata kontrolü
- 📝 **IntelliSense**: Gelişmiş kod tamamlama
- 🔧 **Refactoring**: Güvenli kod yeniden yapılandırma

## 🚀 Kurulum

### Gereksinimler
- Node.js 14+ veya üzeri
- npm 6+ veya yarn 1.22+

### Adım 1: Bağımlılıkları Yükleyin

```bash
npm install
```
### Adım 2: Geliştirme Sunucusunu Başlatın

```bash
npm start
```
Uygulama otomatik olarak tarayıcınızda açılacaktır: http://localhost:3000

### Production Build

```bash
npm run build
```

Build dosyaları `build/` klasöründe oluşturulur.

## 📁 Proje Yapısı

```
react-typescript-todo-list/
│
├── public/
│   └── index.html              # HTML template
│
├── src/
│   ├── App.tsx                 # Ana uygulama component'i
│   ├── App.css                 # Uygulama stilleri
│   ├── index.tsx               # React giriş noktası
│   └── index.css               # Global stiller
│
├── package.json                # Proje bağımlılıkları
├── tsconfig.json               # TypeScript yapılandırması
├── .gitignore                  # Git ignore dosyası
└── README.md                   # Bu dosya
```

## 🎯 Kullanım Kılavuzu

### Görev Ekleme
1. "Görev açıklaması girin..." alanına görevinizi yazın
2. Kategori seçin (6 seçenek)
3. Öncelik belirleyin (Düşük/Orta/Yüksek)
4. İsteğe bağlı son tarih ekleyin
5. "Görev Ekle" butonuna tıklayın veya Enter'a basın

### Görev Yönetimi
- ✅ **Tamamlama**: Checkbox'a tıklayın
- ✏️ **Düzenleme**: Kalem ikonuna tıklayın
- 🗑️ **Silme**: Çöp kutusu ikonuna tıklayın
- ❌ **İptal**: X ikonuna tıklayın

### Arama ve Filtreleme
- 🔍 **Arama**: Arama kutusuna yazın
- **Durum**: Tüm/Aktif/Tamamlananlar
- **Sıralama**: Tarih/Öncelik/Kategori
- **Kategori Filtresi**: Belirli kategoriyi seçin
- **Temizle**: Tüm filtreleri sıfırlayın

## 🎨 Özelleştirme

### Kategorileri Değiştirme

`src/App.tsx` dosyasında:

```typescript
const CATEGORIES = ['Kişisel', 'İş', 'Alışveriş', 'Sağlık', 'Eğitim', 'Diğer'];
```
## 🔧 Teknolojiler

- **React 18.2**: Modern React (Hooks, Strict Mode)
- **TypeScript 4.9**: Tip güvenliği
- **Lucide React**: Modern icon kütüphanesi
- **CSS3**: Animasyonlar, Grid, Flexbox
- **localStorage API**: Kalıcı veri saklama

## 📱 Responsive Tasarım

- 📱 **Mobile** (< 480px): Tek sütun
- 📱 **Tablet** (480px - 768px): Adaptive
- 💻 **Desktop** (> 768px): Çok sütunlu grid

## 🐛 Sorun Giderme

### localStorage Sıfırlama

Tarayıcı konsolunda:
```javascript
localStorage.removeItem('react-typescript-todos');
location.reload();
```
## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

MIT License - Özgürce kullanabilirsiniz!

## 👨‍💻 Destek

Sorularınız için:
- GitHub Issues açın
- Pull Request gönderin

---

**Not**: Bu uygulama tamamen client-side çalışır. Sunucu gerektirmez.

Made with ❤️ using React & TypeScript
