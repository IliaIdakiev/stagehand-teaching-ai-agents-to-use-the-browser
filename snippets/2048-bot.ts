import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod";

// Helper function to get the current game state
async function getGameState(stagehand: Stagehand) {
  const gameState = await stagehand.extract(
    `Extract the current game state:
      1. Score from the score counter
      2. All tile values in the 4x4 grid (empty spaces as 0)
      3. Highest tile value present`,
    z.object({
      score: z.number(),
      highestTile: z.number(),
      grid: z.array(z.array(z.number())),
    })
  );
  return gameState;
}

// Helper function to generate the instruction for the AI
function getInstruction(
  gameState: { score: number; highestTile: number; grid: number[][] },
  grid: Record<string, number[]>[]
) {
  return `Based on the current game state:
    - Score: ${gameState.score}
    - Highest tile: ${gameState.highestTile}
    - Grid: This is a 4x4 matrix ordered by row (top to bottom) and column (left to right).
      The rows are stacked vertically, and tiles can move vertically between rows or
      horizontally between columns:\n
      ${grid
        .map((row) => {
          const rowName = Object.keys(row)[0];
          return `${rowName}: ${row[rowName].join(", ")}`;
        })
        .join("\n")}
    What is the best move (up/down/left/right)? Consider:
    1. Keeping high value tiles in corners (bottom left, bottom right, top left, top right)
    2. Maintaining a clear path to merge tiles
    3. Avoiding moves that could block merges
    4. Only adjacent tiles of the same value can merge
    5. Making a move will move all tiles in that direction until they hit a tile of a different value or the edge of the board
    6. Tiles cannot move past the edge of the board
    7. Each move must move at least one tile
    `;
}

// Main play function
async function play(stagehand: Stagehand) {
  while (true) {
    // Add a small delay for UI updates
    await new Promise((resolve) => setTimeout(resolve, 300));

    const gameState = await getGameState(stagehand);

    // Transpose the grid for proper row/column orientation
    const transposedGrid = gameState.grid[0].map((_, colIndex) =>
      gameState.grid.map((row) => row[colIndex])
    );

    const grid = transposedGrid.map((row, rowIndex) => ({
      [`row${rowIndex + 1}`]: row,
    }));

    // Analyze board and decide next move
    const analysis = await stagehand.extract(
      getInstruction(gameState, grid),
      z.object({
        move: z.enum(["up", "down", "left", "right"]),
        confidence: z.number(),
        reasoning: z.string(),
      })
    );

    console.log(`Move: ${analysis.move} (Confidence: ${analysis.confidence})`);
    console.log(`Reasoning: ${analysis.reasoning}`);

    // Map move to keyboard key
    const keyMap = {
      up: { key: "ArrowUp", keyCode: 38, code: "ArrowUp" },
      down: { key: "ArrowDown", keyCode: 40, code: "ArrowDown" },
      left: { key: "ArrowLeft", keyCode: 37, code: "ArrowLeft" },
      right: { key: "ArrowRight", keyCode: 39, code: "ArrowRight" },
    }[analysis.move];

    // Simulate key press using JavaScript in the browser
    const page = stagehand.context.pages()[0];
    await page.evaluate((keyInfo) => {
      // Dispatch keydown event
      const keydownEvent = new KeyboardEvent("keydown", {
        key: keyInfo.key,
        code: keyInfo.code,
        keyCode: keyInfo.keyCode,
        which: keyInfo.keyCode,
        bubbles: true,
        cancelable: true,
      });
      document.dispatchEvent(keydownEvent);

      // Also dispatch keyup event for completeness
      const keyupEvent = new KeyboardEvent("keyup", {
        key: keyInfo.key,
        code: keyInfo.code,
        keyCode: keyInfo.keyCode,
        which: keyInfo.keyCode,
        bubbles: true,
        cancelable: true,
      });
      document.dispatchEvent(keyupEvent);
    }, keyMap);
  }
}

// Main example function
async function example() {
  const stagehand = new Stagehand({
    env: "LOCAL",
    verbose: 1,
    domSettleTimeout: 100,
  });

  try {
    await stagehand.init();
    const page = stagehand.context.pages()[0];
    await page.goto("https://iliaidakiev.github.io/NG_2048_workshop/");

    // Wait for game to get initialized
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Game loaded! Starting to play...");
    await play(stagehand);
  } catch (error) {
    console.error("Error:", error);

    const page = stagehand.context.pages()[0];
    const isGameOver = await page.evaluate(
      () => document.querySelector(".game-over") !== null
    );

    if (isGameOver) {
      console.log("Game Over!");
      return;
    }

    throw error;
  } finally {
    await stagehand.close();
  }
}

// Run the bot
(async () => {
  await example();
})();
