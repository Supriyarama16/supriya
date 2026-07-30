import {test} from "@playwright/test"
import login from "../testdata/login.json"
import opportunitydata from '../testdata/opportunitydata.json'
import { loginclass} from "../pages/login"
import { opportunityclass } from "../pages/opportunity"
import { random } from "../utils/Randomnames"


/*test("opporunities", async({page})=>{
   await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()
    let opname=await page.getByRole('link',{name:'Opportunities'}).click()
    await page.getByRole('img',{name:'Create Opportunity...'}).click()
    await page.locator('//input[@name="potentialname"]').fill('TCS')

    const [popup]= await Promise.all([
         page.context().waitForEvent("page"),
        await page.getByRole('img',{name:'Select'}).first().click()

    ]);

     await popup.waitForLoadState();
     await popup.getByRole('link',{ name:'Infosys' }).click()
     await page.locator('//img[@id="jscal_trigger_closingdate"]').click()
     await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='24']").click()
     await page.locator('//select[@name="sales_stage"]').selectOption('Needs Analysis')
     await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    

//validation
let valid= await page.getByRole('link',{name:'Opportunities'})
if(valid===opname){
    console.log('Opportunity name is created');
    } else{
        console.log('opportunity name is not created');
        
    }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/



/*test("opporunities", async({page})=>{
   test.slow()
   await page.goto(login.url)
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()

    let opname=await page.getByRole('link',{name:'Opportunities'}).click()
    await page.getByRole('img',{name:'Create Opportunity...'}).click()
    await page.locator('//input[@name="potentialname"]').fill(opportinities.oname)

    const [popup]= await Promise.all([
         page.context().waitForEvent("page"),
        await page.getByRole('img',{name:'Select'}).first().click()

    ]);

     await popup.waitForLoadState();
     await popup.getByRole('link',{ name:'Infosys' }).click()
     await page.locator('//img[@id="jscal_trigger_closingdate"]').click()
     await page.locator("//td[text()='July, 2026']/ancestor::table//td[text()='24']").click()
     await page.locator('//select[@name="sales_stage"]').selectOption('Needs Analysis')
     await page.locator('(//input[@title="Save [Alt+S]"])[1]').click()

    

//validation
let valid= await page.getByRole('link',{name:'Opportunities'})
if(valid===opname){
    console.log('Opportunity name is created');
    } else{
        console.log('opportunity name is not created');
        
    }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()

})*/

test.only('opp', async({page})=>{
    test.slow()
let sign=new loginclass(page)
await sign.launchurl(login.url)
await sign.details(login.username, login.password)

let opp=new opportunityclass(page)
let random_fun=random()
//await opp.opportunity1(opportunity.oppname)

let oppname1= opportunitydata.oppname+random_fun
await opp.createopportunity1(oppname1)
})
