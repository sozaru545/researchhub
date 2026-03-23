const Project = require('../models/Project');
const Artifact = require('../models/Artifact');

const isProjectOwner = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.ownerId.toString() !== req.session.userId) {
      return res.status(403).json({ message: 'Forbidden. Not your project.' });
    }

    req.project = project;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const isArtifactOwner = async (req, res, next) => {
  try {
    const artifact = await Artifact.findById(req.params.id);
    if (!artifact) {
      return res.status(404).json({ message: 'Artifact not found' });
    }

    if (artifact.ownerId.toString() !== req.session.userId) {
      return res.status(403).json({ message: 'Forbidden. Not your artifact.' });
    }

    req.artifact = artifact;
    next();
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { isProjectOwner, isArtifactOwner };