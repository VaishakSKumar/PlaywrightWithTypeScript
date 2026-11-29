import { test,expect } from "../fixtures/pageFixtures";

test.describe("HomePage Validation",()=>{

    test("Validate HomePage",async({homePage})=>{
        await test.step("Navigate To HomePage",async()=>{
            await homePage.navigateToHomePage()
        })

         await test.step("Go To Sub Category Desktops from Computers",async()=>{
            await homePage.clickSubCategory("Computers","Desktops")
        })         
    })




})