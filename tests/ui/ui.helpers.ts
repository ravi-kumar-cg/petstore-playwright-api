import { expect, Page } from '@playwright/test';

export const UI_BASE_URL = 'http://automationexercise.com';

export function uniqueEmail(prefix = 'playwright') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}@example.com`;
}

export async function openHome(page: Page) {
    for (let attempt = 1; attempt <= 4; attempt++) {
        await page.goto(UI_BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30_000 });

        const queueFull = page.getByText('This website is under heavy load (queue full)', { exact: false });
        if (!(await queueFull.isVisible().catch(() => false))) {
            return;
        }

        if (attempt < 4) {
            await page.waitForTimeout(5_000);
        }
    }

    throw new Error('Automation Exercise returned queue full; the external site is unavailable.');
}

export async function openSignupLogin(page: Page) {
    await openHome(page);
    await page.getByRole('link', { name: 'Signup / Login' }).click();
}

export async function registerUser(page: Page, name = 'Playwright User', email = uniqueEmail()) {
    await openSignupLogin(page);
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

    await page.locator('[data-qa="signup-name"]').fill(name);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();

    await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill('Password123!');
    await page.locator('[data-qa="days"]').selectOption('10');
    await page.locator('[data-qa="months"]').selectOption('5');
    await page.locator('[data-qa="years"]').selectOption('1995');
    await page.locator('#newsletter').check();
    await page.locator('#optin').check();

    await page.locator('[data-qa="first_name"]').fill('Playwright');
    await page.locator('[data-qa="last_name"]').fill('User');
    await page.locator('[data-qa="company"]').fill('QA Automation');
    await page.locator('[data-qa="address"]').fill('123 Test Street');
    await page.locator('[data-qa="address2"]').fill('Suite 100');
    await page.locator('[data-qa="country"]').selectOption('United States');
    await page.locator('[data-qa="state"]').fill('California');
    await page.locator('[data-qa="city"]').fill('Los Angeles');
    await page.locator('[data-qa="zipcode"]').fill('90001');
    await page.locator('[data-qa="mobile_number"]').fill('1234567890');

    await page.locator('[data-qa="create-account"]').click();
    await expect(page.getByText('Account Created!', { exact: true })).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();

    await expect(page.locator('header')).toContainText(`Logged in as ${name}`);
    return { name, email, password: 'Password123!' };
}

export async function login(page: Page, email: string, password: string) {
    await openSignupLogin(page);
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);
    await page.locator('[data-qa="login-button"]').click();
}

export async function logout(page: Page) {
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
}

export async function deleteAccount(page: Page) {
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.getByText('Account Deleted!', { exact: true })).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
}

export async function addProductToCart(page: Page, productIndex = 0) {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();

    const product = page.locator('.features_items .product-image-wrapper').nth(productIndex);
    await product.hover();
    await product.locator('.overlay-content .add-to-cart').click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
}

export async function addFirstProductToCart(page: Page) {
    await addProductToCart(page, 0);
}

export async function proceedToCheckout(page: Page) {
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('#cart_info_table')).toBeVisible();
    await page.getByText('Proceed To Checkout').click();
}

export async function placeOrder(page: Page) {
    await page.locator('textarea[name="message"]').fill('Automated Playwright order');
    await page.getByRole('link', { name: 'Place Order' }).click();
    await page.locator('[name="name_on_card"]').fill('Playwright User');
    await page.locator('[name="card_number"]').fill('4242424242424242');
    await page.locator('[name="cvc"]').fill('123');
    await page.locator('[name="expiry_month"]').fill('12');
    await page.locator('[name="expiry_year"]').fill('2030');
    await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
    await expect(page.getByText('Order Placed!', { exact: true })).toBeVisible();
}
