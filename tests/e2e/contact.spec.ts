import { test, expect } from '../fixtures';

// The Contact section has no form: WhatsApp and email open with the visitor's message already written.

test.describe('Contact', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
    await portfolio.whatsappLink.scrollIntoViewIfNeeded();
  });

  test('job opportunity message includes a CV request for the role picked in the hero', async ({ portfolio }) => {
    await expect(portfolio.contactAudience('company')).toHaveAttribute('aria-pressed', 'true');
    await expect(portfolio.cvRole('Software Engineer')).toBeChecked();
    await expect(portfolio.contactCvRole('Software Engineer')).toBeChecked();
    await expect(portfolio.messagePreview).toContainText('job opportunity to discuss with you.');
    await expect(portfolio.messagePreview).toContainText('Could you send me your Software Engineer CV?');
    await expect(portfolio.whatsappLink).toHaveAttribute('href', /^https:\/\/wa\.me\/213553283176\?text=.*Software%20Engineer%20CV/);
    await expect(portfolio.emailLink).toHaveAttribute('href', /body=.*Software%20Engineer%20CV/);
    await expect(portfolio.whatsappLink).toHaveAttribute('target', '_blank');
    await expect(portfolio.emailLink).toHaveAttribute('href', /^mailto:.+\?subject=Job%20opportunity&body=/);
  });

  test('picking another hero CV role changes the job message', async ({ portfolio }) => {
    await portfolio.cvRoleChip('SEO').click();

    await expect(portfolio.cvRole('SEO')).toBeChecked();
    await expect(portfolio.messagePreview).toContainText('your SEO Specialist CV?');
    await expect(portfolio.whatsappLink).toHaveAttribute('href', /SEO%20Specialist%20CV/);
  });

  test('picking a CV role in Contact updates the shared role and job message', async ({ portfolio }) => {
    await portfolio.contactCvRoleChip('SEO').click();

    await expect(portfolio.contactCvRole('SEO')).toBeChecked();
    await expect(portfolio.cvRole('SEO')).toBeChecked();
    await expect(portfolio.contactAudience('company')).toHaveAttribute('aria-pressed', 'true');
    await expect(portfolio.messagePreview).toContainText('your SEO Specialist CV?');
    await expect(portfolio.whatsappLink).toHaveAttribute('href', /SEO%20Specialist%20CV/);
  });

  test('choosing the client path prepares a project message', async ({ portfolio }) => {
    await portfolio.page.locator('#contact [data-contact-audience="client"]').click({ position: { x: 4, y: 4 } });

    await expect(portfolio.contactAudience('client')).toHaveAttribute('aria-pressed', 'true');
    await expect(portfolio.messagePreview).toContainText('I have a project I would like your help with.');
    await expect(portfolio.emailLink).toHaveAttribute('href', /subject=Project%20inquiry/);
    await expect(portfolio.messagePreview).not.toContainText('Could you send me your Software Engineer CV?');
  });

  test('the hero CV request link opens the job message', async ({ portfolio, page, isMobile }) => {
    await portfolio.contactAudience('client').click();
    if (isMobile) await page.getByRole('button', { name: 'Pick CV' }).click();
    await portfolio.requestCvButton.click();

    await expect(portfolio.contactAudience('company')).toHaveAttribute('aria-pressed', 'true');
    await expect(portfolio.messagePreview).toContainText('Could you send me your Software Engineer CV?');
  });

  test('contact audience choices are translated in every language', async ({ page, portfolio }) => {
    const topicGroup = page.locator('[aria-labelledby="contact-topic"]');
    await expect(topicGroup.getByRole('button')).toHaveCount(2);
    await expect(portfolio.contactAudience('client')).toContainText('Client');
    await expect(portfolio.contactAudience('company')).toContainText('Company / recruiter');

    await page.getByRole('button', { name: 'Arabic' }).click();
    await expect(topicGroup.getByRole('button')).toHaveCount(2);
    await expect(portfolio.contactAudience('client')).toContainText('عميل');
    await expect(portfolio.contactAudience('company')).toContainText('الشركة / مسؤول التوظيف');
    await expect(topicGroup).toContainText('من أنت؟');
    await expect(page.locator('#contact blockquote')).toContainText('سيرتك الذاتية');

    await page.getByRole('button', { name: 'French' }).click();
    await expect(topicGroup.getByRole('button')).toHaveCount(2);
    await expect(portfolio.contactAudience('client')).toContainText('Client');
    await expect(portfolio.contactAudience('company')).toContainText('Entreprise / recruteur');
    await expect(topicGroup).toContainText('Qui êtes-vous ?');
    await expect(page.locator('#contact blockquote')).toContainText('Pourriez-vous m’envoyer votre CV');
  });

  test('the email address can be copied', async ({ portfolio }) => {
    await expect(portfolio.copyEmailButton).toBeVisible();
  });

  test('footer social icons stay in one horizontal row', async ({ page }) => {
    const socialLinks = page.locator('#contact ul[data-no-scroll-3d] > li > a');
    await expect(socialLinks).toHaveCount(6);
    await socialLinks.first().scrollIntoViewIfNeeded();
    const centers = await socialLinks.evaluateAll((links) =>
      links.map((link) => {
        const rect = link.getBoundingClientRect();
        return rect.top + rect.height / 2;
      }),
    );
    expect(Math.max(...centers) - Math.min(...centers)).toBeLessThan(1);
  });
});
