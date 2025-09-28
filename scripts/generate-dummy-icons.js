const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const iconsDir = path.join(rootDir, 'icons');
const socialIconsDir = path.join(rootDir, 'Social-Media-Icons');
const systemDesignsIconsDir = path.join(rootDir, 'System-Designs-Icons');

const BASE_SVG_FACEBOOK = '<path d="M12 0C6.477 0 2 4.477 2 10c0 5.29 3.844 9.69 8.89 10.39v-7.39H7.5V10h3.39V7.5c0-3.39 2.07-5.25 5.09-5.25 1.45 0 2.7.11 3.06.16v3.34h-2c-1.65 0-1.97.78-1.97 1.93V10h3.72l-.6 3.01h-3.12v7.39C18.156 19.69 22 15.29 22 10c0-5.523-4.477-10-10-10z"/>';
const BASE_SVG_COMPUTER = '<path d="M20 18c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/>';
const BASE_SVG_PLUS = '<path d="M19 11h-6V5h-2v6H5v2h6v6h2v-6h6z"/>';
const BASE_SVG_MINUS = '<path d="M5 11h14v2H5z"/>';

const STYLES = ["Colored", "Filled", "Outline"];
const TYPES = ["Normal", "Badge", "Round", "Square"];

const generateSvgContent = (baseSvgPath, style, type, iconName) => {
  let styleAttrs = '';
  let containerShape = '';
  let iconTransform = '';

  // Determine style attributes
  if (style === "Colored") {
    const colorMap = {
      facebook: "#1877F2",
      computer: "#4CAF50",
      plus: "#FF0000",
      minus: "#FFA500",
    };
    styleAttrs = `fill="${colorMap[iconName]}"`;
  } else if (style === "Filled") {
    styleAttrs = `fill="currentColor"`;
  } else { // Outline
    styleAttrs = `fill="none" stroke="currentColor" stroke-width="2"`;
  }

  // Determine container shape and icon transform based on type
  if (type === "Normal") {
    containerShape = `<rect x="2" y="2" width="20" height="20" rx="5" ry="5" ${styleAttrs} />`;
    iconTransform = `translate(0, 0) scale(1)`;
  } else if (type === "Badge") {
    containerShape = `<rect x="0" y="0" width="24" height="24" ${styleAttrs} /><circle cx="20" cy="4" r="4" fill="yellow" />`;
    iconTransform = `translate(0, 0) scale(0.7)`;
  } else if (type === "Round") {
    containerShape = `<circle cx="12" cy="12" r="10" ${styleAttrs} />`;
    iconTransform = `translate(0, 0) scale(1)`;
  } else if (type === "Square") {
    containerShape = `<rect x="2" y="2" width="20" height="20" ${styleAttrs} />`;
    iconTransform = `translate(0, 0) scale(1)`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${containerShape}<g transform="${iconTransform}">${baseSvgPath}</g></svg>`;
};

const generateDummyIcons = () => {
  for (const style of STYLES) {
    for (const type of TYPES) {
      // Social Media Icons
      const socialMediaDir = path.join(socialIconsDir, style, type);
      fs.mkdirSync(socialMediaDir, { recursive: true });
      fs.writeFileSync(path.join(socialMediaDir, 'facebook.svg'), generateSvgContent(BASE_SVG_FACEBOOK, style, type, 'facebook'));

      // System Designs Icons
      const systemDesignsDir = path.join(systemDesignsIconsDir, style, type);
      fs.mkdirSync(systemDesignsDir, { recursive: true });
      fs.writeFileSync(path.join(systemDesignsDir, 'computer.svg'), generateSvgContent(BASE_SVG_COMPUTER, style, type, 'computer'));

      // Normal Icons
      const normalIconsDir = path.join(iconsDir, style, type);
      fs.mkdirSync(normalIconsDir, { recursive: true });
      fs.writeFileSync(path.join(normalIconsDir, 'plus.svg'), generateSvgContent(BASE_SVG_PLUS, style, type, 'plus'));
      fs.writeFileSync(path.join(normalIconsDir, 'minus.svg'), generateSvgContent(BASE_SVG_MINUS, style, type, 'minus'));
    }
  }
  console.log('Dummy SVG icons generated successfully!');
};

generateDummyIcons();
