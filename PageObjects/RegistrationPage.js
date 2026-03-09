class RegistrationPage {
  constructor(page) { 

    this.page = page;
    this.emailInput = page.locator('#Email');  
    this.passwordInput = page.locator('#Password');
    this.ConfirmedpasswordInput = page.locator('#ConfirmPassword');
    this.NextButton = page.getByRole('button', { name: 'Next' }); 
    this.errorMessage = '.error-message'; 
    this.licensedProviders = page.locator ('#providerTypeId_1');
    this.NextButton1 = page.getByRole('button', { name: 'Next' });
    this.FirstName = page.locator('#FirstName');
    this.LastName = page.locator('#LastName');
    this.DOB = page.locator ('#DateOfBirth');
    this.Gender = page.locator ('span[aria-controls="Gender_listbox"]').click();
    //this.Gender =  page.waitForSelector('ul[aria-hidden="false"]');
    this.Gender =  page.locator('ul[aria-hidden="false"] >> text=Male').click();
    this.LicenseeName = page.locator('#BusinesName');
    this.SubmitButton = page.getByRole('button', { name: 'Submit' });
       

    }
  
    async goto() 
    {
      await this.page.goto('https://al-arise-qa-publicaccess.citigovcloud.com/Account/Register'); 
    } 


     async ValidRegistration(email, password, confirmPassword) 
    {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.ConfirmedpasswordInput.fill(confirmPassword); 
    await this.NextButton.click();
  }

    async ProviderType() 
    {
      await this.licensedProviders.select();
      await this.NextButton1.click();

    }

    async ContactDetails()
    {
      await this.FirstName.fill();
      await this.LastName.Fill();
      await this.DOB.fill();
      await this.Gender.select();
      await this.LicenseeName.fill();
      await this.SubmitButton.click

    }

}

module.exports = { RegistrationPage };