import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from 'src/products/entities/products.entity';
import { Repository } from 'typeorm';
import { fileUploadRepository } from './file-upload.repository';

@Injectable()
export class FileUploadService {
  constructor(
    @InjectRepository(Products)
    private readonly productsRepository: Repository<Products>,
    private readonly fileUploadRepository: fileUploadRepository,
  ) {}
  async uploadImage(file: Express.Multer.File, productId: string) {
    const product = await this.productsRepository.findOneBy({ id: productId });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    const uploadResponse = await this.fileUploadRepository.uploadImage(file);
    await this.productsRepository.update(product.id, {
      imgUrl: uploadResponse.url,
    });
    return await this.productsRepository.findOneBy({
      id: productId,
    });
  }
}
