// scripts/postbuild.mjs
// Removes the resume print page from the build. Only the PDF goes live.
import { rm } from 'node:fs/promises';

await rm('dist/resume-print', { recursive: true, force: true });
