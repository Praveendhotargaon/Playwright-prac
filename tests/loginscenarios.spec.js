const{test, expect} = require('@playwright/test');
const { POManager } = require ('../PageObjects/POManager');
const dataset = JSON.parse(JSON.stringify(require("../Utils/Testdata.json")));

test('@smoke Verify login functionality with invalid username', async({page}) => {


    const pomanager = new POManager(page);
    const loginPage1 =  pomanager.getLoginPage();
    await loginPage1.goto();
    await loginPage1.invalidLogin(dataset.wroemail,dataset.wropass);
    await expect(page.getByLabel("Incorrect email or password. ")).toHaveText('Incorrect email or password. ');

})


test('@Reg Verify login functionality with vvalid user', async({page}) => {


    const pomanager = new POManager(page);
    const loginPage1 =  pomanager.getLoginPage();
    await loginPage1.goto();
    await loginPage1.invalidLogin(dataset.email,dataset.pass);
    await page.screenshot({path: './Screenshot/' + Date.now() + 'fs.png', fullPage:true});
    await expect(page).toHaveTitle("Let's Shop");
    const homescreen1 = pomanager.getHomescreen();
    await homescreen1.clickViewBtn();
   // await expect(getByText('ADIDAS ORIGINAL'), 'ADIDAS ORIGINAL').toBeVisible();
   const cartpage1 = pomanager.getCartpage();
   await cartpage1.addToCartClick();
   await page.screenshot({path:'./Screenshot/' + Date.now() + 'SS.png'});
   
})
