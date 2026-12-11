import { test, expect } from '../fixtures';

// Each navbar link and the section title it should scroll to.
const links = [
  { link: 'About', section: 'Overview.' },
  { link: 'Work', section: 'Work Experience.' },
  { link: 'Projects', section: 'Projects.' },
  { link: 'Contact', section: 'Contact.' },
];

test.describe('Navigation', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
  });

  test('navbar links scroll to their sections', async ({ portfolio, isMobile }) => {
    test.skip(isMobile, 'Phones use the hamburger menu (next test)');

    for (const { link, section } of links) {
      await portfolio.navLink(link).click();
      await expect(portfolio.sectionHeading(section)).toBeInViewport();
    }
  });

  test('"View Projects" jumps to the projects of the role picked for the CV', async ({ portfolio, page }) => {
    const roles = [
      { role: 'SEO', link: 'View SEO Projects', group: '#projects-seo' },
      { role: 'Frontend', link: 'View Front-End Projects', group: '#projects-frontend' },
      { role: 'QA Automation', link: 'View QA Projects', group: '#projects-qa' },
    ];
    for (const { role, link, group } of roles) {
      await portfolio.goto();
      await portfolio.cvRoleChip(role).click();
      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page.locator(group)).toBeInViewport();
    }
  });

  test('each role card links to its projects', async ({ portfolio, page }) => {
    for (const { card, group } of [
      { card: 'SEO', group: '#projects-seo' },
      { card: 'Front-End Development', group: '#projects-frontend' },
    ]) {
      await portfolio.goto();
      await page.getByRole('link', { name: `View ${card} projects` }).click();
      await expect(page.locator(group)).toBeInViewport();
    }
  });

  test('hamburger menu opens and its links work', async ({ portfolio, page, isMobile }) => {
    test.skip(!isMobile, 'Only phones have the hamburger menu');

    await portfolio.menuButton.click();
    await expect(portfolio.mobileMenu).toBeVisible();

    await portfolio.navLink('Contact').click();

    await expect(page).toHaveURL(/#contact$/);
    await expect(portfolio.sectionHeading('Contact.')).toBeInViewport();
  });
});
