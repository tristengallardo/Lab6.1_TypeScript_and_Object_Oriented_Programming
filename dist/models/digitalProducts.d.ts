import { Product } from "./products";
export declare class digitalProducts extends Product {
    fileSize: number;
    constructor(sku: string, name: string, price: number, fileSize: number);
    getPriceWithTax(): number;
    get formattedFileSize(): string;
}
//# sourceMappingURL=digitalProducts.d.ts.map