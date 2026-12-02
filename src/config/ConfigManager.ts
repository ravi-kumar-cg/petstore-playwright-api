import * as dotenv from 'dotenv';

dotenv.config();

export class ConfigManager {

    static readonly baseUrl =
        process.env.BASE_URL ||
        'https://petstore.swagger.io/v2';

    static readonly apiKeyHeader =
        process.env.API_KEY_HEADER ||
        'api_key';

    static readonly apiKeyValue =
        process.env.API_KEY_VALUE ||
        'special-key';
}