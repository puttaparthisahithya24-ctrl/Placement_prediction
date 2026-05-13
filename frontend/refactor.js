const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'd:/placement_Predictor/frontend/src/pages');
const filesToMove = [
  'Home.jsx',
  'Dashboard.jsx',
  'ProfileBuilder.jsx',
  'ProcessingScreen.jsx',
  'SkillAnalysis.jsx',
  'LearningRoadmap.jsx',
  'Report.jsx'
];

filesToMove.forEach(file => {
  const oldPath = path.join(pagesDir, file);
  if (fs.existsSync(oldPath)) {
    const folderName = path.parse(file).name;
    const newDir = path.join(pagesDir, folderName);
    const newPath = path.join(newDir, file);

    if (!fs.existsSync(newDir)) {
      fs.mkdirSync(newDir, { recursive: true });
    }

    let content = fs.readFileSync(oldPath, 'utf8');
    
    // Replace imports from parent directory. 
    // e.g., from '../components/X' -> from '../../components/X'
    content = content.replace(/from\s+['"]\.\.\/([^'"]+)['"]/g, "from '../../$1'");

    fs.writeFileSync(newPath, content);
    fs.unlinkSync(oldPath);
    console.log(`Moved ${file} to ${newDir}`);
  } else {
    console.log(`File not found: ${oldPath}`);
  }
});
