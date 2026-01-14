# Quick Start Guide - Running Tests

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Install Playwright Browsers
```bash
npx playwright install
```

### Step 3: Run Tests
```bash
npm test
```

That's it! 🎉

---

## 📋 Common Commands

### Run All Tests
```bash
npm test
```

### Run Specific Test Suite
```bash
npm run test:dashboard      # Dashboard tests
npm run test:health         # Health tracking tests
npm run test:finance        # Finance tests
npm run test:notes          # Notes tests
npm run test:investment     # Investment tests
npm run test:password       # Password tests
npm run test:navigation     # Navigation tests
```

### Run with Browser Visible
```bash
npm run test:headed
```

### Interactive Test Mode
```bash
npm run test:ui
```

### Debug Mode
```bash
npm run test:debug
```

### View Test Report
```bash
npm run test:report
```

---

## 🎯 First Test Run

1. **Install everything:**
   ```bash
   npm install
   npx playwright install
   ```

2. **Run a quick test:**
   ```bash
   npm run test:dashboard
   ```

3. **View results:**
   ```bash
   npm run test:report
   ```

---

## 🔍 What Gets Tested?

- ✅ Dashboard/Home page
- ✅ Health tracking (food, protein, calories)
- ✅ Finance management (expenses, analytics)
- ✅ Notes & reminders
- ✅ Investment portfolio
- ✅ Password manager
- ✅ Navigation & routing
- ✅ Responsive design (mobile, tablet, desktop)

---

## 📊 Test Results

After running tests, you'll find:

- **HTML Report**: `playwright-report/index.html`
- **Screenshots**: `test-results/screenshots/` (on failure)
- **Videos**: `test-results/videos/` (on failure)
- **JSON Results**: `test-results/results.json`

View the HTML report:
```bash
npm run test:report
```

---

## 🐛 Troubleshooting

### Tests are failing?
1. Check if the website is accessible: https://sra-alpha.vercel.app
2. Run in headed mode to see what's happening:
   ```bash
   npm run test:headed
   ```
3. Check browser console for errors

### Browsers not installing?
```bash
npx playwright install --with-deps
```

### Need to see what's happening?
```bash
npm run test:ui
```
This opens an interactive UI where you can step through tests.

---

## 📱 Testing on Different Browsers

```bash
# Chrome
npx playwright test --project=chromium

# Firefox
npx playwright test --project=firefox

# Safari
npx playwright test --project=webkit

# Mobile Chrome
npx playwright test --project="Mobile Chrome"

# Mobile Safari
npx playwright test --project="Mobile Safari"
```

---

## 🎨 Test Structure

```
tests/
├── dashboard/      # Home page tests
├── health/         # Health tracking
├── finance/        # Finance management
├── notes/          # Notes & reminders
├── investment/     # Investment portfolio
├── password/       # Password manager
├── navigation/     # Navigation tests
├── responsive/     # Responsive design
└── helpers/        # Helper utilities
```

---

## 💡 Pro Tips

1. **Start with one suite**: Run `npm run test:dashboard` first
2. **Use UI mode**: `npm run test:ui` for debugging
3. **Check reports**: Always review the HTML report after tests
4. **Run in headed mode**: See what's happening with `npm run test:headed`

---

## 📚 More Information

- Full documentation: See `README.md`
- Test cases list: See `TEST_CASES.md`
- Configuration: See `playwright.config.js`

---

**Happy Testing! 🚀**

