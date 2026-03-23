const Artifact = require('../models/Artifact');
const Project = require('../models/Project');

const createArtifact = async (req, res) => {
  try {
    const { title, description, projectId } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (project.ownerId.toString() !== req.session.userId) {
      return res.status(403).json({ message: 'Cannot add artifact to another user project' });
    }

    const artifact = await Artifact.create({
      artifactId: `ART-${Date.now()}`,
      title,
      description,
      projectId,
      ownerId: req.session.userId,
      createdAt: new Date()
    });

    res.status(201).json(artifact);
  } catch (error) {
    res.status(500).json({ message: 'Error creating artifact' });
  }
};

const getArtifactsByProject = async (req, res) => {
  try {
    const artifacts = await Artifact.find({
      projectId: req.params.projectId,
      ownerId: req.session.userId
    });

    res.status(200).json(artifacts);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching artifacts' });
  }
};

const updateArtifact = async (req, res) => {
  try {
    const { title, description } = req.body;

    req.artifact.title = title ?? req.artifact.title;
    req.artifact.description = description ?? req.artifact.description;

    const updatedArtifact = await req.artifact.save();
    res.status(200).json(updatedArtifact);
  } catch (error) {
    res.status(500).json({ message: 'Error updating artifact' });
  }
};

const deleteArtifact = async (req, res) => {
  try {
    await req.artifact.deleteOne();
    res.status(200).json({ message: 'Artifact deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting artifact' });
  }
};

module.exports = {
  createArtifact,
  getArtifactsByProject,
  updateArtifact,
  deleteArtifact
};