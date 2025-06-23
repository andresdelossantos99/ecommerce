import { Controller, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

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
  @Get('seeder')
  create() {
    return this.categoriesService.addCategories();
  }
}
