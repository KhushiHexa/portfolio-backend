const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const projectsPath = path.join(__dirname, 'projects.json');
const getProjects = () => {
  const data = fs.readFileSync(projectsPath, 'utf8');
  return JSON.parse(data);
};

app.get('/api/projects', (req, res) => {
  try {
    const projects = getProjects();
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/projects/:id', (req, res) => {
  try {
    const projects = getProjects();
    const project = projects.find(p => p.id === parseInt(req.params.id));
    if (!project) {
      return res.status(404).json({ success: false, error: 'Project not found' });
    }
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio backend running at http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/projects`);
});
