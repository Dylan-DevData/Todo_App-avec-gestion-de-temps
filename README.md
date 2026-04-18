# Todo App - Gestion de Temps

Une application de gestion des tâches moderne et ergonomique, construite avec HTML5, CSS3, JavaScript ES6+ et TailwindCSS.

## ✨ Fonctionnalités

### 🎯 Gestion des Tâches
- ✅ Ajouter des tâches avec titre, description, catégorie et priorité
- ✅ Modifier et supprimer des tâches
- ✅ Marquer les tâches comme terminées
- ✅ Gestion des dates d'échéance avec alertes de retard

### ⏰ Gestion du Temps
- 🕒 Durée estimée pour chaque tâche
- 📅 Dates d'échéance précises (date + heure)
- ⚠️ Alertes visuelles pour les tâches en retard
- 📊 Statistiques en temps réel

### 🔍 Recherche & Filtrage
- 🔎 Recherche en temps réel par titre, description ou catégorie
- 🏷️ Filtrage par statut (Toutes, En cours, Terminées, En retard)
- 📂 Organisation par catégories (Travail, Personnel, Urgent, Loisirs)

### 📊 Tableaux de Bord
- 📈 Statistiques complètes (Total, Terminées, En cours, En retard)
- 🎨 Interface responsive avec animations fluides
- 🌙 Design moderne avec gradients et effets visuels

### 💾 Persistance des Données
- 💿 Stockage local automatique (localStorage)
- 📤 Export des tâches en JSON
- 🔄 Synchronisation en temps réel

## 🚀 Démarrage Rapide

### Prérequis
- Navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Pas de serveur requis - fonctionne en local

### Installation

1. **Télécharger le projet**
   ```bash
   git clone https://github.com/username/todo-app-gestion-temps.git
   cd todo-app-gestion-temps
   ```

2. **Ouvrir dans le navigateur**
   - Double-cliquez sur `index.html`
   - Ou utilisez un serveur local :
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js (avec http-server)
     npx http-server

     # PHP
     php -S localhost:8000
     ```

3. **Accéder à l'application**
   - Ouvrez `http://localhost:8000` dans votre navigateur

## 📁 Structure du Projet

```
todo-app-gestion-temps/
├── index.html          # Structure HTML principale
├── styles.css          # Styles CSS personnalisés + animations
├── script.js           # Logique JavaScript (ES6+ classes)
├── package.json        # Configuration du projet
├── .gitignore          # Fichiers à ignorer
└── README.md           # Cette documentation
```

## 🛠️ Technologies Utilisées

### Frontend
- **HTML5** - Structure sémantique et accessible
- **CSS3** - Animations, transitions et responsive design
- **TailwindCSS** - Framework CSS utilitaire (via CDN)
- **JavaScript ES6+** - Classes, modules, async/await

### Librairies Externes
- **Font Awesome** - Icônes vectorielles
- **Google Fonts (Inter)** - Typographie moderne

### APIs & Stockage
- **localStorage** - Persistance des données côté client
- **JSON** - Format d'échange pour l'export

## 🎨 Fonctionnalités Détaillées

### Interface Utilisateur
- **Responsive Design** : Optimisé pour desktop, tablette et mobile
- **Animations Fluides** : Transitions CSS3 et animations JavaScript
- **Thème Sombre** : Support automatique du mode sombre du système
- **Accessibilité** : Focus visible, contraste élevé, navigation clavier

### Gestion des Tâches
```javascript
// Exemple de structure d'une tâche
{
  id: 1,
  title: "Réunion équipe",
  description: "Discussion sur les objectifs Q2",
  category: "travail",
  priority: "high",
  dueDate: "2024-01-15T14:30",
  duration: 60,
  completed: false,
  createdAt: "2024-01-10T09:00:00.000Z",
  completedAt: null
}
```

### Système de Priorités
- 🔴 **Élevée** - Tâches critiques (bordure orange)
- 🔵 **Moyenne** - Tâches importantes (bordure bleue)
- 🟢 **Faible** - Tâches secondaires (bordure verte)

