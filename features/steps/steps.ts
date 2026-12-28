import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('I am on the application page', async ({ page }) => {
  await page.goto('/');
});

When('I enter {string} as my full name', async ({ page }, value: string) => {
  await page.getByLabel('Full name').fill(value);
});

When('I enter {string} as my email address', async ({ page }, value: string) => {
  await page.getByLabel('Email address').fill(value);
});

When('I enter {string} as my postcode', async ({ page }, value: string) => {
  await page.getByLabel('Postcode').fill(value);
});

When('I submit the application', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit application' }).click();
});

Then('I see the confirmation page', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Application complete' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit application' })).toBeHidden();
});

Then('I do not see the confirmation page', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Application complete' })).toBeHidden();
});

Then('I get a reference number starting with {string}', async ({ page }, prefix: string) => {
  const reference = page.locator('#reference');
  await expect(reference).toHaveText(new RegExp(`^${prefix}[A-Z0-9]{6}$`));
});

Then('I see the error {string}', async ({ page }, message: string) => {
  const summary = page.getByRole('alert');
  await expect(summary.getByRole('heading', { name: 'There is a problem' })).toBeVisible();
  await expect(summary.getByText(message, { exact: true })).toBeVisible();
});
