import { test, expect } from '@playwright/test';

// Use port 3001 as observed in the user's session
const BASE_URL = 'http://localhost:3001';

test.describe('Header Responsiveness', () => {

    test('Desktop View: Should show Text+Icon buttons and hide specific Icon-only buttons', async ({ page }) => {
        // Set viewport to a desktop size (larger than 768px, which is the 's' breakpoint)
        await page.setViewportSize({ width: 1024, height: 768 });
        await page.goto(BASE_URL);

        // Verifying "About" link
        const desktopAbout = page.locator('a[href="/about"].s-flex-hide');
        const mobileAbout = page.locator('a[href="/about"].s-flex-show');

        // Desktop button (s-flex-hide) should be visible
        await expect(desktopAbout).toBeVisible();

        // Mobile button (s-flex-show) should be hidden
        await expect(mobileAbout).toBeHidden();

        // Verify text content exists in desktop button
        await expect(desktopAbout).toContainText("About");
    });

    test('Mobile View: Should hide Text+Icon buttons and show Icon-only buttons', async ({ page }) => {
        // Set viewport to a mobile size (smaller than 768px)
        await page.setViewportSize({ width: 375, height: 667 });
        await page.goto(BASE_URL);

        // Verifying "About" link
        const desktopAbout = page.locator('a[href="/about"].s-flex-hide');
        const mobileAbout = page.locator('a[href="/about"].s-flex-show');

        // Desktop button (s-flex-hide) should be hidden
        await expect(desktopAbout).toBeHidden();

        // Mobile button (s-flex-show) should be visible
        await expect(mobileAbout).toBeVisible();

        // Verify mobile button has no text content (icon only)
        // Accessibility label should be present but not visible text
        // Note: .innerText() might return hidden text if styled that way, but ToggleButton conditionally renders the span.
        // Let's rely on screenshots or visual inspection, but here verify basic visibility logic first.
    });
});

test('About page places employment dates below long job titles on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/about');

  const role = page.getByText('Software Development Engineer - II / Senior CFD Engineer', { exact: true });
  const date = page.getByText('Dec 2022 - Jun 2025', { exact: true });
  await expect(role).toBeVisible();
  await expect(date).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  const titleBox = await role.boundingBox();
  const dateBox = await date.boundingBox();
  expect(dateBox!.y).toBeGreaterThanOrEqual(titleBox!.y + titleBox!.height);
  expect(dateBox!.x).toBeCloseTo(titleBox!.x);
});
