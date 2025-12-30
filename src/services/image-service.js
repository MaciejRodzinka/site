// Statyczny serwis obrazów - rozwiązanie dla GitHub Pages
// Obrazy są przechowywane w folderze /public/images/

class ImageService {
  constructor() {
    this.baseUrl = window.location.origin;
    this.imagesPath = '/public/images';
  }

  // Pobranie URL obrazka na podstawie nazwy pliku
  getImageUrl(filename, folder = '') {
    if (!filename) return this.getPlaceholder();
    
    const path = folder ? `${this.imagesPath}/${folder}/${filename}` : `${this.imagesPath}/${filename}`;
    return `${this.baseUrl}${path}`;
  }

  // URL awatarów - używa Gravatar lub placeholder
  getAvatarUrl(email, size = 100) {
    if (email) {
      // Gravatar - darmowe awatary
      const hash = this.md5(email.toLowerCase().trim());
      return `https://www.gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
    }
    return this.getPlaceholder(size);
  }

  // Placeholder dla brakujących obrazów
  getPlaceholder(size = 400, text = 'Brak obrazka') {
    return `https://via.placeholder.com/${size}x${size}/4a6cf7/ffffff?text=${encodeURIComponent(text)}`;
  }

  // URL obrazka artykułu
  getArticleImage(filename) {
    return this.getImageUrl(filename, 'articles');
  }

  // URL obrazka profilowego
  getProfileImage(filename) {
    return this.getImageUrl(filename, 'profiles');
  }

  // URL obrazka kategorii
  getCategoryImage(filename) {
    return this.getImageUrl(filename, 'categories');
  }

  // URL obrazka setupu
  getSetupImage(filename) {
    return this.getImageUrl(filename, 'setup');
  }

  // Sprawdzenie czy obraz istnieje (asynchroniczne)
  async checkImageExists(url) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  // Pobranie URL z fallbackiem do placeholdera
  async getImageWithFallback(filename, folder = '', placeholderText = 'Brak obrazka') {
    const url = this.getImageUrl(filename, folder);
    
    if (await this.checkImageExists(url)) {
      return url;
    }
    
    return this.getPlaceholder(400, placeholderText);
  }

  // Generowanie nazwy pliku na podstawie tytułu
  generateFilename(title, extension = 'jpg') {
    const slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    
    return `${slug}.${extension}`;
  }

  // Prosta implementacja MD5 dla Gravatar
  md5(string) {
    // Użyj wbudowanej funkcji w przeglądarce
    return Array.from(new Uint8Array(
      crypto.subtle.digestSync('SHA-256', new TextEncoder().encode(string))
    )).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  // Lista dostępnych obrazów w folderze (do debugowania)
  async getAvailableImages(folder = '') {
    // Ta funkcja wymagałaby backendu do listowania plików
    // Na GitHub Pages można stworzyć statyczną listę lub użyć pre-defined listy
    console.log(`Available images in ${folder}: Check ${this.imagesPath}/${folder}/`);
    return [];
  }

  // Optymalizacja obrazów - dodanie parametrów jakości
  getOptimizedUrl(url, quality = 80, format = 'auto') {
    // Dla GitHub Pages obrazy są serwowane bez optymalizacji
    // Można dodać CDN w przyszłości
    return url;
  }
}

export default new ImageService();
