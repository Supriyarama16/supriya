import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import leadsdata from '../../testdata/leadsdata.json'

test('leadsfix',async({leads}) => {
    test.slow()
     let random_fun=random()
    let firsstname1= leadsdata.firstname+random_fun
    let lastname1=leadsdata.lastname+random_fun
    let companyname1=leadsdata.companyname+random_fun

   await leads.createlead1(firsstname1,lastname1,companyname1)
   
})