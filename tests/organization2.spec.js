import {test} from "@playwright/test"

test("organization", async({page})=>{
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    //validation
    //Login to vtiger application
    // ->click on organizations link
    // ->click on create organization lookup image
    // ->Enter organisation name
    // ->select industry from industry dropdown
    // ->select type from type dropdown
    // ->click on save Btn
    // ->verify whether the organization is created in Organization Information page 
    // -> Logout from the application

    await page.getByRole('link',{name:'Organizations'}).click()
    await page.getByRole('img',{name:'Create Organization...'}).click()
  await page.locator('//input[@name="accountname"]').fill('NNI lmt')
    await page.locator('//select[@name="industry"]').selectOption('Technology')
    let tech= await page.locator('//select[@name="industry"]').inputValue()
    await page.locator('//select[@name="accounttype"]').selectOption('Investor')
    let Inv=await page.locator('//select[@name="accounttype"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

//validation

let valid=await page.locator('//span[@id="dtlview_Industry"]').textContent()
if(tech===valid){
    console.log("Industry value is selected");
    } else{
        console.log("Industry value is not selected");
        
    }

   /* let valid1=await page.locator('//span[@id="dtlview_Type"]').textContent()

    if(Inv===valid1){
        console.log('Type is selected');
    }else{
        console.log('Type is not selected');
        
    }*/
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})