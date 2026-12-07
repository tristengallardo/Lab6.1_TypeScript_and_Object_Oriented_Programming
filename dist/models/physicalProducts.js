"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.physicalProduct = void 0;
const products_1 = require("./products");
class physicalProduct extends products_1.Product {
    weight;
    constructor(sku, name, price, weight) {
        super(sku, name, price);
        this.weight = weight;
    }
    getPriceWithTax() {
        return this.price * 1.10;
    }
    get formattedWeight() {
        return `${this.weight} kg`;
    }
}
exports.physicalProduct = physicalProduct;
//# sourceMappingURL=physicalProducts.js.map