import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';

// ===== TEST SUITE 1 =====
test.describe('Home Page Suite', () => {

  // TEST CASE -> will be PASSED
  test('Title is correct', async ({ page }) => {
    await allure.epic('Playwright Website');
    await allure.feature('Home Page');
    await allure.severity('critical');

    // STEPS
    await allure.step('Open playwright.dev', async () => {
      await page.goto('https://playwright.dev/');
    });
    await allure.step('Check page title contains "Playwright"', async () => {
      await expect(page).toHaveTitle(/Playwright/);
    });
  });

  // TEST CASE -> will be FAILED (assertion is wrong)
  test('Title check fails', async ({ page }) => {
    await allure.epic('Playwright Website');
    await allure.feature('Home Page');
    await allure.severity('normal');

    await allure.step('Open playwright.dev', async () => {
      await page.goto('https://playwright.dev/');
    });
    await allure.step('Expect a WRONG title', async () => {
      await expect(page).toHaveTitle('Wrong Title', { timeout: 3000 });
    });
  });

  // TEST CASE -> will be BROKEN (unexpected error, not an assertion)
  test('Test crashes with an error', async ({ page }) => {
    await allure.epic('Playwright Website');
    await allure.feature('Home Page');
    await allure.severity('minor');

    await allure.step('Open playwright.dev', async () => {
      await page.goto('https://playwright.dev/');
    });
    await allure.step('Load test data', async () => {
      throw new Error('Test data file not found');
    });
  });
  // TEST CASE -> will be BROKEN (test runs out of time)
  // TEST CASE -> FAILED too (in Playwright, any thrown error = failed)
  test('Test times out', async ({ page }) => {
    test.setTimeout(5000);   // this test may run for 5 seconds at most
    //await allure.attachment({Home Page:  })
    await allure.epic('Playwright Website');
    await allure.feature('Home Page');
    await allure.severity('minor');

    await allure.step('Open playwright.dev', async () => {
      await page.goto('https://playwright.dev/');
    });
    await allure.step('Wait for something that never happens', async () => {
      await page.waitForTimeout(10000);   // waits 10s, longer than the 5s limit
    });
  });
  // TEST CASE -> will be SKIPPED
  test.skip('Feature not ready yet', async () => {});
});

// ===== TEST SUITE 2 =====
test.describe('Attachments Suite', () => {

  test('Screenshot and text attachments', async ({ page }) => {
    await allure.epic('Playwright Website');
    await allure.feature('Docs');
    await allure.severity('normal');

    await allure.step('Open Docs page', async () => {
      await page.goto('https://playwright.dev/docs/intro');
    });

    await allure.step('Attach a screenshot', async () => {
      const screenshot = await page.screenshot();
      await allure.attachment('Docs page screenshot', screenshot, 'image/png');
    });

    await allure.step('Attach test data as text', async () => {
      await allure.attachment('Test data', 'user=demo\nrole=admin', 'text/plain');
    });

    // NESTED STEPS (a step inside a step)
    await allure.step('Verify page content', async () => {
      await allure.step('Check heading is visible', async () => {
        await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
      });
      await allure.step('Check URL', async () => {
        await expect(page).toHaveURL(/docs\/intro/);
      });
    });
  });
});