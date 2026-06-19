import { Module } from '@nestjs/common';
import { PrismaModule } from '../common/database/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class NotificationsModule {}

// </write_to_file>