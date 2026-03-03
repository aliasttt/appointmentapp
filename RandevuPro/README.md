# RandevuPro

React Native CLI mobil uygulaması — Django DRF API'ye bağlanacak şekilde tasarlandı. MVP için aynı arayüze sahip mock servisler kullanılıyor; ileride gerçek API ile değiştirilebilir.

## Teknoloji

- **React Native CLI** (TypeScript)
- **React Navigation**: native-stack + bottom-tabs
- **TanStack Query**: sunucu/önbellek state
- **Zustand**: auth + tema state
- **AsyncStorage**: mock veri ve tema tercihi
- **React Hook Form + Zod**: formlar ve validasyon
- **date-fns**: tarih biçimlendirme (Türkçe locale)
- **axios**: API client (şu an stub; JWT refresh için interceptor hazır)
- **@react-native-community/datetimepicker** (opsiyonel)

## Proje yapısı

```
RandevuPro/
├── App.tsx                 # Giriş noktası, QueryClient + Theme + Navigation
├── index.js
├── src/
│   ├── components/
│   │   └── ui/              # Button, Input, Card, ScreenContainer
│   ├── navigation/
│   │   ├── AuthStack.tsx    # Welcome, Login, Register, ForgotPassword
│   │   ├── AppTabs.tsx      # Ana sekmeler (Home, Calendar, Appointments, Customers, Settings)
│   │   ├── AppointmentsStack.tsx
│   │   ├── CustomersStack.tsx
│   │   └── RootNavigator.tsx # Auth | App (tab’lar)
│   ├── screens/
│   │   ├── auth/            # Welcome, Login, Register, ForgotPassword
│   │   └── app/             # Home, Calendar, Appointments (List/Form), Customers (List/Detail/Form), Settings
│   ├── services/
│   │   ├── apiClient.ts     # axios instance, token/refresh interceptor (stub)
│   │   ├── mockStorage.ts   # AsyncStorage wrapper
│   │   ├── seedData.ts      # İlk açılışta örnek veri
│   │   ├── auth.service.ts
│   │   ├── appointments.service.ts
│   │   ├── customers.service.ts
│   │   ├── services.service.ts
│   │   └── staff.service.ts
│   ├── store/
│   │   ├── authStore.ts     # Giriş / çıkış / hydrate
│   │   └── themeStore.ts   # Açık/koyu tema (persisted)
│   ├── theme/
│   │   ├── index.ts         # lightTheme, darkTheme
│   │   └── ThemeContext.tsx
│   └── types/
│       └── index.ts         # User, Business, Service, Staff, Customer, Appointment
├── android/
├── ios/
└── package.json
```

## Kurulum

### Gereksinimler

- Node.js >= 18
- React Native ortamı: [Environment Setup](https://reactnative.dev/docs/environment-setup)
- Android: Android Studio, SDK, emülatör veya cihaz
- iOS: Xcode (yalnızca macOS), CocoaPods

### Komutlar

```bash
# Bağımlılıklar (zaten yüklü)
npm install

# Metro’yu başlat (ayrı terminal)
npm start

# Android
npm run android

# iOS (macOS)
cd ios && pod install && cd ..
npm run ios
```

## Ekranlar ve navigasyon

- **RootNavigator**: Giriş yapılmamışsa **AuthStack**, yapılmışsa **AppTabs**.
- **AuthStack**: Hoş geldiniz → Giriş / Kayıt / Şifremi unuttum.
- **AppTabs**:
  - **Ana Sayfa**: KPI + yaklaşan randevular
  - **Takvim**: Haftalık görünüm, hızlı randevu
  - **Randevular**: Liste, filtre, ekleme/düzenleme/iptal
  - **Müşteriler**: Liste, profil (notlar + geçmiş), ekleme/düzenleme
  - **Ayarlar**: İşletme bilgisi (sadece okuma), tema (açık/koyu), çıkış

## Veri modelleri

Backend ile uyumlu: `User`, `Business`, `Service`, `Staff`, `Customer`, `Appointment`. Tipler `src/types/index.ts` içinde.

## Servis katmanı ve API’ye geçiş

- `src/services/apiClient.ts`: Tek axios instance; ileride token ekleme ve 401’de refresh (şu an stub).
- `auth.service`, `appointments.service`, `customers.service`, `services.service`, `staff.service`: Aynı fonksiyon imzaları (list, get, create, update, delete / cancel) ile mock implementasyon; veri AsyncStorage’da.
- Gerçek API’ye geçerken sadece bu servislerin içini DRF endpoint’lerine çevirip `apiClient` kullanmak yeterli; sayfa ve store kodu aynı kalabilir.

## Türkçe arayüz

Tüm metinler Türkçe (butonlar, form etiketleri, sekme isimleri, hata mesajları). Tarih formatları `date-fns` ile `tr` locale kullanılıyor.

## Tema

Ayarlar ekranında “Karanlık mod” ile açık/koyu tema seçilir; tercih AsyncStorage’da saklanır.

## TypeScript

Proje `npx tsc --noEmit` ile hatasız derlenecek şekilde yapılandırıldı.
