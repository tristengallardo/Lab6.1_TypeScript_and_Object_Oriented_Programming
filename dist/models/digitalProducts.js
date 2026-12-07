"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.digitalProducts = void 0;
const products_1 = require("./products");
class digitalProducts extends products_1.Product {
    fileSize;
    constructor(sku, name, price, fileSize) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }
    getPriceWithTax() {
        return this.price;
    }
    get formattedFileSize() {
        return `${this.fileSize} MB`;
    }
}
exports.digitalProducts = digitalProducts;
//# sourceMappingURL=digitalProducts.js.map