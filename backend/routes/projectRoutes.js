const express = require('express');
const router = express.Router();
const isAuthenticated = require('../middleware/authenticationMiddleware');
const { isProjectOwner } = require('../middleware/authorizationMiddleware');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

router.post('/projects', isAuthenticated, createProject);
router.get('/projects', isAuthenticated, getProjects);
router.get('/projects/:id', isAuthenticated, getProjectById);
router.put('/projects/:id', isAuthenticated, isProjectOwner, updateProject);
router.delete('/projects/:id', isAuthenticated, isProjectOwner, deleteProject);

module.exports = router;