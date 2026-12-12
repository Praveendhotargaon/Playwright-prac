const {test,expect} = require ('@playwright/test');
const { waitForDebugger } = require('inspector/promises');

test.skip('Dropdown', async({page}) => {
    await page.goto("https://qapracticehub.com/#selection");
    //simple dropdown
    await page.getByRole('link', {name:"forms"}).click();
    await page.getByRole('combobox', {id: 'reg-country'}).selectOption({index:1});
   // await page.getByLabel('Single Select Dropdown').selectOption('United States')
   // await page.getByLabel('Role').selectOption({index: 2});
    //await page.pause();
    //await page.screenshot({path: './Screenshot/' + Date.now() + 'DSS.png'});
    await page.getByRole('link',{name: 'alerts'}).click();
    //Simple alert 
    page.on('simpledialog', async dialog => {

       //await page.screenshot({path: './Screenshot/' + Date.now() + 'Alert SSs.png', fullscreen: 'true'})
       await expect(dialog.type()).toContain('alert');
       await expect(dialog.message()).toContain('alert');
       await dialog.accept();
    })
        await page.getByRole('button', {name: 'Show Alert'}).click();
        await page.screenshot({path: './Screenshot/' + Date.now() + 'Alert SS.png', fullscreen: 'true'})

})

test.skip('confirmationprompt', async({page}) => {

    await page.goto("https://qapracticehub.com/#selection");
    await page.getByRole('link',{name: 'alerts'}).click();

    page.on('confirmationdialog', async ({dialog}) =>{

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('proceed');
        await dialog.accept();
    })

    await page.getByRole('button', {name: 'Show Confirm'});
})

test.skip('promptdialog', async({page}) => {


    page.on('promptalert', async({dialog}) => {

        await expect(dialog.type()).toContain('prompt');
        await expect(dialog.message()).toContain('prompt dialog');
    })

})


test.skip('iframes', async({page})=>{

    await page.goto("https://vinothqaacademy.com/iframe/");
    const framesu = page.frameLocator('//iframe[@src="https://vinothqaacademy.com/demo-site/"]');
    await framesu.getByLabel('First Name  ').fill('Praveen');
    await framesu.locator('#vfb-7').fill('Dhotargaon');
    await framesu.locator('#vfb-31-1').click();
    //await page.waitForLoadState('networkidle');

})

test.only('multiwindow', async({page, context}) => {

    await page.goto("https://vinothqaacademy.com/");

    const newwin = await Promise.all([
    
        context.waitForEvent('page'),
        page.locator('//a[@href="https://vinothqaacademy.com/cypress-automation-testing-course/"]').nth('2').click(),
]);

        await waitForEvent('page')
       await newwin.locator('#expandAll').click()


});
