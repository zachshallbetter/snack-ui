import { test, expect } from '@playwright/test';

test.describe('Interactive States Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-component="main-content"]', { timeout: 10000 });
  });

  test('should capture button hover states', async ({ page }) => {
    // Navigate to styleguide if needed
    const styleguideLink = page.locator('text=Style Guide').first();
    if (await styleguideLink.isVisible()) {
      await styleguideLink.click();
      await page.waitForTimeout(500);
    }

    // Find buttons in the styleguide
    const buttons = page.locator('button, .blob-btn, [role="button"]');
    const buttonCount = await buttons.count();
    
    if (buttonCount > 0) {
      // Test first few buttons
      for (let i = 0; i < Math.min(3, buttonCount); i++) {
        const button = buttons.nth(i);
        await button.scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        
        // Normal state
        await expect(button).toHaveScreenshot(`button-${i}-normal.png`, {
          animations: 'disabled',
        });
        
        // Hover state
        await button.hover();
        await page.waitForTimeout(300); // Wait for hover animation
        await expect(button).toHaveScreenshot(`button-${i}-hover.png`, {
          animations: 'disabled',
        });
        
        // Reset hover
        await page.mouse.move(0, 0);
        await page.waitForTimeout(200);
      }
    }
  });

  test('should capture product card hover state', async ({ page }) => {
    // Navigate to product card lab section
    const cardLab = page.locator('#section-12');
    await cardLab.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    const productCard = page.locator('[data-component="product-card"]').first();
    if (await productCard.isVisible()) {
      // Normal state
      await expect(productCard).toHaveScreenshot('product-card-normal.png', {
        animations: 'disabled',
      });
      
      // Hover state
      await productCard.hover();
      await page.waitForTimeout(500); // Wait for hover animation
      await expect(productCard).toHaveScreenshot('product-card-hover.png', {
        animations: 'disabled',
      });
    }
  });

  test('should capture dropdown open state', async ({ page }) => {
    // Navigate to inputs section
    const inputsSection = page.locator('#section-11');
    await inputsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Find dropdown/select components
    const dropdowns = page.locator('[data-component="dropdown"], select, [role="combobox"]');
    const dropdownCount = await dropdowns.count();
    
    if (dropdownCount > 0) {
      const dropdown = dropdowns.first();
      await dropdown.scrollIntoViewIfNeeded();
      
      // Closed state
      await expect(dropdown).toHaveScreenshot('dropdown-closed.png', {
        animations: 'disabled',
      });
      
      // Open dropdown
      await dropdown.click();
      await page.waitForTimeout(500);
      
      // Open state
      await expect(page.locator('[role="menu"], [role="listbox"]').first()).toHaveScreenshot('dropdown-open.png', {
        animations: 'disabled',
      });
    }
  });

  test('should capture focus states', async ({ page }) => {
    // Navigate to inputs section
    const inputsSection = page.locator('#section-11');
    await inputsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Test input focus
    const inputs = page.locator('input[type="text"], input[type="email"], textarea');
    const inputCount = await inputs.count();
    
    if (inputCount > 0) {
      const input = inputs.first();
      await input.scrollIntoViewIfNeeded();
      
      // Unfocused state
      await expect(input).toHaveScreenshot('input-unfocused.png', {
        animations: 'disabled',
      });
      
      // Focused state
      await input.focus();
      await page.waitForTimeout(200);
      await expect(input).toHaveScreenshot('input-focused.png', {
        animations: 'disabled',
      });
    }
  });

  test('should capture active/pressed button state', async ({ page }) => {
    const buttons = page.locator('button, .blob-btn').first();
    if (await buttons.isVisible()) {
      await buttons.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      
      // Hover first
      await buttons.hover();
      await page.waitForTimeout(200);
      
      // Press (active state)
      await page.mouse.down();
      await page.waitForTimeout(100);
      await expect(buttons).toHaveScreenshot('button-active.png', {
        animations: 'disabled',
      });
      
      await page.mouse.up();
    }
  });

  test('should capture selected checkbox/radio states', async ({ page }) => {
    const inputsSection = page.locator('#section-11');
    await inputsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Test checkboxes - look for visible checkboxes, not hidden ones
    const checkboxes = page.locator('input[type="checkbox"]:not(.sr-only)');
    const checkboxCount = await checkboxes.count();
    
    if (checkboxCount > 0) {
      const checkbox = checkboxes.first();
      await checkbox.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      
      // Unchecked state
      await expect(checkbox).toHaveScreenshot('checkbox-unchecked.png', {
        animations: 'disabled',
      });
      
      // Checked state - use force click to bypass pointer interception
      await checkbox.check({ force: true });
      await page.waitForTimeout(300);
      await expect(checkbox).toHaveScreenshot('checkbox-checked.png', {
        animations: 'disabled',
      });
    }

    // Test radio buttons
    const radios = page.locator('input[type="radio"]');
    const radioCount = await radios.count();
    
    if (radioCount > 0) {
      const radio = radios.first();
      await radio.scrollIntoViewIfNeeded();
      
      // Unselected state
      await expect(radio).toHaveScreenshot('radio-unselected.png', {
        animations: 'disabled',
      });
      
      // Selected state
      await radio.check();
      await page.waitForTimeout(200);
      await expect(radio).toHaveScreenshot('radio-selected.png', {
        animations: 'disabled',
      });
    }
  });

  test('should capture disabled states', async ({ page }) => {
    const inputsSection = page.locator('#section-11');
    await inputsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Find disabled elements
    const disabledButtons = page.locator('button:disabled, button[disabled]');
    const disabledInputs = page.locator('input:disabled, input[disabled]');
    
    if (await disabledButtons.count() > 0) {
      const button = disabledButtons.first();
      await button.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await expect(button).toHaveScreenshot('button-disabled.png', {
        animations: 'disabled',
      });
    }
    
    if (await disabledInputs.count() > 0) {
      const input = disabledInputs.first();
      await input.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await expect(input).toHaveScreenshot('input-disabled.png', {
        animations: 'disabled',
      });
    }
  });
});

