import {test, expect } from "@playwright/test";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

test.describe("Plagiarism Check Checkout Process", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`${process.env.APP_TEST_URL}/services/cek-plagiasi/order`);
  });

  test("Complete checkout process with file upload and quote exclusion", async ({ page }) => {
    const filePath = path.resolve(__dirname, "../fixtures/PAPER.pdf");
    await page.setInputFiles("input[type='file']", filePath);

    await expect(page.locator("img[alt='img-doc/pdf']")).toBeVisible();
    
    await page.click("label[for='quotes']");
    await page.fill("input[name='phone']", "08123456789");

    await page.click("#swalButton");
    await expect(page).toHaveURL("https://kawalu.id/detail-order?service=turnitin");
    await expect(page.locator("img[alt='QRIS']")).toBeVisible();
  });
});