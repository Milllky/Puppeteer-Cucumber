const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const { Given, When, Then, Before, After, BeforeStep } = require("cucumber");
const { clickElement, getText } = require("../../lib/commands.js");

Before(async function () {
  const browser = await puppeteer.launch({ headless: false, slowMo: 50 });
  const page = await browser.newPage();
  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("User goes to cinema page {string}", async function (string){
    return await this.page.goto(string), { timeout: 20000 };
});

Given("clicks data {string}", async function (string) {
   return await clickElement(this.page, string);
});

Given("clicks movie {string}", async function (string){
    return await clickElement(this.page, string);
});


Given("user chooses ordinary ticket {string}", async function (string) {
  return await clickElement(this.page, string);
}, 10000);

When("user books ticket by {string}", async function (string) {
  return await clickElement(this.page, string );
}, 10000);

Then("user sees ordinary ticket book confirmation {string}", async function (string) {
  const actual = await getText(this.page, ".ticket__details.ticket__chairs");
  const expected = await string;
  expect(actual).contains(expected);
}, 10000);

Given("user chooses VIP ticket {string}", async function (string) {
  return await clickElement(this.page, string);
}, 10000);

When("user books ticket by {string}", async function (string) {
  return await clickElement(this.page, string );
}, 10000);

Then("user sees VIP ticket book confirmation {string}", async function (string) {
  const actual = await getText(this.page, ".ticket__details.ticket__chairs");
  const expected = await string;
  expect(actual).contains(expected);
}, 10000);

When("user books allredy booked ticket {string}", async function (string){
    return await clickElement(this.page, string);
});
Then("system throws error {string}", async function (string){
        const expected = Error(string);
        expect(expected)
});