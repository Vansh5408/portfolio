import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformWithOxc } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function loadPortfolioData() {
  const dataPath = path.join(rootDir, 'src', 'data', 'portfolioData.ts');
  const source = fs.readFileSync(dataPath, 'utf8');
  const compiled = await transformWithOxc(source, dataPath, { lang: 'ts' });
  const encoded = Buffer.from(compiled.code, 'utf8').toString('base64');
  return import(`data:text/javascript;base64,${encoded}`);
}

async function run() {
  const data = await loadPortfolioData();
  const { PROJECTS_DATA, JOURNEY_DATA } = data;

  assert.equal(PROJECTS_DATA.length, 4, `Expected 4 projects, found ${PROJECTS_DATA.length}`);

  const expectedNumbers = ['01', '02', '03', '04'];
  PROJECTS_DATA.forEach((project, idx) => {
    assert.equal(
      project.number,
      expectedNumbers[idx],
      `Project ${project.id} number mismatch: ${project.number}`
    );
    assert.match(
      project.githubUrl,
      /^https:\/\/github\.com\/Vansh5408\/.+$/,
      `Invalid GitHub URL on ${project.id}: ${project.githubUrl}`
    );
    assert.equal(
      project.liveUrl,
      null,
      `Expected liveUrl === null on ${project.id}, got ${project.liveUrl}`
    );
  });

  const forbiddenPattern = /\b(cinemate|amazon)\b/i;
  for (const project of PROJECTS_DATA) {
    assert.equal(
      forbiddenPattern.test(JSON.stringify(project)),
      false,
      `Unexpected removed project reference inside PROJECTS_DATA item ${project.id}`
    );
  }
  for (const milestone of JOURNEY_DATA) {
    assert.equal(
      forbiddenPattern.test(JSON.stringify(milestone)),
      false,
      `Unexpected removed project reference inside JOURNEY_DATA item ${milestone.id}`
    );
  }

  const previewSource = fs.readFileSync(
    path.join(rootDir, 'src', 'components', 'ProjectPreview.tsx'),
    'utf8'
  );
  assert.equal(
    forbiddenPattern.test(previewSource),
    false,
    'Unexpected CineMate/Amazon reference in src/components/ProjectPreview.tsx'
  );

  const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  assert.match(sitemapXml, /<\/loc>/, 'sitemap.xml missing <loc> entries');
  for (const project of PROJECTS_DATA) {
    assert.ok(
      sitemapXml.includes(`/projects/${project.slug}`),
      `public/sitemap.xml missing /projects/${project.slug}`
    );
  }

  const vercelPath = path.join(rootDir, 'vercel.json');
  assert.ok(fs.existsSync(vercelPath), 'Missing vercel.json at repository root');
  const vercelConfig = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
  const hasSpaRewrite =
    Array.isArray(vercelConfig.rewrites) &&
    vercelConfig.rewrites.some((rule) => rule.destination === '/index.html');
  assert.ok(hasSpaRewrite, 'vercel.json missing SPA fallback rewrite to /index.html');

  const distDir = path.join(rootDir, 'dist');
  assert.ok(fs.existsSync(distDir), 'Missing dist/ directory — run npm run build first');
  for (const requiredFile of [
    'index.html',
    'Vansh_Jindal_Resume.pdf',
    'favicon.svg',
    'robots.txt',
    'sitemap.xml',
  ]) {
    assert.ok(
      fs.existsSync(path.join(distDir, requiredFile)),
      `Missing dist/${requiredFile}`
    );
  }

  const assetsDir = path.join(distDir, 'assets');
  assert.ok(fs.existsSync(assetsDir), 'Missing dist/assets directory');
  const assetFiles = fs.readdirSync(assetsDir);
  assert.ok(
    assetFiles.some((f) => f.endsWith('.js')),
    'Expected bundled .js files in dist/assets'
  );
  assert.ok(
    assetFiles.some((f) => f.endsWith('.css')),
    'Expected bundled .css files in dist/assets'
  );

  console.log(
    `Verified 4 projects (${PROJECTS_DATA.map((p) => p.slug).join(', ')}), sitemap.xml, vercel.json, and dist/ (${assetFiles.length} assets).`
  );
}

run().catch((error) => {
  console.error('[verify-portfolio] FAILED:', error.message);
  process.exit(1);
});
