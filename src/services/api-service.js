// API Service - komunikacja z Firebase
import axios from 'axios';
import { db } from './firebase-config.js';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy, limit, where } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';

class ApiService {
  constructor() {
    this.baseURL = window.location.origin;
  }

  // Artykuły
  async getArticles() {
    try {
      const articlesRef = collection(db, 'articles');
      const q = query(articlesRef, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching articles:', error);
      throw error;
    }
  }

  async getArticle(id) {
    try {
      const docRef = doc(db, 'articles', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Error fetching article:', error);
      throw error;
    }
  }

  async createArticle(articleData) {
    try {
      const articlesRef = collection(db, 'articles');
      const docRef = await addDoc(articlesRef, {
        ...articleData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return { id: docRef.id, ...articleData };
    } catch (error) {
      console.error('Error creating article:', error);
      throw error;
    }
  }

  async updateArticle(id, articleData) {
    try {
      const docRef = doc(db, 'articles', id);
      await updateDoc(docRef, {
        ...articleData,
        updatedAt: new Date()
      });
      return { id, ...articleData };
    } catch (error) {
      console.error('Error updating article:', error);
      throw error;
    }
  }

  async deleteArticle(id) {
    try {
      const docRef = doc(db, 'articles', id);
      await deleteDoc(docRef);
      return true;
    } catch (error) {
      console.error('Error deleting article:', error);
      throw error;
    }
  }

  // Komentarze
  async getComments(articleId) {
    try {
      const commentsRef = collection(db, 'comments');
      const q = query(commentsRef, where('articleId', '==', articleId), orderBy('createdAt', 'asc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  }

  async createComment(commentData) {
    try {
      const commentsRef = collection(db, 'comments');
      const docRef = await addDoc(commentsRef, {
        ...commentData,
        createdAt: new Date()
      });
      return { id: docRef.id, ...commentData };
    } catch (error) {
      console.error('Error creating comment:', error);
      throw error;
    }
  }

  // Użytkownicy
  async getUserProfile(userId) {
    try {
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw error;
    }
  }

  async updateUserProfile(userId, profileData) {
    try {
      const docRef = doc(db, 'users', userId);
      await updateDoc(docRef, {
        ...profileData,
        updatedAt: new Date()
      });
      return { id: userId, ...profileData };
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  async createUserProfile(userId, profileData) {
    try {
      const usersRef = collection(db, 'users');
      const docRef = await addDoc(usersRef, {
        userId,
        ...profileData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return { id: docRef.id, userId, ...profileData };
    } catch (error) {
      console.error('Error creating user profile:', error);
      throw error;
    }
  }

  // Kategorie
  async getCategories() {
    try {
      const categoriesRef = collection(db, 'categories');
      const snapshot = await getDocs(categoriesRef);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }
}

export default new ApiService();
