import {expect, test} from "@playwright/test"
import login from '../testdata/login.json' 
import leadsdata from '../testdata/leadsdata.json'
import { loginclass } from "../pages/login"
import { leadsclass } from "../pages/leads"
import { random } from "../utils/Randomnames"
import { sign } from "node:crypto"
import { url } from "node:inspector"


/*test('lead module', async({page})=>{
    await page.goto('http://localhost:8888/index.php?action=index&module=Home')
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button', {name:'Login'}).click()

// Scenario-> Login to vtiger application
// ->click on Leads link
// -> click on create lead lookup image
// ->Enter FirstName,LastName and companyName
// ->click on save Btn
// ->verify whether the Lead is created with LastName and CompanyName in Lead Information page 
// and Logout from the application.
// creating lead 

await page.getByRole('Link',{name:'Leads'}).click()
await page.getByRole('img',{name:'Create Lead...'}).click()
await page.locator('//select[@name="salutationtype"]').selectOption({value: 'Ms.'})
await page.locator('//input[@name="firstname"]').fill('supriya')
await page.locator('//input[@name="lastname"]').fill('Rama')
let lname=await page.locator('//input[@name="lastname"]').inputValue()
console.log(lname);
await page.locator('//input[@name="company"]').fill('NNI') 
let cname=await page.locator('//input[@name="company"]').inputValue()
await page.getByRole('button',{name:'Save '}).first().click()

//validation
//verify whether the Lead is created with LastName and CompanyName in Lead Information page

let valid=await page.locator('//span[@id="dtlview_Last Name"]').textContent()
if(lname===valid){
    console.log('Lead is created');
    } else {
console.log('Lead is not created');
    }

    let valid1=await page.locator('//span[@id="dtlview_Company"]').textContent()
    if(cname===valid1){
        console.log('company name is matched');
        } else{
            console.log('company name is not matched');
            
        }
    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})*/


test('lead module', async({page})=>{
    test.slow()
    await page.goto(login.url)
    //logging in to the application
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.getByRole('button', {name:'Login'}).click()

//Scenario-> Login to vtiger application
// ->click on Leads link
// ->click on create lead lookup image
// ->Enter FirstName,LastName and companyName
// ->click on save Btn
// ->verify whether the Lead is created with LastName and CompanyName in Lead Information page 
// and Logout from the application.
//creating lead

await page.getByRole('Link',{name:'Leads'}).click()
await page.getByRole('img',{name:'Create Lead...'}).click()
await page.locator('//select[@name="salutationtype"]').selectOption({value: 'Ms.'})
await page.locator('//input[@name="firstname"]').fill(leadsdata.firstname)
await page.locator('//input[@name="lastname"]').fill(leadsdata.lastname)
let lname=await page.locator('//input[@name="lastname"]').inputValue()
console.log(lname);
await page.locator('//input[@name="company"]').fill(leadsdata.companyname) 
let cname=await page.locator('//input[@name="company"]').inputValue()
await page.getByRole('button',{name:'Save '}).first().click()

//validation
//verify whether the Lead is created with LastName and CompanyName in Lead Information page

/*let valid=await page.locator('//span[@id="dtlview_Last Name"]').textContent()
if(lname===valid){
    console.log('Lead is created');
    } else {
console.log('Lead is not created');
    }

    let valid1=await page.locator('//span[@id="dtlview_Company"]').textContent()
    if(cname===valid1){
        console.log('company name is matched');
        } else{
            console.log('company name is not matched');
            
        }*/
       //using assertions for validation instead of using if-else block

       await expect(page.locator('//span[@id="dtlview_Last Name"]')).toContainText(lname) 
       await expect(await page.locator('//span[@id="dtlview_Company"]')).toContainText(cname)

    await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    await page.locator('//a[@href="index.php?module=Users&action=Logout"]').click()
})

test('login using pom',async({page})=>{
    let signIn=new loginclass(page);
    await page.goto(login.url)
    await signIn.username.fill(login.username)
    await signIn.password.fill(login.password)
    await signIn.loginCTA.click()
})

test('leads using pom2',async({page})=>{
    test.slow()
    let sign=new loginclass(page)
    await sign.launchurl(login.url) //lauchurl is method written in .js file
    await sign.details(login.username,login.password)

    let lead=new leadsclass(page) // creating object for lead as leads method is written in new folder
    let random_fun=random()
    let firsstname1= leadsdata.firstname+random_fun
    let lastname1=leadsdata.lastname+random_fun
    let companyname1=leadsdata.companyname+random_fun

    await lead.createlead1(firsstname1,lastname1,companyname1)
    console.log("Hello");
    

    //await lead.leads(leads.firstname,leads.lastname,leads.companyname)
    // await lead -> object name        
    //.leads -> method name
    //leads= json file name [within parameter]
    // firstname is the parameter given in leads method 
   

 })

