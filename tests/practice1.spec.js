const{test, expect} = require('@playwright/test')

test('simple_examples', async({page}) => {

    await page.goto("https://qapracticehub.com/#selection")
    const selectopt = await page.locator('')
    await page.getByLabel('Single Select Dropdown').selectOption({index:5});
    await page.getByRole('checkbox', {name: 'selenium'}).check();
    await page.getByRole('checkbox', {name: 'appium'}).click();
    await page.getByRole('radio', {name: 'other'}).check();
    await page.getByRole('link', {name: 'Alerts'}).click();

    page.on('dialog', async dialog => {

        await expect(dialog.message()).toContain('alert')
        await dialog.accept();
    })

    await page.getByRole('button',{name:'Show Alert'}).click();

    await page.getByRole('link', {name:'Buttons'}).click();
    await page.getByRole('button', {name:'Primary Button'}).click();


    await page.pause();
})