import JSZip from 'jszip';

// Load source files dynamically using Vite's import.meta.glob
const rawSrcFiles = import.meta.glob(
  [
    '/src/**/*.{ts,tsx,css,json,html,svg}',
    '/index.html',
    '/package.json',
    '/tsconfig.json',
    '/vite.config.ts',
    '/metadata.json',
    '/.env.example'
  ],
  { query: '?raw', eager: true, import: 'default' }
);

export interface ExportZipOptions {
  projectName?: string;
  includeAntigravityConfig?: boolean;
}

export const downloadProjectZip = async (options?: ExportZipOptions): Promise<void> => {
  const zip = new JSZip();
  const projectName = options?.projectName || 'lpk-msr-indonesia';

  // 1. Add all matched source files
  for (const [filePath, content] of Object.entries(rawSrcFiles)) {
    // filePath will be like '/src/main.tsx' or '/package.json'
    const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
    if (typeof content === 'string') {
      zip.file(cleanPath, content);
    }
  }

  // 2. Add Antigravity & VS Code configuration for seamless IDE experience
  if (options?.includeAntigravityConfig !== false) {
    zip.file(
      '.vscode/settings.json',
      JSON.stringify(
        {
          'typescript.tsdk': 'node_modules/typescript/lib',
          'editor.formatOnSave': true,
          'editor.defaultFormatter': 'esbenp.prettier-vscode'
        },
        null,
        2
      )
    );

    zip.file(
      'README.md',
      `# LPK MSR INDONESIA - Sistem Informasi Manajemen Diklat & Sertifikasi

Aplikasi Sistem Manajemen Pembelajaran (LMS) LPK MSR INDONESIA dengan fitur Absensi GPS & Swafoto, Modul Digital SKKNI, CBT Engine, dan Sistem Sertifikasi Kompetensi Otomatis BNSP.

## 🚀 Panduan Membuka di Google Antigravity / Local IDE

1. **Ekstrak ZIP**: Ekstrak berkas ini ke direktori kerja Anda.
2. **Install Dependencies**:
   \`\`\`bash
   npm install
   \`\`\`
3. **Jalankan Development Server**:
   \`\`\`bash
   npm run dev
   \`\`\`
4. **Buka di Browser**:
   Buka http://localhost:3000

Proyek ini telah dikonfigurasi kompatibel penuh dengan Google Antigravity IDE, VS Code, dan Vite.
`
    );
  }

  // 3. Generate zip blob and trigger download
  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${projectName}-antigravity-source.zip`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};
