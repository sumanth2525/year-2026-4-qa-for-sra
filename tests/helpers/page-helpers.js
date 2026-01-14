/**
 * Page helper functions for common actions
 */

export class PageHelpers {
  constructor(page) {
    this.page = page;
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Navigate to a specific route
   */
  async navigateTo(route) {
    await this.page.goto(route);
    await this.waitForPageLoad();
  }

  /**
   * Click navigation link
   */
  async clickNavLink(linkName) {
    const link = this.page.locator(`a:has-text("${linkName}")`).first();
    await link.click();
    await this.waitForPageLoad();
  }

  /**
   * Fill form field
   */
  async fillField(selector, value) {
    const field = this.page.locator(selector).first();
    await field.waitFor({ state: 'visible' });
    await field.fill(value);
  }

  /**
   * Select option from dropdown
   */
  async selectOption(selector, value) {
    const select = this.page.locator(selector).first();
    await select.waitFor({ state: 'visible' });
    await select.selectOption(value);
  }

  /**
   * Click button by text
   */
  async clickButton(buttonText) {
    const button = this.page.locator(`button:has-text("${buttonText}")`).first();
    await button.waitFor({ state: 'visible' });
    await button.click();
  }

  /**
   * Click link by text
   */
  async clickLink(linkText) {
    const link = this.page.locator(`a:has-text("${linkText}")`).first();
    await link.waitFor({ state: 'visible' });
    await link.click();
  }

  /**
   * Verify element is visible
   */
  async verifyVisible(selector, options = {}) {
    const element = this.page.locator(selector).first();
    await element.waitFor({ state: 'visible', timeout: options.timeout || 5000 });
    return element;
  }

  /**
   * Verify element contains text
   */
  async verifyText(selector, expectedText) {
    const element = this.page.locator(selector).first();
    await expect(element).toContainText(expectedText);
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Wait for API response
   */
  async waitForResponse(urlPattern) {
    return await this.page.waitForResponse(response => 
      response.url().includes(urlPattern) && response.status() === 200
    );
  }

  /**
   * Toggle mobile menu
   */
  async toggleMobileMenu() {
    const menuButton = this.page.locator('button[name="Toggle menu"]');
    if (await menuButton.isVisible()) {
      await menuButton.click();
    }
  }

  /**
   * Verify navigation menu items
   */
  async verifyNavigationMenu() {
    const navItems = ['Home', 'Health', 'Finance', 'Note', 'Investment', 'Password'];
    for (const item of navItems) {
      const navLink = this.page.locator(`a:has-text("${item}")`).first();
      await expect(navLink).toBeVisible();
    }
  }
}

