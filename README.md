# Productivity Tracker - Automation Test Suite

Comprehensive end-to-end test suite for the Productivity Tracker application using Playwright.

## 🎯 Overview

This test suite covers all major features of the Productivity Tracker application:

- **Dashboard/Home Page** - Overview, stats, quick actions
- **Health Tracking** - Food logging, protein/calories tracking
- **Finance Management** - Expense tracking, analytics, charts
- **Notes & Reminders** - Note creation, reminders, task tracking
- **Investment Portfolio** - Portfolio tracking, gains/losses
- **Password Manager** - Secure password storage and management
- **Navigation** - Menu navigation, routing
- **Responsive Design** - Mobile, tablet, desktop viewports

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## 📝 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Headed Mode (see browser)
```bash
npm run test:headed
```

### Run Tests with UI Mode (interactive)
```bash
npm run test:ui
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Specific Test Suites

```bash
# Dashboard tests
npm run test:dashboard

# Health tracking tests
npm run test:health

# Finance tests
npm run test:finance

# Notes tests
npm run test:notes

# Investment tests
npm run test:investment

# Password tests
npm run test:password

# Navigation tests
npm run test:navigation
```

### Run Tests on Specific Browsers

```bash
# Chromium only
npx playwright test --project=chromium

# Firefox only
npx playwright test --project=firefox

# WebKit (Safari) only
npx playwright test --project=webkit

# Mobile Chrome
npx playwright test --project="Mobile Chrome"

# Mobile Safari
npx playwright test --project="Mobile Safari"
```

## 📊 Test Reports

After running tests, view the HTML report:
```bash
npm run test:report
```

## 📁 Test Structure

```
tests/
├── dashboard/          # Dashboard/Home page tests
├── health/            # Health tracking tests
├── finance/           # Finance management tests
├── notes/             # Notes & reminders tests
├── investment/        # Investment portfolio tests
├── password/          # Password manager tests
├── navigation/        # Navigation and routing tests
├── responsive/        # Responsive design tests
└── helpers/           # Helper utilities and test data
    ├── page-helpers.js
    └── test-data.js
```

## 🔧 Configuration

Test configuration is in `playwright.config.js`. Key settings:

- **Base URL**: `https://sra-alpha.vercel.app`
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Retries**: 2 retries on CI, 0 locally
- **Screenshots**: On failure
- **Videos**: On failure
- **Traces**: On first retry

## 📋 Test Coverage

### Dashboard Tests
- ✅ Page loads successfully
- ✅ All stat cards displayed
- ✅ Recent expenses section
- ✅ Upcoming reminders section
- ✅ Quick actions section
- ✅ Navigation from cards
- ✅ Navigation from quick actions
- ✅ Initial values display
- ✅ Mobile responsiveness

### Health Tracking Tests
- ✅ Page loads successfully
- ✅ Add Food button visible
- ✅ Food entry form opens
- ✅ Protein and calories tracking
- ✅ Daily protein target display
- ✅ Food log list
- ✅ Add meal functionality
- ✅ Progress indicators
- ✅ Empty state handling
- ✅ Mobile responsiveness

### Finance Management Tests
- ✅ Page loads successfully
- ✅ Expense tracking section
- ✅ Daily spending summary
- ✅ Monthly spending summary
- ✅ Add expense functionality
- ✅ Expense categories
- ✅ Expense list/empty state
- ✅ Spending analytics/charts
- ✅ Category filtering
- ✅ View all navigation
- ✅ Mobile responsiveness

### Notes & Reminders Tests
- ✅ Navigation to Notes page
- ✅ Add Note quick action
- ✅ Notes list/empty state
- ✅ Create new note
- ✅ Create note with reminder
- ✅ Upcoming reminders on dashboard
- ✅ Payment reminder highlighting
- ✅ Edit note functionality
- ✅ Delete note functionality
- ✅ Task completion tracking
- ✅ Mark tasks as complete

### Investment Portfolio Tests
- ✅ Navigation to Investment page
- ✅ Portfolio summary on dashboard
- ✅ Total portfolio value
- ✅ Gains/losses display
- ✅ Add investment functionality
- ✅ Portfolio distribution
- ✅ Performance metrics
- ✅ Gains/losses calculation
- ✅ Investment list
- ✅ Edit investment
- ✅ Delete investment
- ✅ Real-time value updates

