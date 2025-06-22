import { Controller, Get, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from 'src/decorators/role.decorator';
import { RolesGuard } from 'src/auth/Dtos/role.guard';
import { Role } from 'src/roles.enum';
import { AuthGuard } from 'src/auth/auth.guard';
@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}
  @ApiOperation({ summary: 'Get all categories' })
  @ApiResponse({ status: 200, description: 'Categories list' })
  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }
  @ApiOperation({ summary: 'Preload categories from JSON' })
  @ApiResponse({ status: 200, description: 'Preloaded categories' })
  @ApiBearerAuth()
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  @Get('seeder')
  create() {
    return this.categoriesService.addCategories();
  }
}
