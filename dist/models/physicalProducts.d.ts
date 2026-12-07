import { Product } from "./products";
export declare class physicalProduct extends Product {
    weight: number;
    constructor(sku: string, name: string, price: number, weight: number);
    getPriceWithTax(): number;
    get formattedWeight(): string;
}
//# sourceMappingURL=physicalProducts.d.ts.map