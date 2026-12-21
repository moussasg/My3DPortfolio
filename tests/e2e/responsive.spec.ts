import { test, expect } from '../fixtures';

// These run on every browser and phone in playwright.config.ts, so each check
// is repeated on small, medium and large screens.
test.describe('Responsive layout', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
  });

  test('page does not scroll sideways', async ({ page }) => {
    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const screenWidth = page.viewportSize()!.width;

    expect(pageWidth).toBeLessThanOrEqual(screenWidth);
  });

  test('hero CV request follows the mobile pick state', async ({ page, portfolio }) => {
    await expect(portfolio.heroHeading).toBeInViewport();
    if (page.viewportSize()!.width < 640) {
      const pickCv = page.getByRole('button', { name: 'Pick CV' });
      await pickCv.scrollIntoViewIfNeeded();
      await expect(pickCv).toBeVisible();
      await expect(portfolio.requestCvButton).toBeHidden();
      await pickCv.click();
      await expect(portfolio.requestCvButton).toBeVisible();
    } else {
      await expect(portfolio.requestCvButton).toBeInViewport();
    }
  });

  test('1024px laptops use the compact cube and wide centered audience cards', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1024, height: 768 });

    await expect(page.locator('[data-mobile-hero-cube]')).toBeVisible();
    await expect(page.locator('canvas')).toHaveCount(0);

    const client = await page.locator('[data-audience="client"]').boundingBox();
    const company = await page.locator('[data-audience="company"]').boundingBox();
    expect(client).not.toBeNull();
    expect(company).not.toBeNull();
    if (client && company) {
      expect(client.width).toBeGreaterThan(400);
      expect(company.width).toBeGreaterThan(400);
      expect(Math.abs(client.y - company.y)).toBeLessThan(1);
      expect(client.x).toBeGreaterThan(0);
      expect(company.x + company.width).toBeLessThan(1024);
    }
  });
});
