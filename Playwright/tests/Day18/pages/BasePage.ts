import { Page,Locator } from "@playwright/test";

export class BasePage {
    readonly page:Page;
    readonly loginLink:Locator;
    readonly shoppingCartLink:Locator;
    readonly registerLink:Locator;
    readonly logOutLink:Locator;
    readonly customerInfoLink:Locator;
    readonly searchBoxInput:Locator;
    readonly searchButton:Locator;

    constructor(page:Page) {
        this.page=page;        
        this.registerLink=page.getByRole("link",{name:"Register"});
        this.loginLink=page.getByRole("link",{name:/Log in/});
        const hearLinks=page.locator(".header-links")
        this.shoppingCartLink=hearLinks.getByRole("link",{name:/Shopping cart/});
        this.searchBoxInput=page.locator(".search-box-text");
        this.searchButton=page.locator(".search-box-button");
        this.customerInfoLink=hearLinks.locator("[href='/customer/info']");
        this.logOutLink=page.getByRole("link",{name:"Log out"});
    }

    async  navigate(path:string) {
        await this.page.goto(`/${path}`)
    }

    async searchFor(itemName:string){
        await this.searchBoxInput.fill(itemName);
        await this.clickSearchButton();
    }

    async clickSearchButton(){
        await this.searchButton.click();
    }
}