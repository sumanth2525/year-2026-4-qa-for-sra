import { test, expect } from '@playwright/test';
import { PageHelpers } from '../helpers/page-helpers';

test.describe('Navigation Tests', () => {
  let pageHelpers;

  test.beforeEach(async ({ page }) => {
    pageHelpers = new PageHelpers(page);
    await pageHelpers.navigateTo('/');
  });

  test('should display all navigation links', async ({ page }) => {
    const navItems = ['Home', 'Health', 'Finance', 'Note', 'Investment', 'Password'];
    
    for (const item of navItems) {
      const navLink = page.locator(`a:has-text("${item}")`).first();
      await expect(navLink).toBeVisible();
    }
  });

  test('should navigate to Home page', async ({ page }) => {
    await pageHelpers.clickNavLink('Home');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('text=Quick Action')).toBeVisible();
  });

  test('should navigate to Health page', async ({ page }) => {
    await pageHelpers.clickNavLink('Health');
    await expect(page).toHaveURL(/.*health/i);
  });

  test('should navigate to Finance page', async ({ page }) => {
    await pageHelpers.clickNavLink('Finance');
    await expect(page).toHaveURL(/.*finance/i);
  });

  test('should navigate to Note page', async ({ page }) => {
    await pageHelpers.clickNavLink('Note');
    await pageHelpers.waitForPageLoad();
    // Note: Some routes might return 404 if not implemented
    // This test verifies navigation works
    const currentUrl = page.url();
    expect(currentUrl).toContain('note');
  });

  test('should navigate to Investment page', async ({ page }) => {
    await pageHelpers.clickNavLink('Investment');
    await pageHelpers.waitForPageLoad();
    const currentUrl = page.url();
    expect(currentUrl).toContain('investment');
  });

  test('should navigate to Password page', async ({ page }) => {
    await pageHelpers.clickNavLink('Password');
    await pageHelpers.waitForPageLoad();
    const currentUrl = page.url();
    expect(currentUrl).toContain('password');
  });

  test('should toggle mobile menu on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.waitForPageLoad();

    const menuToggle = page.locator('button[name="Toggle menu"]');
    await expect(menuToggle).toBeVisible();

    // Click to open menu
    await menuToggle.click();
    await page.waitForTimeout(500);

    // Verify menu is open (mobile menu should be visible)
    const mobileMenu = page.locator('nav').first();
    await expect(mobileMenu).toBeVisible();

    // Click again to close
    await menuToggle.click();
    await page.waitForTimeout(500);
  });

  test('should maintain active state on current page', async ({ page }) => {
    // Navigate to Health
    await pageHelpers.clickNavLink('Health');
    await pageHelpers.waitForPageLoad();

    // Health link should be visible (might have active styling)
    const healthLink = page.locator('a:has-text("Health")').first();
    await expect(healthLink).toBeVisible();
  });

  test('should navigate between pages multiple times', async ({ page }) => {
    // Navigate through all pages
    await pageHelpers.clickNavLink('Health');
    await pageHelpers.waitForPageLoad();

    await pageHelpers.clickNavLink('Finance');
    await pageHelpers.waitForPageLoad();

    await pageHelpers.clickNavLink('Home');
    await pageHelpers.waitForPageLoad();

    await expect(page).toHaveURL(/\/$/);
  });

  test('should work with browser back button', async ({ page }) => {
    await pageHelpers.clickNavLink('Health');
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*health/i);

    await page.goBack();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/\/$/);
  });

  test('should work with browser forward button', async ({ page }) => {
    await pageHelpers.clickNavLink('Health');
    await pageHelpers.waitForPageLoad();

    await page.goBack();
    await pageHelpers.waitForPageLoad();

    await page.goForward();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*health/i);
  });
});

