import { test, expect } from '@playwright/test';
import {
    addFirstProductToCart,
    addProductToCart,
    deleteAccount,
    openHome,
    openSignupLogin,
    login,
    logout,
    placeOrder,
    proceedToCheckout,
    registerUser,
    uniqueEmail
} from './ui.helpers';

const INCORRECT_EMAIL = `invalid_${uniqueEmail()}`;

async function assertLoaded(page: import('@playwright/test').Page, title: RegExp) {
    await expect(page).toHaveTitle(title);
}

test.describe('Automation Exercise UI', { tag: '@ui' }, () => {
test.beforeEach(async ({ page }) => {
    await page.setDefaultTimeout(15_000);
});

test('UI-01 Register User', async ({ page }) => {
    const account = await registerUser(page);
    await expect(page.locator('header')).toContainText(`Logged in as ${account.name}`);
    await deleteAccount(page);
});

test('UI-02 Login User with correct email and password', async ({ page }) => {
    const account = await registerUser(page);
    await logout(page);
    await login(page, account.email, account.password);
    await expect(page.locator('header')).toContainText(`Logged in as ${account.name}`);
    await deleteAccount(page);
});

test('UI-03 Login User with incorrect email and password', async ({ page }) => {
    await openSignupLogin(page);
    await page.locator('[data-qa="login-email"]').fill(INCORRECT_EMAIL);
    await page.locator('[data-qa="login-password"]').fill('wrong-password');
    await page.locator('[data-qa="login-button"]').click();
    await expect(page.getByText('Your email or password is incorrect!', { exact: true })).toBeVisible();
});

test('UI-04 Logout User', async ({ page }) => {
    const account = await registerUser(page);
    await logout(page);
    await expect(page.locator('[data-qa="login-email"]')).toBeVisible();
});

test('UI-05 Register User with existing email', async ({ page }) => {
    const account = await registerUser(page);
    await logout(page);
    await openSignupLogin(page);
    await page.locator('[data-qa="signup-name"]').fill('Existing User');
    await page.locator('[data-qa="signup-email"]').fill(account.email);
    await page.locator('[data-qa="signup-button"]').click();
    await expect(page.getByText('Email Address already exist!', { exact: true })).toBeVisible();
});

test('UI-06 Contact Us Form', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Contact us' }).click();
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();
    await page.locator('[data-qa="name"]').fill('Playwright User');
    await page.locator('[data-qa="email"]').fill(uniqueEmail());
    await page.locator('[data-qa="subject"]').fill('Automation test');
    await page.locator('[data-qa="message"]').fill('This is an automated contact form test.');
    await page.locator('input[type="file"]').setInputFiles({ name: 'test.txt', mimeType: 'text/plain', buffer: Buffer.from('Playwright upload') });
    page.once('dialog', dialog => dialog.accept());
    await page.locator('[data-qa="submit-button"]').click();
    await expect(page.getByText('Success! Your details have been submitted successfully.')).toBeVisible();
});

test('UI-07 Verify Test Cases Page', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Test Cases', exact: true }).click();
    await assertLoaded(page, /Automation Practice Website/);
    await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();
});

test('UI-08 Verify All Products and product detail page', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
    await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
    await page.locator('.features_items').getByRole('link', { name: 'View Product' }).first().click();
    await expect(page.locator('.product-information')).toContainText(/Category:/);
    await expect(page.locator('.product-information')).toContainText(/Rs\./);
    await expect(page.locator('.product-information')).toContainText(/Availability:/);
    await expect(page.locator('.product-information')).toContainText(/Condition:/);
    await expect(page.locator('.product-information')).toContainText(/Brand:/);
});

test('UI-09 Search Product', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.locator('#search_product').fill('dress');
    await page.locator('#submit_search').click();
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    await expect(page.locator('.features_items .product-image-wrapper').first()).toBeVisible();
});

test('UI-10 Verify Subscription in home page', async ({ page }) => {
    await openHome(page);
    await page.locator('#subscribe_email').fill(uniqueEmail());
    await page.locator('#subscribe').click();
    await expect(page.getByText('You have been successfully subscribed!', { exact: true })).toBeVisible();
});

test('UI-11 Verify Subscription in Cart page', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.locator('#subscribe_email').fill(uniqueEmail());
    await page.locator('#subscribe').click();
    await expect(page.getByText('You have been successfully subscribed!', { exact: true })).toBeVisible();
});

test('UI-12 Add Products in Cart', async ({ page }) => {
    await addProductToCart(page, 0);
    await addProductToCart(page, 1);
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(2);
    await expect(page.locator('#cart_info_table tbody tr').first()).toContainText(/Rs\./);
});

test('UI-13 Verify Product quantity in Cart', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.locator('.features_items').getByRole('link', { name: 'View Product' }).first().click();
    await page.locator('#quantity').fill('4');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: 'View Cart' }).click();
    await expect(page.locator('.cart_quantity button')).toHaveText('4');
});

