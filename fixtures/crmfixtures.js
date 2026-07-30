import {test as base} from './login' // importing fixture login as it's common for all the modules
import {leadsclass} from '../pages/leads'
import { contactsclass } from '../pages/contacts'
import { opportunityclass } from '../pages/opportunity'
import {organisationclass} from '../pages/organization'
import { productclass } from '../pages/product'
import { quotesclass } from '../pages/quotes'
import { Invoiceclass } from '../pages/Invoice'
import {salesclass} from '../pages/sales'

export let test=base.extend({
    leads: async ({login},use) => {
        let lead=new leadsclass(login )
        await use(lead)
    },
    contacts: async ({login},use) =>{
        let contact=new contactsclass(login)
        await use(contact)
    },

    org: async ({login},use)=>{
        let org1=new organisationclass(login)
        await use(org1)
    },

oppr: async ({login},use)=>{
    let oppurtunity1=new opportunityclass(login)
    await use(oppurtunity1)
},

prod: async ({login},use)=>{
    let product1=new productclass(login)
    await use(product1)
},

quo: async({login},use)=>{
    let quote01= new quotesclass(login)
    await use(quote01)
},

Inv: async ({login},use) => {
    let Invoice01=new Invoiceclass(login)
    await use(Invoice01)
    
},

Sal: async ({login},use) =>{
    let sales01=new salesclass(login)
    await use(sales01)

}
})