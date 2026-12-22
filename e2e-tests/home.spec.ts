import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the correct title', async ({ page }) => {
    // Check that the page title is correct
    await expect(page).toHaveTitle('Tailspin Toys - Crowdfunding your new favorite game!');
  });

  test('should display the main heading', async ({ page }) => {
    // Check that the main page heading is present
    await expect(page.getByRole('heading', { name: 'Welcome to Tailspin Toys', exact: true })).toBeVisible();
  });

  test('should display the site branding in header', async ({ page }) => {
    // Check that the site branding is present in the header (no longer an h1)
    await expect(page.getByText('Tailspin Toys').first()).toBeVisible();
  });

  test('should display the welcome message', async ({ page }) => {
    // Check that the welcome message is present using more specific locator
    await expect(page.getByText('Find your next game! And maybe even back one! Explore our collection!')).toBeVisible();
  });

  test('should filter games by multiple categories', async ({ page }) => {
    await test.step('Select Strategy and Puzzle categories', async () => {
      await page.getByRole('checkbox', { name: 'Strategy', exact: true }).check();
      await page.getByRole('checkbox', { name: 'Puzzle', exact: true }).check();
    });

    await test.step('Verify matching games remain visible', async () => {
      await expect(page.getByText('DevOps Dominion', { exact: true })).toBeVisible();
      await expect(page.getByText('Code Puzzle Chronicles', { exact: true })).toBeVisible();
      await expect(page.getByText('Virtual Server Simulator', { exact: true })).not.toBeVisible();
    });
  });

  test('should filter games by publisher', async ({ page }) => {
    await test.step('Select a publisher', async () => {
      await page.getByTestId('publisher-filter').selectOption({ label: 'CodeForge Studios' });
    });

    await test.step('Verify only that publisher is visible', async () => {
      await expect(page.getByText('DevOps Dominion', { exact: true })).toBeVisible();
      await expect(page.getByText('Pipeline Conquest', { exact: true })).not.toBeVisible();
    });
  });

  test('should combine category and publisher filters', async ({ page }) => {
    await test.step('Select Strategy and Puzzle categories with CodeForge Studios', async () => {
      await page.getByRole('checkbox', { name: 'Strategy', exact: true }).check();
      await page.getByRole('checkbox', { name: 'Puzzle', exact: true }).check();
      await page.getByTestId('publisher-filter').selectOption({ label: 'CodeForge Studios' });
    });

    await test.step('Verify only matching combinations remain visible', async () => {
      await expect(page.getByText('DevOps Dominion', { exact: true })).toBeVisible();
      await expect(page.getByText('Code Puzzle Chronicles', { exact: true })).toBeVisible();
      await expect(page.getByText('Server Siege', { exact: true })).not.toBeVisible();
      await expect(page.getByText('Merge Conflict Mystery', { exact: true })).not.toBeVisible();
    });
  });
});