### Password Manager Tests
- ✅ Navigation to Password page
- ✅ Add Password quick action
- ✅ Password list/empty state
- ✅ Add new password
- ✅ Password visibility toggle
- ✅ Toggle password visibility
- ✅ Search passwords
- ✅ Filter by service/website
- ✅ Edit password
- ✅ Delete password
- ✅ Organize by service/website
- ✅ Mask passwords by default
- ✅ Service/website information

### Navigation Tests
- ✅ All navigation links displayed
- ✅ Navigate to Home
- ✅ Navigate to Health
- ✅ Navigate to Finance
- ✅ Navigate to Note
- ✅ Navigate to Investment
- ✅ Navigate to Password
- ✅ Mobile menu toggle
- ✅ Active state maintenance
- ✅ Multiple page navigation
- ✅ Browser back button
- ✅ Browser forward button

### Responsive Design Tests
- ✅ Mobile viewport (375x667)
- ✅ Tablet viewport (768x1024)
- ✅ Desktop viewport (1920x1080)
- ✅ Mobile menu toggle
- ✅ Navigation from mobile menu
- ✅ Stat cards responsiveness
- ✅ Quick actions responsiveness
- ✅ Form inputs on mobile
- ✅ Layout maintenance

## 🛠️ Helper Functions

### PageHelpers Class

Located in `tests/helpers/page-helpers.js`, provides:

- `waitForPageLoad()` - Wait for page to fully load
- `navigateTo(route)` - Navigate to specific route
- `clickNavLink(linkName)` - Click navigation link
- `fillField(selector, value)` - Fill form field
- `selectOption(selector, value)` - Select dropdown option
- `clickButton(buttonText)` - Click button by text
- `clickLink(linkText)` - Click link by text
- `verifyVisible(selector)` - Verify element is visible
- `verifyText(selector, expectedText)` - Verify element text
- `takeScreenshot(name)` - Take screenshot
- `waitForResponse(urlPattern)` - Wait for API response
- `toggleMobileMenu()` - Toggle mobile menu
- `verifyNavigationMenu()` - Verify all nav items

### Test Data

Located in `tests/helpers/test-data.js`, includes:

- Health test data (meals, targets)
- Finance test data (expenses, categories)
- Notes test data (notes, reminders)
- Investment test data (investments)
- Password test data (passwords)
- Common selectors

## 🐛 Debugging

### Debug Mode
```bash
npm run test:debug
```

### UI Mode (Interactive)
```bash
npm run test:ui
```

### Screenshots
Screenshots are automatically saved on test failure in `test-results/screenshots/`

### Videos
Videos are automatically saved on test failure in `test-results/videos/`

### Traces
Traces are saved on first retry. View with:
```bash
npx playwright show-trace trace.zip
```

## 📝 Writing New Tests

1. Create test file in appropriate directory (e.g., `tests/feature/feature.spec.js`)
2. Import necessary helpers:
```javascript
import { test, expect } from '@playwright/test';
import { PageHelpers } from '../helpers/page-helpers';
import { testData, selectors } from '../helpers/test-data';
```
3. Use PageHelpers for common actions
4. Use testData for test data
5. Use selectors for element selection

Example:
```javascript
test.describe('Feature Tests', () => {
  let pageHelpers;

  test.beforeEach(async ({ page }) => {
    pageHelpers = new PageHelpers(page);
    await pageHelpers.navigateTo('/feature');
  });

  test('should do something', async ({ page }) => {
    await pageHelpers.clickButton('Add');
    await pageHelpers.fillField('input[name="name"]', 'Test');
    await pageHelpers.clickButton('Save');
    await expect(page).toHaveURL(/.*feature/i);
  });
});
```

## 🔍 CI/CD Integration

The test suite is configured for CI/CD:

- Retries: 2 on CI
- Parallel execution: 1 worker on CI
- HTML reports generated
- JSON results for integration

## 📄 License

This test suite is for testing the Productivity Tracker application.

## 🤝 Contributing

When adding new tests:
1. Follow existing test structure
2. Use PageHelpers for common actions
3. Add test data to test-data.js
4. Update this README with new test coverage
5. Ensure tests are responsive-aware

---

**Happy Testing! 🚀**

