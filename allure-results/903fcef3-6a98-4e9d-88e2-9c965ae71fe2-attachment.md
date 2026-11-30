# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day18\tests\TestHomePage.spec.ts >> HomePage Validation >> Validate HomePage
- Location: Playwright\tests\Day18\tests\TestHomePage.spec.ts:5:9

# Error details

```
Error: locator.hover: Unexpected token ")" while parsing css selector "li a[href='/computers'])". Did you mean to CSS.escape it?
Call log:
  - waiting for .header-menu .top-menu >> li a[href='/computers'])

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
            - listitem [ref=f5e54]:
              - link "Electronics" [ref=f5e55] [cursor=pointer]:
                - /url: /electronics
            - listitem [ref=f5e56]:
              - link "Apparel & Shoes" [ref=f5e57] [cursor=pointer]:
                - /url: /apparel-shoes
            - listitem [ref=f5e58]:
              - link "Digital downloads" [ref=f5e59] [cursor=pointer]:
                - /url: /digital-downloads
            - listitem [ref=f5e60]:
              - link "Jewelry" [ref=f5e61] [cursor=pointer]:
                - /url: /jewelry
            - listitem [ref=f5e62]:
              - link "Gift Cards" [ref=f5e63] [cursor=pointer]:
                - /url: /gift-cards
        - generic [ref=f5e64]:
          - strong [ref=f5e66]: Manufacturers
          - list [ref=f5e68]:
            - listitem [ref=f5e69]:
              - link "Tricentis" [ref=f5e70] [cursor=pointer]:
                - /url: /tricentis
        - generic [ref=f5e71]:
          - strong [ref=f5e73]: Popular tags
          - generic [ref=f5e74]:
            - list [ref=f5e76]:
              - listitem [ref=f5e77]:
                - link "apparel" [ref=f5e78] [cursor=pointer]:
                  - /url: /producttag/4/apparel
              - listitem [ref=f5e79]:
                - link "awesome" [ref=f5e80] [cursor=pointer]:
                  - /url: /producttag/8/awesome
              - listitem [ref=f5e81]:
                - link "book" [ref=f5e82] [cursor=pointer]:
                  - /url: /producttag/10/book
              - listitem [ref=f5e83]:
                - link "camera" [ref=f5e84] [cursor=pointer]:
                  - /url: /producttag/13/camera
              - listitem [ref=f5e85]:
                - link "cell" [ref=f5e86] [cursor=pointer]:
                  - /url: /producttag/12/cell
              - listitem [ref=f5e87]:
                - link "compact" [ref=f5e88] [cursor=pointer]:
                  - /url: /producttag/9/compact
              - listitem [ref=f5e89]:
                - link "computer" [ref=f5e90] [cursor=pointer]:
                  - /url: /producttag/6/computer
              - listitem [ref=f5e91]:
                - link "cool" [ref=f5e92] [cursor=pointer]:
                  - /url: /producttag/3/cool
              - listitem [ref=f5e93]:
                - link "digital" [ref=f5e94] [cursor=pointer]:
                  - /url: /producttag/16/digital
              - listitem [ref=f5e95]:
                - link "jeans" [ref=f5e96] [cursor=pointer]:
                  - /url: /producttag/14/jeans
              - listitem [ref=f5e97]:
                - link "jewelry" [ref=f5e98] [cursor=pointer]:
                  - /url: /producttag/11/jewelry
              - listitem [ref=f5e99]:
                - link "nice" [ref=f5e100] [cursor=pointer]:
                  - /url: /producttag/1/nice
              - listitem [ref=f5e101]:
                - link "shirt" [ref=f5e102] [cursor=pointer]:
                  - /url: /producttag/5/shirt
              - listitem [ref=f5e103]:
                - link "shoes" [ref=f5e104] [cursor=pointer]:
                  - /url: /producttag/7/shoes
              - listitem [ref=f5e105]:
                - link "TCP" [ref=f5e106] [cursor=pointer]:
                  - /url: /producttag/19/tcp
            - link "View all" [ref=f5e108] [cursor=pointer]:
              - /url: /producttag/all
      - generic [ref=f5e109]:
        - generic [ref=f5e110]:
          - strong [ref=f5e112]: Newsletter
          - generic [ref=f5e114]:
            - text: "Sign up for our newsletter:"
            - textbox [ref=f5e116]
            - button "Subscribe" [ref=f5e118] [cursor=pointer]
        - generic [ref=f5e119]:
          - strong [ref=f5e121]: Community poll
          - generic [ref=f5e123]:
            - strong [ref=f5e124]: Do you like nopCommerce?
            - list [ref=f5e125]:
              - listitem [ref=f5e126]:
                - radio "Excellent" [ref=f5e127]
                - text: Excellent
              - listitem [ref=f5e128]:
                - radio "Good" [ref=f5e129]
                - text: Good
              - listitem [ref=f5e130]:
                - radio "Poor" [ref=f5e131]
                - text: Poor
              - listitem [ref=f5e132]:
                - radio "Very bad" [ref=f5e133]
                - text: Very bad
            - button "Vote" [ref=f5e135] [cursor=pointer]
      - generic [ref=f5e138]:
        - generic [ref=f5e139]:
          - generic [ref=f5e140]:
            - link [ref=f5e141] [cursor=pointer]:
              - /url: https://www.tricentis.com/speed/
            - generic [ref=f5e143]: Speed | Tricentis
            - generic:
              - generic [ref=f5e144] [cursor=pointer]: Prev
              - generic [ref=f5e145] [cursor=pointer]: Next
          - generic [ref=f5e146]:
            - generic [ref=f5e147] [cursor=pointer]: "1"
            - generic [ref=f5e148] [cursor=pointer]: "2"
        - generic [ref=f5e149]:
          - heading "Welcome to our store" [level=2] [ref=f5e151]
          - generic [ref=f5e152]:
            - paragraph [ref=f5e153]: Welcome to the new Tricentis store!
            - paragraph [ref=f5e154]: Feel free to shop around and explore everything.
        - generic [ref=f5e155]:
          - strong [ref=f5e157]: Featured products
          - generic [ref=f5e159]:
            - link [ref=f5e161] [cursor=pointer]:
              - /url: /25-virtual-gift-card
              - img "Picture of $25 Virtual Gift Card" [ref=f5e162]
            - generic [ref=f5e163]:
              - heading [level=2] [ref=f5e164]:
                - link "$25 Virtual Gift Card" [ref=f5e165] [cursor=pointer]:
                  - /url: /25-virtual-gift-card
              - generic "937 review(s)" [ref=f5e166]
              - generic [ref=f5e169]:
                - generic [ref=f5e170]: "25.00"
                - button "Add to cart" [ref=f5e173] [cursor=pointer]
          - generic [ref=f5e175]:
            - link [ref=f5e177] [cursor=pointer]:
              - /url: /141-inch-laptop
              - img "Picture of 14.1-inch Laptop" [ref=f5e178]
            - generic [ref=f5e179]:
              - heading [level=2] [ref=f5e180]:
                - link "14.1-inch Laptop" [ref=f5e181] [cursor=pointer]:
                  - /url: /141-inch-laptop
              - generic "2174 review(s)" [ref=f5e182]
              - generic [ref=f5e185]:
                - generic [ref=f5e186]: "1590.00"
                - button "Add to cart" [ref=f5e189] [cursor=pointer]
          - generic [ref=f5e191]:
            - link [ref=f5e193] [cursor=pointer]:
              - /url: /build-your-cheap-own-computer
              - img "Picture of Build your own cheap computer" [ref=f5e194]
            - generic [ref=f5e195]:
              - heading [level=2] [ref=f5e196]:
                - link "Build your own cheap computer" [ref=f5e197] [cursor=pointer]:
                  - /url: /build-your-cheap-own-computer
              - generic "976 review(s)" [ref=f5e198]
              - generic [ref=f5e201]:
                - generic [ref=f5e202]: "800.00"
                - button "Add to cart" [ref=f5e205] [cursor=pointer]
          - generic [ref=f5e207]:
            - link [ref=f5e209] [cursor=pointer]:
              - /url: /build-your-own-computer
              - img "Picture of Build your own computer" [ref=f5e210]
            - generic [ref=f5e211]:
              - heading [level=2] [ref=f5e212]:
                - link "Build your own computer" [ref=f5e213] [cursor=pointer]:
                  - /url: /build-your-own-computer
              - generic "494 review(s)" [ref=f5e214]
              - generic [ref=f5e217]:
                - generic [ref=f5e218]: "1200.00"
                - button "Add to cart" [ref=f5e221] [cursor=pointer]
          - generic [ref=f5e223]:
            - link [ref=f5e225] [cursor=pointer]:
              - /url: /build-your-own-expensive-computer-2
              - img "Picture of Build your own expensive computer" [ref=f5e226]
            - generic [ref=f5e227]:
              - heading [level=2] [ref=f5e228]:
                - link "Build your own expensive computer" [ref=f5e229] [cursor=pointer]:
                  - /url: /build-your-own-expensive-computer-2
              - generic "530 review(s)" [ref=f5e230]
              - generic [ref=f5e233]:
                - generic [ref=f5e234]: "1800.00"
                - button "Add to cart" [ref=f5e237] [cursor=pointer]
          - generic [ref=f5e239]:
            - link [ref=f5e241] [cursor=pointer]:
              - /url: /simple-computer
              - img "Picture of Simple Computer" [ref=f5e242]
            - generic [ref=f5e243]:
              - heading [level=2] [ref=f5e244]:
                - link "Simple Computer" [ref=f5e245] [cursor=pointer]:
                  - /url: /simple-computer
              - generic "418 review(s)" [ref=f5e246]
              - generic [ref=f5e249]:
                - generic [ref=f5e250]: "800.00"
                - button "Add to cart" [ref=f5e253] [cursor=pointer]
  - generic [ref=f5e254]:
    - generic [ref=f5e255]:
      - generic [ref=f5e256]:
        - heading "Information" [level=3] [ref=f5e257]
        - list [ref=f5e258]:
          - listitem [ref=f5e259]:
            - link "Sitemap" [ref=f5e260] [cursor=pointer]:
              - /url: /sitemap
          - listitem [ref=f5e261]:
            - link "Shipping & Returns" [ref=f5e262] [cursor=pointer]:
              - /url: /shipping-returns
          - listitem [ref=f5e263]:
            - link "Privacy Notice" [ref=f5e264] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=f5e265]:
            - link "Conditions of Use" [ref=f5e266] [cursor=pointer]:
              - /url: /conditions-of-use
          - listitem [ref=f5e267]:
            - link "About us" [ref=f5e268] [cursor=pointer]:
              - /url: /about-us
          - listitem [ref=f5e269]:
            - link "Contact us" [ref=f5e270] [cursor=pointer]:
              - /url: /contactus
      - generic [ref=f5e271]:
        - heading "Customer service" [level=3] [ref=f5e272]
        - list [ref=f5e273]:
          - listitem [ref=f5e274]:
            - link "Search" [ref=f5e275] [cursor=pointer]:
              - /url: /search
          - listitem [ref=f5e276]:
            - link "News" [ref=f5e277] [cursor=pointer]:
              - /url: /news
          - listitem [ref=f5e278]:
            - link "Blog" [ref=f5e279] [cursor=pointer]:
              - /url: /blog
          - listitem [ref=f5e280]:
            - link "Recently viewed products" [ref=f5e281] [cursor=pointer]:
              - /url: /recentlyviewedproducts
          - listitem [ref=f5e282]:
            - link "Compare products list" [ref=f5e283] [cursor=pointer]:
              - /url: /compareproducts
          - listitem [ref=f5e284]:
            - link "New products" [ref=f5e285] [cursor=pointer]:
              - /url: /newproducts
      - generic [ref=f5e286]:
        - heading "My account" [level=3] [ref=f5e287]
        - list [ref=f5e288]:
          - listitem [ref=f5e289]:
            - link "My account" [ref=f5e290] [cursor=pointer]:
              - /url: /customer/info
          - listitem [ref=f5e291]:
            - link "Orders" [ref=f5e292] [cursor=pointer]:
              - /url: /customer/orders
          - listitem [ref=f5e293]:
            - link "Addresses" [ref=f5e294] [cursor=pointer]:
              - /url: /customer/addresses
          - listitem [ref=f5e295]:
            - link "Shopping cart" [ref=f5e296] [cursor=pointer]:
              - /url: /cart
          - listitem [ref=f5e297]:
            - link "Wishlist" [ref=f5e298] [cursor=pointer]:
              - /url: /wishlist
      - generic [ref=f5e299]:
        - heading "Follow us" [level=3] [ref=f5e300]
        - list [ref=f5e301]:
          - listitem [ref=f5e302]:
            - link "Facebook" [ref=f5e303] [cursor=pointer]:
              - /url: http://www.facebook.com/nopCommerce
          - listitem [ref=f5e304]:
            - link "Twitter" [ref=f5e305] [cursor=pointer]:
              - /url: https://twitter.com/nopCommerce
          - listitem [ref=f5e306]:
            - link "RSS" [ref=f5e307] [cursor=pointer]:
              - /url: /news/rss/1
          - listitem [ref=f5e308]:
            - link "YouTube" [ref=f5e309] [cursor=pointer]:
              - /url: http://www.youtube.com/user/nopCommerce
          - listitem [ref=f5e310]:
            - link "Google+" [ref=f5e311] [cursor=pointer]:
              - /url: https://plus.google.com/+nopcommerce
    - generic [ref=f5e312]:
      - text: Powered by
      - link "nopCommerce" [ref=f5e313] [cursor=pointer]:
        - /url: http://www.nopcommerce.com/
    - generic [ref=f5e314]: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | import { Page,Locator } from "@playwright/test";
  2  | import { BasePage } from "./BasePage";
  3  | 
  4  | export class HomePage extends BasePage {
  5  |     readonly topMenu:Locator;
  6  | 
  7  |     constructor(page:Page) {
  8  |         super(page);
  9  |         this.topMenu=page.locator(".header-menu .top-menu");
  10 |         
  11 |     }
  12 | 
  13 |     async navigateToHomePage() {
  14 |         await this.navigate('');
  15 |     }
  16 | 
  17 |     private categoryItem(category: string): Locator {
  18 |      return this.topMenu.locator(`li a[href='/${category.toLowerCase()}'])`);
  19 |     }
  20 | 
  21 |     async clickCategory(category:string)  {
  22 |         await this.categoryItem(category).click();
  23 |     }
  24 | 
  25 |      async clickSubCategory(category:string,subCategory:string)  {
  26 |         const item=this.categoryItem(category);
> 27 |         await item.hover()
     |                    ^ Error: locator.hover: Unexpected token ")" while parsing css selector "li a[href='/computers'])". Did you mean to CSS.escape it?
  28 |         await item.locator(`ul.sublist a[href="/${subCategory}"]`).click();
  29 |     }
  30 | }
```