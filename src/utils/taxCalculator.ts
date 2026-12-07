import { Product } from "../models/products";

export function calculateTax(product: Product): number{
    return product.getPriceWithTax();
}