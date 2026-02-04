import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CourseCard } from "../CourseCard";
import { Platform3D } from "../Platform3D";
import { Home, Brain, Lightbulb, Rocket, Sparkles, Zap } from "lucide-react";

interface CardData {
  id: string;
  title: string;
  illustrationIcon?: React.ReactNode;
  items: {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    className?: string;
  }[];
  cardClassName?: string;
}

interface CardProps {
  data: CardData;
  index: number;
  totalCards: number;
  isExpanded: boolean;
  onStart: () => void;
  onClick: () => void;
}

const Card = ({ data, index, totalCards, isExpanded, onStart, onClick }: CardProps) => {
  // IMPORTANT: visualIndex logic
  // index 0 = back, index totalCards-1 = front
  
  // STACKED STATE (isExpanded = false)
  // We want the FRONT card (index totalCards-1) to be at the front visually (highest Z).
  // We want stacking effect: each subsequent card slightly lower, rotated, and scaled down.
  // Visual Index 0 (Back): Y += large, Scale -= large
  // Visual Index N (Front): Y = 0, Scale = 1
  
  const reverseIndex = totalCards - 1 - index; // 0 for front, N for back

  const defaultX = 0; // All centered horizontally
  const defaultY = reverseIndex * 10; // Back cards move down
  const defaultRotate = reverseIndex * -2; // Back cards rotate slightly
  const defaultScale = 1 - (reverseIndex * 0.05); // Back cards smaller

  // EXPANDED STATE (isExpanded = true)
  // Calculate the total width of expanded cards and center offset
  const cardWidth = 420; // Width of CourseCard
  const cardOverlap = 300; // Amount of overlap between cards
  const totalExpandedWidth =
    cardWidth + (totalCards - 1) * (cardWidth - cardOverlap); // Total width including overlap
  const expandedCenterOffset = totalExpandedWidth / 2;

  // Fanned out position - centered spread with overlap
  // We want the visual order (index) to determine left-to-right position
  const spreadX =
    index * (cardWidth - cardOverlap) - expandedCenterOffset + cardWidth / 2;
  const spreadY = 0;
  const spreadRotate = (index - (totalCards - 1) / 2) * 5; // Rotate based on center
  const spreadScale = 1;

  // Handle start button click specifically
  const handleStartClick = (e?: React.MouseEvent) => {
    e?.stopPropagation(); // Prevent card selection
    onStart();
  };

  return (
    <motion.div
      onClick={onClick}
      animate={{
        x: isExpanded ? spreadX : defaultX,
        y: isExpanded ? spreadY : defaultY,
        rotate: isExpanded ? spreadRotate : defaultRotate,
        scale: isExpanded ? spreadScale : defaultScale,
        zIndex: index, // Higher index = higher z-index (front)
      }}
      className={cn(
        "absolute", 
        "flex items-center justify-center",
        "transition-all duration-500 ease-out",
        "transform-gpu cursor-pointer" 
      )}
      initial={{
        x: defaultX,
        y: defaultY,
        rotate: defaultRotate,
        scale: defaultScale,
      }}
      style={{
        width: 420, 
        height: "100%", 
        transformStyle: "preserve-3d",
        perspective: "2000px",
        left: "50%",
        marginLeft: -210, 
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 30,
        mass: 0.8,
        restDelta: 0.001,
        restSpeed: 0.001,
      }}
    >
      <CourseCard 
        title={data.title}
        items={data.items}
        onStart={handleStartClick}
        illustrationIcon={data.illustrationIcon}
        className={cn("w-full max-w-[420px]", data.cardClassName)}
      />
    </motion.div>
  );
};

interface CardStackProps {
  className?: string;
  onStart: () => void;
}

