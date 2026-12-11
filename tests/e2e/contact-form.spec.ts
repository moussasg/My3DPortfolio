import { test, expect } from '../fixtures';

// Tests run without the Web3Forms key, so no email is ever sent: after "Send" the card flips over
// and offers a ready-to-send email (a `mailto:` link) for the visitor's email app.

test.describe('Contact form', () => {
  test.beforeEach(async ({ portfolio }) => {
    await portfolio.goto();
    await portfolio.sendButton.scrollIntoViewIfNeeded();
  });

  test('empty form shows an error message', async ({ portfolio }) => {
    await portfolio.sendButton.click();

    await expect(portfolio.errorMessage).toHaveText('Please fill in all the fields before submitting.');
  });

  test('valid message flips the card to a confirmation and a ready-to-send email', async ({ portfolio }) => {
    await portfolio.fillContactForm('Jane Recruiter', 'jane@example.com', 'Hello Moussa!');
    await portfolio.sendButton.click();

    await expect(portfolio.successMessage).toContainText('Thank you! Your message is ready.');
    await expect(portfolio.messageSentHeading).toBeVisible();
    // The email link holds the visitor's message (spaces are written as %20 in a link).
    await expect(portfolio.openEmailAppLink).toHaveAttribute('href', /^mailto:.+Hello%20Moussa!/);

    // "Write another message" turns the card back to an empty form.
    await portfolio.writeAnotherButton.click();
    await expect(portfolio.sendButton).toBeVisible();
    await expect(portfolio.messageInput).toHaveValue('');
  });
});
