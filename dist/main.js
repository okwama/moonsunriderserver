"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    try {
        const app = await core_1.NestFactory.create(app_module_1.AppModule, {
            logger: ['error', 'warn', 'log', 'debug', 'verbose'],
        });
        app.enableCors({
            origin: true,
            credentials: true
        });
        app.useGlobalPipes(new common_1.ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }));
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Riders App API')
            .setDescription('API for rider delivery management')
            .setVersion('1.0')
            .addBearerAuth()
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('api', app, document);
        const port = process.env.PORT || 3000;
        await app.listen(port, '0.0.0.0');
        console.log(`Application is running on: http://localhost:${port}`);
        console.log(`Swagger documentation: http://localhost:${port}/api`);
    }
    catch (error) {
        console.error('Failed to start application:', error);
        if (error.toString().includes('ETIMEDOUT') || error.toString().includes('ECONNREFUSED')) {
            console.error('Database connection failed. Please check your database configuration.');
        }
        process.exit(1);
    }
}
bootstrap().catch((error) => {
    console.error('Bootstrap failed:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map