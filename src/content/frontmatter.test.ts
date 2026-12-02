import { describe, expect, it } from 'vitest';
import { FieldError, parseFrontmatter } from './frontmatter.js';

describe('parseFrontmatter', () => {
  it('loads ordinary YAML and keeps the Markdown body', () => {
    const source = '\uFEFF---yaml\r\ntitle: Example\r\ntags: [tour, docs]\r\n---\r\nA paragraph.\r\n';
    expect(parseFrontmatter(source)).toEqual({
      data: { title: 'Example', tags: ['tour', 'docs'] },
      body: 'A paragraph.',
    });
  });

  it.each(['js', 'javascript', 'JavaScript'])('rejects the %s engine', (engine) => {
    const source = `---${engine}\n{"title":"Example"}\n---\nA paragraph.`;
    expect(() => parseFrontmatter(source)).toThrow(FieldError);
  });
});
