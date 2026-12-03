import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const targetFile = path.resolve(__dirname, 'node_modules/vite-plugin-react-ssg/dist/index.mjs');

if (fs.existsSync(targetFile)) {
  let content = fs.readFileSync(targetFile, 'utf8');
  
  if (content.includes('from "react-router"')) {
    console.log('Patching vite-plugin-react-ssg for react-router-dom v6 compatibility...');
    
    // Replace react-router imports with react-router-dom
    content = content.replace(
      /import\s+\{\s*StaticRouterProvider\s*,\s*createStaticHandler\s*,\s*createStaticRouter\s*,\s*isRouteErrorResponse\s*\}\s+from\s+"react-router"/g,
      `import { createStaticHandler, createStaticRouter, isRouteErrorResponse } from "react-router-dom";\nconst StaticRouterProvider = ({router,children}) => children;`
    );
    
    // Fallback for different import patterns
    if (!content.includes('StaticRouterProvider')) {
      content = content.replace(
        /from\s+"react-router"/g,
        'from "react-router-dom"'
      );
      // Add StaticRouterProvider polyfill if it's still missing
      if (!content.includes('StaticRouterProvider')) {
        content = content.replace(
          /import\s+\{/,
          'const StaticRouterProvider = ({router,children}) => children;\nimport {'
        );
      }
    }

    fs.writeFileSync(targetFile, content, 'utf8');
    console.log('Patch applied successfully.');
  } else {
    console.log('Patch not needed or already applied.');
  }
} else {
  console.log('vite-plugin-react-ssg not found, skipping patch.');
}
