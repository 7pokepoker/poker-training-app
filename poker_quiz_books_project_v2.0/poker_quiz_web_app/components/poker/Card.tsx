import React from 'react';
import { clsx } from 'clsx';

type Suit = 's' | 'h' | 'd' | 'c';
type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'T' | 'J' | 'Q' | 'K';

interface CardProps {
    suit: Suit;
    rank: Rank;
    className?: string;
}

const suitSymbols: Record<Suit, string> = {
    s: '♠',
    h: '♥',
    d: '♦',
    c: '♣',
};

const suitColors: Record<Suit, string> = {
    s: 'text-gray-200',
    h: 'text-poker-red',
    d: 'text-poker-blue', // Using blue for diamonds for better visibility/modern look, or stick to red
    c: 'text-poker-green',
};

// Override for standard colors if preferred
const standardSuitColors: Record<Suit, string> = {
    s: 'text-black dark:text-gray-200',
    h: 'text-red-500',
    d: 'text-blue-500', // Four-color deck style
    c: 'text-green-500',
};


export const Card: React.FC<CardProps> = ({ suit, rank, className }) => {
    return (
        <div className={clsx(
            "relative w-14 h-20 bg-white rounded-lg shadow-md border-2 border-gray-300 flex flex-col items-center justify-center select-none transform hover:-translate-y-1 transition-transform duration-200",
            className
        )}>
            <div className={clsx("absolute top-1 left-1 text-sm font-bold leading-none", standardSuitColors[suit])}>
                {rank}
            </div>
            <div className={clsx("text-3xl", standardSuitColors[suit])}>
                {suitSymbols[suit]}
            </div>
            <div className={clsx("absolute bottom-1 right-1 text-sm font-bold leading-none rotate-180", standardSuitColors[suit])}>
                {rank}
            </div>
        </div>
    );
};
