import { test, expect } from '@playwright/test';
import { PageHelpers } from '../helpers/page-helpers';
import { selectors } from '../helpers/test-data';

test.describe('Dashboard / Home Page', () => {
  let pageHelpers;

  test.beforeEach(async ({ page }) => {
    pageHelpers = new PageHelpers(page);
    await pageHelpers.navigateTo('/');
  });

  test('should load dashboard successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Productivity Tracker/i);
    await expect(page.locator('text=Quick Action')).toBeVisible();
  });

  test('should display all stat cards', async ({ page }) => {
    // Health card
    const healthCard = page.locator(selectors.dashboard.healthCard).first();
    await expect(healthCard).toBeVisible();
    await expect(healthCard).toContainText(/protein/i);

    // Finance card
    const financeCard = page.locator(selectors.dashboard.financeCard).first();
    await expect(financeCard).toBeVisible();
    await expect(financeCard).toContainText(/\$/);

    // Task card
    const taskCard = page.locator(selectors.dashboard.taskCard).first();
    await expect(taskCard).toBeVisible();
    await expect(taskCard).toContainText(/task/i);

    // Investment card
    const investmentCard = page.locator(selectors.dashboard.investmentCard).first();
    await expect(investmentCard).toBeVisible();
    await expect(investmentCard).toContainText(/\$/);
  });

  test('should display Recent Expenses section', async ({ page }) => {
    const recentExpenses = page.locator('text=Recent Expense').first();
    await expect(recentExpenses).toBeVisible();
    
    // Should show "No recent expense" if empty or list if has data
    const noExpense = page.locator('text=No recent expense');
    const viewAllLink = page.locator('a:has-text("View all")').first();
    
    if (await noExpense.isVisible()) {
      await expect(noExpense).toBeVisible();
    } else {
      await expect(viewAllLink).toBeVisible();
    }
  });

  test('should display Upcoming Reminders section', async ({ page }) => {
    const upcomingReminders = page.locator('text=Upcoming Reminder').first();
    await expect(upcomingReminders).toBeVisible();
    
    const noReminder = page.locator('text=No upcoming reminder');
    const viewAllLink = page.locator('a:has-text("View all")').first();
    
    if (await noReminder.isVisible()) {
      await expect(noReminder).toBeVisible();
    } else {
      await expect(viewAllLink).toBeVisible();
    }
  });

  test('should display Quick Actions section', async ({ page }) => {
    const quickActions = page.locator('text=Quick Action').first();
    await expect(quickActions).toBeVisible();

    // Verify all quick action buttons
    await expect(page.locator(selectors.dashboard.quickActions.addMeal)).toBeVisible();
    await expect(page.locator(selectors.dashboard.quickActions.addExpense)).toBeVisible();
    await expect(page.locator(selectors.dashboard.quickActions.addNote)).toBeVisible();
    await expect(page.locator(selectors.dashboard.quickActions.addPassword)).toBeVisible();
  });

  test('should navigate to Health page from Health card', async ({ page }) => {
    const healthCard = page.locator(selectors.dashboard.healthCard).first();
    await healthCard.click();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*health/i);
  });

  test('should navigate to Finance page from Finance card', async ({ page }) => {
    const financeCard = page.locator(selectors.dashboard.financeCard).first();
    await financeCard.click();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*finance/i);
  });

  test('should navigate to Health page from Add Meal quick action', async ({ page }) => {
    const addMealLink = page.locator(selectors.dashboard.quickActions.addMeal);
    await addMealLink.click();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*health/i);
  });

  test('should navigate to Finance page from Add Expense quick action', async ({ page }) => {
    const addExpenseLink = page.locator(selectors.dashboard.quickActions.addExpense);
    await addExpenseLink.click();
    await pageHelpers.waitForPageLoad();
    await expect(page).toHaveURL(/.*finance/i);
  });

  test('should display correct initial values on stat cards', async ({ page }) => {
    // Health card should show 0 g initially
    const healthCard = page.locator(selectors.dashboard.healthCard).first();
    await expect(healthCard).toContainText(/0 g/i);

    // Finance card should show $0.00 initially
    const financeCard = page.locator(selectors.dashboard.financeCard).first();
    await expect(await financeCard.textContent()).toContain('$ 0.00');
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await pageHelpers.waitForPageLoad();

    // Menu toggle should be visible on mobile
    const menuToggle = page.locator('button[name="Toggle menu"]');
    await expect(menuToggle).toBeVisible();

    // Quick actions should still be visible
    await expect(page.locator('text=Quick Action')).toBeVisible();
  });
});

