const Project = require('../models/Project');

const createProject = async (req, res) => {
  try {
    const { title, description, researchField } = req.body;

    const project = await Project.create({
      projectId: `PRJ-${Date.now()}`,
      title,
      description,
      researchField,
      ownerId: req.session.userId,
      creationDate: new Date()
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error creating project' });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ ownerId: req.session.userId });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
};

const getProjectById = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      ownerId: req.session.userId
    });

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project' });
  }
};

const updateProject = async (req, res) => {
  try {
    const { title, description, researchField } = req.body;

    req.project.title = title ?? req.project.title;
    req.project.description = description ?? req.project.description;
    req.project.researchField = researchField ?? req.project.researchField;

    const updatedProject = await req.project.save();
    res.status(200).json(updatedProject);
  } catch (error) {
    res.status(500).json({ message: 'Error updating project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    await req.project.deleteOne();
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting project' });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};