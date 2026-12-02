import { expect } from '@playwright/test';
import { APIResponse } from '@playwright/test';

import { BaseService } from './BaseService';
import { PetApiClient } from '../clients/PetApiClient';
import { Pet } from '../models/Pet';

export class PetService extends BaseService {

    constructor(
        private readonly petClient: PetApiClient
    ) {
        super();
    }

    async validateResponse(
        response: APIResponse
    ): Promise<void> {

        expect(
            response.ok()
        ).toBeTruthy();
    }

    async createPet(
        pet: Pet
    ) {

        const response =
            await this.petClient.addPet(pet);

        await this.validateResponse(response);

        return response;
    }
}