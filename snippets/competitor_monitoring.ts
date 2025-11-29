import { Stagehand } from "@browserbasehq/stagehand";
import "dotenv/config";

// Autonomous Agent for Real-World Competitor Price Monitoring
async function runCompetitorMonitoring() {
  const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 1,
  });
  await stagehand.init();

  try {
    console.log("🤖 Starting Autonomous Competitor Price Intelligence Agent...\n");
    console.log("=" .repeat(70));
    console.log("  AUTONOMOUS COMPETITIVE INTELLIGENCE SYSTEM");
    console.log("=" .repeat(70));
    console.log("\n🎯 Mission: Compare iPhone 15 Pro pricing across major retailers\n");

    // Create an autonomous agent with competitive intelligence expertise
    const agent = stagehand.agent({
      systemPrompt: `You are an expert competitive intelligence analyst specializing in e-commerce price monitoring.
        
        Your capabilities:
        - Navigate complex retail websites autonomously
        - Handle popups, country selections, and cookie banners automatically
        - Search for specific products efficiently
        - Extract accurate pricing and availability data
        - Compare competitor prices objectively
        - Generate actionable business insights
        
        Important instructions:
        - If you encounter country/region selection popups, always select "United States"
        - Dismiss any cookie consent banners or promotional popups
        - When searching, use clear product names like "iPhone 15 Pro"
        - Extract the current price, not historical or promotional prices
        - Note if the product is in stock or out of stock`,
    });

    console.log("🚀 Agent is launching autonomous workflow...\n");
    console.log("📊 Step 1: Monitoring Walmart...\n");
    
    // Autonomous execution - agent figures out all the steps!
    const result = await agent.execute({
      instruction: `
        Task 1: Go to Walmart.com and search for "iPhone 15 Pro 128GB". 
        Handle any popups or location requests by selecting United States. 
        After the search results load, scroll down to view multiple products.
        Find the best in-stock iPhone 15 Pro 128GB option (non-financing, direct purchase, new not refurbished).
        Extract its name, price, and stock status.
        
        Task 2: Then go to Amazon.com and search for "iPhone 15 Pro 128GB".
        Handle any popups. After search results load, scroll down to view options.
        Find the best in-stock iPhone 15 Pro 128GB (new, not renewed/refurbished, direct purchase). 
        Extract its name, price, and stock status.
        
        Task 3: Compare the prices from both retailers. Calculate the price difference.
        Determine which retailer offers the better deal. 
        
        Provide a summary with:
        - Walmart: Product name, price, availability
        - Amazon: Product name, price, availability  
        - Price comparison: Which is cheaper and by how much (in USD)
        - Recommendation: Best place to buy based on price and availability
      `,
      maxSteps: 30, // Allow enough steps for multi-site navigation
      highlightCursor: true, // Show visual cursor for demo visibility
    });

    // Display autonomous agent results with clear formatting
    console.log("\n" + "=".repeat(70));
    console.log("  AUTONOMOUS AGENT INTELLIGENCE REPORT");
    console.log("=".repeat(70));
    console.log("\n📊 COMPETITIVE ANALYSIS:\n");
    
    // Parse and display the agent's findings clearly
    if (result.message) {
      console.log(result.message);
    }
    
    console.log("\n" + "=".repeat(70));
    console.log("📈 AGENT WORKFLOW SUMMARY");
    console.log("=".repeat(70));
    console.log(`\n  • Total Actions Taken: ${result.actions?.length || 0}`);
    console.log(`  • Success: ${result.success ? '✅ Yes' : '⚠️  Partial'}`);
    console.log(`  • Sites Monitored: Walmart, Amazon`);
    console.log(`  • Products Compared: iPhone 15 Pro 128GB`);
    console.log(`\n  💰 Token Usage: ${result.usage?.input_tokens || 0} input, ${result.usage?.output_tokens || 0} output`);
    console.log(`  ⏱️  Total Time: ${((result.usage?.inference_time_ms || 0) / 1000).toFixed(1)}s`);
    
    console.log("\n" + "=" .repeat(70));
    console.log("✅  Autonomous Intelligence Gathering Complete");
    console.log("=" .repeat(70));
    console.log("\n💡 Agent Capabilities Demonstrated:");
    console.log("  🤖 Autonomous multi-site navigation (Walmart → Amazon)");
    console.log("  🤖 Automatic popup and dialog handling");
    console.log("  🤖 Intelligent product search and selection");
    console.log("  🤖 Accurate price data extraction");
    console.log("  🤖 Comparative analysis and recommendations");
    console.log("  🤖 Zero manual selectors or hardcoded logic\n");
    
    console.log("🎯 Business Value:");
    console.log("  • Automated price monitoring across competitors");
    console.log("  • Real-time pricing intelligence");
    console.log("  • Data-driven purchasing recommendations");
    console.log("  • Scales to any number of retailers or products\n");

  } catch (error) {
    console.error("❌ Agent monitoring failed:", error);
    console.log("\n💡 Note: Real e-commerce sites may have anti-bot measures.");
    console.log("   For production, consider using:");
    console.log("   - Browserbase Cloud for better stealth");
    console.log("   - Residential proxies");
    console.log("   - API integrations when available\n");
    throw error;
  } finally {
    await stagehand.close();
  }
}

(async () => {
  await runCompetitorMonitoring();
})();
