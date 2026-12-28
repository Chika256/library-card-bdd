import { AxeBuilder } from '@axe-core/playwright';
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { When, Then } = createBdd();

const WCAG_22_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

When('I press Tab and type {string} in the {string} field', async ({ page }, text: string, label: string) => {
  await page.keyboard.press('Tab');
  await expect(page.getByLabel(label)).toBeFocused();
  await page.keyboard.type(text);
});

When('I press Enter', async ({ page }) => {
  await page.keyboard.press('Enter');
});

When('I follow the error {string}', async ({ page }, message: string) => {
  await page.getByRole('alert').getByRole('link', { name: message }).click();
});

Then('the page has no accessibility violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).withTags(WCAG_22_AA).analyze();
  expect(results.violations).toEqual([]);
});

Then('the error summary has keyboard focus', async ({ page }) => {
  await expect(page.getByRole('alert')).toBeFocused();
});

Then('the confirmation heading has keyboard focus', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Application complete' })).toBeFocused();
});

Then('the {string} field has keyboard focus', async ({ page }, label: string) => {
  await expect(page.getByLabel(label)).toBeFocused();
});

Then('the {string} group is described by {string}', async ({ page }, name: string, description: string) => {
  await expect(page.getByRole('group', { name })).toHaveAccessibleDescription(description);
});

Then('the {string} field is described by the error {string}', async ({ page }, label: string, message: string) => {
  await expect(page.getByLabel(label)).toHaveAccessibleDescription(new RegExp(message));
});
