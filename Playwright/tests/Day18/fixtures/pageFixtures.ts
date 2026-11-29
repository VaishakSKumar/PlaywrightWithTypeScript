import { test as base } from "@playwright/test";
import { RegisterPage  } from "../pages/RegisterPage";
import { LoginPage  } from "../pages/LoginPage";
import { HomePage } from '../pages/HomePage'
import { ProductListingPage } from "../pages/ProductListingPage";
import { ProductDetailPage } from "../pages/ProductDetailPage";

type PageFixtures={
    registerPage:RegisterPage;
    loginPage:LoginPage;
    homePage:HomePage;
    plpPage:ProductListingPage;
    pdpPage:ProductDetailPage;    
}

export const test=base.extend<PageFixtures>({
    registerPage:async({page},use)=>{
        await use(new RegisterPage(page))
    },
    loginPage:async({page},use)=>{
        await use(new LoginPage(page))
    },
    homePage:async({page},use)=>{
        await use(new HomePage(page))
    },
    plpPage:async({page},use)=>{
        await use(new ProductListingPage(page))
    },
    pdpPage:async({page},use)=>{
        await use(new ProductDetailPage(page))
    }
});

export {expect} from "@playwright/test"