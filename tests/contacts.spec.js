import {test} from "@playwright/test"
import login from '../testdata/login.json'
import contactsdata from '../testdata/contactsdata.json'
import { loginclass } from "../pages/login"
import { contactsclass } from "../pages/contacts"
import { sign } from "node:crypto"
import { url } from "node:inspector"
import { random } from "../utils/Randomnames"

/*test("Contacts", async({page})=>{
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()


    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption('Mr.')
    await page.locator('//input[@name="firstname"]').fill('Harry')
    let fname= await page.locator('//input[@name="firstname"]').inputValue()
    await page.locator('//input[@name="lastname"]').fill('Potter') 
    let lname=  await page.locator('//input[@name="lastname"]').inputValue()
    // Click the + icon and capture the popup window
    const [popup] = await Promise.all([
        page.context().waitForEvent("popup"),
        page.locator("(//img[@title='Select'])[1]").click()
    ]);

    // Wait until popup is loaded
    await popup.waitForLoadState();

    // Click Sony India Pvt lmt
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();

   await page.locator ("//img[@id='jscal_trigger_birthday']").click() // clicks on calendar image
// let today=new Date(); // current date and time is stored in today
//  let date=today.getDate(); // returns the days of the month[1-31] and stores it in date
//  let month=today.toLocaleString('en-US',{month:'long'})
//toLocaleString() -> formats the date according to the specified locale.
//'en-US' means use U.S. English formatting.
//{ month: 'long' } means return the full month name. [November, December not Nov, Dec]

//  let year=today.getFullYear(); // gets the current year in 4 digits[2026]
await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='15']").click() //selects July 2026 16
// await page.locator(`//td[text()="${month}, ${year}"]/ancestor::table//td[text()=${date}]`).click()
//using backticks to retrive the dates

await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

 //validation  
    let valid=await page.locator('//span[@id="dtlview_First Name"]').textContent()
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
            
        }
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/



/*test("Contacts", async({page})=>{
    test.slow()
   await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()


    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption('Ms.')
    await page.locator('//input[@name="firstname"]').fill(contacts.fname)
    let fname= await page.locator('//input[@name="firstname"]').inputValue()
    await page.locator('//input[@name="lastname"]').fill(contacts.lname) 
    let lname=  await page.locator('//input[@name="lastname"]').inputValue()

    // Click the + icon and capture the popup window
    const [popup] = await Promise.all([
        page.context().waitForEvent("popup"),
        page.locator("(//img[@title='Select'])[1]").click()
    ]);

    // Wait until popup is loaded
    await popup.waitForLoadState();

    // Click Sony India Pvt lmt
    await popup.getByRole("link", { name: "Sony India Pvt lmt" }).click();

    await page.locator('//input[@id="title"]').fill(contacts.title)
    await page.locator('//input[@id="department"]').fill(contacts.department)

   await page.locator ("//img[@id='jscal_trigger_birthday']").click() // clicks on calendar image
// let today=new Date(); // current date and time is stored in today
//  let date=today.getDate(); // returns the days of the month[1-31] and stores it in date
//  let month=today.toLocaleString('en-US',{month:'long'})
//toLocaleString() -> formats the date according to the specified locale.
//'en-US' means use U.S. English formatting.
//{ month: 'long' } means return the full month name. [November, December not Nov, Dec]

//  let year=today.getFullYear(); // gets the current year in 4 digits[2026]
await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='15']").click() //selects July 2026 16
// await page.locator(`//td[text()="${month}, ${year}"]/ancestor::table//td[text()=${date}]`).click()
//using backticks to retrive the dates

await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

 //validation  
    let valid=await page.locator('//span[@id="dtlview_First Name"]').textContent()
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
            
        }
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/

test.only("contacts", async ({page})=>{
    test.slow()
    let sign= new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username, login.password)

    let cont= new contactsclass(page)
    let random_fun=random()
    let firstname1=contactsdata.fname+random_fun; // firstname1= john123
    let lastname1=contactsdata.lname+random_fun; // lastname1=petrick123
    await cont.createcontacts1(firstname1, lastname1 )// calls contacts method written in contacts.js file
})
