import { describe, expect, it } from 'vitest';

import astroConfig from '../astro.config';

describe('astro configuration', () => {
  it('declares the production site origin', () => {
    // Arrange
    const config = astroConfig;

    // Act
    const site = config.site;

    // Assert
    expect(site).toBe('https://leandjb.github.io');
  });

  it('declares the repository base path', () => {
    // Arrange
    const config = astroConfig;

    // Act
    const base = config.base;

    // Assert
    expect(base).toBe('/openspec-tutorial');
  });

  it('declares static output', () => {
    // Arrange
    const config = astroConfig;

    // Act
    const output = config.output;

    // Assert
    expect(output).toBe('static');
  });
});
