import { Module } from '@nestjs/common';
import { PrismaModule } from '../common/database/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class PaymentsModule {}

// </write_to_file>