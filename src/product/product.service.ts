import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products: any[] = []; // Ton tableau de stockage temporaire

  findAll() {
    return this.products;
  }

  create(product: any) {
    const newProduct = {
      ...product,
      id: String(this.products.length + 1).toString(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  update(id: string, updateData: any) {
    const index = this.products.findIndex((p: any) => p['id'] === id);
    if (index !== -1) {
      this.products[index] = Object.assign(
        {},
        this.products[index],
        updateData,
      );
      return this.products[index];
    }
    return null;
  }

  delete(id: string) {
    this.products = this.products.filter((p: any) => p['id'] !== id);
    return { deleted: true };
  }
}
