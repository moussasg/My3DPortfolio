import { inject } from "@vercel/analytics";

// Words that appear in the "user agent" (the browser's name tag) of crawlers, preview bots
// and automated browsers. Real browsers (Chrome, Safari, Firefox...) never contain these.
const BOT_PATTERN =
  /bot|crawl|spider|slurp|scrape|headless|lighthouse|pagespeed|preview|facebookexternalhit|whatsapp|telegram|discord|curl|wget|python|axios|node-fetch|phantom|selenium|puppeteer|playwright/i;

/** True when the visitor is a bot or a test robot, not a real person. */
export const isBot = () =>
  navigator.webdriver === true || // set by Playwright, Selenium, Puppeteer (your own e2e tests too)
  BOT_PATTERN.test(navigator.userAgent);

/**
 * True when you have marked this browser as yours. To do it, open your site, press F12,
 * go to Console and run: localStorage.setItem("va-disable", "true")
 */
const isMe = () => localStorage.getItem("va-disable") === "true";

/** Starts Vercel Web Analytics, but drops every visit from bots, test robots and yourself. */
export const startAnalytics = () =>
  inject({
    // beforeSend runs before each visit is sent to Vercel: returning null means "don't count it".
    beforeSend: (event) => (isBot() || isMe() ? null : event),
  });
