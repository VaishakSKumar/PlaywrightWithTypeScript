import { test, expect } from "../fixtures/pageFixtures";

test.describe("ProductListingPage Validation", () => {

    test("Navigate to Desktops and Verify The Product Name and Price with Filter 1000-2000", async ({ homePage, plpPage }) => {
        await test.step("Navigate To HomePage", async () => {
            await homePage.navigateToHomePage()
        })

        await test.step("Go To Sub Category Desktops from Computers", async () => {
            await homePage.clickSubCategory("Computers", "Desktops")
        })

        await test.step("Click Filter 1000-2000", async () => {
            await plpPage.filterByPrice("1000-1200")
        })

        const categoryPage = await test.step("Verify Product Name", async () => {
            return await plpPage.getProductInfo(0);
        })

        await test.step("Verify Product Name", async () => {
            expect(categoryPage.name).toBe("Build your own computer")
        })

        await test.step("Verify Product Price", async () => {
            expect(categoryPage.price).toBe(1200)
        })

    })

})