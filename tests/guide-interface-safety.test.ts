import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const SOURCE_ROOT = fileURLToPath(new URL('../src', import.meta.url));
const STYLESHEET_PATH = fileURLToPath(new URL('../public/styles/guide.css', import.meta.url));
const SOURCE_EXTENSIONS = ['.ts', '.astro'];
const BANNED_HTML_APIS = ['innerHTML', 'outerHTML', 'insertAdjacentHTML', 'set:html', 'document.write'];
const REDUCED_MOTION_QUERY = '@media (prefers-reduced-motion: reduce)';

function readSourceFiles(directory: string): { path: string; contents: string }[] {
  return readdirSync(directory, { recursive: true })
    .map((entry) => entry.toString())
    .filter((entry) => SOURCE_EXTENSIONS.some((extension) => entry.endsWith(extension)))
    .map((entry) => {
      const path = join(directory, entry);

      return { path, contents: readFileSync(path, 'utf8') };
    });
}

describe('reduced motion', () => {
  it('disables nonessential motion when the visitor prefers reduced motion', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const queryIndex = stylesheet.indexOf(REDUCED_MOTION_QUERY);
    const reducedMotionRules = queryIndex === -1 ? '' : stylesheet.slice(queryIndex);

    // Assert
    expect(queryIndex).toBeGreaterThan(-1);
    expect(reducedMotionRules).toContain('animation-duration');
    expect(reducedMotionRules).toContain('transition-duration');
  });
});

describe('safe content rendering', () => {
  it('never injects guide content through raw HTML APIs', () => {
    // Arrange
    const sourceFiles = readSourceFiles(SOURCE_ROOT);

    // Act
    const offenders = sourceFiles.filter((file) =>
      BANNED_HTML_APIS.some((api) => file.contents.includes(api)),
    );

    // Assert
    expect(sourceFiles.length).toBeGreaterThan(0);
    expect(offenders.map((file) => file.path)).toEqual([]);
  });
});
