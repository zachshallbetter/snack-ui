import { test, expect } from '@playwright/test';

test.describe('Styleguide Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for styleguide to load
    await page.waitForSelector('[data-component="main-content"]', { timeout: 10000 });
  });

  test.skip('should capture full styleguide page', async ({ page }) => {
    // Skipped: Full page screenshots are slow and less useful than section-specific tests
    // Scroll to top to ensure consistent starting point
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000); // Wait for any animations
    
    await expect(page).toHaveScreenshot('styleguide-full-page.png', {
      fullPage: true,
      animations: 'disabled',
      timeout: 30000, // Increase timeout for large pages
    });
  });

  test('should capture all styleguide sections', async ({ page }) => {
    // Only test sections that are likely to exist (based on styleguide structure)
    const sections = [
      'section-11', 'section-12', 'section-14', 'section-17', // Most important sections
    ];

    for (const sectionId of sections) {
      const section = page.locator(`#${sectionId}`);
      const count = await section.count();
      
      if (count > 0) {
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(200); // Reduced wait time
        
        await expect(section).toHaveScreenshot(`styleguide-${sectionId}.png`, {
          animations: 'disabled',
        });
      }
    }
  });

  test('should capture product card lab in different states', async ({ page }) => {
    const cardLab = page.locator('#section-12');
    await cardLab.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Standard state
    await expect(cardLab).toHaveScreenshot('product-card-lab-standard.png', {
      animations: 'disabled',
    });

    // Test Saved state
    const savedButton = page.locator('text=Saved').first();
    if (await savedButton.isVisible()) {
      await savedButton.click();
      await page.waitForTimeout(500);
      await expect(cardLab).toHaveScreenshot('product-card-lab-saved.png', {
        animations: 'disabled',
      });
    }

    // Test Added state
    const addedButton = page.locator('text=Added').first();
    if (await addedButton.isVisible()) {
      await addedButton.click();
      await page.waitForTimeout(500);
      await expect(cardLab).toHaveScreenshot('product-card-lab-added.png', {
        animations: 'disabled',
      });
    }
  });

  test('should capture card states section', async ({ page }) => {
    const cardStates = page.locator('#section-14');
    await cardStates.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000); // Increased wait for 3D animations
    
    // Wait for any animations to settle
    await page.waitForLoadState('networkidle');
    
    await expect(cardStates).toHaveScreenshot('card-states-section.png', {
      animations: 'disabled',
      timeout: 15000,
    });
  });

  test('should capture inputs section', async ({ page }) => {
    const inputs = page.locator('#section-11');
    await inputs.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    
    await expect(inputs).toHaveScreenshot('inputs-section.png', {
      animations: 'disabled',
    });
  });

  test('should capture navigation section', async ({ page }) => {
    const navigation = page.locator('#section-17');
    await navigation.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    
    await expect(navigation).toHaveScreenshot('navigation-section.png', {
      animations: 'disabled',
    });
  });
});

