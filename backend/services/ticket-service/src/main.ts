import "./config/environment";
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';
import { TicketModule } from './ticket.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(TicketModule);
  const logger = new Logger('Bootstrap');

  // Enable CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('TicketToken Ticket Service')
    .setDescription('Blockchain-based ticket minting and management')
    .setVersion('1.0')
    .addTag('tickets')
    .build();

  // Use explicit any to bypass version compatibility issues
  const document = SwaggerModule.createDocument(app as any, config);
  SwaggerModule.setup('api', app as any, document);

  const port = process.env.PORT || 3003;
  await app.listen(port);
  logger.log(`🎫 Ticket Service running on port ${port}`);
  logger.log(`📚 API Documentation: http://localhost:${port}/api`);
}

bootstrap().catch((error) => {
  const message = error instanceof Error ? error.message : 'Unknown bootstrap error';
  console.error('Failed to start application:', message);
  process.exit(1);
});
