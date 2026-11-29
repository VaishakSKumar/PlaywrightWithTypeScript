import { Page,Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export type ProductInfo={
    name:string;
    price:number;
}

export class ProductListingPage extends BasePage{

    readonly priceOfTheProduct:Locator;
    readonly productTitle:Locator;
    readonly productTiles:Locator;

    constructor(page:Page) {
        super(page);
        this.priceOfTheProduct=this.page.locator("span.price");
        this.productTitle=this.page.locator(".product-title");
        this.productTiles=this.page.locator(".product-grid .item-box .product-item");
    }

    async filterByPrice(priceRange:string){
        const links = this.page.locator("ul.price-range-selector a");
        await links.first().waitFor();
        await this.page.locator(
            `ul.price-range-selector a[href$='price=${priceRange}']`
        ).click()
    }

   async getProductInfo(index:number):Promise<ProductInfo>{
        const item=this.productTiles.nth(index);
        const name=await item.locator('.product-title a').innerText();
        const priceText=await item.locator('.prices .actual-price').innerText();
        return {name,price:parseFloat(priceText)}
   }

   async openProduct(index:number){
        await this.productTiles.nth(index).locator(".product-title a").click();
   }

}