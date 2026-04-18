// Todo App - Gestion de Temps
// Fonctionnalités : CRUD tâches, gestion temps, catégories, recherche, filtres, stockage local, notifications

class TodoApp {
    constructor() {
        this.tasks = [];
        this.filteredTasks = [];
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.taskId = 0;
        this.notifications = [];
        this.notificationId = 0;
        this.isDarkMode = false;

        this.init();
        this.loadTasks();
        this.updateStats();
        this.renderTasks();
        this.initNotifications();
        this.updateCurrentTime();
    }

    init() {
        // Éléments DOM
        this.taskForm = document.getElementById('taskForm');
        this.tasksContainer = document.getElementById('tasksContainer');
        this.searchInput = document.getElementById('searchInput');
        this.currentDateElement = document.getElementById('currentDate');
        this.currentTimeElement = document.getElementById('currentTime');
        this.editModal = document.getElementById('editModal');
        this.editTaskForm = document.getElementById('editTaskForm');
        this.notificationContainer = document.getElementById('notificationContainer');
        this.loadingIndicator = document.getElementById('loadingIndicator');

        // Boutons
        this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.importBtn = document.getElementById('importBtn');
        this.clearFormBtn = document.getElementById('clearFormBtn');
        this.closeEditModal = document.getElementById('closeEditModal');
        this.cancelEditBtn = document.getElementById('cancelEditBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.notificationToggle = document.getElementById('notificationToggle');
        this.toggleForm = document.getElementById('toggleForm');
        this.refreshStats = document.getElementById('refreshStats');
        this.sortByDate = document.getElementById('sortByDate');
        this.sortByPriority = document.getElementById('sortByPriority');

        // Événements - Ajouter des vérifications de null
        if (this.taskForm) {
            this.taskForm.addEventListener('submit', (e) => this.addTask(e));
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        }
        if (this.clearCompletedBtn) {
            this.clearCompletedBtn.addEventListener('click', () => this.clearCompletedTasks());
        }
        if (this.exportBtn) {
            this.exportBtn.addEventListener('click', () => this.exportTasks());
        }
        if (this.importBtn) {
            this.importBtn.addEventListener('click', () => this.importTasks());
        }
        if (this.clearFormBtn) {
            this.clearFormBtn.addEventListener('click', () => this.clearForm());
        }
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        if (this.notificationToggle) {
            this.notificationToggle.addEventListener('click', () => this.showNotificationPanel());
        }
        if (this.toggleForm) {
            this.toggleForm.addEventListener('click', () => this.toggleFormVisibility());
        }
        if (this.refreshStats) {
            this.refreshStats.addEventListener('click', () => this.updateStats());
        }

        // Modal d'édition
        if (this.editTaskForm) {
            this.editTaskForm.addEventListener('submit', (e) => this.updateTask(e));
        }
        if (this.closeEditModal) {
            this.closeEditModal.addEventListener('click', () => this.hideEditModal());
        }
        if (this.cancelEditBtn) {
            this.cancelEditBtn.addEventListener('click', () => this.hideEditModal());
        }

        // Tri
        if (this.sortByDate) {
            this.sortByDate.addEventListener('click', () => this.sortTasks('date'));
        }
        if (this.sortByPriority) {
            this.sortByPriority.addEventListener('click', () => this.sortTasks('priority'));
        }

        // Filtres
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e));
        });

        // Date et heure actuelles
        this.updateCurrentDate();

        // Mise à jour périodique
        setInterval(() => {
            this.updateStats();
            this.updateCurrentTime();
            this.checkDueTasks();
        }, 60000); // Toutes les minutes

        // Vérification des tâches dues toutes les 5 minutes
        setInterval(() => this.checkDueTasks(), 300000);

        // Sauvegarde automatique toutes les 30 secondes
        setInterval(() => this.saveTasks(), 30000);
    }

    // === NOUVELLES MÉTHODES POUR LES AMÉLIORATIONS ===

    initNotifications() {
        this.loadNotifications();
        this.updateNotificationBadge();
    }

    updateCurrentTime() {
        if (this.currentTimeElement) {
            const now = new Date();
            this.currentTimeElement.textContent = now.toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('dark', this.isDarkMode);

        const icon = this.themeToggle.querySelector('i');
        if (this.isDarkMode) {
            icon.className = 'fas fa-sun text-yellow-500';
            this.showNotification('Mode sombre activé', 'info');
        } else {
            icon.className = 'fas fa-moon text-gray-600';
            this.showNotification('Mode clair activé', 'info');
        }

        localStorage.setItem('darkMode', this.isDarkMode.toString());
    }

    toggleFormVisibility() {
        const form = document.getElementById('taskForm');
        const icon = this.toggleForm.querySelector('i');

        if (form.style.display === 'none') {
            form.style.display = 'block';
            icon.className = 'fas fa-chevron-up text-lg';
        } else {
            form.style.display = 'none';
            icon.className = 'fas fa-chevron-down text-lg';
        }
    }

    sortTasks(type) {
        this.sortType = type;
        this.renderTasks();

        const message = type === 'date' ? 'Tri par date activé' : 'Tri par priorité activé';
        this.showNotification(message, 'info');
    }

    showNotificationPanel() {
        // Afficher un panneau avec les notifications récentes
        const panel = document.createElement('div');
        panel.className = 'fixed top-16 right-4 bg-white rounded-2xl shadow-2xl p-4 z-50 max-w-sm animate-slideInRight';
        panel.innerHTML = `
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-900">Notifications</h3>
                <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div id="notificationList" class="space-y-2 max-h-64 overflow-y-auto">
                ${this.notifications.slice(-5).reverse().map(notif => `
                    <div class="p-3 rounded-lg bg-${notif.type === 'success' ? 'green' : notif.type === 'error' ? 'red' : notif.type === 'warning' ? 'yellow' : 'blue'}-50 border border-${notif.type === 'success' ? 'green' : notif.type === 'error' ? 'red' : notif.type === 'warning' ? 'yellow' : 'blue'}-200">
                        <p class="text-sm text-gray-800">${notif.message}</p>
                        <p class="text-xs text-gray-500 mt-1">${new Date(notif.timestamp).toLocaleTimeString('fr-FR')}</p>
                    </div>
                `).join('') || '<p class="text-gray-500 text-sm">Aucune notification récente</p>'}
            </div>
        `;

        document.body.appendChild(panel);

        // Fermer automatiquement après 5 secondes
        setTimeout(() => {
            if (panel.parentElement) panel.remove();
        }, 5000);
    }

    showNotification(message, type = 'info') {
        const notification = {
            id: ++this.notificationId,
            message,
            type,
            timestamp: new Date().toISOString(),
            read: false
        };

        this.notifications.push(notification);
        this.saveNotifications();
        this.updateNotificationBadge();

        // Afficher la notification toast
        const toast = document.createElement('div');
        toast.className = `notification-toast p-4 rounded-xl shadow-lg border animate-slideInRight max-w-sm ${
            type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
            type === 'error' ? 'bg-red-50 border-red-200 text-red-800' :
            type === 'warning' ? 'bg-yellow-50 border-yellow-200 text-yellow-800' :
            'bg-blue-50 border-blue-200 text-blue-800'
        }`;

        toast.innerHTML = `
            <div class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                    <i class="fas ${
                        type === 'success' ? 'fa-check-circle text-green-600' :
                        type === 'error' ? 'fa-exclamation-circle text-red-600' :
                        type === 'warning' ? 'fa-exclamation-triangle text-yellow-600' :
                        'fa-info-circle text-blue-600'
                    } text-lg"></i>
                </div>
                <div class="flex-1">
                    <p class="text-sm font-medium">${message}</p>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="flex-shrink-0 text-gray-400 hover:text-gray-600">
                    <i class="fas fa-times text-sm"></i>
                </button>
            </div>
        `;

        this.notificationContainer.appendChild(toast);

        // Animation d'entrée
        setTimeout(() => toast.classList.add('animate-fadeIn'), 100);

        // Supprimer automatiquement après 4 secondes
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.add('animate-fadeOut');
                setTimeout(() => toast.remove(), 300);
            }
        }, 4000);
    }

    updateNotificationBadge() {
        const unreadCount = this.notifications.filter(n => !n.read).length;
        const badge = document.getElementById('notificationBadge');

        if (unreadCount > 0) {
            badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    checkDueTasks() {
        const now = new Date();
        const fiveMinutesFromNow = new Date(now.getTime() + 5 * 60 * 1000);

        this.tasks.forEach(task => {
            if (!task.completed && task.dueDate) {
                const dueDate = new Date(task.dueDate);

                // Notification 5 minutes avant l'échéance
                if (dueDate > now && dueDate <= fiveMinutesFromNow) {
                    this.showNotification(`La tâche "${task.title}" arrive bientôt à échéance !`, 'warning');
                }

                // Notification si la tâche est en retard
                if (dueDate < now && !this.notifications.some(n =>
                    n.message.includes(task.title) && n.type === 'error' &&
                    new Date(n.timestamp) > new Date(now.getTime() - 60 * 60 * 1000) // Pas de notification répétée dans l'heure
                )) {
                    this.showNotification(`La tâche "${task.title}" est en retard !`, 'error');
                }
            }
        });
    }

    importTasks() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';

        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const importedTasks = JSON.parse(event.target.result);

                        if (Array.isArray(importedTasks)) {
                            // Fusionner avec les tâches existantes
                            const existingIds = new Set(this.tasks.map(t => t.id));
                            const newTasks = importedTasks.filter(t => !existingIds.has(t.id));

                            this.tasks.push(...newTasks);
                            this.saveTasks();
                            this.updateStats();
                            this.renderTasks();

                            this.showNotification(`${newTasks.length} tâche(s) importée(s) avec succès !`, 'success');
                        } else {
                            throw new Error('Format de fichier invalide');
                        }
                    } catch (error) {
                        this.showNotification('Erreur lors de l\'importation : ' + error.message, 'error');
                    }
                };
                reader.readAsText(file);
            }
        };

        input.click();
    }

    saveNotifications() {
        // Garder seulement les 50 dernières notifications
        if (this.notifications.length > 50) {
            this.notifications = this.notifications.slice(-50);
        }
        localStorage.setItem('notifications', JSON.stringify(this.notifications));
        localStorage.setItem('notificationId', this.notificationId.toString());
    }

    loadNotifications() {
        const saved = localStorage.getItem('notifications');
        const savedId = localStorage.getItem('notificationId');

        if (saved) {
            this.notifications = JSON.parse(saved);
        }

        if (savedId) {
            this.notificationId = parseInt(savedId);
        }
    }

    updateCurrentDate() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        this.currentDateElement.textContent = now.toLocaleDateString('fr-FR', options);
    }

    addTask(e) {
        e.preventDefault();

        const title = document.getElementById('taskTitle').value.trim();
        if (!title) {
            this.showNotification('Le titre de la tâche est requis', 'error');
            return;
        }

        const task = {
            id: ++this.taskId,
            title,
            description: document.getElementById('taskDescription').value.trim(),
            category: document.getElementById('taskCategory').value,
            priority: document.getElementById('taskPriority').value,
            dueDate: document.getElementById('taskDueDate').value,
            duration: parseInt(document.getElementById('taskDuration').value) || 0,
            completed: false,
            createdAt: new Date().toISOString(),
            completedAt: null
        };

        this.tasks.push(task);
        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.clearForm();
        this.showNotification('Tâche ajoutée avec succès !', 'success');

        // Animation du formulaire
        this.taskForm.classList.add('animate-bounce');
        setTimeout(() => this.taskForm.classList.remove('animate-bounce'), 1000);
    }

    updateTask(e) {
        e.preventDefault();

        const id = parseInt(document.getElementById('editTaskId').value);
        const taskIndex = this.tasks.findIndex(task => task.id === id);

        if (taskIndex === -1) return;

        this.tasks[taskIndex] = {
            ...this.tasks[taskIndex],
            title: document.getElementById('editTaskTitle').value.trim(),
            description: document.getElementById('editTaskDescription').value.trim(),
            category: document.getElementById('editTaskCategory').value,
            priority: document.getElementById('editTaskPriority').value,
            dueDate: document.getElementById('editTaskDueDate').value,
            duration: parseInt(document.getElementById('editTaskDuration').value) || 0
        };

        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.hideEditModal();
        this.showNotification('Tâche mise à jour !', 'success');
    }

    deleteTask(id) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
            this.showNotification('Tâche supprimée', 'success');
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.updateStats();
            this.renderTasks();

            const message = task.completed ? 'Tâche terminée !' : 'Tâche marquée comme en cours';
            this.showNotification(message, 'success');
        }
    }

    clearCompletedTasks() {
        if (this.tasks.some(task => task.completed)) {
            if (confirm('Supprimer toutes les tâches terminées ?')) {
                this.tasks = this.tasks.filter(task => !task.completed);
                this.saveTasks();
                this.updateStats();
                this.renderTasks();
                this.showNotification('Tâches terminées supprimées', 'success');
            }
        } else {
            this.showNotification('Aucune tâche terminée à supprimer', 'warning');
        }
    }

    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

        const exportFileDefaultName = `todo-tasks-${new Date().toISOString().split('T')[0]}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();

        this.showNotification('Tâches exportées !', 'success');
    }

    setFilter(e) {
        const filter = e.target.dataset.filter;

        // Mise à jour des boutons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        this.currentFilter = filter;
        this.renderTasks();
    }

    handleSearch(e) {
        this.currentSearch = e.target.value.toLowerCase();
        this.renderTasks();
    }

    filterTasks() {
        this.filteredTasks = this.tasks.filter(task => {
            // Filtre par statut
            let statusMatch = true;
            switch (this.currentFilter) {
                case 'pending':
                    statusMatch = !task.completed;
                    break;
                case 'completed':
                    statusMatch = task.completed;
                    break;
                case 'overdue':
                    statusMatch = this.isOverdue(task);
                    break;
            }

            // Filtre par recherche
            const searchMatch = !this.currentSearch ||
                task.title.toLowerCase().includes(this.currentSearch) ||
                task.description.toLowerCase().includes(this.currentSearch) ||
                task.category.toLowerCase().includes(this.currentSearch);

            return statusMatch && searchMatch;
        });

        // Tri selon le type sélectionné
        if (this.sortType === 'date') {
            this.filteredTasks.sort((a, b) => {
                if (a.dueDate && b.dueDate) {
                    return new Date(a.dueDate) - new Date(b.dueDate);
                }
                if (a.dueDate) return -1;
                if (b.dueDate) return 1;
                return new Date(b.createdAt) - new Date(a.createdAt);
            });
        } else {
            // Tri par priorité puis par date
            this.filteredTasks.sort((a, b) => {
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
                if (priorityDiff !== 0) return priorityDiff;

                if (a.dueDate && b.dueDate) {
                    return new Date(a.dueDate) - new Date(b.dueDate);
                }
                if (a.dueDate) return -1;
                if (b.dueDate) return 1;
                return 0;
            });
        }
    }

    isOverdue(task) {
        if (!task.dueDate || task.completed) return false;
        return new Date(task.dueDate) < new Date();
    }

    renderTasks() {
        this.filterTasks();

        const container = this.tasksContainer;
        if (!container) return; // Sortir si le conteneur n'existe pas

        container.innerHTML = '';

        if (this.filteredTasks.length === 0) {
            const emptyState = document.getElementById('emptyState');
            if (emptyState) {
                emptyState.style.display = 'block';
            }
            const taskCount = document.getElementById('taskCount');
            if (taskCount) {
                taskCount.textContent = '0 tâche(s)';
            }
            return;
        }

        const emptyState = document.getElementById('emptyState');
        if (emptyState) {
            emptyState.style.display = 'none';
        }
        const taskCount = document.getElementById('taskCount');
        if (taskCount) {
            taskCount.textContent = `${this.filteredTasks.length} tâche(s)`;
        }

        this.filteredTasks.forEach((task, index) => {
            const taskElement = this.createTaskElement(task, index);
            container.appendChild(taskElement);
        });
    }

    createTaskElement(task, index) {
        const div = document.createElement('div');
        div.className = `task-card p-4 rounded-lg border animate-fadeIn`;
        div.style.animationDelay = `${index * 0.1}s`;

        // Classes CSS selon l'état
        if (task.completed) div.classList.add('completed');
        if (this.isOverdue(task)) div.classList.add('overdue');
        if (task.priority === 'high') div.classList.add('high-priority');
        if (task.priority === 'medium') div.classList.add('medium-priority');

        const dueDate = task.dueDate ? new Date(task.dueDate) : null;
        const isOverdue = this.isOverdue(task);

        div.innerHTML = `
            <div class="flex items-start justify-between">
                <div class="flex items-start space-x-3 flex-1">
                    <input type="checkbox"
                           ${task.completed ? 'checked' : ''}
                           onchange="todoApp.toggleTask(${task.id})"
                           class="mt-1 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500">

                    <div class="flex-1 min-w-0">
                        <div class="flex items-center space-x-2 mb-1">
                            <h3 class="text-lg font-semibold text-gray-900 ${task.completed ? 'line-through text-gray-500' : ''} line-clamp-1">
                                ${this.escapeHtml(task.title)}
                            </h3>
                            <span class="priority-badge priority-${task.priority}">
                                ${task.priority === 'high' ? 'Élevée' : task.priority === 'medium' ? 'Moyenne' : 'Faible'}
                            </span>
                            <span class="category-tag category-${task.category}">
                                ${task.category}
                            </span>
                        </div>

                        ${task.description ? `
                            <p class="text-gray-600 mb-2 line-clamp-2">${this.escapeHtml(task.description)}</p>
                        ` : ''}

                        <div class="flex items-center space-x-4 text-sm text-gray-500">
                            ${dueDate ? `
                                <div class="flex items-center space-x-1 ${isOverdue ? 'text-red-600 font-semibold' : ''}">
                                    <i class="fas fa-calendar-alt"></i>
                                    <span>${dueDate.toLocaleDateString('fr-FR')} à ${dueDate.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})}</span>
                                    ${isOverdue ? '<i class="fas fa-exclamation-triangle ml-1"></i>' : ''}
                                </div>
                            ` : ''}

                            ${task.duration > 0 ? `
                                <div class="flex items-center space-x-1">
                                    <i class="fas fa-clock"></i>
                                    <span>${task.duration} min</span>
                                </div>
                            ` : ''}

                            <div class="flex items-center space-x-1">
                                <i class="fas fa-plus-circle"></i>
                                <span>${new Date(task.createdAt).toLocaleDateString('fr-FR')}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="flex items-center space-x-2 ml-4">
                    <button onclick="todoApp.editTask(${task.id})"
                            class="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="todoApp.deleteTask(${task.id})"
                            class="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

        return div;
    }

    editTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (!task) return;

        document.getElementById('editTaskId').value = task.id;
        document.getElementById('editTaskTitle').value = task.title;
        document.getElementById('editTaskDescription').value = task.description;
        document.getElementById('editTaskCategory').value = task.category;
        document.getElementById('editTaskPriority').value = task.priority;
        document.getElementById('editTaskDueDate').value = task.dueDate || '';
        document.getElementById('editTaskDuration').value = task.duration || '';

        this.showEditModal();
    }

    showEditModal() {
        if (this.editModal) {
            this.editModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hideEditModal() {
        if (this.editModal) {
            this.editModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    }

    clearForm() {
        if (this.taskForm) {
            this.taskForm.reset();
        }
        const titleInput = document.getElementById('taskTitle');
        if (titleInput) {
            titleInput.focus();
        }
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;
        const overdue = this.tasks.filter(task => this.isOverdue(task)).length;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

        // Mise à jour des statistiques principales avec vérifications
        const setTextContent = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        setTextContent('totalTasks', total);
        setTextContent('completedTasks', completed);
        setTextContent('pendingTasks', pending);
        setTextContent('overdueTasks', overdue);
        setTextContent('completionRate', `${completionRate}%`);

        // Barre de progression
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        if (progressBar) {
            progressBar.style.width = `${completionRate}%`;
            progressBar.classList.add('animate-pulse');
            setTimeout(() => progressBar.classList.remove('animate-pulse'), 1000);
        }
        if (progressText) {
            progressText.textContent = `${completionRate}%`;
        }

        // Statistiques par catégorie
        const categories = {
            travail: this.tasks.filter(t => t.category === 'travail').length,
            personnel: this.tasks.filter(t => t.category === 'personnel').length,
            urgent: this.tasks.filter(t => t.category === 'urgent').length,
            loisirs: this.tasks.filter(t => t.category === 'loisirs').length
        };

        setTextContent('workCount', categories.travail);
        setTextContent('personalCount', categories.personnel);
        setTextContent('urgentCount', categories.urgent);
        setTextContent('leisureCount', categories.loisirs);

        // Notifications pour les tâches en retard
        if (overdue > 0 && !this.notifications.some(n =>
            n.message.includes('en retard') &&
            new Date(n.timestamp) > new Date(Date.now() - 5 * 60 * 1000) // Pas plus d'une fois toutes les 5 minutes
        )) {
            this.showNotification(`Vous avez ${overdue} tâche(s) en retard !`, 'warning');
        }
    }

    saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        localStorage.setItem('todoTaskId', this.taskId.toString());
    }

    loadTasks() {
        const savedTasks = localStorage.getItem('todoTasks');
        const savedTaskId = localStorage.getItem('todoTaskId');

        if (savedTasks) {
            this.tasks = JSON.parse(savedTasks);
        }

        if (savedTaskId) {
            this.taskId = parseInt(savedTaskId);
        }
    }

    showToast(message, type = 'success') {
        // Redirection vers le nouveau système de notifications
        this.showNotification(message, type);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialisation de l'application
const todoApp = new TodoApp();

// Fonctions globales pour les événements onclick
function toggleTask(id) {
    todoApp.toggleTask(id);
}

function editTask(id) {
    todoApp.editTask(id);
}

function deleteTask(id) {
    todoApp.deleteTask(id);
}