### Catégories Disponibles
- 💼 **Travail** - Tâches professionnelles
- 👤 **Personnel** - Tâches privées
- 🚨 **Urgent** - Tâches prioritaires
- 🎯 **Loisirs** - Activités de détente

## 📱 Responsive Design

### Breakpoints
- **Mobile** : < 768px - Grille 1 colonne
- **Tablette** : 768px - 1024px - Grille adaptée
- **Desktop** : > 1024px - Interface complète

### Optimisations Mobile
- Touch-friendly boutons
- Swipe gestures (futur)
- Optimisation des formulaires
- Navigation simplifiée

## 🔧 API et Intégrations

### localStorage API
```javascript
// Sauvegarde automatique
localStorage.setItem('todoTasks', JSON.stringify(tasks));

// Chargement au démarrage
const savedTasks = JSON.parse(localStorage.getItem('todoTasks'));
```

### Export JSON
```javascript
// Export des tâches
const dataStr = JSON.stringify(tasks, null, 2);
const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
```

## 🎯 Scripts Disponibles

```bash
# Démarrage du serveur de développement
npm run dev

# Démarrage du serveur de production
npm start

# Nettoyage des dépendances
npm run clean
```

## 🌟 Fonctionnalités Avancées

### Animations et Transitions
- **FadeIn** : Apparition progressive des éléments
- **SlideIn** : Animation d'entrée latérale
- **Bounce** : Effet rebond pour les actions
- **Hover Effects** : Interactions visuelles

### Gestion d'État
- **État Global** : Classe TodoApp gérant l'état
- **Filtres Dynamiques** : Mise à jour en temps réel
- **Recherche Instantanée** : Filtrage côté client

### Validation et Sécurité
- **Validation HTML5** : Champs requis et types
- **Sanitization** : Échappement du HTML
- **Gestion d'Erreurs** : Try/catch et messages utilisateur

## 📊 Métriques et Statistiques

### Indicateurs Clés
- **Total des Tâches** : Nombre total créé
- **Tâches Terminées** : Pourcentage d'achèvement
- **Tâches en Cours** : Actuellement actives
- **Tâches en Retard** : Nécessitant attention

### Visualisations
- **Barres de Progression** : Avancement des tâches
- **Badges Colorés** : Statut et priorité
- **Icônes Contextuelles** : Type d'information

## 🔮 Évolutions Futures

### Fonctionnalités Planifiées
- [ ] **Notifications Push** : Rappels automatiques
- [ ] **Synchronisation Cloud** : Sauvegarde en ligne
- [ ] **Partage d'Équipe** : Collaboration multi-utilisateur
- [ ] **Thèmes Personnalisables** : Choix des couleurs
- [ ] **Import/Export Avancé** : Formats multiples
- [ ] **Pomodoro Timer** : Technique de gestion du temps
- [ ] **Statistiques Détaillées** : Graphiques et rapports
- [ ] **Rappels par Email** : Notifications externes

### Améliorations Techniques
- [ ] **PWA** : Application web progressive
- [ ] **Service Worker** : Fonctionnement hors ligne
- [ ] **IndexedDB** : Stockage avancé
- [ ] **WebSockets** : Synchronisation temps réel
- [ ] **Tests Unitaires** : Couverture de code
- [ ] **Performance** : Optimisations bundle

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Distribué sous la licence MIT. Voir `LICENSE` pour plus d'informations.

## 📞 Support

- 📧 **Email** : support@todoapp.com
- 🐛 **Issues** : [GitHub Issues](https://github.com/username/todo-app-gestion-temps/issues)
- 📖 **Documentation** : [Wiki](https://github.com/username/todo-app-gestion-temps/wiki)

## 🙏 Remerciements

- **TailwindCSS** pour le framework CSS
- **Font Awesome** pour les icônes
- **Google Fonts** pour la typographie
- **Open Source Community** pour l'inspiration

---

**Développé avec ❤️ pour une meilleure gestion du temps**