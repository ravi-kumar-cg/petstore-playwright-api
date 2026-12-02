import {
    test,
    expect,
    request
} from '@playwright/test';

import { StoreApiClient }
    from '../../../src/clients/StoreApiClient';

import { ConfigManager }
    from '../../../src/config/ConfigManager';

import { DataHelper }
    from '../../../src/utils/DataHelper';

let storeClient: StoreApiClient;

const STORE_DATA_FILE =
    './test-data/store/storeData.json';

test.describe('Store API', { tag: ['@api', '@store'] }, () => {
    test.beforeEach(async () => {

        const apiContext =
            await request.newContext({

                extraHTTPHeaders: {

                    [ConfigManager.apiKeyHeader]:
                        ConfigManager.apiKeyValue
                }
            });

        storeClient =
            new StoreApiClient(
                apiContext
            );
    });

    /**
     * STORE-01
     */
    test(
        'STORE-01 GET /store/inventory get inventory',
        async () => {

            const data =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-01'
                );

            const response =
                await storeClient.getInventory();

            expect(
                response.status()
            ).toBe(
                data.expected.statusCode
            );

            const inventory =
                await response.json();

            expect(
                typeof inventory
            ).toBe('object');
        });

    /**
     * STORE-02
     */
    test(
        'STORE-02 POST /store/order place order',
        async () => {

            const data =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-02'
                );

            const orderId =
                Number(
                    `${Date.now()}${Math.floor(Math.random() * 1000)}`
                );

            data.request.id = orderId;

            data.request.petId = orderId;

            data.request.shipDate =
                new Date().toISOString();

            const response =
                await storeClient.placeOrder(
                    data.request
                );

            expect(
                response.status()
            ).toBe(
                data.expected.statusCode
            );
        });

    /**
     * STORE-03
     */
    test(
        'STORE-03 GET /store/order/{orderId} get order by id',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-02'
                );

            const getData =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-03'
                );

            const orderId =
                Number(
                    `${Date.now()}${Math.floor(Math.random() * 1000)}`
                );

            createData.request.id = orderId;
            createData.request.petId = orderId;
            createData.request.shipDate =
                new Date().toISOString();

            await storeClient.placeOrder(
                createData.request
            );

            const response =
                await storeClient.getOrderById(
                    orderId
                );

            expect(
                response.status()
            ).toBe(
                getData.expected.statusCode
            );

            const order =
                await response.json();

            expect(
                order.id
            ).toBe(orderId);
        });

    /**
     * STORE-04
     */
    test(
        'STORE-04 DELETE /store/order/{orderId} delete order',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-02'
                );

            const deleteData =
                DataHelper.getTestData<any>(
                    STORE_DATA_FILE,
                    'STORE-04'
                );

            const orderId =
                Number(
                    `${Date.now()}${Math.floor(Math.random() * 1000)}`
                );

            createData.request.id = orderId;
            createData.request.petId = orderId;
            createData.request.shipDate =
                new Date().toISOString();

            await storeClient.placeOrder(
                createData.request
            );

            const response =
                await storeClient.deleteOrder(
                    orderId
                );

            expect(
                response.status()
            ).toBe(
                deleteData.expected.statusCode
            );
        });
});