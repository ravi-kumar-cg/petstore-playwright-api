import {
    test,
    expect,
    request
} from '@playwright/test';

import { UserApiClient }
    from '../../../src/clients/UserApiClient';

import { ConfigManager }
    from '../../../src/config/ConfigManager';

import { DataHelper }
    from '../../../src/utils/DataHelper';

let userClient: UserApiClient;

const USER_DATA_FILE =
    './test-data/user/userData.json';

test.describe('User API', { tag: ['@api', '@user'] }, () => {
    test.beforeEach(async () => {

        const apiContext =
            await request.newContext({

                extraHTTPHeaders: {

                    [ConfigManager.apiKeyHeader]:
                        ConfigManager.apiKeyValue
                }
            });

        userClient =
            new UserApiClient(
                apiContext
            );
    });

    /**
     * USER-01
     */
    test(
        'USER-01 POST /user create user',
        async () => {

            const data =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-01'
                );

            const uniqueId =
                Number(
                    `${Date.now()}${Math.floor(Math.random() * 1000)}`
                );

            data.request.id = uniqueId;

            data.request.username =
                `playwright_${uniqueId}`;

            const response =
                await userClient.createUser(
                    data.request
                );

            expect(
                response.status()
            ).toBe(
                data.expected.statusCode
            );
        });

    /**
     * USER-02
     */
    test(
        'USER-02 POST /user/createWithList create users in bulk',
        async () => {

            const data =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-02'
                );

            const uniqueId = Date.now();

            data.request[0].id = uniqueId;
            data.request[0].username =
                `playwright_${uniqueId}_1`;

            data.request[1].id = uniqueId + 1;
            data.request[1].username =
                `playwright_${uniqueId}_2`;

            const response =
                await userClient.createUsersWithList(
                    data.request
                );

            expect(
                response.status()
            ).toBe(
                data.expected.statusCode
            );
        });

    /**
     * USER-03
     */
    test(
        'USER-03 GET /user/{username} get user by username',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-01'
                );

            const uniqueId =
                Date.now();

            const username =
                `playwright_${uniqueId}`;

            createData.request.id =
                uniqueId;

            createData.request.username =
                username;

            await userClient.createUser(
                createData.request
            );

            const response =
                await userClient.getUserByName(
                    username
                );

            expect(
                response.status()
            ).toBe(200);
        });

    /**
     * USER-04
     */
    test(
        'USER-04 PUT /user/{username} update user',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-01'
                );

            const updateData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-04'
                );

            const uniqueId =
                Date.now();

            const username =
                `playwright_${uniqueId}`;

            createData.request.id =
                uniqueId;

            createData.request.username =
                username;

            await userClient.createUser(
                createData.request
            );

            updateData.request.username =
                username;

            const response =
                await userClient.updateUser(
                    username,
                    updateData.request
                );

            expect(
                response.status()
            ).toBe(
                updateData.expected.statusCode
            );
        });

    /**
     * USER-05
     */
    test(
        'USER-05 DELETE /user/{username} delete user',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-01'
                );

            const uniqueId =
                Date.now();

            const username =
                `playwright_${uniqueId}`;

            createData.request.id =
                uniqueId;

            createData.request.username =
                username;

            await userClient.createUser(
                createData.request
            );

            const response =
                await userClient.deleteUser(
                    username
                );

            expect(
                response.status()
            ).toBe(200);
        });

    /**
     * USER-06
     */
    test(
        'USER-06 GET /user/login login user',
        async () => {

            const createData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-01'
                );

            const loginData =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-06'
                );

            const uniqueId =
                Date.now();

            const username =
                `playwright_${uniqueId}`;

            createData.request.id =
                uniqueId;

            createData.request.username =
                username;

            await userClient.createUser(
                createData.request
            );

            const response =
                await userClient.loginUser(
                    username,
                    loginData.request.password
                );

            expect(
                response.status()
            ).toBe(
                loginData.expected.statusCode
            );
        });

    /**
     * USER-07
     */
    test(
        'USER-07 GET /user/logout logout user',
        async () => {

            const data =
                DataHelper.getTestData<any>(
                    USER_DATA_FILE,
                    'USER-07'
                );

            const response =
                await userClient.logoutUser();

            expect(
                response.status()
            ).toBe(
                data.expected.statusCode
            );
        });
});