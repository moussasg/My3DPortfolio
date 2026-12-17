import { test, expect } from '../fixtures';

// The Contact section has no form: WhatsApp and email open with the visitor's message already written.

test.describe('Contact', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
    await portfolio.whatsappLink.scrollIntoViewIfNeeded();
  });

  test('a CV request is the default, for the role picked in the hero', async ({ portfolio }) => {
    await expect(portfolio.messagePreview).toContainText('Could you send me your Software Engineer CV?');
    await expect(portfolio.whatsappLink).toHaveAttribute('href', /^https:\/\/wa\.me\/213553283176\?text=.*Software%20Engineer%20CV/);
    await expect(portfolio.whatsappLink).toHaveAttribute('target', '_blank');
    await expect(portfolio.emailLink).toHaveAttribute('href', /^mailto:.+\?subject=CV%20request%3A%20Software%20Engineer&body=/);
  });

  test('picking another CV role changes the message', async ({ portfolio }) => {
    await portfolio.contactCv('SEO Specialist').click();

    await expect(portfolio.contactCv('SEO Specialist')).toHaveAttribute('aria-pressed', 'true');
    await expect(portfolio.messagePreview).toContainText('your SEO Specialist CV?');
    await expect(portfolio.whatsappLink).toHaveAttribute('href', /SEO%20Specialist%20CV/);
  });

  test('picking another topic changes the message and hides the CV roles', async ({ portfolio, page }) => {
    await portfolio.contactTopic('Job opportunity').click();

    await expect(portfolio.messagePreview).toContainText('I have a job opportunity to discuss with you.');
    await expect(portfolio.emailLink).toHaveAttribute('href', /subject=Job%20opportunity/);
    await expect(page.getByRole('group', { name: 'Which CV?' })).toHaveCount(0);
  });

  test('the email address can be copied', async ({ portfolio }) => {
    await expect(portfolio.copyEmailButton).toBeVisible();
  });
});
