import { expect, test } from '@playwright/test';

test('cart functionality', async ({ page }) => {
    await test.step('login', async () => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();   
    });

    await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');

    await test.step('add products to cart', async () => {
        const products = await page.locator('.inventory_item');
        const productCount = await products.count();
        for (let i = 0; i < productCount; i++) {
            const addToCartButton = await products.nth(i).locator('button');
            await expect(addToCartButton).toBeVisible();
            await expect(addToCartButton).toHaveText('Add to cart');
            await addToCartButton.click();
        }
    });

    await test.step('check cart click', async () => {
        const cartButton = await page.locator('[data-test="shopping-cart-link"]');
        await expect(cartButton).toBeVisible();
        await cartButton.click();
    });

    await expect(page.url()).toBe('https://www.saucedemo.com/cart.html');

    await test.step('check cart items', async () => {
        const cartItems = await page.locator('.cart_item');
        const cartItemCount = await cartItems.count();
        await expect(cartItemCount).toBe(6);
    });

    await test.step('check button checkout', async () => {
        const checkoutButton = await page.locator('[data-test="checkout"]');
        await expect(checkoutButton).toBeVisible();
        await expect(checkoutButton).toHaveText('Checkout');
        await checkoutButton.click();
    });

    await expect(page.url()).toBe('https://www.saucedemo.com/checkout-step-one.html');

    await test.step('check title', async () => {
        const title = page.locator('span[data-test="title"]');
        await expect(title).toBeVisible();
        await expect(title).toHaveText('Checkout: Your Information');
    });

    await test.step('check checkout form', async () => {
        const firstNameInput = await page.locator('[data-test="firstName"]');
        const lastNameInput = await page.locator('[data-test="lastName"]');
        const postalCodeInput = await page.locator('[data-test="postalCode"]');
        const continueButton = await page.locator('[data-test="continue"]');
    });

    await test.step('check required fields', async () => {
        const scenarios = [
            {
                field: 'firstName',
                expectedMessage: 'Error: First Name is required',
            },
            {
                field: 'lastName',
                expectedMessage: 'Error: Last Name is required',
            },
            {
                field: 'postalCode',
                expectedMessage: 'Error: Postal Code is required',
            },
        ] as const;

        for (const scenario of scenarios) {
            await test.step(`check ${scenario.field} empty`, async () => {
                const values = {
                    firstName: 'John',
                    lastName: 'Doe',
                    postalCode: '12345',
                };

                // Leave only the current field empty
                values[scenario.field] = '';

                // Fill in required fields
                await page.locator('[data-test="firstName"]').fill(values.firstName);
                await page.locator('[data-test="lastName"]').fill(values.lastName);
                await page.locator('[data-test="postalCode"]').fill(values.postalCode);

                // Click the continue button
                await page.locator('[data-test="continue"]').click();

                // Validate the error message
                const errorMessage = page.locator('[data-test="error"]');

                await expect(errorMessage).toBeVisible();
                await expect(errorMessage).toHaveText(scenario.expectedMessage);
            });
        }
    });

    await test.step('fill checkout form', async () => {
        const firstNameInput = await page.locator('[data-test="firstName"]');
        const lastNameInput = await page.locator('[data-test="lastName"]');
        const postalCodeInput = await page.locator('[data-test="postalCode"]');
        const continueButton = await page.locator('[data-test="continue"]');
        await firstNameInput.fill('John');
        await lastNameInput.fill('Doe');
        await postalCodeInput.fill('12345');
        await continueButton.click();
    });

    await expect(page.url()).toBe('https://www.saucedemo.com/checkout-step-two.html');

    await test.step('check overview page', async () => {
        const title = page.locator('span[data-test="title"]');
        await expect(title).toBeVisible();
        await expect(title).toHaveText('Checkout: Overview');
    });

    await test.step('check finish button', async () => {
        const finishButton = await page.locator('[data-test="finish"]');
        await expect(finishButton).toBeVisible();
        await expect(finishButton).toHaveText('Finish');
        await finishButton.click();
    });

    await expect(page.url()).toBe('https://www.saucedemo.com/checkout-complete.html');
    
});

