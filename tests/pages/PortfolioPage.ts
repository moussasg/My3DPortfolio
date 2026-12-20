import type { Locator, Page } from '@playwright/test';

/**
 * Page Object Model (POM) for the portfolio.
 *
 * All locators live here, so the tests read like plain steps. If the website
 * changes, only this file needs updating, not every test.
 */
export class PortfolioPage {
  readonly page: Page;

  // Hero (first screen)
  readonly heroHeading: Locator;
  readonly requestCvButton: Locator; // one button; the CV it names depends on the role picked above it
  readonly pressSourceLink: Locator; // "Verified by Campaign Middle East" link after the 6 billion views claim

  // Navigation
  readonly menuButton: Locator; // hamburger button, phones only
  readonly mobileMenu: Locator;

  // Contact (direct contact: WhatsApp, email and LinkedIn open with the message already written)
  readonly whatsappLink: Locator;
  readonly emailLink: Locator;
  readonly copyEmailButton: Locator;
  readonly messagePreview: Locator; // the message the visitor is about to send

  constructor(page: Page) {
    this.page = page;

    this.heroHeading = page.getByRole('heading', { name: "Hi, I'm Moussa" });
    this.requestCvButton = page.getByRole('link', { name: /Request CV/ }).first();
    this.pressSourceLink = page.getByRole('link', { name: 'Verified by Campaign Middle East' });

    this.menuButton = page.getByRole('button', { name: 'Open menu' });
    this.mobileMenu = page.locator('#mobile-menu');

    this.whatsappLink = page.getByRole('link', { name: /Send on WhatsApp/ });
    this.emailLink = page.getByRole('link', { name: /Send by email/ });
    this.copyEmailButton = page.getByRole('button', { name: 'Copy email address' });
    this.messagePreview = page.locator('#contact blockquote');
  }

  /** The audience choice in the Contact section. */
  contactAudience(audience: 'client' | 'company'): Locator {
    return this.page.locator(`#contact [data-contact-audience="${audience}"]`).getByRole('button');
  }

  /** The hero's radio button behind a CV role chip, for example "SEO". */
  cvRole(name: string): Locator {
    return this.page.locator('[data-cv-role-picker="hero"]').getByRole('radio', { name, exact: true });
  }

  /** The visible hero chip (the radio's label) that a visitor clicks. */
  cvRoleChip(name: string): Locator {
    return this.cvRole(name).locator('xpath=..');
  }

  /** A contact-section CV role radio button. */
  contactCvRole(name: string): Locator {
    return this.page.locator('[data-cv-role-picker="contact"]').getByRole('radio', { name, exact: true });
  }

  /** The visible contact CV role chip. */
  contactCvRoleChip(name: string): Locator {
    return this.contactCvRole(name).locator('xpath=..');
  }

  async goto() {
    await this.page.goto('/');
  }

  /** A link in the navbar, for example "About" or "Contact". */
  navLink(name: string): Locator {
    return this.page.getByRole('navigation').getByRole('link', { name, exact: true });
  }

  /** A section title, for example "Overview." or "Contact.". */
  sectionHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }
}
