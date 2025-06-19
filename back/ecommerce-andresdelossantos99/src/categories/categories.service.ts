import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { Categories } from './category.entity';
import { Repository } from 'typeorm';
import * as data from '../data.json';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Categories)
    private readonly categoriesRepository: Repository<Categories>,
  ) {}
  async addCategories() {
    const categoriesNames = new Set(data.map((element) => element.category));
    const categoriesArray = Array.from(categoriesNames);
    const categories = categoriesArray.map((category) => ({ name: category }));

    await this.categoriesRepository.upsert(categories, ['name']);

    return 'This action adds a new category';
  }
  async findAll(): Promise<Categories[]> {
    return this.categoriesRepository.find();
  }
}
