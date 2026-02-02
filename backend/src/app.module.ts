import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AccountsModule } from './accounts/accounts.module';
import { AuthModule } from './auth/auth.module';
import { AssetsModule } from './assets/assets.module';

@Module({
    imports: [AccountsModule, AuthModule, AssetsModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
