// Main App Script - inicjalizacja aplikacji
import AuthService from './src/services/auth-service.js';
import ApiService from './src/services/api-service.js';
import { formatDate, showSuccess, showError, setLoading } from './src/utils/helpers.js';

class App {
  constructor() {
    this.authService = AuthService;
    this.apiService = ApiService;
    this.init();
  }

  async init() {
    // Inicjalizacja po załadowaniu DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupApp());
    } else {
      this.setupApp();
    }
  }

  setupApp() {
    console.log('🚀 GIGAHERTZ Blog - Initializing...');
    
    // Setup form handlers
    this.setupAuthForms();
    this.setupCommentForms();
    this.setupArticleForms();
    
    // Setup UI updates
    this.setupUIListeners();
    
    // Load initial data
    this.loadInitialData();
    
    console.log('✅ App initialized successfully');
  }

  setupAuthForms() {
    // Login form
    const loginForm = document.querySelector('#loginModal .auth-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleLogin(loginForm);
      });
    }

    // Register form
    const registerForm = document.querySelector('#registerModal .auth-form');
    if (registerForm) {
      registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleRegister(registerForm);
      });
    }

    // Social login buttons
    const googleButtons = document.querySelectorAll('.btn-google');
    googleButtons.forEach(btn => {
      btn.addEventListener('click', async () => {
        await this.handleGoogleLogin();
      });
    });
  }

  setupCommentForms() {
    // Main comment form
    const commentForm = document.getElementById('commentForm');
    if (commentForm) {
      commentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleCommentSubmit(commentForm);
      });
    }

    // Reply forms
    const replyForms = document.querySelectorAll('.reply-form form');
    replyForms.forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleReplySubmit(form);
      });
    });
  }

  setupArticleForms() {
    // Article creation/editing forms (admin panel)
    const articleForms = document.querySelectorAll('.article-form');
    articleForms.forEach(form => {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await this.handleArticleSubmit(form);
      });
    });
  }

  setupUIListeners() {
    // Modal switches
    const switchLinks = document.querySelectorAll('.switch-auth');
    switchLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchAuthModal(e.target.dataset.target);
      });
    });

    // Close modals
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
      btn.addEventListener('click', () => this.closeModals());
    });

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        await this.handleLogout();
      });
    }
  }

  async handleLogin(form) {
    const email = form.querySelector('#email').value;
    const password = form.querySelector('#password').value;
    const submitBtn = form.querySelector('button[type="submit"]');

    try {
      setLoading(submitBtn, true);
      await this.authService.signIn(email, password);
      showSuccess('Zalogowano pomyślnie!', form);
      this.closeModals();
      form.reset();
    } catch (error) {
      showError(error, form);
    } finally {
      setLoading(submitBtn, false);
    }
  }

  async handleRegister(form) {
    const username = form.querySelector('#reg-username').value;
    const email = form.querySelector('#reg-email').value;
    const password = form.querySelector('#reg-password').value;
    const submitBtn = form.querySelector('button[type="submit"]');

    try {
      setLoading(submitBtn, true);
      await this.authService.signUp(email, password, username);
      showSuccess('Konto utworzone pomyślnie!', form);
      this.closeModals();
      form.reset();
    } catch (error) {
      showError(error, form);
    } finally {
      setLoading(submitBtn, false);
    }
  }

  async handleGoogleLogin() {
    try {
      await this.authService.signInWithGoogle();
      showSuccess('Zalogowano przez Google!');
      this.closeModals();
    } catch (error) {
      showError(error);
    }
  }

  async handleLogout() {
    try {
      await this.authService.signOut();
      showSuccess('Wylogowano pomyślnie!');
      window.location.href = '/';
    } catch (error) {
      showError(error);
    }
  }

  async handleCommentSubmit(form) {
    const textarea = form.querySelector('textarea');
    const articleId = window.location.pathname.split('/').pop().replace('.html', '');
    
    if (!this.authService.isAuthenticated()) {
      showError('Musisz być zalogowany, aby dodać komentarz!', form);
      return;
    }

    try {
      const commentData = {
        articleId: articleId,
        content: textarea.value,
        authorId: this.authService.currentUser.uid,
        authorName: this.authService.currentUser.displayName,
        authorEmail: this.authService.currentUser.email,
        createdAt: new Date()
      };

      await this.apiService.createComment(commentData);
      showSuccess('Komentarz dodany!', form);
      form.reset();
      
      // Reload comments
      this.loadComments(articleId);
    } catch (error) {
      showError(error, form);
    }
  }

  async handleReplySubmit(form) {
    const textarea = form.querySelector('textarea');
    const commentId = form.dataset.commentId;
    const articleId = window.location.pathname.split('/').pop().replace('.html', '');
    
    try {
      const replyData = {
        articleId: articleId,
        content: textarea.value,
        authorId: this.authService.currentUser.uid,
        authorName: this.authService.currentUser.displayName,
        authorEmail: this.authService.currentUser.email,
        parentId: commentId,
        createdAt: new Date()
      };

      await this.apiService.createComment(replyData);
      showSuccess('Odpowiedź dodana!', form);
      form.reset();
      form.closest('.reply-form').style.display = 'none';
      
      // Reload comments
      this.loadComments(articleId);
    } catch (error) {
      showError(error, form);
    }
  }

  async handleArticleSubmit(form) {
    const formData = new FormData(form);
    const articleData = {
      title: formData.get('title'),
      content: formData.get('content'),
      excerpt: formData.get('excerpt'),
      category: formData.get('category'),
      tags: formData.get('tags').split(',').map(tag => tag.trim()),
      status: formData.get('status') || 'draft',
      authorId: this.authService.currentUser.uid,
      authorName: this.authService.currentUser.displayName
    };

    try {
      const submitBtn = form.querySelector('button[type="submit"]');
      setLoading(submitBtn, true);

      if (formData.get('articleId')) {
        // Update existing article
        await this.apiService.updateArticle(formData.get('articleId'), articleData);
        showSuccess('Artykuł zaktualizowany!', form);
      } else {
        // Create new article
        await this.apiService.createArticle(articleData);
        showSuccess('Artykuł utworzony!', form);
      }

      // Redirect to articles list
      setTimeout(() => {
        window.location.href = '/admin/dashboard.html';
      }, 2000);
    } catch (error) {
      showError(error, form);
    }
  }

  async loadComments(articleId) {
    try {
      const comments = await this.apiService.getComments(articleId);
      this.renderComments(comments);
    } catch (error) {
      console.error('Error loading comments:', error);
    }
  }

  renderComments(comments) {
    const commentsList = document.querySelector('.comments-list');
    if (!commentsList) return;

    // Implement comment rendering logic
    commentsList.innerHTML = comments.map(comment => `
      <div class="comment" data-comment-id="${comment.id}">
        <img src="https://via.placeholder.com/50" alt="${comment.authorName}" class="comment-avatar">
        <div class="comment-content">
          <div class="comment-header">
            <div class="comment-meta">
              <span>${comment.authorName}</span>
              <span>${formatDate(comment.createdAt)}</span>
            </div>
          </div>
          <p>${comment.content}</p>
          <div class="comment-actions">
            <button class="comment-action">
              <i class="far fa-thumbs-up"></i> Like
            </button>
            <button class="comment-action reply-btn">
              <i class="far fa-comment"></i> Odpowiedz
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  async loadInitialData() {
    // Load articles for blog page
    if (window.location.pathname.includes('blog.html')) {
      await this.loadArticles();
    }

    // Load single article
    if (window.location.pathname.includes('article.html')) {
      const articleId = window.location.pathname.split('/').pop().replace('.html', '');
      await this.loadArticle(articleId);
      await this.loadComments(articleId);
    }

    // Load user profile
    if (window.location.pathname.includes('profile.html')) {
      await this.loadUserProfile();
    }

    // Load admin dashboard
    if (window.location.pathname.includes('admin/dashboard.html')) {
      await this.loadAdminDashboard();
    }
  }

  async loadArticles() {
    try {
      const articles = await this.apiService.getArticles();
      this.renderArticles(articles);
    } catch (error) {
      console.error('Error loading articles:', error);
    }
  }

  renderArticles(articles) {
    const articlesContainer = document.querySelector('.articles-container');
    if (!articlesContainer) return;

    articlesContainer.innerHTML = articles.map(article => `
      <article class="article-card">
        <div class="article-image">
          <img src="${article.image || 'https://via.placeholder.com/400x250'}" alt="${article.title}">
          <span class="category-tag">${article.category}</span>
        </div>
        <div class="article-content">
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <div class="meta">
            <span class="date">${formatDate(article.createdAt)}</span>
            <span class="read-time">${article.readTime || '5 min czytania'}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  switchAuthModal(target) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');

    if (target === 'login') {
      loginModal.style.display = 'flex';
      registerModal.style.display = 'none';
    } else {
      registerModal.style.display = 'flex';
      loginModal.style.display = 'none';
    }
  }

  closeModals() {
    const modals = document.querySelectorAll('.auth-modal');
    modals.forEach(modal => {
      modal.style.display = 'none';
    });
    document.body.style.overflow = '';
  }
}

// Inicjalizacja aplikacji
const app = new App();
export default app;
