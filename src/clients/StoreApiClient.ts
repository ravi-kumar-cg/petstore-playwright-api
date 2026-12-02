import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from './BaseApiClient';
import { Order } from '../models/Order';

export class StoreApiClient extends BaseApiClient {

    constructor(
        request: APIRequestContext
    ) {
        super(request);
    }

    async getInventory() {

        return this.get(
            '/store/inventory'
        );
    }

    async placeOrder(
        order: Order
    ) {

        return this.post(
            '/store/order',
            order
        );
    }

    async getOrderById(
        orderId: number
    ) {

        return this.get(
            `/store/order/${orderId}`
        );
    }

    async deleteOrder(
        orderId: number
    ) {

        return this.delete(
            `/store/order/${orderId}`
        );
    }
}