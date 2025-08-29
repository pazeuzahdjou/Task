const express = require('express');
const app = express();
const port = 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Stockage des tâches en mémoire
let tasks = [
  { id: 1, title: 'Faire les courses', completed: false },
  { id: 2, title: 'Apprendre Node.js', completed: true }
];
let nextId = 3;

// GET /tasks - Récupérer toutes les tâches
app.get('/tasks', (req, res) => {
  res.json({
    success: true,
    data: tasks
  });
});

// GET /tasks/:id - Récupérer une tâche spécifique
app.get('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  
  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Tâche non trouvée'
    });
  }
  
  res.json({
    success: true,
    data: task
  });
});

// POST /tasks - Créer une nouvelle tâche
app.post('/tasks', (req, res) => {
  const { title, completed = false } = req.body;
  
  if (!title || typeof title !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Le titre est requis et doit être une chaîne de caractères'
    });
  }
  
  const newTask = {
    id: nextId++,
    title,
    completed: Boolean(completed)
  };
  
  tasks.push(newTask);
  
  res.status(201).json({
    success: true,
    message: 'Tâche créée avec succès',
    data: newTask
  });
});

// PUT /tasks/:id - Mettre à jour une tâche
app.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Tâche non trouvée'
    });
  }
  
  const { title, completed } = req.body;
  
  if (title !== undefined) {
    if (typeof title !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Le titre doit être une chaîne de caractères'
      });
    }
    tasks[taskIndex].title = title;
  }
  
  if (completed !== undefined) {
    tasks[taskIndex].completed = Boolean(completed);
  }
  
  res.json({
    success: true,
    message: 'Tâche mise à jour avec succès',
    data: tasks[taskIndex]
  });
});

// DELETE /tasks/:id - Supprimer une tâche
app.delete('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Tâche non trouvée'
    });
  }
  
  const deletedTask = tasks.splice(taskIndex, 1)[0];
  
  res.json({
    success: true,
    message: 'Tâche supprimée avec succès',
    data: deletedTask
  });
});

// Démarrer le serveur
app.listen(port, () => {
  console.log(`API de tâches démarrée sur http://localhost:${port}`);
});

// Export pour les tests
module.exports = app;