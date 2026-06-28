import { Module } from "@nestjs/common";

import { AuthModule } from "./modules/auth/auth.module";
import { SchoolModule } from "./modules/school/school.module";
import { UserModule } from "./modules/user/user.module";
import { AppConfigModule } from "./shared/config/config.module";
import { HealthModule } from "./shared/health/health.module";
import { PrismaModule } from "./shared/prisma/prisma.module";

@Module({
  imports: [AppConfigModule, PrismaModule, HealthModule, UserModule, AuthModule, SchoolModule],
})
export class AppModule {}
