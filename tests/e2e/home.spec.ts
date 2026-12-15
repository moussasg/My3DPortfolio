import { test, expect } from '../fixtures';

test.describe('Home page', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
  });

  test('page has the right title', async ({ page }) => {
    await expect(page).toHaveTitle('Moussa Souag | Software Engineer · QA & AI Automation');
  });

  test('hero shows my name, role and years in software', async ({ portfolio, page }) => {
    await expect(portfolio.heroHeading).toBeVisible();
    await expect(page.getByText('Software Engineer', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('3 Years in Software', { exact: true })).toBeAttached();
  });

  test('every section is on the page', async ({ portfolio }) => {
    const sections = [
      'Overview.',
      'Work Experience.',
      'Technical Skills',
      'Projects.',
      'Education & Certifications.',
      'Contact.',
    ];
    for (const section of sections) {
      await expect(portfolio.sectionHeading(section)).toBeVisible();
    }
  });

  test('"Download CV" downloads the Software Engineer CV by default', async ({ portfolio }) => {
    await expect(portfolio.downloadCvButton).toHaveAttribute('href', '/Software_Engineer_CV.pdf');
  });

  test('picking a role switches the CV that "Download CV" downloads', async ({ portfolio }) => {
    const roles = [
      { role: 'QA Automation', file: '/QA_Automation_CV.pdf' },
      { role: 'Frontend', file: '/Frontend_Developer_CV.pdf' },
      { role: 'SEO', file: '/SEO_Specialist_CV.pdf' },
      { role: 'Software Engineer', file: '/Software_Engineer_CV.pdf' },
    ];
    for (const { role, file } of roles) {
      await portfolio.cvRoleChip(role).click(); // the visible chip, like a recruiter would
      await expect(portfolio.cvRole(role)).toBeChecked();
      await expect(portfolio.downloadCvButton).toHaveAttribute('href', file);
    }
  });

  test('there is only one "Download CV" button on the page', async ({ page }) => {
    await expect(page.getByRole('link', { name: /Download CV/ })).toHaveCount(1);
  });

  test('hero links to the press article that proves the 6 billion views', async ({ portfolio }) => {
    await expect(portfolio.pressSourceLink).toBeVisible();
    await expect(portfolio.pressSourceLink).toHaveAttribute('href', /campaignme\.com\/blinx-hits-6-billion-views/);
    await expect(portfolio.pressSourceLink).toHaveAttribute('target', '_blank'); // opens in a new tab
  });
});
