// Firebase Admin Functions - do zarządzania backendem
// Używane w Cloud Functions lub skryptach admina

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

// Inicjalizacja Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://TUTAJ_PROJECT_ID.firebaseio.com"
});

const db = admin.firestore();

class AdminService {
  // Zarządzanie artykułami
  static async getAllArticles() {
    const snapshot = await db.collection('articles').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  static async getArticleStats() {
    const articles = await this.getAllArticles();
    const published = articles.filter(a => a.status === 'published').length;
    const drafts = articles.filter(a => a.status === 'draft').length;
    
    return {
      total: articles.length,
      published,
      drafts
    };
  }

  static async getUserStats() {
    const usersSnapshot = await db.collection('users').get();
    const totalUsers = usersSnapshot.size;
    
    // Aktywni użytkownicy (ostatnie 30 dni)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const activeUsers = usersSnapshot.docs.filter(doc => {
      const user = doc.data();
      return user.lastLogin && user.lastLogin.toDate() > thirtyDaysAgo;
    }).length;

    return {
      total: totalUsers,
      active: activeUsers
    };
  }

  static async getCommentStats() {
    const commentsSnapshot = await db.collection('comments').get();
    const totalComments = commentsSnapshot.size;
    
    // Komentarze z ostatnich 7 dni
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentComments = commentsSnapshot.docs.filter(doc => {
      const comment = doc.data();
      return comment.createdAt && comment.createdAt.toDate() > sevenDaysAgo;
    }).length;

    return {
      total: totalComments,
      recent: recentComments
    };
  }

  static async getDashboardStats() {
    const [articleStats, userStats, commentStats] = await Promise.all([
      this.getArticleStats(),
      this.getUserStats(),
      this.getCommentStats()
    ]);

    return {
      articles: articleStats,
      users: userStats,
      comments: commentStats
    };
  }

  // Zarządzanie użytkownikami
  static async getAllUsers() {
    const snapshot = await db.collection('users').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  static async updateUserRole(userId, role) {
    await db.collection('users').doc(userId).update({ role });
  }

  static async deleteUser(userId) {
    await db.collection('users').doc(userId).delete();
  }

  // Zarządzanie kategoriami
  static async createCategory(categoryData) {
    const docRef = await db.collection('categories').add({
      ...categoryData,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    return { id: docRef.id, ...categoryData };
  }

  static async getAllCategories() {
    const snapshot = await db.collection('categories').get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  // Czyszczenie danych
  static async cleanupOldComments() {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const oldComments = await db.collection('comments')
      .where('createdAt', '<', thirtyDaysAgo)
      .get();

    const batch = db.batch();
    oldComments.docs.forEach(doc => {
      batch.delete(doc.ref);
    });

    await batch.commit();
    return oldComments.size;
  }

  // Eksport danych
  static async exportData() {
    const [articles, users, comments] = await Promise.all([
      this.getAllArticles(),
      this.getAllUsers(),
      db.collection('comments').get().then(snapshot => 
        snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      )
    ]);

    return {
      articles,
      users,
      comments,
      exportedAt: new Date()
    };
  }
}

module.exports = AdminService;