test('UI-14 Place Order: Register while Checkout', async ({ page }) => {
    await addFirstProductToCart(page);
    await proceedToCheckout(page);
    await page.getByRole('link', { name: 'Register / Login' }).click();
    const account = await registerUser(page);
    await proceedToCheckout(page);
    await expect(page.locator('#address_delivery')).toContainText(account.name);
    await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
    await placeOrder(page);
    await deleteAccount(page);
});

test('UI-15 Place Order: Register before Checkout', async ({ page }) => {
    const account = await registerUser(page);
    await addFirstProductToCart(page);
    await proceedToCheckout(page);
    await expect(page.locator('#address_delivery')).toContainText(account.name);
    await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
    await placeOrder(page);
    await deleteAccount(page);
});

test('UI-16 Place Order: Login before Checkout', async ({ page }) => {
    const account = await registerUser(page);
    await logout(page);
    await login(page, account.email, account.password);
    await addFirstProductToCart(page);
    await proceedToCheckout(page);
    await expect(page.locator('#address_delivery')).toContainText(account.name);
    await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();
    await placeOrder(page);
    await deleteAccount(page);
});

test('UI-17 Remove Products From Cart', async ({ page }) => {
    await addFirstProductToCart(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.locator('.cart_delete a').first().click();
    await expect(page.getByText('Cart is empty!', { exact: false })).toBeVisible();
});

test('UI-18 View Category Products', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.getByRole('link', { name: 'Women' }).click();
    await page.locator('#Women').getByRole('link', { name: 'Dress' }).click();
    await expect(page.getByRole('heading', { name: 'Women - Dress Products' })).toBeVisible();
    await page.locator('a[href="#Men"]').click();
    await page.locator('#Men').getByRole('link', { name: 'Tshirts' }).click();
    await expect(page.getByRole('heading', { name: 'Men - Tshirts Products' })).toBeVisible();
});

test('UI-19 View & Cart Brand Products', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.locator('.brands-name a').filter({ hasText: 'Polo' }).click();
    await expect(page.getByRole('heading', { name: 'Brand - Polo Products' })).toBeVisible();
});

test('UI-20 Search Products and Verify Cart After Login', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.locator('#search_product').fill('top');
    await page.locator('#submit_search').click();
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();

    const product = page.locator('.features_items .product-image-wrapper').first();
    await product.hover();
    await product.locator('.overlay-content .add-to-cart').click();
    await page.getByRole('link', { name: 'View Cart' }).click();
    await expect(page.locator('#cart_info_table tbody tr').first()).toBeVisible();

    const account = await registerUser(page);
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('#cart_info_table tbody tr').first()).toBeVisible();
    await expect(page.locator('header')).toContainText(`Logged in as ${account.name}`);
    await deleteAccount(page);
});

test('UI-21 Add review on product', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Products' }).click();
    await page.locator('.features_items').getByRole('link', { name: 'View Product' }).first().click();
    await page.locator('#name').fill('Playwright User');
    await page.locator('#email').fill(uniqueEmail());
    await page.locator('#review').fill('Great product, submitted by Playwright automation.');
    await page.locator('#button-review').click();
    await expect(page.getByText('Thank you!', { exact: false })).toBeVisible();
});

test('UI-22 Add to cart from Recommended items', async ({ page }) => {
    await openHome(page);
    await page.locator('.recommended_items').scrollIntoViewIfNeeded();
    await page.locator('.recommended_items .add-to-cart').first().click();
    await page.getByRole('button', { name: 'Continue Shopping' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await expect(page.locator('#cart_info_table tbody tr').first()).toBeVisible();
});

test('UI-23 Verify address details in checkout page', async ({ page }) => {
    const account = await registerUser(page);
    await addFirstProductToCart(page);
    await proceedToCheckout(page);
    await expect(page.locator('#address_delivery')).toContainText(account.name);
    await expect(page.locator('#address_delivery')).toContainText('123 Test Street');
    await expect(page.locator('#address_invoice')).toContainText(account.name);
    await expect(page.locator('#address_invoice')).toContainText('123 Test Street');
    await deleteAccount(page);
});

test('UI-24 Download Invoice after purchase order', async ({ page }) => {
    await registerUser(page);
    await addFirstProductToCart(page);
    await proceedToCheckout(page);
    await placeOrder(page);

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name: 'Download Invoice' }).click();
    await downloadPromise;

    await page.locator('[data-qa="continue-button"]').click();
    await deleteAccount(page);
});

test('UI-25 Verify Scroll Up using Arrow button and Scroll Down', async ({ page }) => {
    await openHome(page);
    await page.locator('#subscribe').scrollIntoViewIfNeeded();
    await expect(page.getByText('Subscription', { exact: true })).toBeVisible();
    await page.locator('#scrollUp').click();
    await expect(page.getByText('Full-Fledged practice website for Automation Engineers').first()).toBeVisible();
});

test('UI-26 Verify Scroll Up without Arrow button', async ({ page }) => {
    await openHome(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.getByText('Subscription', { exact: true })).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(page.getByText('Full-Fledged practice website for Automation Engineers').first()).toBeVisible();
});
});
