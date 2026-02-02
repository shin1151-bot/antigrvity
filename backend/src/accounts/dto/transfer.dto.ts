import { IsNumber, IsString, Min } from 'class-validator';

export class TransferDto {
    @IsNumber()
    @Min(1)
    amount: number;

    @IsString()
    recipient: string;
}
