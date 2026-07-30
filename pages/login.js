import login from '../testdata/login.json'

export class loginclass{
    constructor(page){
        this.page=page
        this.username=page.locator('//input[@name="user_name"]')
        this.password=page.locator('//input[@name="user_password"]')
        this.loginCTA=page.getByRole('button', {name:'Login'})
        
      /*  this.clicklead=page.getByRole('Link',{name:'Leads'})
        this.createlead= page.getByRole('img',{name:'Create Lead...'})
       //this.select=page.locator('//select[@name="salutationtype"]')
        this.fname=page.locator('//input[@name="firstname"]')
        this.lname=page.locator('//input[@name="lastname"]')
        this.compname= page.locator('//input[@name="company"]')
        this.save=page.getByRole('button',{name:'Save '}).first()*/
}
//method for launching the URL
async launchurl(){
   await this.page.goto(login.url)
}
 // method for sign In
async details(username,password){
    await this.username.fill(login.username)
    await this.password.fill(login.password)
    await this.loginCTA.click()
}

// method for creating lead
/*async leads(firstname,lastname,companyname) // pass the parameters of the json variable here
{
    await this.clicklead.click()
    await this.createlead.click()
    //await this.select.selectOption(select)
    await this.fname.fill(firstname) // firstname -> variale name given in json is given here
    await this.lname.fill(lastname)
    await this.compname.fill(companyname)
    await this.save.click()

}*/
}