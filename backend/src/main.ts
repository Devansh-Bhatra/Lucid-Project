import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Allow frontend (port 3000) to call backend (port 3001)
  app.enableCors({
    origin: "http://localhost:3000", // frontend ka address
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  });

  await app.listen(3001);
}
bootstrap();
