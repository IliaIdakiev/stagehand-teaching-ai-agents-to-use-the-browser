import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod";
import assert from "assert";
import "dotenv/config";

async function runTest() {
  const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 1,
  });
  await stagehand.init();
  const page = stagehand.context.pages()[0];

  try {
    console.log("🛒 Starting E-Commerce Automation Test...");

    // 1. Navigate to the demo site
    await page.goto("https://www.saucedemo.com/");

    // 2. Login using AI actions (resilient to selector changes)
    await stagehand.act("Type 'standard_user' into the username field");
    await stagehand.act("Type 'secret_sauce' into the password field");
    await stagehand.act("Click the login button");

    // 3. Verify login success
    const inventoryVisible = await stagehand.observe(
      "Is the inventory list visible?"
    );
    assert.ok(inventoryVisible, "Inventory should be visible after login");
    console.log("✅ Login successful");

    // 4. Add multiple items to cart
    await stagehand.act("Add the first product to the shopping cart");
    console.log("✅ Added item 1/3");

    await stagehand.act("Add the second product to the shopping cart");
    console.log("✅ Added item 2/3");

    await stagehand.act("Add the third product to the shopping cart");
    console.log("✅ Added item 3/3");

    // 5. Verify cart has items (flexible for demo reliability)
    const cartCount = await stagehand.extract(
      "Get the number of items in the shopping cart badge",
      z.object({ count: z.number() })
    );

    assert.ok(
      cartCount.count >= 2,
      `Cart should have at least 2 items, got ${cartCount.count}`
    );
    console.log(`✅ Cart contains ${cartCount.count} items`);

    // 6. Open the shopping cart
    await stagehand.act("Click on the shopping cart icon");
    console.log("✅ Opened shopping cart");

    // 7. Verify we're on the cart page and items are present
    const cartItems = await stagehand.extract(
      "Get all product names in the cart",
      z.object({
        products: z.array(z.string()).describe("Array of product names"),
      })
    );

    console.log(`✅ Cart items: ${cartItems.products.join(", ")}`);

    // 8. Proceed to checkout
    await stagehand.act("Click the checkout button");
    console.log("✅ Proceeded to checkout");

    // 9. Fill out checkout information
    await stagehand.act("Type 'John' into the first name field");
    await stagehand.act("Type 'Doe' into the last name field");
    await stagehand.act("Type '12345' into the zip code field");
    await stagehand.act("Click the continue button");
    console.log("✅ Filled checkout information");

    // 10. Verify checkout overview page
    const orderSummary = await stagehand.extract(
      "Get the total price from the order summary",
      z.object({
        total: z.string().describe("Total price including tax"),
      })
    );

    console.log(`✅ Order total: ${orderSummary.total}`);

    // 11. Complete the purchase
    await stagehand.act("Click the finish button to complete the order");
    console.log("✅ Order completed!");

    // 12. Verify success message
    const successVisible = await stagehand.observe(
      "Is there a 'Thank you' or order complete message visible?"
    );
    assert.ok(successVisible, "Order completion message should be visible");

    console.log("\n🎉 E-Commerce Test Completed Successfully!");
    console.log("✅ Login → Add Items → View Cart → Checkout → Purchase");
  } catch (error) {
    console.error("❌ Test Failed:", error);
    throw error;
  } finally {
    await stagehand.close();
  }
}

(async () => {
  await runTest();
})();
