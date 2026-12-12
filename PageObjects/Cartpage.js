 class Cartpage{

    constructor(page)
    {
        this.page = page;
        this.addToCartBtn = page.getByRole('button', {name: 'Add to Cart'});
        this.homeBtn = page.getByRole('button', {name: ' HOME '});
        this.orderBtn = page.getByRole('button', {name: '  ORDERS'});
        this.signOutBtn = page.getByRole('button',{name:' Sign Out '});
        this.cartBtn = page.locator("button[routerlink*='/dashboard/cart']");
    }

    async addToCartClick()
    {
        await this.addToCartBtn.click();
       // await this.homeBtn.click();
        await this.cartBtn.click();
    }
 }

 module.exports = { Cartpage };