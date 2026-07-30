import {test} from "@playwright/test"
import login from "../testdata/login.json"
import Quotedata from "../testdata/Quotedata.json"
import { loginclass } from "../pages/login"
import { quotesclass } from "../pages/quotes"
import { random } from "../utils/Randomnames"

/*test("Quotes", async({page})=>{
    test.slow()
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

    await page.getByRole('link',{name:'More'}).hover()
    await page.locator('//a[@name="Quotes"]').click()
    await page.getByRole('img',{name:'Create Quote...'}).click()
    await page.locator('//input[@name="subject"]').fill('Software Product')
    await page.locator('//img[@id="jscal_trigger_validtill"]').click()
    await page.locator("(//td[text()='July, 2026']/ancestor::table//td[text()='31'])[1]").click()
    let[popup]= await Promise.all([
        page.context().waitForEvent("page"),
        await page.getByRole('img',{name:'Select'}).first().click()
]);
await popup.waitForLoadState();
await popup.getByRole('link',{name:'TCS'}).click()
await page.locator('//select[@name="quotestage"]').selectOption('Accepted')
const [popup1]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[2]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup2]=await Promise.all([
    page.context().waitForEvent("page"),
await page.locator('(//img[@title="Select"])[3]').click()
]);
await popup2.waitForLoadState();
await popup2.getByRole('link',{name:'Ford'}).click()

await page.locator('//textarea[@name="bill_street"]').fill("1495, Banglore")
await page.locator('//textarea[@name="ship_street"]').fill("1122, Banglore")
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup3]=await Promise.all([
    page.context().waitForEvent("page"),
  search.click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')

await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
    
})*/






/*test("Quotes", async({page})=>{
    test.slow()
   test.slow()
   await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()

    await page.getByRole('link',{name:'More'}).hover()
    await page.locator('//a[@name="Quotes"]').click()
    await page.getByRole('img',{name:'Create Quote...'}).click()
    await page.locator('//input[@name="subject"]').fill(Quote.subject)
    await page.locator('//img[@id="jscal_trigger_validtill"]').click()
    await page.locator("(//td[text()='July, 2026']/ancestor::table//td[text()='31'])[1]").click()
    let[popup]= await Promise.all([
        page.context().waitForEvent("page"),
        await page.getByRole('img',{name:'Select'}).first().click()
]);
await popup.waitForLoadState();
await popup.getByRole('link',{name:'TCS'}).click()
await page.locator('//select[@name="quotestage"]').selectOption('Accepted')
const [popup1]=await Promise.all([
    page.context().waitForEvent("page"),
  await page.locator('(//img[@title="Select"])[2]').click()
  
]);
await popup1.waitForLoadState();
await popup1.getByRole('link',{name:'Supriya Vinay'}).click()

const [popup2]=await Promise.all([
    page.context().waitForEvent("page"),
await page.locator('(//img[@title="Select"])[3]').click()
]);
await popup2.waitForLoadState();
await popup2.getByRole('link',{name:'Ford'}).click()

await page.locator('//textarea[@name="bill_street"]').fill(Quote["bill-street"])
await page.locator('//textarea[@name="ship_street"]').fill(Quote["ship-street"])
let search= await page.locator('//img[@id="searchIcon1"]')
await search.scrollIntoViewIfNeeded()
const[popup3]=await Promise.all([
    page.context().waitForEvent("page"),
  search.click()
  
]);
await popup3.waitForLoadState();
await popup3.getByRole('link',{name:'electronics'}).click()
await page.locator('//input[@name="qty1"]').fill('10')

await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()
await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
    
})*/

test.only('quotes', async({page})=>{
    test.slow()
    let sign=new loginclass(page)
    await sign.launchurl(login.url)
    await sign.details(login.username,login.password)

    let quote=new quotesclass(page)
    // await quot.quote1(Quote.subject,Quote["bill-street"],Quote["ship-street"],Quote.quantity)

    let random_fun=random()
    let subject1=Quotedata.subject+random_fun;
    let bill_street1= Quotedata.bill_street+random_fun;
    let ship_street1=Quotedata.ship_street+random_fun;
    let quantity1= Quotedata.quantity

    let name= await quote.createquotes1(subject1, bill_street1,ship_street1,quantity1)
})