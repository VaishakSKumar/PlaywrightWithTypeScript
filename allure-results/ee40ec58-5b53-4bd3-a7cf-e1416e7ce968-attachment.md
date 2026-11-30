# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day18\tests\TestProductListingPage.spec.ts >> ProductListingPage Validation >> Navigate to Desktops and Verify The Product Name and Price with Filter 1000-2000
- Location: Playwright\tests\Day18\tests\TestProductListingPage.spec.ts:5:5

# Error details

```
Error: expect(received).toContainEqual(expected) // deep equality

Expected value:  "Build your own computer"
Received string: "Build your own computer"
```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - generic [ref=f5e4]:
      - link [ref=f5e6] [cursor=pointer]:
        - /url: /
        - img "Tricentis Demo Web Shop" [ref=f5e7]
      - list [ref=f5e10]:
        - listitem [ref=f5e11]:
          - link "Register" [ref=f5e12] [cursor=pointer]:
            - /url: /register
        - listitem [ref=f5e13]:
          - link "Log in" [ref=f5e14] [cursor=pointer]:
            - /url: /login
        - listitem [ref=f5e15]:
          - link "Shopping cart (0)" [ref=f5e16] [cursor=pointer]:
            - /url: /cart
            - generic [ref=f5e17]: Shopping cart
            - generic [ref=f5e18]: (0)
        - listitem [ref=f5e19]:
          - link "Wishlist (0)" [ref=f5e20] [cursor=pointer]:
            - /url: /wishlist
            - generic [ref=f5e21]: Wishlist
            - generic [ref=f5e22]: (0)
      - generic [ref=f5e24]:
        - status [ref=f5e25]
        - textbox [ref=f5e26]: Search store
        - button "Search" [ref=f5e27] [cursor=pointer]
    - list [ref=f5e29]:
      - listitem [ref=f5e30]:
        - link "Books" [ref=f5e31] [cursor=pointer]:
          - /url: /books
      - listitem [ref=f5e32]:
        - link "Computers" [ref=f5e33] [cursor=pointer]:
          - /url: /computers
      - listitem [ref=f5e34]:
        - link "Electronics" [ref=f5e35] [cursor=pointer]:
          - /url: /electronics
      - listitem [ref=f5e36]:
        - link "Apparel & Shoes" [ref=f5e37] [cursor=pointer]:
          - /url: /apparel-shoes
      - listitem [ref=f5e38]:
        - link "Digital downloads" [ref=f5e39] [cursor=pointer]:
          - /url: /digital-downloads
      - listitem [ref=f5e40]:
        - link "Jewelry" [ref=f5e41] [cursor=pointer]:
          - /url: /jewelry
      - listitem [ref=f5e42]:
        - link "Gift Cards" [ref=f5e43] [cursor=pointer]:
          - /url: /gift-cards
    - generic:
      - generic [ref=f5e44]:
        - generic [ref=f5e45]:
          - strong [ref=f5e47]: Categories
          - list [ref=f5e49]:
            - listitem [ref=f5e50]:
              - link "Books" [ref=f5e51] [cursor=pointer]:
                - /url: /books
            - listitem [ref=f5e52]:
              - link "Computers" [ref=f5e53] [cursor=pointer]:
                - /url: /computers
              - list [ref=f5e54]:
                - listitem [ref=f5e55]:
                  - link "Desktops" [ref=f5e56] [cursor=pointer]:
                    - /url: /desktops
                - listitem [ref=f5e57]:
                  - link "Notebooks" [ref=f5e58] [cursor=pointer]:
                    - /url: /notebooks
                - listitem [ref=f5e59]:
                  - link "Accessories" [ref=f5e60] [cursor=pointer]:
                    - /url: /accessories
            - listitem [ref=f5e61]:
              - link "Electronics" [ref=f5e62] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=f5e63]:
              - link "Apparel & Shoes" [ref=f5e64] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=f5e65]:
              - link "Digital downloads" [ref=f5e66] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=f5e67]:
              - link "Jewelry" [ref=f5e68] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=f5e69]:
              - link "Gift Cards" [ref=f5e70] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=f5e71]:
          - strong [ref=f5e73]: Manufacturers
          - list [ref=f5e75]:
            - listitem [ref=f5e76]:
              - link "Tricentis" [ref=f5e77] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=f5e78]:
          - strong [ref=f5e80]: Newsletter
          - generic [ref=f5e82]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=f5e84]
            - button "Subscribe" [ref=f5e86] [cursor=pointer]
      - generic [ref=f5e87]:
        - list [ref=f5e89]:
          - listitem [ref=f5e90]:
            - link "Home" [ref=f5e91] [cursor=pointer]:
              - /url: /
            - text: /
          - listitem [ref=f5e92]:
            - link "Computers" [ref=f5e93] [cursor=pointer]:
              - /url: /computers
            - text: /
          - listitem [ref=f5e94]:
            - strong [ref=f5e95]: Desktops
        - generic [ref=f5e96]:
          - heading "Desktops" [level=1] [ref=f5e98]
          - generic [ref=f5e99]:
            - generic [ref=f5e100]:
              - generic [ref=f5e101]:
                - text: View as
                - combobox [ref=f5e102]:
                  - option "Grid" [selected]
                  - option "List"
              - generic [ref=f5e103]:
                - text: Sort by
                - combobox [ref=f5e104]:
                  - option "Position" [selected]
                  - 'option "Name: A to Z"'
                  - 'option "Name: Z to A"'
                  - 'option "Price: Low to High"'
                  - 'option "Price: High to Low"'
                  - option "Created on"
              - generic [ref=f5e105]:
                - text: Display
                - combobox [ref=f5e106]:
                  - option "4"
                  - option "8" [selected]
                  - option "12"
                - text: per page
            - generic [ref=f5e108]:
              - strong [ref=f5e110]: Filter by price
              - generic [ref=f5e111]:
                - generic [ref=f5e112]: 1000.00 - 1200.00
                - link "Remove Filter" [ref=f5e114] [cursor=pointer]:
                  - /url: https://demowebshop.tricentis.com/desktops
            - generic [ref=f5e117]:
              - link [ref=f5e119] [cursor=pointer]:
                - /url: /build-your-own-computer
                - img "Picture of Build your own computer" [ref=f5e120]
              - generic [ref=f5e121]:
                - heading [level=2] [ref=f5e122]:
                  - link "Build your own computer" [ref=f5e123] [cursor=pointer]:
                    - /url: /build-your-own-computer
                - generic "494 review(s)" [ref=f5e124]
                - generic [ref=f5e127]:
                  - generic [ref=f5e128]: "1200.00"
                  - button "Add to cart" [ref=f5e131] [cursor=pointer]
  - generic [ref=f5e132]:
    - generic [ref=f5e133]:
      - generic [ref=f5e134]:
        - heading "Information" [level=3] [ref=f5e135]
        - list [ref=f5e136]:
          - listitem [ref=f5e137]:
            - link "Sitemap" [ref=f5e138] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=f5e139]:
            - link "Shipping & Returns" [ref=f5e140] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=f5e141]:
            - link "Privacy Notice" [ref=f5e142] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=f5e143]:
            - link "Conditions of Use" [ref=f5e144] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=f5e145]:
            - link "About us" [ref=f5e146] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=f5e147]:
            - link "Contact us" [ref=f5e148] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=f5e149]:
        - heading "Customer service" [level=3] [ref=f5e150]
        - list [ref=f5e151]:
          - listitem [ref=f5e152]:
            - link "Search" [ref=f5e153] [cursor=pointer]:
              - /url: /search
          - listitem [ref=f5e154]:
            - link "News" [ref=f5e155] [cursor=pointer]:
              - /url: /news
          - listitem [ref=f5e156]:
            - link "Blog" [ref=f5e157] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=f5e158]:
            - link "Recently viewed products" [ref=f5e159] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=f5e160]:
            - link "Compare products list" [ref=f5e161] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=f5e162]:
            - link "New products" [ref=f5e163] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=f5e164]:
        - heading "My account" [level=3] [ref=f5e165]
        - list [ref=f5e166]:
          - listitem [ref=f5e167]:
            - link "My account" [ref=f5e168] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=f5e169]:
            - link "Orders" [ref=f5e170] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=f5e171]:
            - link "Addresses" [ref=f5e172] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=f5e173]:
            - link "Shopping cart" [ref=f5e174] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=f5e175]:
            - link "Wishlist" [ref=f5e176] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=f5e177]:
        - heading "Follow us" [level=3] [ref=f5e178]
        - list [ref=f5e179]:
          - listitem [ref=f5e180]:
            - link "Facebook" [ref=f5e181] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=f5e182]:
            - link "Twitter" [ref=f5e183] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=f5e184]:
            - link "RSS" [ref=f5e185] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=f5e186]:
            - link "YouTube" [ref=f5e187] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=f5e188]:
            - link "Google+" [ref=f5e189] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=f5e190]:
      - text: Powered by
      - link "nopCommerce" [ref=f5e191] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=f5e192]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | import { test,expect } from "../fixtures/pageFixtures";
  2  | 
  3  | test.describe("ProductListingPage Validation",()=>{
  4  | 
  5  | test("Navigate to Desktops and Verify The Product Name and Price with Filter 1000-2000",async({homePage,plpPage})=>{
  6  |      await test.step("Navigate To HomePage",async()=>{
  7  |             await homePage.navigateToHomePage()
  8  |         })
  9  | 
  10 |     await test.step("Go To Sub Category Desktops from Computers",async()=>{
  11 |             await homePage.clickSubCategory("Computers","Desktops")
  12 |     })   
  13 | 
  14 |     await test.step("Click Filter 1000-2000",async()=>{
  15 |         await plpPage.filterByPrice("1000-1200")    
  16 |     })
  17 | 
  18 |     const categoryPage= await test.step("Verify Product Name",async()=>{
  19 |         return await plpPage.getProductInfo(0);
  20 |     })
  21 | 
  22 |     await test.step("Verify Product Name",async()=>{       
> 23 |         expect(categoryPage.name).toContainEqual("Build your own computer")    
     |                                   ^ Error: expect(received).toContainEqual(expected) // deep equality
  24 |     })
  25 | 
  26 |     await test.step("Verify Product Price",async()=>{
  27 |         expect(categoryPage.price).toContainEqual(1200)   
  28 |     })
  29 |   
  30 |  })
  31 | 
  32 | })
```