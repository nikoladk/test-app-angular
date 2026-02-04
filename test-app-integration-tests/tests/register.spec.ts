import { test, expect } from '@playwright/test';

test.describe('Registration Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/register');
    });

    test('should display registration form', async ({ page }) => {
        await expect(page.locator('h2')).toContainText('Create your account');
        await expect(page.locator('#name')).toBeVisible();
        await expect(page.locator('#email')).toBeVisible();
        await expect(page.locator('#password')).toBeVisible();
        await expect(page.locator('#confirmPassword')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('should show validation errors for empty fields', async ({ page }) => {
        // Depending on how the form is implemented, errors might strictly show on touch + invalid, or submit.
        // The previous analysis showed: @if (registerForm.get('name')?.touched && registerForm.get('name')?.errors?.['required'])
        // Clicking submit usually marks all as touched in good implementations, but let's manually touch if needed.
        // However, keeping it simple first. If these fail, we'll adjust the test to touch first.

        // Just to be safe based on the template logic check:
        await page.locator('#name').focus();
        await page.locator('#name').blur();
        await page.locator('#email').focus();
        await page.locator('#email').blur();
        await page.locator('#password').focus();
        await page.locator('#password').blur();

        await expect(page.locator('text=Name is required')).toBeVisible();
        await expect(page.locator('text=Email is required')).toBeVisible();
        await expect(page.locator('text=Password is required')).toBeVisible();
    });

    test('should validate password match', async ({ page }) => {
        await page.fill('#name', 'Test User');
        await page.fill('#email', 'test@example.com');
        await page.fill('#password', 'password123');
        await page.fill('#confirmPassword', 'mismatch');

        // Trigger validation
        await page.locator('#confirmPassword').blur();
        // Assuming the template has a specific error for mismatch
        await expect(page.locator('text=Passwords do not match')).toBeVisible();
    });

    test('should navigate back to login', async ({ page }) => {
        await page.click('text=sign in to your existing account');
        await expect(page).toHaveURL('/login');
    });
});
