import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/login');
    });

    test('should display login form', async ({ page }) => {
        await expect(page.locator('h2')).toContainText('Sign in to your account');
        await expect(page.locator('#email')).toBeVisible();
        await expect(page.locator('#password2')).toBeVisible(); // Updated locator
        await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('should show validation errors for empty fields', async ({ page }) => {
        // Touch fields to trigger validation
        await page.locator('#email').focus();
        await page.locator('#email').blur();
        await page.locator('#password2').focus(); // Updated locator
        await page.locator('#password2').blur(); // Updated locator

        await expect(page.locator('text=Email is required')).toBeVisible();
        await expect(page.locator('text=Password is required')).toBeVisible();
    });

    // Since we don't have a real backend, we are testing the UI behavior.
    // Ideally we would mock the network request if we wanted to test success/failure response handling specifically,
    // but for now we'll check if inputs can be typed into.
    test('should allow entering credentials', async ({ page }) => {
        await page.fill('#email', 'test@example.com');
        await page.fill('#password2', 'password123'); // Updated locator

        await expect(page.locator('#email')).toHaveValue('test@example.com');
        await expect(page.locator('#password2')).toHaveValue('password123'); // Updated locator
    });

    test('should navigate to register page', async ({ page }) => {
        await page.click('text=create a new account');
        await expect(page).toHaveURL('/register');
    });

    test('should navigate to forgot password page', async ({ page }) => {
        await page.click('text=Forgot your password?');
        await expect(page).toHaveURL('/forgot-password');
    });
});