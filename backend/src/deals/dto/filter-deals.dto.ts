import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';
import { DealStatus } from '@prisma/client';

export class FilterDealsDto {
  @ApiPropertyOptional({ enum: DealStatus })
  @IsOptional()
  @IsEnum(DealStatus, {
    message: 'Status must be one of: NEW, IN_PROGRESS, WON, LOST',
  })
  status?: DealStatus;

  @ApiPropertyOptional({ example: 'uuid-of-client' })
  @IsOptional()
  @IsString({ message: 'clientId must be a string' })
  clientId?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Page must be an integer number' })
  @Min(1, { message: 'Page must be at least 1' })
  page?: number;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'Limit must be an integer number' })
  @Min(1, { message: 'Limit must be at least 1' })
  limit?: number;
}
