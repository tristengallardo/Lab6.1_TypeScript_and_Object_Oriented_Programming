import { Product } from "./products";

export class physicalProduct extends Product{
    weight: number;

    constructor(sku:string, name:string, price:number, weight:number){
        super(sku,name,price);
        this.weight = weight;
    }
    getPriceWithTax(): number{
        return this.price*1.10;
    }
    get formattedWeight(): string{
        return `${this.weight} kg`;
    }
}