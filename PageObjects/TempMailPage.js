class TempMailPage {


constructor (page) {

this.page = page;
this.EmailID = page.locator('#inbox-id').textcontent();
this.EmailIDSetbutton = page.getByRole('button', { name: 'Set' });
this.OpenEmail = page.locator('#mr_1 > td.td3 > a');
this.EmailContent = page.locator ('div.email_body pre').textcontent().trim();










}



}