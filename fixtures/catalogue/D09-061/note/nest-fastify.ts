// catalogue D09-061, safe form: the Fastify adapter sends no such header.
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
export const bootstrap = async () => (await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter())).listen(3000);
