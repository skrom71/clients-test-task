import { ApiProperty } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

import { DealStatus } from '@prisma/client';

export class CreateDealDto {
  @ApiProperty({ example: 'New website project' })
  @IsString({ message: 'Title must be a string' })
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @ApiProperty({ example: 1500 })
  @IsNumber({}, { message: 'Amount must be a number' })
  @IsPositive({ message: 'Amount must be a positive number' })
  amount: number;

  @ApiProperty({ enum: DealStatus, example: DealStatus.NEW })
  @IsEnum(DealStatus, {
    message: 'Status must be one of: NEW, IN_PROGRESS, WON, LOST',
  })
  status: DealStatus;

  @ApiProperty({ example: 'uuid-of-client' })
  @IsString({ message: 'clientId must be a string' })
  @IsNotEmpty({ message: 'clientId is required' })
  clientId: string;
}
