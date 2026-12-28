import { expect, type Page } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

async function enterDateOfBirth(page: Page, day: string, month: string, year: string) {
  const group = page.getByRole('group', { name: 'Date of birth' });
  await group.getByLabel('Day').fill(day);
  await group.getByLabel('Month').fill(month);
  await group.getByLabel('Year').fill(year);
}

// Dates are worked out from today, so the scenarios never go out of date.
async function enterDate(page: Page, date: Date) {
  await enterDateOfBirth(
    page,
    String(date.getDate()),
    String(date.getMonth() + 1),
    String(date.getFullYear()),
  );
}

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

When('I enter {string} as my date of birth', async ({ page }, value: string) => {
  const [day, month, year] = value.split('/');
  await enterDateOfBirth(page, day, month, year);
});

// Six months past the birthday, so the age is never in doubt.
When('I enter a date of birth for someone aged {int}', async ({ page }, age: number) => {
  const today = new Date();
  await enterDate(page, new Date(today.getFullYear() - age, today.getMonth() - 6, 15));
});

When('I enter a date of birth for someone who turns {int} today', async ({ page }, age: number) => {
  const today = new Date();
  await enterDate(page, new Date(today.getFullYear() - age, today.getMonth(), today.getDate()));
});

When('I enter a date of birth for someone who turns {int} tomorrow', async ({ page }, age: number) => {
  const today = new Date();
  await enterDate(page, new Date(today.getFullYear() - age, today.getMonth(), today.getDate() + 1));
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
