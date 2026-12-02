import { APIResponse, expect } from '@playwright/test';
import { BaseService } from './BaseService';
import { UserApiClient } from '../clients/UserApiClient';

export class UserService extends BaseService {

    constructor(
        private readonly userClient: UserApiClient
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
}