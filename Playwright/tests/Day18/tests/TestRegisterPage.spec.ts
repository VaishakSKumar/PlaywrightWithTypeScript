import { test,expect } from "../fixtures/pageFixtures";

test.describe("Validate Registration Page",()=>{
    test("Enter Valid Registration Details",async({registerPage})=>{

        await test.step("Navigate To Registration Page",async()=>{
            await registerPage.navigateToRegisterLink()
        })

        await test.step("Fill The Registration Details In The Registration Page",async()=>{
            await registerPage.fillRegistrationDetails({
                        gender:"Male",
                        firstName: "Vaishak",
                        lastName: "Kumar",
                        email: `vaishak${Date.now()}@yopmail.com`,
                        password: "test123",
                        confirmPassword: "test123",
            })
        })

        await test.step("Validate User Name Is Visible In The HomePage",async()=>{
            await expect(registerPage.customerInfoLink).toContainText(/vaishak/);
        })

    })   
})