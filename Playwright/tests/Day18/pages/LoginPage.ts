import { Page,Locator,test } from "@playwright/test";
import { BasePage } from "./BasePage";

export type LoginDetails={
    inputEmail:string,
    inputPassword:string
}

export class LoginPage extends BasePage{
    readonly emailInputbox:Locator;
    readonly passwordInputbox:Locator;
    readonly rememberMeCheckBox:Locator;
    readonly forgotPassword:Locator;
    readonly loginButton:Locator;

    constructor(page:Page) {
        super(page)     
        this.emailInputbox=page.getByRole('textbox', { name: 'Email:' });
        this.passwordInputbox=page.getByLabel('Password:', { exact: true });
        this.rememberMeCheckBox=page.getByRole('checkbox', { name: 'Remember me?' });
        this.forgotPassword=page.getByRole('link', { name: 'Forgot password?' });
        this.loginButton=page.locator(".login-button");
    }

    async navigateToLoginPage() {
        await this.navigate("login");
    }

    async enterEmail(inputEmail:string){
        await this.emailInputbox.fill(inputEmail);
    }

    async enterPassword(inputPassword:string){
        await this.passwordInputbox.fill(inputPassword);
    }

    async clickLogInButton () {
        await this.loginButton.click();
    }

    async fillLoginDetails(data:LoginDetails){
        await test.step(`Enter the User Email ${data.inputEmail}`,async()=>{
            await this.enterEmail(data.inputEmail);
            await this.enterPassword(data.inputPassword);
            await this.clickLogInButton();
        })
        
    }

}