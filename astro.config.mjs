// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://bryantcook.com',
  build: {
    // Always a linked stylesheet, never a <style> block in the page.
    inlineStylesheets: 'never',
  },
});
