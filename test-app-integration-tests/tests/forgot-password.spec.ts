import { test, expect } from '@playwright/test';

test.describe('Forgot Password Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/forgot-password');
    });

    test('should display forgot password form', async ({ page }) => {
        await expect(page.locator('h2')).toContainText('Reset your password');
        await expect(page.locator('#email')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('should show validation error for invalid email', async ({ page }) => {
        await page.fill('#email', 'invalid-email');
        await page.locator('#email').blur();

        await expect(page.locator('text=Invalid email format')).toBeVisible();
    });

    test('should navigate back to login', async ({ page }) => {
        await page.click('text=return to sign in');
        await expect(page).toHaveURL('/login');
    });
});
