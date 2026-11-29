import { test,expect } from "../fixtures/pageFixtures";

test.describe("Validate Login Page",()=>{
    test("Validate With Valid Credentials In Login Page",async({loginPage})=>
        {
            await test.step("Navigate To Login page",async()=>{
            await loginPage.navigateToLoginPage();
            }) 

            await test.step("Enter The Login Credentials and Click On Login Button",async()=>{
            await loginPage.fillLoginDetails({
                 inputEmail:"vaishak.s@yopmail.com",
                 inputPassword:"test123"
            })
            })  

            await test.step("Verify Logout Link is Present in the Header Of The Page",async()=>{
            await expect(loginPage.logOutLink).toBeVisible();
        })    
    })
})
