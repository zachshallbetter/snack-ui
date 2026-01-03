# Visual Testing

This directory contains Playwright visual regression tests for the sticker-snack application.

## Setup

1. Install dependencies:
```bash
pnpm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all visual tests
```bash
pnpm test:visual
```

### Run tests in UI mode (interactive)
```bash
pnpm test:visual:ui
```

### Update snapshots after intentional changes
```bash
pnpm test:visual:update
```

### View test report
```bash
pnpm test:visual:report
```

## Test Structure

- `styleguide.spec.ts` - Tests for styleguide sections and components
- `interactive-states.spec.ts` - Tests for hover, focus, active, and selected states
- `responsive.spec.ts` - Tests for different viewport sizes

## Snapshots

Visual snapshots are stored in `tests/visual/snapshots/`. These are reference images that tests compare against.

**Important**: 
- Commit snapshots to version control
- Update snapshots when making intentional visual changes
- Review diff images carefully before accepting changes

## CI Integration

Tests run automatically in CI. If tests fail:
1. Review the diff images in the test report
2. If changes are intentional, update snapshots locally and commit
3. If changes are bugs, fix the code and re-run tests

## Best Practices

1. **Before committing**: Run `pnpm test:visual` locally
2. **After design changes**: Update snapshots with `pnpm test:visual:update`
3. **Review diffs**: Always review visual diffs before accepting
4. **Keep snapshots updated**: Don't let snapshots drift from actual UI

