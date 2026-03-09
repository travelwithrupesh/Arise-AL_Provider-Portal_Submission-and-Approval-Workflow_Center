
const {LoginPage} = require ('../PageObjects/LoginPage')
const {ProviderDetailsPage} = require ('../PageObjects/ProviderDetailsPage')

class POManager {

constructor (page)
{
    this.page = page;
    this.loginPage = new LoginPage(this.page);

}

getLoginPage()
{

    return this.loginPage;
}

getProviderDetailsPage()
{
    return new ProviderDetailsPage(this.page);
}

}
module.exports = { POManager };

