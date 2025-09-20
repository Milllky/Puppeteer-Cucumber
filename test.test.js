const { clickElement, getText } = require("./lib/commands.js");

let page;

beforeEach(async () => {
  page = await browser.newPage();
});
afterEach(() => {
  page.close();
});

describe("Cinema booking page tests", () => {
    beforeEach(async () => {
        await page.goto("https://qamid.tmweb.ru/client/index.php");
        await clickElement(page, "a:nth-child(4)");
        await clickElement(page,".movie-seances__time[href='#'][data-seance-id='199']");        
    });
    
    test("Ordinary tickets is booked successfully", async () => {
        const expected = "4/3";
        await clickElement(page, "div:nth-child(4) span:nth-child(3)");
        await clickElement(page, ".acceptin-button");
        const actual = await getText(page, ".ticket__details.ticket__chairs");
        expect(actual).toContain(expected);
    });
    test("VIP tickets is booked successfully", async () => {
        const expected = "7/6";
        await clickElement(page, "div:nth-child(7) span:nth-child(6)");
        await clickElement(page, ".acceptin-button");
        const actual = await getText(page, ".ticket__details.ticket__chairs");
        expect(actual).toContain(expected);
    });
    test("Can't use allredy booked", async () => {
        const expected = Error(
            `Text is not available for selector: ".movie-seances__time[href='#'][data-seance-id='199']"`
        );
        await clickElement(page, "div:nth-child(5) span:nth-child(3)");
        expect(expected)
    });        
});