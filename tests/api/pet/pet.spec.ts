import {
    test,
    expect,
    request
} from '@playwright/test';

import { PetApiClient }
    from '../../../src/clients/PetApiClient';

import { ConfigManager }
    from '../../../src/config/ConfigManager';

import { DataHelper }
    from '../../../src/utils/DataHelper';

let petClient: PetApiClient;

const PET_DATA_FILE =
    './test-data/pet/petData.json';

test.describe('Pet API', { tag: ['@api', '@pet'] }, () => {
    test.beforeEach(async () => {

        const apiContext =
            await request.newContext({
                extraHTTPHeaders: {
                    [ConfigManager.apiKeyHeader]:
                        ConfigManager.apiKeyValue
                }
            });

        petClient =
            new PetApiClient(apiContext);
    });

    test('PET-01 POST /pet add pet', async () => {

        const testData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        testData.request.id = Date.now();

        const response =
            await petClient.addPet(
                testData.request
            );

        expect(response.status())
            .toBe(testData.expected.statusCode);
    });

    test('PET-02 PUT /pet update pet', async () => {

        const createData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        const updateData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-02'
            );

        const petId = Date.now();

        createData.request.id = petId;
        updateData.request.id = petId;

        await petClient.addPet(
            createData.request
        );

        const response =
            await petClient.updatePet(
                updateData.request
            );

        expect(response.status())
            .toBe(updateData.expected.statusCode);
    });

    test('PET-03 GET /pet/findByStatus find pets by status', async () => {

        const data =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-03'
            );

        const response =
            await petClient.findPetsByStatus(
                data.request.status
            );

        expect(response.status())
            .toBe(data.expected.statusCode);
    });

    test('PET-04 GET /pet/findByTags find pets by tags', async () => {

        const data =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-04'
            );

        const response =
            await petClient.findPetsByTags(
                data.request.tag
            );

        expect(response.status())
            .toBe(data.expected.statusCode);
    });

    test('PET-05 GET /pet/{petId} get pet by id', async () => {

        const createData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        const petId = Date.now();

        createData.request.id = petId;

        await petClient.addPet(
            createData.request
        );

        const response =
            await petClient.getPetById(
                petId
            );

        expect(response.status())
            .toBe(200);
    });

    test('PET-06 POST /pet/{petId} update pet with form', async () => {

        const createData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        const data =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-06'
            );

        const petId = Date.now();

        createData.request.id = petId;

        await petClient.addPet(
            createData.request
        );

        const response =
            await petClient.updatePetWithForm(
                petId,
                data.request.name,
                data.request.status
            );

        expect(response.ok())
            .toBeTruthy();
    });

    test('PET-07 DELETE /pet/{petId} delete pet', async () => {

        const createData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        const petId = Date.now();

        createData.request.id = petId;

        await petClient.addPet(
            createData.request
        );

        const response =
            await petClient.deletePet(
                petId
            );

        expect(response.ok())
            .toBeTruthy();
    });

    test('PET-08 POST /pet/{petId}/uploadImage upload image', async () => {

        const createData =
            DataHelper.getTestData<any>(
                PET_DATA_FILE,
                'PET-01'
            );

        const petId = Date.now();

        createData.request.id = petId;

        await petClient.addPet(
            createData.request
        );

        const response =
            await petClient.uploadImage(
                petId
            );

        expect(response.ok())
            .toBeTruthy();
    });
});