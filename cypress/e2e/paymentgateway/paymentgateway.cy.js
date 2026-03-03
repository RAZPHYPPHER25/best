import login from "../pageobject/login"
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import paymentgateway from "../pageobject/paymentgateway";
 

const gateway = new paymentgateway



When("i create paymentlink", () => {
    gateway.CreatePaymentLink();

});


   When("i create paymentpage", () => {
     gateway.createpaymentpage();
});

 
When("i create splitpayments", () => {
     gateway.SplitPayments();  
});

When("i create qrcode", () => {
     gateway.createqrcode();  
});








