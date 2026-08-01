import {test} from "@playwright/test"

test('Campaigns', async({page})=>{
    await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    //validation

    //Login to vtiger application
    // ->mouseOverOn more Link
    // ->click on campaigns
    // ->click on create campaign lookup image
    // ->Enter campaignName
    // ->click on save Btn
    // ->verify whether the campaign is created in campaign Information page
    // ->Logout from the application.

    await page.getByRole('link',{name:'More'}).hover()
    await page.getByRole('link',{name:'Campaigns'}).click()
    await page.getByRole('img',{name:'Create Campaign...'}).click()
    await page.locator('//input[@name="campaignname"]').fill('sale_2026_promo')
    let campname=await page.locator('//input[@name="campaignname"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()


   /* let valid= await page.locator('//span[@id="dtlview_Campaign Name"]').textContent()
    if(campname===valid){
        console.log('Campaign is created');
        
    }else{
        console.log('Campaign is not created');
        
    }*/
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})