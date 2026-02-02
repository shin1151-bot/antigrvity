import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { TransferDto } from './dto/transfer.dto';

@Injectable()
export class AccountsService {
    constructor(private prisma: PrismaService) { }

    // 1. 메인 계좌 조회 (편의상 첫 번째 사용자, 첫 번째 계좌)
    async getMainAccount() {
        // 실제로는 로그인 세션에서 User ID를 받아와야 하지만, Mock 단계이므로 첫 번째 유저 사용
        const user = await this.prisma.user.findFirst({
            include: { accounts: true }
        });

        if (!user || user.accounts.length === 0) {
            throw new NotFoundException('계좌를 찾을 수 없습니다.');
        }

        return user.accounts[0];
    }

    // 2. 거래 내역 조회
    async getTransactions(accountId: string) {
        return this.prisma.transaction.findMany({
            where: { accountId },
            orderBy: { transactedAt: 'desc' }, // 최신순 정렬
        });
    }

    // 3. 이체 (송금)
    async transfer(dto: TransferDto) {
        const { amount, recipient } = dto;

        // 1. 유저 조회 (데모: 첫 번째 사용자)
        const user = await this.prisma.user.findFirst({
            include: { accounts: true }
        });

        if (!user || user.accounts.length === 0) {
            throw new NotFoundException('계좌를 찾을 수 없습니다.');
        }

        const account = user.accounts[0];

        if (account.balance < amount) {
            throw new BadRequestException('잔액이 부족합니다.');
        }

        // 트랜잭션으로 처리
        return await this.prisma.$transaction(async (tx) => {
            // 1. 잔액 차감
            const updatedAccount = await tx.account.update({
                where: { id: account.id },
                data: { balance: { decrement: amount } },
            });

            // 2. 거래 내역 생성
            await tx.transaction.create({
                data: {
                    accountId: account.id,
                    type: 'WITHDRAW',
                    amount: amount,
                    balanceAfter: updatedAccount.balance,
                    description: `송금 - ${recipient}`,
                }
            });

            return { success: true, balance: updatedAccount.balance };
        });
    }
}
