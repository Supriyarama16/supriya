import {test} from '../../fixtures/crmfixtures'
import { random } from '../../utils/Randomnames'
import contactsdata from '../../testdata/contactsdata.json'

test('contfix', async ({contacts}) => {
    test.slow()
     let random_fun=random()
    let firstname1=contactsdata.fname+random_fun; 
    let lastname1=contactsdata.lname+random_fun; 

    await contacts.createcontacts1(firstname1, lastname1) 
})
    
