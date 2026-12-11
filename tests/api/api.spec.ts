import { test, expect } from '@playwright/test';

// API tests: plain HTTP requests with Playwright's `request` fixture. No browser, so they are very fast.
test.describe('API', () => {
  test('home page returns 200 and HTML', async ({ request }) => {
    const response = await request.get('/');

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/html');
  });

  test('every role CV is available as a PDF', async ({ request }) => {
    for (const cv of ['/Software_Engineer_CV.pdf', '/QA_Automation_CV.pdf', '/Frontend_Developer_CV.pdf', '/SEO_Specialist_CV.pdf']) {
      const response = await request.get(cv);
      expect(response.status(), cv).toBe(200);
      expect(response.headers()['content-type'], cv).toContain('application/pdf');
    }
  });

  test('3D model files are available', async ({ request }) => {
    // The hero logo is built in code; the contact globe is the only model file left.
    for (const model of ['/earth_hologram/scene.gltf']) {
      const response = await request.get(model);
      expect(response.status(), model).toBe(200);
    }
  });
});
