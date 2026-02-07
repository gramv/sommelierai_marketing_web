import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface SpinningWheelProps {
  isWinner: boolean;
  onComplete: () => void;
}

export default function SpinningWheel({ isWinner, onComplete }: SpinningWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [hasSpun, setHasSpun] = useState(false);

  // Wheel segments (2 segments: WIN and Better Luck Next Time)
  const segments = [
    { label: "Better Luck\nNext Time", color: "#9333ea", isWin: false },
    { label: "WIN $200!", color: "#10b981", isWin: true },
  ];

  const handleSpin = () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    setHasSpun(true);

    // Calculate target rotation
    // Each segment is 180 degrees (360/2)
    const segmentAngle = 360 / segments.length;
    
    // Find the WIN segment index (index 1)
    const winSegmentIndex = 1;
    const loseSegmentIndex = 0;
    
    // Determine target segment based on isWinner prop
    const targetSegmentIndex = isWinner ? winSegmentIndex : loseSegmentIndex;
    
    // Calculate the angle to land on the target segment
    // We want the pointer (at top) to land in the middle of the target segment
    // The wheel spins clockwise, so we need to calculate backwards
    const targetAngle = 360 - (targetSegmentIndex * segmentAngle + segmentAngle / 2);
    
    // Add multiple full rotations for effect (5-7 full spins)
    const fullRotations = 5 + Math.floor(Math.random() * 3);
    const finalRotation = fullRotations * 360 + targetAngle;

    setRotation(finalRotation);

    // Complete after animation finishes
    setTimeout(() => {
      setIsSpinning(false);
      setTimeout(onComplete, 1000);
    }, 5000);
  };

  // Removed auto-spin - user must click button to spin

  return (
    <div className="flex flex-col items-center justify-center space-y-8 py-8">
      {/* Wheel Container */}
      <div className="relative w-80 h-80 md:w-96 md:h-96">
        {/* Pointer/Arrow at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
          <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-foreground drop-shadow-lg"></div>
        </div>

        {/* Wheel */}
        <div
          className="relative w-full h-full rounded-full shadow-2xl"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? "transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {/* Draw segments */}
          <svg viewBox="0 0 100 100" className="w-full h-full rounded-full">
            {segments.map((segment, index) => {
              const segmentAngle = 360 / segments.length;
              const angle = segmentAngle * index;
              const nextAngle = segmentAngle * (index + 1);
              
              // Convert to radians
              const startAngle = (angle - 90) * (Math.PI / 180);
              const endAngle = (nextAngle - 90) * (Math.PI / 180);
              
              // Calculate path
              const x1 = 50 + 50 * Math.cos(startAngle);
              const y1 = 50 + 50 * Math.sin(startAngle);
              const x2 = 50 + 50 * Math.cos(endAngle);
              const y2 = 50 + 50 * Math.sin(endAngle);
              
              const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
              
              return (
                <g key={index}>
                  <path
                    d={pathData}
                    fill={segment.color}
                    stroke="white"
                    strokeWidth="0.5"
                  />
                  {/* Text */}
                  {/* Split label by newline for multi-line text */}
                  {segment.label.split('\n').map((line, lineIndex, lines) => {
                    const lineOffset = (lineIndex - (lines.length - 1) / 2) * 4;
                    return (
                      <text
                        key={lineIndex}
                        x="50"
                        y="50"
                        fill="white"
                        fontSize={segment.isWin ? "6" : "4"}
                        fontWeight={segment.isWin ? "bold" : "600"}
                        textAnchor="middle"
                        transform={`rotate(${angle + segmentAngle / 2} 50 50) translate(0 ${-25 + lineOffset})`}
                      >
                        {line}
                      </text>
                    );
                  })}
                </g>
              );
            })}
          </svg>

          {/* Center circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-background border-4 border-white shadow-lg flex items-center justify-center">
            <span className="text-2xl">🎰</span>
          </div>
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center">
        {isSpinning ? (
          <p className="text-xl font-bold text-primary animate-pulse">
            Spinning...
          </p>
        ) : hasSpun ? (
          <p className="text-lg text-muted-foreground">
            {isWinner ? "🎉 You Won!" : "Thanks for playing!"}
          </p>
        ) : (
          <Button size="lg" onClick={handleSpin} disabled={isSpinning || hasSpun}>
            Spin the Wheel!
          </Button>
        )}
      </div>
    </div>
  );
}