export default function CardStack({ className, onStart }: CardStackProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // State to track the order of cards (indices into the 'cards' array)
  // [0, 1, 2] means card 0 is back, card 2 is front
  const [cardOrder, setCardOrder] = useState<number[]>([0, 1, 2]);

  // Mock data for the stack
  const cards: CardData[] = [
    {
      id: "logic-1",
      title: "Logic",
      illustrationIcon: <Rocket className="w-full h-full text-blue-400/80 drop-shadow-2xl opacity-90" strokeWidth={1} />,
      items: [
        {
          icon: <Platform3D size={60} selected={true} icon={<Home className="w-5 h-5 text-orange-400" />} />,
          label: "Order Logic",
          active: true
        },
        {
          icon: <Platform3D size={60} selected={false} locked={true}  />,
          label: "Neighbors",
          active: false,
          className: "ml-8"
        }
      ],
      cardClassName: "bg-blue-500/90 hover:bg-blue-500" 
    },
    {
      id: "logic-2",
      title: "Reasoning",
      illustrationIcon: <Sparkles className="w-full h-full text-yellow-400/80 drop-shadow-2xl opacity-90" strokeWidth={1} />,
      items: [
        {
          icon: <Platform3D size={60} selected={false} icon={<Lightbulb className="w-5 h-5 text-yellow-400" />} />,
          label: "Deduction",
          active: true
        },
        {
          icon: <Platform3D size={60} selected={false} locked={true} />,
          label: "Patterns",
          active: false,
          className: "ml-8"
        }
      ],
      cardClassName: "bg-amber-500/90 hover:bg-amber-500"
    },
    {
      id: "logic-3",
      title: "Critical Thinking",
      illustrationIcon: <Zap className="w-full h-full text-purple-400/80 drop-shadow-2xl opacity-90" strokeWidth={1} />,
      items: [
        {
          icon: <Platform3D size={60} selected={false} icon={<Brain className="w-5 h-5 text-purple-400" />} />,
          label: "Analysis",
          active: true
        },
        {
          icon: <Platform3D size={60} selected={false} locked={true} />,
          label: "Evaluation",
          active: false,
          className: "ml-8"
        }
      ],
      cardClassName: "bg-purple-500/90 hover:bg-purple-500"
    }
  ];

  const handleCardClick = (clickedOriginalIndex: number) => {
    // Always allow card swap on click, even if not fully expanded
    setCardOrder(prevOrder => {
      // Find where the card is currently
      const currentVisualIndex = prevOrder.indexOf(clickedOriginalIndex);
      
      // If it's already at the front (end of array), do nothing
      if (currentVisualIndex === prevOrder.length - 1) return prevOrder;

      // Create new order: keep others relative, move clicked to front (end of array)
      const newOrder = prevOrder.filter(idx => idx !== clickedOriginalIndex);
      newOrder.push(clickedOriginalIndex); // Add to end (front)
      return newOrder;
    });
  };

  return (
    <div
      className={cn(
        "relative mx-auto",
        "min-h-[500px] w-full max-w-[90vw]", 
        "md:max-w-[1200px]",
        "flex items-center justify-center",
        className
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* 
        We map based on the *original* cards array to keep keys stable, 
        but we calculate visual props based on their position in cardOrder.
      */}
      {cards.map((card, originalIndex) => {
        // Find where this card currently sits in the visual stack (0=back, length-1=front)
        // We actually want the inverse for some calculations if we want index 0 to be left/back in fan
        // But for fan out, usually left-to-right matches array order.
        
        // Let's say cardOrder = [1, 0, 2] -> Card 1 is at pos 0 (left/back), Card 0 is pos 1, Card 2 is pos 2 (front)
        const visualIndex = cardOrder.indexOf(originalIndex);

        return (
          <Card
            key={card.id}
            index={visualIndex} // Pass current visual position
            totalCards={cards.length}
            isExpanded={isExpanded}
            data={card}
            onStart={onStart}
            onClick={() => handleCardClick(originalIndex)}
          />
        );
      })}
    </div>
  );
}
