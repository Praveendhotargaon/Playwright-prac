class LoginPage {

    constructor(page)
    {
        this.page = page;
        this.emailtextbox = page.getByPlaceholder('email@example.com');
        this.passwordtextbox = page.getByPlaceholder('enter your passsword');
        this.loginbutton = page.getByRole('button', {name: 'Login'});
    }


  async goto()
  {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }

    async invalidLogin(wroemail, wropass)
    {
         await this.emailtextbox.fill(wroemail);
         await this.passwordtextbox.fill(wropass);
         await this.loginbutton.click();
    }

}

module.exports = {LoginPage};
