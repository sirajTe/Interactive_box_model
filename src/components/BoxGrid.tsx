import { useState, useEffect } from "react";
import { Box } from "./Box";

interface BoxGridProps {
  count: number;
  layoutType: "grid" | "c-shape";
}

export const BoxGrid = ({ count, layoutType }: BoxGridProps) => {
  const [boxes, setBoxes] = useState<{ id: number; isGreen: boolean }[]>([]);
  const [clickOrder, setClickOrder] = useState<number[]>([]);
  const [isReverting, setIsReverting] = useState(false);

  // Initialize boxes
  useEffect(() => {
    const newBoxes = Array.from({ length: count }, (_, i) => ({
      id: i,
      isGreen: false,
    }));
    setBoxes(newBoxes);
    setClickOrder([]);
    setIsReverting(false);
  }, [count]);

  // Check if all boxes are green and start reverting

  useEffect(() => {
    if (boxes.length > 0 && boxes.every((box) => box.isGreen) && !isReverting) {
      setIsReverting(true);
      const reversedOrder = [...clickOrder].reverse();

      reversedOrder.forEach((boxId, index) => {
        setTimeout(() => {
          setBoxes((prev) =>
            prev.map((box) =>
              box.id === boxId ? { ...box, isGreen: false } : box
            )
          );

          // Reset state after last box
          if (index === reversedOrder.length - 1) {
            setTimeout(() => {
              setIsReverting(false);
              setClickOrder([]);
            }, 100);
          }
        }, (index + 1) * 1000);
      });
    }
  }, [boxes, clickOrder, isReverting]);

  const handleBoxClick = (id: number) => {
    if (isReverting) return;

    const box = boxes.find((b) => b.id === id);
    if (box && !box.isGreen) {
      setBoxes((prev) =>
        prev.map((b) => (b.id === id ? { ...b, isGreen: true } : b))
      );
      setClickOrder((prev) => [...prev, id]);
    }
  };

  const getCShapeLayout = () => {
    // Calculate C-shape layout
    const topCount = Math.ceil(count / 3);
    const middleCount = Math.max(1, count - topCount * 2);
    const bottomCount = count - topCount - middleCount;

    const layout: (number | null)[][] = [];
    let currentIndex = 0;

    // Top row
    const topRow: (number | null)[] = [];
    for (let i = 0; i < topCount; i++) {
      topRow.push(currentIndex++);
    }
    layout.push(topRow);

    // Middle rows (left side only)
    for (let i = 0; i < middleCount; i++) {
      const middleRow: (number | null)[] = [currentIndex++];
      for (let j = 1; j < topCount; j++) {
        middleRow.push(null);
      }
      layout.push(middleRow);
    }

    // Bottom row
    const bottomRow: (number | null)[] = [];
    for (let i = 0; i < topCount; i++) {
      if (currentIndex < count) {
        bottomRow.push(currentIndex++);
      }
    }
    layout.push(bottomRow);

    return layout;
  };

  if (layoutType === "c-shape") {
    const layout = getCShapeLayout();
    return (
      <div className="flex flex-col items-center gap-1.5">
        {layout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.map((boxId, colIndex) => (
              <div key={colIndex} className="w-14 h-14">
                {boxId !== null && (
                  <Box
                    isGreen={boxes[boxId]?.isGreen || false}
                    onClick={() => handleBoxClick(boxId)}
                    disabled={isReverting}
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  // Standard grid layout
  const columns = Math.ceil(Math.sqrt(count));
  return (
    <div
      className="grid gap-1.5 mx-auto"
      style={{
        gridTemplateColumns: `repeat(${columns}, 3.5rem)`,
      }}
    >
      {boxes.map((box) => (
        <Box
          key={box.id}
          isGreen={box.isGreen}
          onClick={() => handleBoxClick(box.id)}
          disabled={isReverting}
        />
      ))}
    </div>
  );
};
