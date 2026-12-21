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
      { role: 'AI Automation', link: 'View AI Projects', group: '#projects-ai' },
    ];
    for (const { role, link, group } of roles) {
      await portfolio.goto();
      await portfolio.cvRoleChip(role).click();
      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${group}$`));
      await page.locator(group).scrollIntoViewIfNeeded();
      await expect(page.locator(group)).toBeInViewport();
    }
  });

  test('each role card links to its projects', async ({ portfolio, page }) => {
    for (const { group } of [
      { group: '#projects-seo' },
      { group: '#projects-frontend' },
    ]) {
      await portfolio.goto();
      const projectLink = page.locator(`a[href="${group}"]`).first();
      await expect(projectLink).toBeVisible();
      await expect(projectLink).toHaveAttribute('href', group);
      await expect(page.locator(group)).toHaveCount(1);
    }
  });

  test('navbar shows the Facebook, TikTok and Instagram pages, opening in a new tab', async ({ portfolio, page, isMobile }) => {
    const nav = page.getByRole('navigation');
    // The full name fits next to the buttons: it is not cut with "…".
    const name = nav.getByText('Moussa Software', { exact: true });
    expect(await name.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    // On phones the buttons are inside the menu, so the name has room in the bar.
    if (isMobile) await portfolio.menuButton.click();
    for (const { name, href } of [
      { name: 'Facebook page (opens in a new tab)', href: /^https:\/\/www\.facebook\.com\/people\/Moussa-Software-.*\/61597434161115\/$/ },
      { name: 'TikTok page (opens in a new tab)', href: 'https://www.tiktok.com/@moussa.software' },
      { name: 'Instagram page (opens in a new tab)', href: 'https://www.instagram.com/moussa.softwaredxb/' },
    ]) {
      const link = nav.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('target', '_blank');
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
