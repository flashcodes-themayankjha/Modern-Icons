const fs = require('fs');
const path = require('path');
const { transform } = require('@svgr/core');

const rootDir = path.resolve(__dirname, '..');
const iconsDir = path.join(rootDir, 'icons');
const socialIconsDir = path.join(rootDir, 'Social-Media-Icons');
const systemDesignsIconsDir = path.join(rootDir, 'System-Designs-Icons');
const distDir = path.join(rootDir, 'dist');

const toPascalCase = (str) => {
  return str.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase());
};

const generateIndexFiles = (targetDir, componentNames, lang, framework) => {
  fs.mkdirSync(targetDir, { recursive: true }); // Ensure target directory exists
  const jsExports = componentNames.map(name => `export { default as ${toPascalCase(name)} } from './${toPascalCase(name)}.${lang === 'ts' ? (framework === 'react' ? 'tsx' : 'vue') : (framework === 'react' ? 'jsx' : 'vue')}';`).join('\n');
  const tsExports = componentNames.map(name => `export { default as ${toPascalCase(name)} } from './${toPascalCase(name)}.${framework === 'react' ? 'tsx' : 'vue'}';`).join('\n');

  const indexFilePath = path.join(targetDir, `index.${lang === 'ts' ? 'd.ts' : 'js'}`);
  fs.writeFileSync(indexFilePath, lang === 'ts' ? tsExports : jsExports);
};

const generateComponent = async (svgContent, componentName, type, style, framework, lang, iconType) => {
  let componentCode = '';
  let filePath = '';
  const pascalComponentName = toPascalCase(componentName);

  const svgrOptions = {
    icon: true,
    typescript: lang === 'ts',
    jsxRuntime: 'automatic',
    plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
  };

  try {
    if (framework === 'react') {
      componentCode = await transform(svgContent, svgrOptions, { componentName: pascalComponentName });
      filePath = path.join(distDir, 'react', lang, type, style, iconType, `${pascalComponentName}.${lang}x`);
    } else if (framework === 'vue') {
      const jsxCode = await transform(svgContent, { ...svgrOptions, typescript: false, jsxRuntime: 'classic' }, { componentName: pascalComponentName });
      // Extract the SVG content from the JSX string
      const svgBodyMatch = jsxCode.match(/return \((.*)\);/s);
      const svgBody = svgBodyMatch ? svgBodyMatch[1].trim() : '';

      if (lang === 'ts') {
        componentCode = `
<template>
  ${svgBody}
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: '${pascalComponentName}',
});
</script>
`;
      } else {
        componentCode = `
<template>
  ${svgBody}
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
  name: '${pascalComponentName}',
});
</script>
`;
      }
      filePath = path.join(distDir, 'vue', lang, type, style, iconType, `${pascalComponentName}.vue`);
    } else if (framework === 'html') {
      componentCode = svgContent;
      filePath = path.join(distDir, 'html', type, style, iconType, `${componentName}.html`);
    }

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, componentCode);
  } catch (error) {
    console.error(`Error generating component ${componentName} for ${framework} (${lang}):`, error);
  }
};

const processIcons = async (sourceDir, type) => {
  const styles = fs.readdirSync(sourceDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  for (const style of styles) {
    const styleDir = path.join(sourceDir, style);
    const types = fs.readdirSync(styleDir, { withFileTypes: true })
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name);

    for (const iconType of types) {
      const typeDir = path.join(styleDir, iconType);
      const iconFiles = fs.readdirSync(typeDir, { withFileTypes: true })
        .filter(dirent => dirent.isFile() && dirent.name.endsWith('.svg'))
        .map(dirent => dirent.name);

      const componentNames = [];

      for (const iconFile of iconFiles) {
        const svgContent = fs.readFileSync(path.join(typeDir, iconFile), 'utf-8');
        const componentName = path.basename(iconFile, '.svg');
        componentNames.push(componentName);

        // Generate React components
        await generateComponent(svgContent, componentName, type, style, 'react', 'js', iconType);
        await generateComponent(svgContent, componentName, type, style, 'react', 'ts', iconType);

        // Generate Vue components
        await generateComponent(svgContent, componentName, type, style, 'vue', 'js', iconType);
        await generateComponent(svgContent, componentName, type, style, 'vue', 'ts', iconType);

        // Generate HTML snippets
        await generateComponent(svgContent, componentName, type, style, 'html', 'html', iconType);
      }

      // Generate index files for React
      generateIndexFiles(path.join(distDir, 'react', 'js', type, style, iconType), componentNames, 'js', 'react');
      generateIndexFiles(path.join(distDir, 'react', 'ts', type, style, iconType), componentNames, 'ts', 'react');

      // Generate index files for Vue
      generateIndexFiles(path.join(distDir, 'vue', 'js', type, style, iconType), componentNames, 'js', 'vue');
      generateIndexFiles(path.join(distDir, 'vue', 'ts', type, style, iconType), componentNames, 'ts', 'vue');

      // HTML doesn't need index files in the same way, as they are raw SVGs.
    }
  }
};

const cleanDist = () => {
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });
};

const build = async () => {
  cleanDist();
  console.log('Cleaned dist directory.');

  await processIcons(iconsDir, 'icons');
  await processIcons(socialIconsDir, 'social-icons');
  await processIcons(systemDesignsIconsDir, 'system-design-icons');

  console.log('Icon components generated successfully!');
};

build().catch(console.error);
