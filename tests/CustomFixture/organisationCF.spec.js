import {test} from '../../fixtures/crmfixtures'
import organisationdata from '../../testdata/organizationdata.json'
import { random } from '../../utils/Randomnames'

test('orgfix', async ({org}) => {
    test.slow()
    let random_fun=random()
    let accname1= organisationdata.accname+random_fun;
    let phone1=organisationdata.phone;
    let eamil1=organisationdata.email;
    let website1=organisationdata.website

    await org.createorganisation1(accname1,phone1,eamil1, website1)
    
})