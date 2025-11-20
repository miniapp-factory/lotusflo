"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { title, url } from "@/lib/metadata";

const fruits = ["Apple", "Banana", "Cherry", "Lemon"];

function getRandomFruit() {
  return fruits[Math.floor(Math.random() * fruits.length)];
}

export default function SlotMachine() {
  const [grid, setGrid] = useState<string[][]>(
    Array.from({ length: 3 }, () => Array.from({ length: 3 }, getRandomFruit))
  );
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (spinning) {
      interval = setInterval(() => {
        setGrid(prev =>
          prev.map(row => [getRandomFruit(), ...row.slice(0, 2)])
        );
      }, 200);
      const timeout = setTimeout(() => {
        setSpinning(false);
        if (interval) clearInterval(interval);
      }, 2000);
      return () => {
        clearTimeout(timeout);
        if (interval) clearInterval(interval);
      };
    }
  }, [spinning]);

  const win =
    !spinning &&
    (
      // rows
      (grid[0][0] === grid[0][1] && grid[0][1] === grid[0][2]) ||
      (grid[1][0] === grid[1][1] && grid[1][1] === grid[1][2]) ||
      (grid[2][0] === grid[2][1] && grid[2][1] === grid[2][2]) ||
      // columns
      (grid[0][0] === grid[1][0] && grid[1][0] === grid[2][0]) ||
      (grid[0][1] === grid[1][1] && grid[1][1] === grid[2][1]) ||
      (grid[0][2] === grid[1][2] && grid[1][2] === grid[2][2])
    );

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-3 gap-2">
        {grid.flat().map((fruit, idx) => (
          <div key={idx} className="flex items-center justify-center w-16 h-16 border rounded">
            <img src={`/${fruit.toLowerCase()}.png`} alt={fruit} width={64} height={64} />
          </div>
        ))}
      </div>
      <Button onClick={() => setSpinning(true)} disabled={spinning}>
        Spin
      </Button>
      {win && (
        <div className="flex flex-col items-center gap-2">
          <p className="text-xl font-bold">Congratulations! You won!</p>
          <Share text={`${title} ${url}`} />
        </div>
      )}
    </div>
  );
}
