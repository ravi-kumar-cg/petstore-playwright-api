import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from './BaseApiClient';
import { User } from '../models/User';

export class UserApiClient extends BaseApiClient {

    constructor(
        request: APIRequestContext
    ) {
        super(request);
    }

    async createUser(
        user: User
    ) {
        return this.post('/user', user);
    }

    async createUsersWithList(
        users: User[]
    ) {
        return this.post(
            '/user/createWithList',
            users
        );
    }

    async getUserByName(
        username: string
    ) {
        return this.get(
            `/user/${username}`
        );
    }

    async updateUser(
        username: string,
        user: User
    ) {

        return this.put(
            `/user/${username}`,
            user
        );
    }

    async deleteUser(
        username: string
    ) {

        return this.delete(
            `/user/${username}`
        );
    }

    async loginUser(
        username: string,
        password: string
    ) {

        return this.get(
            `/user/login?username=${username}&password=${password}`
        );
    }

    async logoutUser() {

        return this.get(
            '/user/logout'
        );
    }
}
