# Automated Testing Workflow

## Overview
This document describes the automated testing setup for the Tracker Dashboard.

## n8n Auto-Test Workflow

### Purpose
Automatically monitors the development server health every 5 minutes.

### What It Tests
- Homepage (`http://localhost:5173`)
- YouTube Tracker page (`/youtube`)
- News Tracker page (`/news`)
- LinkedIn Tracker page (`/linkedin`)

### Setup Instructions
1. Import `workflow_auto_test.json` into your n8n instance
2. Ensure your dev server is running (`npm run dev`)
3. Activate the workflow
4. Monitor the execution logs for health status

### Expected Results
- ✅ All pages return HTTP 200 status
- ✅ Workflow logs success message
- ❌ If any page fails, error is logged

## Unit Tests (Vitest)

### Installation
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitest/ui
```

### Running Tests
```bash
# Run tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Test Files
- `tests/trackers.test.tsx` - Component rendering tests
- `tests/setup.ts` - Test environment setup

### What's Tested
1. **Component Rendering**: All three tracker pages render correctly
2. **Mock Data Display**: Mock data appears in the UI
3. **Navigation**: Page titles are present

## Continuous Integration

### GitHub Actions (Optional)
Create `.github/workflows/test.yml`:

```yaml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build
```

## Development Workflow

### Before Committing
1. Run `npm test` to ensure all tests pass
2. Run `npm run build` to verify production build
3. Check n8n workflow logs for any health issues

### During Development
- Dev server auto-reloads on file changes
- n8n workflow monitors health every 5 minutes
- Run tests in watch mode for instant feedback

## Troubleshooting

### Tests Failing
- Ensure all dependencies are installed
- Check that mock data matches test expectations
- Verify component imports are correct

### n8n Workflow Errors
- Confirm dev server is running on port 5173
- Check firewall settings
- Verify n8n can access localhost

## Next Steps

1. **Install test dependencies**: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`
2. **Import n8n workflow**: Use `workflow_auto_test.json`
3. **Run initial test**: `npm test`
4. **Activate monitoring**: Enable n8n workflow
