import { describe, it, expect } from 'vitest';

// Helper to decode HTML entities and strip tags (same as in convert-tenders-to-projects.ts)
function cleanDescription(html: string | null): string {
  if (!html) return '';
  
  let text = html;
  
  // Decode HTML entities (run twice to handle double-encoding)
  for (let i = 0; i < 2; i++) {
    text = text
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&'); // Do &amp; last to avoid double-decoding
  }
  
  // Strip HTML tags
  text = text.replace(/<[^>]*>/g, '');
  
  // Clean up whitespace
  text = text.trim().replace(/\s+/g, ' ');
  
  return text;
}

describe('HTML Entity and Tag Cleaning', () => {
  it('should decode HTML entities', () => {
    const input = '&lt;p&gt;Test&lt;/p&gt;';
    const expected = 'Test';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle Campbell Barracks description', () => {
    const input = '&lt;p&gt;Campbell Barracks Fire Water System Works&lt;/p&gt;';
    const expected = 'Campbell Barracks Fire Water System Works';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle Palmer Barracks description', () => {
    const input = '&lt;p&gt;Palmer Barracks Infrastructure and Civil Works&lt;/p&gt;';
    const expected = 'Palmer Barracks Infrastructure and Civil Works';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle multiple HTML entities', () => {
    const input = '&lt;div&gt;&amp;quot;Test&amp;quot; &amp;amp; More&lt;/div&gt;';
    const expected = '"Test" & More';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle nested tags', () => {
    const input = '&lt;div&gt;&lt;p&gt;&lt;strong&gt;Bold Text&lt;/strong&gt;&lt;/p&gt;&lt;/div&gt;';
    const expected = 'Bold Text';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle nbsp entities', () => {
    const input = 'Text&nbsp;with&nbsp;spaces';
    const expected = 'Text with spaces';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should clean up excessive whitespace', () => {
    const input = '&lt;p&gt;Text   with    spaces&lt;/p&gt;';
    const expected = 'Text with spaces';
    expect(cleanDescription(input)).toBe(expected);
  });

  it('should handle null input', () => {
    expect(cleanDescription(null)).toBe('');
  });

  it('should handle empty string', () => {
    expect(cleanDescription('')).toBe('');
  });

  it('should handle plain text without entities', () => {
    const input = 'Plain text description';
    expect(cleanDescription(input)).toBe(input);
  });
});
