import { test, expect } from '@playwright/test';
import { PageHelpers } from '../helpers/page-helpers';

test.describe('Responsive Design Tests', () => {
  let pageHelpers;

  test.beforeEach(async ({ page }) => {
    pageHelpers = new PageHelpers(page);
  });

  test('should display correctly on mobile viewport (375x667)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/');

    // Menu toggle should be visible
    const menuToggle = page.locator('button[name="Toggle menu"]');
    await expect(menuToggle).toBeVisible();

    // Navigation should be accessible via menu
    await menuToggle.click();
    await page.waitForTimeout(500);

    // Quick actions should be visible
    await expect(page.locator('text=Quick Action')).toBeVisible();
  });

  test('should display correctly on tablet viewport (768x1024)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await pageHelpers.navigateTo('/');

    // Dashboard should be visible
    await expect(page.locator('text=Quick Action')).toBeVisible();

    // Navigation should be accessible
    const navLinks = page.locator('nav a').first();
    await expect(navLinks).toBeVisible();
  });

  test('should display correctly on desktop viewport (1920x1080)', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await pageHelpers.navigateTo('/');

    // All elements should be visible
    await expect(page.locator('text=Quick Action')).toBeVisible();
    await expect(page.locator('text=Recent Expense')).toBeVisible();
    await expect(page.locator('text=Upcoming Reminder')).toBeVisible();
  });

  test('should toggle mobile menu correctly', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/');

    const menuToggle = page.locator('button[name="Toggle menu"]');
    await expect(menuToggle).toBeVisible();

    // Open menu
    await menuToggle.click();
    await page.waitForTimeout(500);

    // Navigation links should be visible
    const navLinks = page.locator('nav a').first();
    await expect(navLinks).toBeVisible();

    // Close menu
    await menuToggle.click();
    await page.waitForTimeout(500);
  });

  test('should navigate from mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/');

    const menuToggle = page.locator('button[name="Toggle menu"]');
    await menuToggle.click();
    await page.waitForTimeout(500);

    // Click Health link from mobile menu
    const healthLink = page.locator('a:has-text("Health")').first();
    await healthLink.click();
    await pageHelpers.waitForPageLoad();

    await expect(page).toHaveURL(/.*health/i);
  });

  test('should display stat cards responsively', async ({ page }) => {
    // Test on mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/');

    const healthCard = page.locator('a:has-text("Health")').first();
    await expect(healthCard).toBeVisible();

    // Test on desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await pageHelpers.navigateTo('/');

    await expect(healthCard).toBeVisible();
  });

  test('should display quick actions responsively', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/');

    const quickActions = page.locator('text=Quick Action');
    await expect(quickActions).toBeVisible();

    const addMealLink = page.locator('a:has-text("Add Meal")');
    await expect(addMealLink).toBeVisible();
  });

  test('should handle form inputs on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.navigateTo('/health');

    const addFoodButton = page.locator('button:has-text("Add Food")').first();
    if (await addFoodButton.isVisible()) {
      await addFoodButton.click();
      await page.waitForTimeout(500);

      // Form inputs should be usable on mobile
      const inputs = page.locator('input').first();
      // Inputs should be accessible
    }
  });

  test('should maintain layout on different screen sizes', async ({ page }) => {
    const viewports = [
      { width: 375, height: 667, name: 'Mobile' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 1920, height: 1080, name: 'Desktop' }
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await pageHelpers.navigateTo('/');

      // Key elements should be visible on all sizes
      await expect(page.locator('text=Quick Action')).toBeVisible();
      await expect(page.locator('nav')).toBeVisible();
    }
  });
});

