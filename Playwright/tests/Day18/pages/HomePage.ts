import { Page,Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
    readonly topMenu:Locator;

    constructor(page:Page) {
        super(page);
        this.topMenu=page.locator(".header-menu .top-menu");        
    }

    async navigateToHomePage() {
        await this.navigate('');
    }

    private categoryItem(category: string): Locator {
     return this.topMenu.locator(`li:has(> a[href='/${category.toLowerCase()}'])`);
    }

    async clickCategory(category:string)  {
        await this.categoryItem(category).click();
    }

     async clickSubCategory(category:string,subCategory:string)  {
        const item=this.categoryItem(category);
        await item.hover()
        await item.locator(`ul.sublist a[href="/${subCategory.toLowerCase()}"]`).click();
    }
}