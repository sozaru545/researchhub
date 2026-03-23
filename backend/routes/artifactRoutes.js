const express = require('express');
const router = express.Router();
const isAuthenticated = require('../middleware/authenticationMiddleware');
const { isArtifactOwner } = require('../middleware/authorizationMiddleware');
const {
  createArtifact,
  getArtifactsByProject,
  updateArtifact,
  deleteArtifact
} = require('../controllers/artifactController');

router.post('/artifacts', isAuthenticated, createArtifact);
router.get('/artifacts/:projectId', isAuthenticated, getArtifactsByProject);
router.put('/artifacts/:id', isAuthenticated, isArtifactOwner, updateArtifact);
router.delete('/artifacts/:id', isAuthenticated, isArtifactOwner, deleteArtifact);

module.exports = router;