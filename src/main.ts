import { physicalProduct } from "./models/physicalProducts";
import { digitalProducts } from "./models/digitalProducts";
import { calculateTax } from "./utils/taxCalculator";

const laptop = new physicalProduct("P001", "Laptop", 1000, 2.5);
const ebook = new digitalProducts("D001", "E-book", 20, 15);

const products = [laptop, ebook];

for (let product of products) {
    console.log(product.displayDetails());

     if (product instanceof physicalProduct) {
        console.log(`Weight: ${product.formattedWeight}`);
    }
    
    console.log(`Final Price: ${calculateTax(product).toFixed(2)}`);
}