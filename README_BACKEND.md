# GIGAHERTZ Blog - Backend Setup

## 📁 Struktura plików backendu:

```
site/
├── src/
│   ├── config/
│   │   └── firebase-config.js     # Konfiguracja Firebase
│   ├── services/
│   │   ├── auth-service.js        # Autentykacja
│   │   └── api-service.js         # Komunikacja z API
│   ├── utils/
│   │   └── helpers.js             # Funkcje pomocnicze
│   └── app.js                     # Główna aplikacja
├── backend/
│   ├── admin-service.js          # Funkcje admina
│   ├── firestore.rules.dev        # Security Rules (dev)
│   ├── firestore.rules.prod       # Security Rules (prod)
│   └── serviceAccountKey.json     # Klucz serwisowy (do wklejenia)
├── .env.example                   # Template zmiennych środowiskowych
├── .github/workflows/
│   └── deploy.yml                 # GitHub Actions deployment
└── package.json                   # Zależności projektu
```

## 🚀 Co zostało przygotowane:

### ✅ **Pliki konfiguracyjne:**
- `firebase-config.js` - konfiguracja Firebase (wklej dane)
- `package.json` - zależności (axios, firebase)
- `.env.example` - template zmiennych środowiskowych

### ✅ **Serwisy:**
- `auth-service.js` - pełna obsługa logowania/rejestracji
- `api-service.js` - komunikacja z Firestore
- `helpers.js` - funkcje pomocnicze (formatowanie, walidacja)

### ✅ **Aplikacja:**
- `app.js` - główna klasa aplikacji
- Obsługa formularzy (logowanie, rejestracja, komentarze)
- Automatyczne UI updates
- Error handling

### ✅ **Backend Admin:**
- `admin-service.js` - funkcje zarządzania
- Security Rules (dev + prod)
- GitHub Actions deployment

### ✅ **Deployment:**
- GitHub Actions workflow
- Automatyczne deployment na GitHub Pages
- Integracja z Firebase

## 📋 **CO TERAZ ZROBIĆ:**

### 1. **Uzupełnij dane w plikach:**
- `src/config/firebase-config.js` - wklej dane z panelu Firebase
- `backend/serviceAccountKey.json` - wklej klucz serwisowy

### 2. **Zainstaluj zależności:**
```bash
npm install
```

### 3. **Dodaj skrypt do HTML:**
W każdym pliku HTML dodaj przed `</body>`:
```html
<script type="module" src="/src/app.js"></script>
```

### 4. **Skonfiguruj GitHub Pages:**
- Settings → Pages → Source: Deploy from branch
- Dodaj GitHub Secrets (FIREBASE_PROJECT_ID, FIREBASE_TOKEN)

### 5. **Testuj lokalnie:**
```bash
npm run dev
```

## 🔧 **Integracja z istniejącymi formularzami:**

Formularze automatycznie połączą się z backendem dzięki:
- ID elementów (`#loginModal`, `#registerModal`, `#commentForm`)
- Klasy CSS (`.auth-form`, `.comment-form`)
- Event listeners w `app.js`

## ⚡ **Gotowe funkcjonalności:**

✅ Logowanie email/hasło  
✅ Rejestracja nowych użytkowników  
✅ Logowanie przez Google  
✅ Dodawanie komentarzy  
✅ Odpowiedzi na komentarze  
✅ Zarządzanie artykułami  
✅ Profile użytkowników  
✅ Panel admina  
✅ Real-time updates  

## 🎯 **Kolejne kroki:**

1. Uzupełnij dane konfiguracyjne
2. Przetestuj lokalnie  
3. Wdróż na GitHub Pages
4. Skonfiguruj domeny w Firebase
5. Testuj w środowisku produkcyjnym

---

**Wszystko jest gotowe do integracji! Wystarczy uzupełnić dane konfiguracyjne i działa.** 🚀
