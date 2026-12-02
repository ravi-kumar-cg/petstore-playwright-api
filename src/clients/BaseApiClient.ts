import {
    APIRequestContext,
    APIResponse
} from '@playwright/test';

import { ConfigManager }
    from '../config/ConfigManager';

export class BaseApiClient {

    constructor(
        protected readonly request: APIRequestContext
    ) { }

    private getUrl(
        endpoint: string
    ): string {

        return `${ConfigManager.baseUrl}${endpoint}`;
    }

    protected async get(
        endpoint: string
    ): Promise<APIResponse> {

        const url =
            this.getUrl(endpoint);

        console.log(`GET URL = ${url}`);

        return await this.request.get(url);
    }

    protected async post(
        endpoint: string,
        body: unknown
    ): Promise<APIResponse> {

        const url =
            this.getUrl(endpoint);

        console.log(`POST URL = ${url}`);

        const response =
            await this.request.post(
                url,
                {
                    data: body
                }
            );

        console.log(
            `STATUS = ${response.status()}`
        );

        return response;
    }

    protected async put(
        endpoint: string,
        body: unknown
    ): Promise<APIResponse> {

        const url =
            this.getUrl(endpoint);

        return await this.request.put(
            url,
            {
                data: body
            }
        );
    }

    protected async delete(
        endpoint: string
    ): Promise<APIResponse> {

        const url = this.getUrl(endpoint);

        return await this.request.delete(url);
    }
}