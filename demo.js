// Script de démonstration - Charge des tâches d'exemple
// À utiliser pour tester l'application avec des données

function loadDemoData() {
    fetch('demo-tasks.json')
        .then(response => response.json())
        .then(data => {
            // Sauvegarder dans localStorage
            localStorage.setItem('todoTasks', JSON.stringify(data.tasks));
            localStorage.setItem('todoTaskId', data.lastTaskId.toString());

            // Recharger la page pour appliquer les changements
            location.reload();
        })
        .catch(error => {
            console.error('Erreur lors du chargement des données de démonstration:', error);
            alert('Erreur lors du chargement des données de démonstration');
        });
}

function clearAllData() {
    if (confirm('Êtes-vous sûr de vouloir supprimer TOUTES les tâches ? Cette action est irréversible.')) {
        localStorage.removeItem('todoTasks');
        localStorage.removeItem('todoTaskId');
        location.reload();
    }
}

// Fonctions disponibles dans la console du navigateur :
// loadDemoData() - Charge les tâches d'exemple
// clearAllData() - Supprime toutes les données

console.log('🔧 Fonctions de démonstration disponibles :');
console.log('• loadDemoData() - Charger les tâches d\'exemple');
console.log('• clearAllData() - Supprimer toutes les données');
console.log('📝 Ouvrez la console (F12) et appelez loadDemoData() pour voir l\'app avec des données !');