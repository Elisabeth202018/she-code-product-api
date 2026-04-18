import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
} from '@nestjs/common';
import { ProductsService } from './product.service';
import { ApiOperation, ApiTags, ApiParam } from '@nestjs/swagger'; // Pour Swagger

@ApiTags('products') // Regroupe les routes "products" dans Swagger
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ... tes autres méthodes (findAll, create)

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un produit' })
  @ApiParam({ name: 'id', description: "L'identifiant du produit" })
  update(@Param('id') id: string, @Body() updateData: any) {
    return this.productsService.update(id, updateData);
  }

  @Delete(':id')
  @HttpCode(204) // Souvent utilisé pour le delete (No Content)
  @ApiOperation({ summary: 'Supprimer un produit' })
  @ApiParam({ name: 'id', description: "L'identifiant du produit" })
  remove(@Param('id') id: string) {
    return this.productsService.delete(id);
  }
}
