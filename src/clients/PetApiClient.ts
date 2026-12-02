import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from './BaseApiClient';
import { Pet } from '../models/Pet';

export class PetApiClient extends BaseApiClient {

    constructor(
        request: APIRequestContext
    ) {
        super(request);
    }

    async addPet(
        pet: Pet
    ) {
        return this.post('/pet', pet);
    }

    async updatePet(
        pet: Pet
    ) {
        return this.put('/pet', pet);
    }

    async getPetById(
        petId: number
    ) {
        return this.get(`/pet/${petId}`);
    }

    async findPetsByStatus(
        status: string
    ) {
        return this.get(
            `/pet/findByStatus?status=${status}`
        );
    }

    async findPetsByTags(
        tag: string
    ) {
        return this.get(
            `/pet/findByTags?tags=${tag}`
        );
    }

    async updatePetWithForm(
        petId: number,
        name: string,
        status: string
    ) {

        return this.request.post(
            `https://petstore.swagger.io/v2/pet/${petId}`,
            {
                form: {
                    name,
                    status
                }
            }
        );
    }

    async uploadImage(
        petId: number
    ) {

        return this.request.post(
            `https://petstore.swagger.io/v2/pet/${petId}/uploadImage`,
            {
                multipart: {
                    additionalMetadata: 'playwright-image',
                    file: {
                        name: 'sample.jpg',
                        mimeType: 'image/jpeg',
                        buffer: Buffer.from('playwright')
                    }
                }
            }
        );
    }

    async deletePet(
        petId: number
    ) {
        return this.delete(`/pet/${petId}`);
    }
}