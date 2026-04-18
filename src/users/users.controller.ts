import { Controller, Get, Post, Body, HttpCode, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from '../types/usersTypes';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(200)
  findAll(): User[] {
    return this.usersService.findAll();
  }
  @Get(':id')
  @HttpCode(200)
  findOne(@Param('id') id: string): User {
    return this.usersService.findOne(id);
  }
  @Post()
  @HttpCode(201)
  create(@Body() user: User): User {
    return this.usersService.create(user);
  }
}
