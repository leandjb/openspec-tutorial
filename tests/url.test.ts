import { describe, expect, it } from 'vitest';

import { BASE_PATH, withBase } from '../src/lib/url';

describe('withBase', () => {
  it('joins the repository base to the root path', () => {
    // Arrange
    const rootPath = '/';

    // Act
    const result = withBase(rootPath);

    // Assert
    expect(result).toBe('/openspec-tutorial/');
  });

  it('joins the repository base to a nested path with a trailing slash', () => {
    // Arrange
    const nestedPath = '/es/';

    // Act
    const result = withBase(nestedPath);

    // Assert
    expect(result).toBe('/openspec-tutorial/es/');
  });

  it('normalizes a path that omits the leading slash', () => {
    // Arrange
    const pathWithoutLeadingSlash = 'es';

    // Act
    const result = withBase(pathWithoutLeadingSlash);

    // Assert
    expect(result).toBe('/openspec-tutorial/es');
  });

  it('normalizes an empty path to the base root', () => {
    // Arrange
    const emptyPath = '';

    // Act
    const result = withBase(emptyPath);

    // Assert
    expect(result).toBe('/openspec-tutorial/');
  });

  it('retains the repository base for a deeply nested path', () => {
    // Arrange
    const deepPath = '/guide/phases/init';

    // Act
    const result = withBase(deepPath);

    // Assert
    expect(result).toBe('/openspec-tutorial/guide/phases/init');
    expect(result.startsWith(BASE_PATH)).toBe(true);
  });

  it('never produces a double slash between the base and the path', () => {
    // Arrange
    const paths = ['/', '/es/', 'es', '', '/guide/phases/init'];

    // Act
    const results = paths.map((path) => withBase(path));

    // Assert
    expect(results.every((result) => !result.includes('//'))).toBe(true);
  });
});
