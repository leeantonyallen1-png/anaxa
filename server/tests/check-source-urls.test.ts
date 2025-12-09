import { describe, it, expect } from 'vitest';
import { db } from '../db';
import { projects } from '../../drizzle/schema';

describe('Source URL Check', () => {
  it('should show sourceUrl data for projects', async () => {
    const projectList = await db.select({
      id: projects.id,
      title: projects.title,
      sourceUrl: projects.sourceUrl
    })
    .from(projects)
    .limit(10);

    console.log('\n=== Projects with sourceUrl ===');
    projectList.forEach(p => {
      console.log(`\nID: ${p.id}`);
      console.log(`Title: ${p.title}`);
      console.log(`sourceUrl: ${p.sourceUrl || 'NULL'}`);
    });

    expect(projectList.length).toBeGreaterThan(0);
  });
});
