import { Page,Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductDetailPage extends BasePage{

    readonly productName;
    readonly ProductPrice;
    readonly addToCartButton;

    constructor(page:Page) {
        super(page);
        this.productName=this.page.locator(".product-name h1");
        this.ProductPrice=this.page.locator(".product-price span[class*='price-value']");
        this.addToCartButton=this.page.getByRole("button",{name:'Add to cart'});
    }

    async productDetails (index:number) {
        const name=await this.productName.innerText();
        const priceText=await this.ProductPrice.innerText();
        return {name,price:parseFloat(priceText)};
    }

    async clickAddToCartButton(){
        await this.addToCartButton.click();
    }
}