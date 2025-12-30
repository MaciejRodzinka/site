// Auth Service - obsługa autentykacji Firebase
import { auth } from './firebase-config.js';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  sendPasswordResetEmail
} from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import ApiService from './api-service.js';

class AuthService {
  constructor() {
    this.currentUser = null;
    this.authListeners = [];
    this.initAuthListener();
  }

  // Inicjalizacja listenera zmian stanu autentykacji
  initAuthListener() {
    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
      this.notifyListeners(user);
      this.updateUI(user);
    });
  }

  // Logowanie email i hasłem
  async signIn(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      console.error('Login error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Rejestracja email i hasłem
  async signUp(email, password, displayName) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Aktualizacja profilu
      await updateProfile(userCredential.user, {
        displayName: displayName
      });

      // Tworzenie profilu użytkownika w Firestore
      await ApiService.createUserProfile(userCredential.user.uid, {
        email: email,
        displayName: displayName,
        bio: '',
        avatar: '',
        website: '',
        location: '',
        joinDate: new Date().toISOString()
      });

      return userCredential.user;
    } catch (error) {
      console.error('Registration error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Logowanie przez Google
  async signInWithGoogle() {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      // Tworzenie profilu użytkownika jeśli nie istnieje
      const user = result.user;
      const existingProfile = await ApiService.getUserProfile(user.uid);
      
      if (!existingProfile) {
        await ApiService.createUserProfile(user.uid, {
          email: user.email,
          displayName: user.displayName,
          bio: '',
          avatar: user.photoURL || '',
          website: '',
          location: '',
          joinDate: new Date().toISOString()
        });
      }

      return user;
    } catch (error) {
      console.error('Google sign-in error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Wylogowanie
  async signOut() {
    try {
      await signOut(auth);
      return true;
    } catch (error) {
      console.error('Sign out error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Resetowanie hasła
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (error) {
      console.error('Password reset error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Aktualizacja profilu użytkownika
  async updateProfile(profileData) {
    try {
      if (this.currentUser) {
        // Aktualizacja w Firebase Auth
        if (profileData.displayName) {
          await updateProfile(this.currentUser, {
            displayName: profileData.displayName
          });
        }

        // Aktualizacja w Firestore
        await ApiService.updateUserProfile(this.currentUser.uid, profileData);
        return true;
      }
      throw new Error('No authenticated user');
    } catch (error) {
      console.error('Profile update error:', error);
      throw this.getErrorMessage(error);
    }
  }

  // Pobieranie aktualnego użytkownika
  getCurrentUser() {
    return this.currentUser;
  }

  // Sprawdzanie czy użytkownik jest zalogowany
  isAuthenticated() {
    return this.currentUser !== null;
  }

  // Dodawanie listenera zmian stanu
  onAuthChange(callback) {
    this.authListeners.push(callback);
    // Wywołaj callback z aktualnym stanem
    callback(this.currentUser);
  }

  // Powiadamianie listenerów o zmianie stanu
  notifyListeners(user) {
    this.authListeners.forEach(callback => callback(user));
  }

  // Aktualizacja UI w zależności od stanu autentykacji
  updateUI(user) {
    // Ukrywanie/pokazywanie elementów zalogowanych/niezalogowanych
    const authButtons = document.querySelectorAll('.auth-buttons');
    const userDropdown = document.querySelectorAll('.user-dropdown');
    const loginLinks = document.querySelectorAll('a[href="#login"]');
    const registerLinks = document.querySelectorAll('a[href="#register"]');

    if (user) {
      // Użytkownik zalogowany
      authButtons.forEach(el => el.style.display = 'none');
      userDropdown.forEach(el => el.style.display = 'block');
      
      // Aktualizacja nazwy użytkownika w dropdown
      const userNameElements = document.querySelectorAll('.user-name');
      userNameElements.forEach(el => {
        el.textContent = user.displayName || user.email;
      });

      // Aktualizacja avatara
      const userAvatarElements = document.querySelectorAll('.user-avatar');
      userAvatarElements.forEach(el => {
        el.src = user.photoURL || 'https://via.placeholder.com/30';
      });
    } else {
      // Użytkownik niezalogowany
      authButtons.forEach(el => el.style.display = 'flex');
      userDropdown.forEach(el => el.style.display = 'none');
    }
  }

  // Tłumaczenie błędów Firebase
  getErrorMessage(error) {
    switch (error.code) {
      case 'auth/user-not-found':
        return 'Nie znaleziono użytkownika z tym adresem email.';
      case 'auth/wrong-password':
        return 'Nieprawidłowe hasło.';
      case 'auth/email-already-in-use':
        return 'Użytkownik z tym adresem email już istnieje.';
      case 'auth/weak-password':
        return 'Hasło jest zbyt słabe. Użyj co najmniej 6 znaków.';
      case 'auth/invalid-email':
        return 'Nieprawidłowy adres email.';
      case 'auth/user-disabled':
        return 'Konto użytkownika zostało wyłączone.';
      case 'auth/too-many-requests':
        return 'Zbyt wiele prób. Spróbuj ponownie później.';
      case 'auth/network-request-failed':
        return 'Problem z połączeniem. Sprawdź internet.';
      default:
        return 'Wystąpił błąd: ' + error.message;
    }
  }
}

export default new AuthService();
