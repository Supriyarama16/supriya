import {test} from "@playwright/test"

test("Contacts", async({page})=>{
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    //Login to vtiger application
    // ->click on Contacts link
    // ->click on create contact lookup image
    // ->Enter FirstName and LastName
    // ->click on save Btn
    // ->verify whether the Contact is created with firstName and LastName in Contact Information page 
    // ->Logout from the application.

    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption('Mrs.')
    await page.locator('//input[@name="firstname"]').fill('Supriya')
    let fname= await page.locator('//input[@name="firstname"]').inputValue()
    await page.locator('//input[@name="lastname"]').fill('Vinay') 
    let lname=  await page.locator('//input[@name="lastname"]').inputValue()
    await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    //validation  
   /* let valid=await page.locator('//span[@id="dtlview_First Name"]').textContent()
    if(fname===valid){
        console.log("contact is created using First name");
        } else{
            console.log('Contact is not created');
            
        }
        let valid1=await page.locator('//span[@id="dtlview_Last Name"]').textContent()
        if(lname===valid1){
            console.log('contact is created using Last name');
        } else{
            console.log('contact is not created');
            
        }*/
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})