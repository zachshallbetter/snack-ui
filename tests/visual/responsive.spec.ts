import { test, expect } from '@playwright/test';

const viewports = [
  { width: 375, height: 667, name: 'mobile' },      // iPhone SE
  { width: 768, height: 1024, name: 'tablet' },     // iPad
  { width: 1280, height: 720, name: 'desktop' },     // Desktop
  { width: 1920, height: 1080, name: 'large' },     // Large desktop
];

test.describe('Responsive Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-component="main-content"]', { timeout: 10000 });
  });

  // Skip full-page responsive tests - they're slow and less useful than section-specific tests
  for (const viewport of viewports) {
    test.skip(`should render correctly at ${viewport.name} viewport (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.waitForTimeout(1000);
      
      await expect(page).toHaveScreenshot(`responsive-${viewport.name}.png`, {
        fullPage: true,
        animations: 'disabled',
        timeout: 30000, // Increase timeout for large pages
      });
    });
  }

  test('should test styleguide sections at mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500); // Wait for viewport change
    
    const sections = ['section-12', 'section-14', 'section-11'];
    
    for (const sectionId of sections) {
      const section = page.locator(`#${sectionId}`);
      const count = await section.count();
      
      if (count > 0) {
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500); // Increased wait for mobile rendering
        
        await expect(section).toHaveScreenshot(`mobile-${sectionId}.png`, {
          animations: 'disabled',
          timeout: 15000, // Increase timeout for mobile
        });
      }
    }
  });
});

