/**
 * Test data fixtures for Productivity Tracker tests
 */

export const testData = {
  health: {
    meal: {
      name: 'Grilled Chicken Breast',
      protein: 30,
      calories: 165,
      quantity: 1
    },
    meal2: {
      name: 'Protein Shake',
      protein: 25,
      calories: 120,
      quantity: 1
    },
    targetProtein: 150,
    targetCalories: 2500
  },

  finance: {
    expense: {
      amount: 50.00,
      category: 'Food',
      description: 'Lunch at restaurant',
      date: new Date().toISOString().split('T')[0]
    },
    expense2: {
      amount: 25.99,
      category: 'Transport',
      description: 'Uber ride',
      date: new Date().toISOString().split('T')[0]
    },
    expense3: {
      amount: 100.00,
      category: 'Shopping',
      description: 'Clothing',
      date: new Date().toISOString().split('T')[0]
    },
    categories: ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other']
  },

  notes: {
    note: {
      title: 'Test Note',
      content: 'This is a test note for automation testing',
      reminder: false
    },
    noteWithReminder: {
      title: 'Payment Reminder',
      content: 'Pay electricity bill by end of month',
      reminder: true,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 7 days from now
    },
    note2: {
      title: 'Meeting Notes',
      content: 'Discuss project timeline and deliverables',
      reminder: false
    }
  },

  investment: {
    investment: {
      name: 'Apple Inc.',
      symbol: 'AAPL',
      shares: 10,
      purchasePrice: 150.00,
      currentPrice: 175.00
    },
    investment2: {
      name: 'Microsoft Corporation',
      symbol: 'MSFT',
      shares: 5,
      purchasePrice: 300.00,
      currentPrice: 350.00
    }
  },

  password: {
    password: {
      service: 'Gmail',
      username: 'test@example.com',
      password: 'SecurePassword123!',
      website: 'https://gmail.com'
    },
    password2: {
      service: 'GitHub',
      username: 'testuser',
      password: 'AnotherSecurePass456!',
      website: 'https://github.com'
    }
  }
};

export const selectors = {
  navigation: {
    home: 'a[href="/"]',
    health: 'a[href="/health"]',
    finance: 'a[href="/finance"]',
    note: 'a[href*="note"]',
    investment: 'a[href*="investment"]',
    password: 'a[href*="password"]',
    menuToggle: 'button[name="Toggle menu"]'
  },
  
  dashboard: {
    healthCard: 'a[href*="health"]',
    financeCard: 'a[href*="finance"]',
    taskCard: 'a[href*="task"]',
    investmentCard: 'a[href*="investment"]',
    recentExpenses: 'text=Recent Expense',
    upcomingReminders: 'text=Upcoming Reminder',
    quickActions: {
      addMeal: 'a:has-text("Add Meal")',
      addExpense: 'a:has-text("Add Expense")',
      addNote: 'a:has-text("Add Note")',
      addPassword: 'a:has-text("Add Password")'
    }
  },

  health: {
    addFoodButton: 'button:has-text("Add Food")',
    foodNameInput: 'input[name="name"], input[placeholder*="name" i]',
    proteinInput: 'input[name="protein"], input[type="number"]',
    caloriesInput: 'input[name="calories"]',
    submitButton: 'button[type="submit"], button:has-text("Add"), button:has-text("Save")',
    foodList: '[data-testid="food-list"], .food-item, .meal-item'
  },

  finance: {
    addExpenseButton: 'button:has-text("Add Expense"), button:has-text("Add")',
    amountInput: 'input[name="amount"], input[type="number"]',
    categorySelect: 'select[name="category"], [role="combobox"]',
    descriptionInput: 'input[name="description"], textarea[name="description"]',
    dateInput: 'input[name="date"], input[type="date"]',
    submitButton: 'button[type="submit"], button:has-text("Add"), button:has-text("Save")',
    expenseList: '[data-testid="expense-list"], .expense-item',
    chart: 'svg, canvas, [role="img"]'
  }
};

