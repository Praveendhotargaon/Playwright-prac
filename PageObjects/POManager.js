
const { LoginPage } = require('./LoginPage');
const { Homescreen } = require('./Homescreen');
const{ Cartpage } = require('./Cartpage');

class POManager {


    constructor(page)
{
    this.page = page;
    this.loginpage = new LoginPage(this.page);
    this.homescreen = new Homescreen(this.page);
    this.cartpage = new Cartpage(this.page);
}

getLoginPage()
{
    return this.loginpage;
}

getHomescreen()
{
    return this.homescreen;
}

getCartpage()
{
    return this.cartpage;
}
}

module.exports = {POManager};