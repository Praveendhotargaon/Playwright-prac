class Homescreen{

    constructor(page)
    {
         this.page = page;
         this.viewbtn = page.getByRole('button', {name:' View'}).nth(0);
         this.addToCartbtn = page.getByRole('button', {name: ' Add To Cart'}).nth(0);
}

    async clickViewBtn()
{
    await this.viewbtn.click();
}
}

module.exports = {Homescreen};