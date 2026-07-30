import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import Invoicedata from '../../testdata/Invoicedata.json'

test('Invoicefix', async ({Inv}) => {
    test.slow()
    let random_fun=random()
    let sub001=Invoicedata.subject_1+random_fun;
    let bill_street001=Invoicedata.bill_street_1+random_fun;
    let ship_street001=Invoicedata.ship_street_1+random_fun;
    let quantity001=Invoicedata.quantity_1

    await Inv.createInvoice1(sub001,bill_street001,ship_street001,quantity001)
    
})