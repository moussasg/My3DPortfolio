import { test, expect } from '../fixtures';

test.describe('Home page', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
  });

  test('page has the right title', async ({ page }) => {
    await expect(page).toHaveTitle('Moussa Software | Software Engineer · QA & AI Automation');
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

  test('"Request CV" goes to the Contact section (the CVs are not public)', async ({ portfolio }) => {
    await expect(portfolio.requestCvButton).toHaveAttribute('href', '#contact');
  });

  test('picking a role changes the CV named under "Request CV"', async ({ portfolio }) => {
    const roles = [
      { role: 'QA Automation', full: 'QA Automation Engineer' },
      { role: 'AI Automation', full: 'AI Automation Engineer' },
      { role: 'Frontend', full: 'Frontend Developer' },
      { role: 'SEO', full: 'SEO Specialist' },
      { role: 'Software Engineer', full: 'Software Engineer' },
    ];
    for (const { role, full } of roles) {
      await portfolio.cvRoleChip(role).click(); // the visible chip, like a recruiter would
      await expect(portfolio.cvRole(role)).toBeChecked();
      await expect(portfolio.requestCvButton).toContainText(full);
    }
  });

  test('no CV can be downloaded and the last name is not shown', async ({ page }) => {
    await expect(page.getByRole('link', { name: /Download CV/ })).toHaveCount(0);
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
    // Visible text, apart from my email address, which has it on purpose (the LinkedIn address in links has it too).
    const text = (await page.locator('body').innerText()).replaceAll('moussasouagqa@gmail.com', '');
    expect(text).not.toMatch(/souag/i);
    await expect(page).not.toHaveTitle(/souag/i);
  });

  test('hero links to the proofs PDF on Google Drive, in a new tab', async ({ page }) => {
    const proofs = page.getByRole('link', { name: /See the proofs/ });
    await expect(proofs).toHaveAttribute('href', 'https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view');
    await expect(proofs).toHaveAttribute('target', '_blank');
  });

  test('hero links to the press article that proves the 6 billion views', async ({ portfolio }) => {
    await expect(portfolio.pressSourceLink).toBeVisible();
    await expect(portfolio.pressSourceLink).toHaveAttribute('href', /campaignme\.com\/blinx-hits-6-billion-views/);
    await expect(portfolio.pressSourceLink).toHaveAttribute('target', '_blank'); // opens in a new tab
  });
});
