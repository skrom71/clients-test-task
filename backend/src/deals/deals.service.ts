import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateDealDto } from './dto/create-deal.dto';
import { UpdateDealDto } from './dto/update-deal.dto';
import { FilterDealsDto } from './dto/filter-deals.dto';

@Injectable()
export class DealsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDealDto: CreateDealDto) {
    return this.prisma.deal.create({
      data: createDealDto,
    });
  }

  async findAll(filter: FilterDealsDto) {
    const page = filter.page ?? 1;
    const limit = filter.limit ?? 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filter.status) {
      where.status = filter.status;
    }
    if (filter.clientId) {
      where.clientId = filter.clientId;
    }

    const [items, total] = await this.prisma.$transaction([
      this.prisma.deal.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { client: true },
      }),
      this.prisma.deal.count({ where }),
    ]);

    return {
      data: items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(id: string, updateDealDto: UpdateDealDto) {
    try {
      return await this.prisma.deal.update({
        where: { id },
        data: updateDealDto,
      });
    } catch {
      throw new NotFoundException(`Deal with id "${id}" not found`);
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.deal.delete({
        where: { id },
      });
    } catch {
      throw new NotFoundException(`Deal with id "${id}" not found`);
    }
  }
}
