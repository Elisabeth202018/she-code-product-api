import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductModel } from './models/product.model';
import { CreateProductReq } from './requests/create-product.req';

@Injectable()
export class ProductsService {

  private products: ProductModel[] = []


  getById(productId: string): ProductModel {
    const product = this.products.find((p) => p.id === productId);

    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  getAll(): ProductModel[] {
    return this.products;
  }

  create(req: CreateProductReq): ProductModel {
    const product = new ProductModel();
    product.id = crypto.randomUUID();
    product.name = req.name;
    product.description = req.description;
    product.category = req.category;
    product.price = req.price;
    product.createdAt = new Date().toISOString();
    product.updatedAt = new Date().toISOString();
    this.products.push(product);
    return product;
  }

}
