"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const physicalProducts_1 = require("./models/physicalProducts");
const digitalProducts_1 = require("./models/digitalProducts");
const taxCalculator_1 = require("./utils/taxCalculator");
const laptop = new physicalProducts_1.physicalProduct("P001", "Laptop", 1000, 2.5);
const ebook = new digitalProducts_1.digitalProducts("D001", "E-book", 20, 15);
const products = [laptop, ebook];
for (let product of products) {
    console.log(product.displayDetails());
    if (product instanceof physicalProducts_1.physicalProduct) {
        console.log(`Weight: ${product.formattedWeight}`);
    }
    console.log(`Final Price: ${(0, taxCalculator_1.calculateTax)(product).toFixed(2)}`);
}
//# sourceMappingURL=main.js.map