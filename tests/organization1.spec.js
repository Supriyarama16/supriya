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
    // ->click on save Btn
    // ->verify whether the organization is created in Organization Information page
    // -> Logout from the application.

    await page.getByRole('link',{name:'Organizations'}).click()
    await page.getByRole('img',{name:'Create Organization...'}).click()
  await page.locator('//input[@name="accountname"]').fill('Sony India Pvt lmt')
   let orgname=  await page.locator('//input[@name="accountname"]').inputValue()
  console.log(orgname);
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
//validation

/*let valid=await page.locator('//span[@id="dtlview_Organization Name"]').textContent()
if(orgname===valid){
    console.log("Organization is created");
    } else{
        console.log("Organization is not created");
        
    } */
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})