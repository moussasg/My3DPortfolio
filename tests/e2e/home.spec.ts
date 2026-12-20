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

  test('mobile hero hides the cube and keeps the English greeting on one line', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 667 });
    await expect(page.locator('[data-mobile-hero-cube]')).toBeHidden();
    const heading = page.getByRole('heading', { name: "Hi, I'm Moussa" });
    await expect(heading).toBeVisible();
    await expect(heading).toHaveCSS('white-space', 'nowrap');
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    if (headingBox) expect(headingBox.height).toBeLessThan(40);
  });

  test('scroll down cue is visible in the desktop first viewport', async ({ page }) => {
    await page.setViewportSize({ width: 1408, height: 800 });
    await expect(page.getByRole('link', { name: /Scroll Down/ })).toBeInViewport({ ratio: 1 });
  });

  test('scroll down cue is visible before scrolling on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 667 });
    const scrollCue = page.getByRole('link', { name: /Scroll Down/ });
    const location = page.locator('p').filter({ hasText: 'Algiers, Algeria' });
    await expect(scrollCue).toBeInViewport({ ratio: 1 });

    const cueBox = await scrollCue.boundingBox();
    const companyBox = await page.locator('[data-audience="company"]').boundingBox();
    const locationBox = await location.boundingBox();
    expect(cueBox).not.toBeNull();
    expect(companyBox).not.toBeNull();
    expect(locationBox).not.toBeNull();
    if (cueBox && companyBox && locationBox) {
      expect(cueBox.y).toBeGreaterThan(companyBox.y + companyBox.height);
      expect(cueBox.y).toBeGreaterThan(locationBox.y + locationBox.height);
    }
  });

  test('mobile sound control does not cover the Company card proof link', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const soundToggle = page.locator('button[aria-label$="sound effects"]');
    const companyProofLink = page.locator('[data-audience="company"] a[target="_blank"]');
    await expect(soundToggle).toBeVisible();
    await expect(page.getByText('Tap anywhere for sound')).toHaveCount(0);

    const soundBox = await soundToggle.boundingBox();
    const proofBox = await companyProofLink.boundingBox();
    expect(soundBox).not.toBeNull();
    expect(proofBox).not.toBeNull();
    if (soundBox && proofBox) {
      const overlaps =
        soundBox.x < proofBox.x + proofBox.width &&
        soundBox.x + soundBox.width > proofBox.x &&
        soundBox.y < proofBox.y + proofBox.height &&
        soundBox.y + soundBox.height > proofBox.y;
      expect(overlaps).toBe(false);
    }
  });

  test('mobile Skills menu highlights AI automation, QA and SEO in each language', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const skillCard = page.locator('#mobile-menu a[href="#skills"]');
    const menuButton = page.locator('button[aria-controls="mobile-menu"]');
    const toggleMenu = () => menuButton.click();

    await toggleMenu();
    await expect(skillCard).toContainText('AI Automation · QA · SEO');
    await toggleMenu();

    await page.getByRole('button', { name: 'Arabic' }).click();
    await toggleMenu();
    await expect(skillCard).toContainText(
      'أتمتة الذكاء الاصطناعي · ضمان الجودة · تحسين محركات البحث'
    );
    await toggleMenu();

    await page.getByRole('button', { name: 'French' }).click();
    await toggleMenu();
    await expect(skillCard).toContainText('Automatisation IA · QA · SEO');
  });

  test('client and company paths appear side by side on desktop and phones', async ({ page }) => {
    const clientCard = page.locator('[data-audience="client"]');
    const companyCard = page.locator('[data-audience="company"]');
    const chooserHeading = page.getByText('Choose Client or Company', { exact: true });
    const expectHeadingCentered = async () => {
      const headingBox = await chooserHeading.boundingBox();
      const cardsBox = await clientCard.locator('xpath=../..').boundingBox();
      expect(headingBox).not.toBeNull();
      expect(cardsBox).not.toBeNull();
      if (headingBox && cardsBox) {
        expect(
          Math.abs(headingBox.x + headingBox.width / 2 - (cardsBox.x + cardsBox.width / 2))
        ).toBeLessThan(1);
      }
    };
    await expect(chooserHeading).toBeVisible();
    await expectHeadingCentered();
    await expect(clientCard.getByRole('heading', { name: 'Client' })).toBeVisible();
    await expect(companyCard.getByRole('heading', { name: 'Company / recruiter' })).toBeVisible();
    await expect(clientCard.getByRole('link', { name: 'Explore projects' })).toHaveAttribute(
      'href',
      '#projects'
    );
    await expect(clientCard.getByRole('link', { name: 'Contact me' })).toHaveAttribute(
      'href',
      '#contact'
    );
    await expect(clientCard.getByRole('link', { name: /See the proofs/ })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view'
    );
    await expect(companyCard.getByRole('link', { name: /See the proofs/ })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view'
    );

    await page.setViewportSize({ width: 1280, height: 800 });
    const desktopClient = await clientCard.boundingBox();
    const desktopCompany = await companyCard.boundingBox();
    expect(desktopClient).not.toBeNull();
    expect(desktopCompany).not.toBeNull();
    if (desktopClient && desktopCompany) {
      expect(desktopClient.x).toBeLessThan(desktopCompany.x);
      expect(Math.abs(desktopClient.y - desktopCompany.y)).toBeLessThan(1);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await expectHeadingCentered();
    const mobileClient = await clientCard.boundingBox();
    const mobileCompany = await companyCard.boundingBox();
    expect(mobileClient).not.toBeNull();
    expect(mobileCompany).not.toBeNull();
    if (mobileClient && mobileCompany) {
      expect(mobileClient.x).toBeLessThan(mobileCompany.x);
      expect(Math.abs(mobileClient.y - mobileCompany.y)).toBeLessThan(1);
      expect(mobileCompany.x + mobileCompany.width).toBeLessThanOrEqual(390);
    }

    await page.setViewportSize({ width: 320, height: 780 });
    const narrowClient = await clientCard.boundingBox();
    const narrowCompany = await companyCard.boundingBox();
    expect(narrowClient).not.toBeNull();
    expect(narrowCompany).not.toBeNull();
    if (narrowClient && narrowCompany) {
      expect(narrowClient.x).toBeLessThan(narrowCompany.x);
      expect(Math.abs(narrowClient.y - narrowCompany.y)).toBeLessThan(1);
      expect(narrowCompany.x + narrowCompany.width).toBeLessThanOrEqual(320);
    }
    expect(await clientCard.evaluate(card => card.scrollWidth <= card.clientWidth)).toBe(true);
    expect(await companyCard.evaluate(card => card.scrollWidth <= card.clientWidth)).toBe(true);
  });

  test('clicking an audience card outside its controls follows its main path', async ({
    page,
    portfolio,
  }) => {
    await page.locator('[data-audience="client"]').click({ position: { x: 4, y: 4 } });
    await expect(page).toHaveURL(/#projects$/);

    await portfolio.goto();
    await page.locator('[data-audience="company"]').click({ position: { x: 4, y: 4 } });
    await expect(page).toHaveURL(/#contact$/);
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

  test('"Request CV" goes to the Contact section (the CVs are not public)', async ({
    portfolio,
  }) => {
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
    for (const audience of ['client', 'company']) {
      const proofs = page.locator(`[data-audience="${audience}"] a[target="_blank"]`);
      await expect(proofs).toHaveAttribute(
        'href',
        'https://drive.google.com/file/d/1eNst07bEEWhML7bP7p0_VqyDNj2nngit/view'
      );
      await expect(proofs).toHaveAttribute('target', '_blank');
    }
  });

  test('hero links to the press article that proves the 6 billion views', async ({ portfolio }) => {
    await expect(portfolio.pressSourceLink).toBeVisible();
    await expect(portfolio.pressSourceLink).toHaveAttribute(
      'href',
      /campaignme\.com\/blinx-hits-6-billion-views/
    );
    await expect(portfolio.pressSourceLink).toHaveAttribute('target', '_blank'); // opens in a new tab
  });

  test('language buttons switch the page without changing its layout direction', async ({
    page,
  }) => {
    const englishSectionTitles = [
      'Overview.',
      'Work Experience.',
      'Technical Skills',
      'Projects.',
      'Education & Certifications.',
      'Contact.',
    ];
    const arabicSectionTitles = [
      'نظرة عامة.',
      'الخبرة المهنية.',
      'المهارات التقنية',
      'المشاريع.',
      'التعليم والشهادات.',
      'التواصل.',
    ];
    const frenchSectionTitles = [
      'Présentation.',
      'Expérience professionnelle.',
      'Compétences techniques',
      'Projets.',
      'Formation & certifications.',
      'Contact.',
    ];
    const englishOverview = page.getByRole('heading', { name: 'Overview.' });
    await expect(englishOverview).toBeVisible();
    const englishHeadings = await Promise.all(
      englishSectionTitles.map(async title => {
        const heading = page.getByRole('heading', { name: title, exact: true });
        await expect(heading).toBeVisible();
        return heading;
      })
    );
    const englishSectionLabel = page.getByText('Introduction', { exact: true }).first();
    const getTitleStyle = (element: HTMLElement) => {
      const style = getComputedStyle(element);
      return {
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        color: style.color,
        fontFamily: style.fontFamily,
        lineHeight: style.lineHeight,
      };
    };
    const englishHeadingStyles = await Promise.all(
      englishHeadings.map(heading => heading.evaluate(getTitleStyle))
    );
    const englishHeadingStyle = englishHeadingStyles[0];
    const englishLabelStyle = await englishSectionLabel.evaluate(element => {
      const style = getComputedStyle(element);
      return {
        fontSize: style.fontSize,
        color: style.color,
        fontWeight: style.fontWeight,
        letterSpacing: style.letterSpacing,
        textTransform: style.textTransform,
      };
    });

    const englishHeroSize = await page
      .locator('h1')
      .evaluate(element => getComputedStyle(element).fontSize);
    await expect(page.locator('[data-audience="client"]')).toContainText(
      'Explore my projects or contact me.'
    );
    await expect(page.locator('[data-audience="company"]')).toContainText('Company / recruiter');

    await page.getByRole('button', { name: 'Arabic' }).click();
    await expect(page.getByText('اختر عميلًا أو شركة', { exact: true })).toBeVisible();
    const arabicHero = page.getByRole('heading', { name: 'مرحباً، أنا Moussa' });
    await expect(arabicHero).toBeVisible();
    await expect(arabicHero).toHaveAttribute('dir', 'rtl');
    await expect(arabicHero).toHaveCSS('font-size', englishHeroSize);
    await expect(page.getByRole('heading', { name: 'نظرة عامة.' })).toBeVisible();
    const arabicOverview = page.getByRole('heading', { name: 'نظرة عامة.', exact: true });
    await expect(arabicOverview).toHaveAttribute('dir', 'rtl');
    await expect(arabicOverview.locator('span')).toHaveCSS('opacity', '1');
    const arabicSectionLabel = page.getByText('نبذة', { exact: true }).first();
    await expect(arabicSectionLabel).toHaveCSS('font-size', englishLabelStyle.fontSize);
    await expect(arabicSectionLabel).toHaveCSS('color', englishLabelStyle.color);
    await expect(arabicSectionLabel).toHaveCSS('font-weight', englishLabelStyle.fontWeight);
    await expect(arabicSectionLabel).toHaveCSS('letter-spacing', 'normal');
    await expect(arabicOverview).toHaveCSS('font-size', englishHeadingStyle.fontSize);
    await expect(arabicOverview).toHaveCSS('font-weight', englishHeadingStyle.fontWeight);
    await expect(arabicOverview).toHaveCSS('color', englishHeadingStyle.color);
    await expect(arabicOverview).toHaveCSS('line-height', englishHeadingStyle.lineHeight);
    await expect(arabicOverview).toHaveCSS('font-family', /Cairo/);
    await expect(arabicSectionLabel).toHaveCSS('font-family', /Cairo/);
    for (let index = 1; index < arabicSectionTitles.length; index += 1) {
      const heading = page.getByRole('heading', { name: arabicSectionTitles[index], exact: true });
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS('font-size', englishHeadingStyles[index].fontSize);
      await expect(heading).toHaveCSS('font-weight', englishHeadingStyles[index].fontWeight);
      await expect(heading).toHaveCSS('color', englishHeadingStyles[index].color);
      await expect(heading).toHaveCSS('line-height', englishHeadingStyles[index].lineHeight);
      await expect(heading).toHaveCSS('font-family', /Cairo/);
    }
    await expect(page.getByRole('heading', { name: 'المهارات التقنية' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /04 تطوير الواجهات الأمامية/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'التعليم والشهادات.' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'التواصل.' })).toBeVisible();
    await expect(page.getByText('6 مليارات مشاهدة في عامها الأول.').first()).toBeVisible();
    await expect(
      page.getByText('ثاني أكبر شركة خدمات حقول النفط في العالم (النفط والغاز) — الجزائر', {
        exact: true,
      })
    ).toHaveText('ثاني أكبر شركة خدمات حقول النفط في العالم (النفط والغاز) — الجزائر');
    await expect(page.getByText('Blinx — الإمارات، دبي', { exact: true })).toHaveText(
      'Blinx — الإمارات، دبي'
    );
    await expect(
      page.getByText('Blinx — الإمارات، دبي (أولى شركات الإعلام القصصي الرقمي)', { exact: true })
    ).toHaveText('Blinx — الإمارات، دبي (أولى شركات الإعلام القصصي الرقمي)');
    await expect(page.getByText('Avidhilda — الإمارات، دبي', { exact: true })).toHaveText(
      'Avidhilda — الإمارات، دبي'
    );
    await expect(page.locator('[data-audience="client"]')).toContainText(
      'استكشف مشاريعي أو تواصل معي.'
    );
    await expect(page.locator('[data-audience="company"]')).toContainText('الشركة / مسؤول التوظيف');
    await expect(page.locator('[data-audience="client"] a[href="#projects"]')).toHaveText(
      'استكشف المشاريع'
    );
    await expect(page.locator('[data-audience="client"] a[href="#contact"]')).toHaveText(
      'تواصل معي'
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');

    await page.getByRole('button', { name: 'French' }).click();
    await expect(page.getByText('Choisissez Client ou Entreprise', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: "Je m'appelle Moussa" })).toBeVisible();
    await expect(page.getByText('Blinx — EAU, Dubaï', { exact: true })).toHaveText(
      'Blinx — EAU, Dubaï'
    );
    await expect(
      page.getByText('Blinx — EAU, Dubaï (première entreprise de médias numériques narratifs)', {
        exact: true,
      })
    ).toHaveText('Blinx — EAU, Dubaï (première entreprise de médias numériques narratifs)');
    await expect(page.getByText('Avidhilda — Dubaï', { exact: true })).toHaveText(
      'Avidhilda — Dubaï'
    );
    await expect(page.locator('[data-audience="client"]')).toContainText(
      'Découvrez mes projets ou contactez-moi.'
    );
    await expect(page.locator('[data-audience="company"]')).toContainText('Entreprise / recruteur');
    await expect(page.locator('[data-audience="client"] a[href="#projects"]')).toHaveText(
      'Découvrir les projets'
    );
    await expect(page.locator('[data-audience="client"] a[href="#contact"]')).toHaveText(
      'Me contacter'
    );
    const frenchOverview = page.getByRole('heading', { name: 'Présentation.' });
    await expect(frenchOverview).toBeVisible();
    await expect(frenchOverview.locator('span')).toHaveCSS('opacity', '1');
    const frenchSectionLabel = page.getByText('Introduction', { exact: true }).first();
    await expect(frenchSectionLabel).toHaveCSS('font-size', englishLabelStyle.fontSize);
    await expect(frenchSectionLabel).toHaveCSS('color', englishLabelStyle.color);
    await expect(frenchSectionLabel).toHaveCSS('font-weight', englishLabelStyle.fontWeight);
    await expect(frenchSectionLabel).toHaveCSS('letter-spacing', englishLabelStyle.letterSpacing);
    await expect(frenchSectionLabel).toHaveCSS('text-transform', englishLabelStyle.textTransform);
    await expect(frenchOverview).toHaveCSS('font-size', englishHeadingStyle.fontSize);
    await expect(frenchOverview).toHaveCSS('font-weight', englishHeadingStyle.fontWeight);
    await expect(frenchOverview).toHaveCSS('color', englishHeadingStyle.color);
    await expect(frenchOverview).toHaveCSS('font-family', englishHeadingStyle.fontFamily);
    await expect(frenchOverview).toHaveCSS('line-height', englishHeadingStyle.lineHeight);
    for (let index = 1; index < frenchSectionTitles.length; index += 1) {
      const heading = page.getByRole('heading', { name: frenchSectionTitles[index], exact: true });
      await expect(heading).toBeVisible();
      await expect(heading).toHaveCSS('font-size', englishHeadingStyles[index].fontSize);
      await expect(heading).toHaveCSS('font-weight', englishHeadingStyles[index].fontWeight);
      await expect(heading).toHaveCSS('color', englishHeadingStyles[index].color);
      await expect(heading).toHaveCSS('font-family', englishHeadingStyles[index].fontFamily);
      await expect(heading).toHaveCSS('line-height', englishHeadingStyles[index].lineHeight);
    }
    await expect(page.locator('h1')).toHaveCSS('font-size', englishHeroSize);
    await expect(page.getByRole('heading', { name: 'Compétences techniques' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /04 Développement Front-End/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Formation & certifications.' })).toBeVisible();
    await expect(
      page.getByText('6 milliards de vues dès sa première année.').first()
    ).toBeVisible();
    await expect(
      page.getByText(
        'la deuxième plus grande société de services pétroliers au monde (pétrole et gaz) — Algérie',
        { exact: true }
      )
    ).toHaveText(
      'la deuxième plus grande société de services pétroliers au monde (pétrole et gaz) — Algérie'
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');

    await page.getByRole('button', { name: 'French' }).click();
    await expect(page.getByRole('heading', { name: 'Overview.' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).not.toHaveAttribute('dir', 'rtl');

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Overview.' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('Arabic company locations say Emirates and Dubai', async ({ page }) => {
    await page.getByRole('button', { name: 'Arabic' }).click();

    await expect(page.getByText('Blinx — الإمارات، دبي', { exact: true })).toHaveText(
      'Blinx — الإمارات، دبي'
    );
    await expect(
      page.getByText('Blinx — الإمارات، دبي (أولى شركات الإعلام القصصي الرقمي)', { exact: true })
    ).toHaveText('Blinx — الإمارات، دبي (أولى شركات الإعلام القصصي الرقمي)');
    await expect(page.getByText('Avidhilda — الإمارات، دبي', { exact: true })).toHaveText(
      'Avidhilda — الإمارات، دبي'
    );
  });
});
