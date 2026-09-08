import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client.js';
import {PrismaMariaDb} from '@prisma/adapter-mariadb';

@Injectable()
export class PrismaService extends PrismaClient {
    constructor() {
        const adapter = new PrismaMariaDb({
            host: 'localhost',
            port: 3306,
            user: 'snakes',
            password: 'snakes_password',
            database: 'snakes',
            connectionLimit: 5
        });
        super({ adapter });
    }
}
