import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProductModel } from './models/product.model';
import { CreateProductReq } from './requests/create-product.req';
import { ProductsService } from './products.service';

@Controller('/v1/products')
export class ProductsController {

  public constructor(private readonly productService: ProductsService) {
  }

  @Get()
  getProducts(): ProductModel[] {

    return  this.productService.getAll();
  }

  @Get('/:id')
  getProductById(@Param('id') id: string): ProductModel {
    return this.productService.getById(id);
  }

  @Post()
  createProduct(@Body() req: CreateProductReq): ProductModel{
    return this.productService.create(req);

  }
}
