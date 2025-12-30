# Struktura folderu public/images

```
public/images/
├── articles/          # Obrazy do artykułów
│   ├── react-19.jpg
│   ├── ai-tools.jpg
│   ├── web-performance.jpg
│   └── typescript.jpg
├── profiles/          # Awatary i zdjęcia profilowe
│   ├── maciej-rodzinka.jpg
│   ├── user-avatar.jpg
│   └── default-avatar.jpg
├── categories/        # Ikony kategorii
│   ├── javascript.jpg
│   ├── react.jpg
│   ├── nodejs.jpg
│   └── web-design.jpg
├── setup/            # Zdjęcia setupu (sprzęt)
│   ├── desk-setup.jpg
│   ├── monitors.jpg
│   ├── keyboard.jpg
│   └── workspace.jpg
└── general/          # Ogólne obrazy
    ├── logo.png
    ├── favicon.ico
    └── banner.jpg
```

## 📋 Jak używać:

### 1. Dodawanie obrazów do artykułów:
- Wrzuć obraz do: `public/images/articles/`
- W artykule użyj nazwy pliku: `react-19.jpg`
- System automatycznie wygeneruje URL: `/public/images/articles/react-19.jpg`

### 2. Awatary użytkowników:
- Wrzuć awatar do: `public/images/profiles/`
- Użyj nazwy: `maciej-rodzinka.jpg`
- Lub użyj Gravatar (automatycznie)

### 3. Ikony kategorii:
- Wrzuć ikonę do: `public/images/categories/`
- Nazwij jak kategorię: `javascript.jpg`

### 4. Zdjęcia setupu:
- Wrzuć zdjęcia do: `public/images/setup/`
- Użyj w sekcji setup

## 🎯 Przykłady użycia w kodzie:

```javascript
// W artykule
const imageUrl = ImageService.getArticleImage('react-19.jpg');

// W profilu
const avatarUrl = ImageService.getProfileImage('maciej-rodzinka.jpg');

// W kategoriach
const categoryIcon = ImageService.getCategoryImage('javascript.jpg');

// W setupie
const setupPhoto = ImageService.getSetupImage('desk-setup.jpg');
```

## ✅ Zalety tego rozwiązania:

1. **Pełna kontrola** - Ty decydujesz o obrazach
2. **Brak limitów** - tyle obrazów ile potrzebujesz
3. **Szybkość** - obrazy na GitHub Pages CDN
4. **Prosto** - wystarczy wrzucić pliki
5. **Darmowe** - żadnych dodatkowych kosztów

## 📝 Nazewnictwo plików:

- Używaj małych liter: `react-19.jpg`
- Bez spacji: `web-performance.jpg`
- Opisowe nazwy: `maciej-rodzinka-avatar.jpg`
- Standardowe formaty: `.jpg`, `.png`, `.webp`

---

**Wystarczy wrzucić obrazy do odpowiednich folderów i używać nazw plików w treści!** 🚀
