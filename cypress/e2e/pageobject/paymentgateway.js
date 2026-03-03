class paymentgateway{

paymentlinktab = "//span[normalize-space()='Payment Links']" //xpath
createpaymentlink = "//span[normalize-space()='Create Payment Link']" //xpath
linktitle = "#name"
title = "testy"
linktitledescription = "#description"
description = "phones"
amounttab = "#amount"
amount = "500"
noexpirydate = "#expire"
createlink = "button[type='submit']"
successfulcreation = "p[class='mb-2 text-[18px] font-semibold']"

paymentpagetab = "//span[normalize-space()='Payment Pages']"//xpath
createpaymentpagebtn = "//button[contains(.,'Create Payment Page')]"//xpath
basicpagetab = "//button[contains(.,'Basic Page')]"//xpath
pagetitle = "#name"
title = "jumbo"
pagedescription = "#description"
description = "cars"
currencyfield = "#currency"
currency = "NGN"
amountbox = "#amount"
amount = "500"
nextbtn = "button[type='submit']"
noexpirybox = "#expire"
createpagebtn = "button[type='submit']"


splitpayments = "//a[@href='/payment-gateway/split-payments']//span"//xpath
createsplitpayments = "//div[@id='split-payments-nav-tab']//span"//xpath
splitgroupname = "#name"
groupname = "goods"
addsubaccountinformation = "//button[@name='sub_accounts']"
accountinformation = "johh Doe"
verified = "(//div[@role='option'][normalize-space()='John Doe'])[1]"
entervalue = "input[id='sub_accounts.[0].split_value']"
value = "50"
creategroup = "button[type='submit']"

qrcode = "a[href='/payment-gateway/qr-codes']"
createqr = "div[id='qr-codes-header'] span"
dynamic = "//div[@role='dialog']//button[1]//div[1]//div[1]"//xpath
codetitle = "#name"
title = "gsh"
codedescription = "#description"
description = "get"
amountfield = "#amount"
amount = "500"
expirybox = "#expire"
createqrcodebtn = "button[type='submit']"











CreatePaymentLink() {
 cy.wait(3000)
cy.xpath(this.paymentlinktab).click()
cy.xpath(this.createpaymentlink).click()
cy.get(this.linktitle).type(this.title)
cy.get(this.linktitledescription).type(this.description)
cy.get(this.amounttab).type(this.amount)
cy.get(this.noexpirydate).click()
cy.get(this.createlink).click()
cy.get(this.successfulcreation).click()


}

createpaymentpage() {   
cy.wait(3000)
cy.xpath(this.paymentpagetab).click()
cy.wait(3000)
cy.xpath(this.createpaymentpagebtn).click()
cy.xpath(this.basicpagetab).click()
cy.get(this.linktitle).type(this.title)
cy.get(this.pagedescription).type(this.description)
cy.get(this.currencyfield).click()
const currency = 'NGN';
cy.get(`[data-value="${currency}"]`).click()
cy.get(this.amountbox).type(this.amount)
cy.get(this.nextbtn).click()
cy.get(this.noexpirybox).click()
cy.get(this.createpagebtn).click()
}

SplitPayments(){
cy.wait(3000)
cy.xpath(this.splitpayments).click()
cy.xpath(this.createsplitpayments).click()
cy.get(this.splitgroupname).type(this.groupname)
cy.xpath(this.addsubaccountinformation).click()
cy.get('[role="listbox"] [role="option"]').first().click({ force: true });
cy.get('input[name="sub_accounts.[0].split_value"]').type('20', { force: true });
cy.get(this.entervalue).type(this.value)
cy.get(this.creategroup).click()
}

createqrcode() {
cy.wait(2000)
cy.get(this.qrcode).click()
cy.get(this.createqr).click()
cy.xpath(this.dynamic).click()
cy.get(this.codetitle).type(this.title)
cy.get(this.codedescription).type(this.description)
cy.get(this.amountfield).type(this.amount)
cy.get(this.expirybox).click()
cy.get(this.createqrcodebtn).click()
}


















}



export   default paymentgateway















