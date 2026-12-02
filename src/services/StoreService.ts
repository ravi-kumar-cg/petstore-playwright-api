import { expect } from '@playwright/test';
import { APIResponse } from '@playwright/test';

import { BaseService } from './BaseService';
import { StoreApiClient } from '../clients/StoreApiClient';

export class StoreService extends BaseService {

    constructor(
        private readonly storeClient: StoreApiClient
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
