import JSZip from 'jszip';

const rootModules = import.meta.glob(
  [
    '/index.html',
    '/package.json',
    '/tsconfig.json',
    '/vite.config.ts',
    '/Dockerfile',
    '/docker-compose.yml',
    '/nginx.conf',
    '/README.md',
    '/metadata.json',
    '/.dockerignore',
  ],
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const srcModules = import.meta.glob('/src/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export async function downloadProjectZip(): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('influential-nodes-presentation');
  if (!folder) {
    throw new Error('Unable to create zip folder');
  }

  for (const [filePath, content] of Object.entries({...rootModules, ...srcModules})) {
    folder.file(filePath.replace(/^\//, ''), content);
  }

  const blob = await zip.generateAsync({type: 'blob'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Laplacian-Gravity-Centrality-Source-Docker.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
