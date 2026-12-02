import { test, expect, APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://automationexercise.com/api';

function uniqueEmail(prefix = 'qaapi') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}@example.com`;
}

async function responseJson(request: APIRequestContext, method: 'get' | 'post' | 'put' | 'delete', url: string, data?: Record<string, string>) {
    const response = method === 'get'
        ? await request.get(`${BASE_URL}/${url}`)
        : method === 'post'
            ? await request.post(`${BASE_URL}/${url}`, { form: data })
            : method === 'put'
                ? await request.put(`${BASE_URL}/${url}`, { form: data })
                : await request.fetch(`${BASE_URL}/${url}`, { method: 'DELETE', form: data });

    const text = await response.text();

    let body: Record<string, unknown> = {};
    try {
        body = JSON.parse(text) as Record<string, unknown>;
    } catch {
        body = {};
    }

    return { response, body };
}

function accountData(email: string, name = 'QA API User') {
    return {
        name,
        email,
        password: 'Password123!',
        title: 'Mr',
        birth_date: '10',
        birth_month: 'May',
        birth_year: '1995',
        firstname: 'QA',
        lastname: 'Automation',
        company: 'QA Company',
        address1: '123 Test Street',
        address2: 'Suite 100',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: '1234567890'
    };
}

async function createAccount(request: APIRequestContext, email: string, name = 'QA API User') {
    const { response, body } = await responseJson(request, 'post', 'createAccount', accountData(email, name));
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(201);
    expect(body.message).toBe('User created!');
}

test.describe('Automation Exercise QA APIs', { tag: ['@api', '@qa'] }, () => {
    test('QA-API-01 Get All Products List', async ({ request }) => {
        const { response, body } = await responseJson(request, 'get', 'productsList');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.products).toBeInstanceOf(Array);
    });

    test('QA-API-02 POST To All Products List', async ({ request }) => {
        const { response, body } = await responseJson(request, 'post', 'productsList');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('QA-API-03 Get All Brands List', async ({ request }) => {
        const { response, body } = await responseJson(request, 'get', 'brandsList');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.brands).toBeInstanceOf(Array);
    });

    test('QA-API-04 PUT To All Brands List', async ({ request }) => {
        const { response, body } = await responseJson(request, 'put', 'brandsList');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('QA-API-05 POST To Search Product', async ({ request }) => {
        const { response, body } = await responseJson(request, 'post', 'searchProduct', { search_product: 'top' });
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.products).toBeInstanceOf(Array);
    });

    test('QA-API-06 POST To Search Product without parameter', async ({ request }) => {
        const { response, body } = await responseJson(request, 'post', 'searchProduct');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(400);
        expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
    });

    test('QA-API-07 POST To Verify Login with valid details', async ({ request }) => {
        const email = uniqueEmail();
        await createAccount(request, email);

        const { response, body } = await responseJson(request, 'post', 'verifyLogin', {
            email,
            password: 'Password123!'
        });
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('User exists!');

        await responseJson(request, 'delete', 'deleteAccount', { email, password: 'Password123!' });
    });

    test('QA-API-08 POST To Verify Login without email', async ({ request }) => {
        const { response, body } = await responseJson(request, 'post', 'verifyLogin', { password: 'Password123!' });
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(400);
        expect(body.message).toBe('Bad request, email or password parameter is missing in POST request.');
    });

    test('QA-API-09 DELETE To Verify Login', async ({ request }) => {
        const { response, body } = await responseJson(request, 'delete', 'verifyLogin');
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(405);
        expect(body.message).toBe('This request method is not supported.');
    });

    test('QA-API-10 POST To Verify Login with invalid details', async ({ request }) => {
        const { response, body } = await responseJson(request, 'post', 'verifyLogin', {
            email: uniqueEmail('invalid'),
            password: 'WrongPassword123!'
        });
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(404);
        expect(body.message).toBe('User not found!');
    });

    test('QA-API-11 POST To Create/Register User Account', async ({ request }) => {
        const email = uniqueEmail();
        await createAccount(request, email);
        await responseJson(request, 'delete', 'deleteAccount', { email, password: 'Password123!' });
    });

    test('QA-API-12 DELETE METHOD To Delete User Account', async ({ request }) => {
        const email = uniqueEmail();
        await createAccount(request, email);

        const { response, body } = await responseJson(request, 'delete', 'deleteAccount', {
            email,
            password: 'Password123!'
        });
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('Account deleted!');
    });

    test('QA-API-13 PUT METHOD To Update User Account', async ({ request }) => {
        const email = uniqueEmail();
        await createAccount(request, email);

        const { response, body } = await responseJson(request, 'put', 'updateAccount', accountData(email, 'Updated QA API User'));
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe('User updated!');

        await responseJson(request, 'delete', 'deleteAccount', { email, password: 'Password123!' });
    });

    test('QA-API-14 GET user account detail by email', async ({ request }) => {
        const email = uniqueEmail();
        await createAccount(request, email);

        const response = await request.get(`${BASE_URL}/getUserDetailByEmail`, { params: { email } });
        const body = await response.json() as Record<string, unknown>;
        expect(response.status()).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.user).toBeInstanceOf(Object);

        await responseJson(request, 'delete', 'deleteAccount', { email, password: 'Password123!' });
    });
});
