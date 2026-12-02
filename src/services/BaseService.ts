import { APIResponse } from '@playwright/test';

export abstract class BaseService {

    abstract validateResponse(
        response: APIResponse
    ): Promise<void>;
}