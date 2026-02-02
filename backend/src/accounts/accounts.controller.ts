import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { TransferDto } from './dto/transfer.dto';

@Controller('accounts')
export class AccountsController {
    constructor(private readonly accountsService: AccountsService) { }

    @Get('main')
    async getMainAccount() {
        return this.accountsService.getMainAccount();
    }

    @Get(':id/transactions')
    async getTransactions(@Param('id') id: string) {
        return this.accountsService.getTransactions(id);
    }

    @Post('transfer')
    async transfer(@Body() dto: TransferDto) {
        return this.accountsService.transfer(dto);
    }
}
