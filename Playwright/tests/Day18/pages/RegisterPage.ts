import { Page,Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export type Gender="Male" | "Female"

export type RegistrationData = {
  gender: Gender;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export class RegisterPage extends BasePage{
    readonly firstNameInputbox:Locator;
    readonly lastNameInputbox:Locator;
    readonly emailInputbox:Locator;
    readonly passwordInputbox:Locator;
    readonly confirmPasswordInputbox:Locator;
    readonly registerButton:Locator;

    constructor(page:Page) {
        super(page)     
        this.firstNameInputbox=page.locator("#FirstName");
        this.lastNameInputbox=page.locator("#LastName");
        this.emailInputbox=page.getByLabel("Email:",{exact:true});
        this.passwordInputbox=page.getByLabel('Password:', { exact: true });
        this.confirmPasswordInputbox=page.getByLabel('Confirm password:', { exact: true });
        this.registerButton=page.locator("#register-button");
    }

    async navigateToRegisterLink() {
        await this.navigate("register")
    }

    async selectGender(gender:Gender){
        await this.page.locator(`#gender-${gender.toLowerCase()}`).check();
    }

    async enterFirstName(inputFirstName:string){
        await this.firstNameInputbox.fill(inputFirstName);
    }

    async enterLastName(inputLastName:string){
        await this.lastNameInputbox.fill(inputLastName);
    }

    async enterEmail(inputEmail:string){
        await this.emailInputbox.fill(inputEmail);
    }

    async enterPassword(inputPassword:string){
        await this.passwordInputbox.fill(inputPassword);
    }

    async enterConfirmPassword(inputConfirmPassword:string){
        await this.confirmPasswordInputbox.fill(inputConfirmPassword);
    }

    async clickRegisterButton(){
        await this.registerButton.click();
    }    

   async fillRegistrationDetails(data: RegistrationData) {
        await this.selectGender(data.gender);
        await this.enterFirstName(data.firstName);
        await this.enterLastName(data.lastName);
        await this.enterEmail(data.email);
        await this.enterPassword(data.password);
        await this.enterConfirmPassword(data.confirmPassword);
        await this.clickRegisterButton();
    }
}