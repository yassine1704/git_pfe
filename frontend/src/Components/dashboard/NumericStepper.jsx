import React from 'react';
import addIcon from '../../assets/icons/addContent.png';
import minIcon from '../../assets/icons/minContent.png';

const NumericStepper = ({
    value,
    onChange,
    placeholder = "0",
    step = 100,
    min = 0,
    variant = "blue" // "blue" or "gold"
}) => {
    const handleIncrement = (e) => {
        e.stopPropagation();
        onChange(Number(value || 0) + step);
    };

    const handleDecrement = (e) => {
        e.stopPropagation();
        const newValue = Number(value || 0) - step;
        onChange(Math.max(min, newValue));
    };

    const handleInputChange = (e) => {
        const val = e.target.value.replace(/[^0-9]/g, '');
        onChange(val === '' ? '' : Number(val));
    };

    const isGold = variant === "gold";
    const isWhite = variant === "white";
    const strokeColor = isGold ? "#C2B65E" : (isWhite ? "#F9FAFB" : "#4494C9");
    const activeColor = isGold ? "#9B924B" : (isWhite ? "#FFFFFF" : "#167ABC");
    const textColor = isWhite ? "text-white" : (value === '' ? 'text-zinc-300' : 'text-zinc-900');

    return (
        <div className="flex items-center w-full h-full">
            <input
                type="text"
                value={value}
                onChange={handleInputChange}
                onClick={(e) => e.stopPropagation()}
                placeholder={placeholder}
                className={`flex-1 min-w-0 bg-transparent border-none outline-none text-base font-normal font-['Inter'] leading-8 ${textColor} text-left pl-4`}
            />
            <div className="flex items-center gap-[-6px] shrink-0 pr-2">
                <button
                    onClick={handleDecrement}
                    className="flex items-center justify-center p-0 border-0 bg-transparent cursor-pointer hover:opacity-80 transition-all active:scale-95"
                >
                    <div className="relative p-1 rounded-xl">
                        <img
                            src={minIcon}
                            alt="Minus"
                            className="w-5 h-5 object-contain"
                            style={isGold ? { filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' } : {}}
                        />
                    </div>
                </button>
                <button
                    onClick={handleIncrement}
                    className="flex items-center justify-center p-0 border-0 bg-transparent cursor-pointer hover:opacity-80 transition-all active:scale-95"
                >
                    <div className="relative p-1 rounded-xl">
                        <img
                            src={addIcon}
                            alt="Plus"
                            className="w-5 h-5 rotate-180 object-contain"
                            style={isGold ? { filter: 'brightness(0) saturate(100%) invert(39%) sepia(21%) saturate(1011%) hue-rotate(27deg) brightness(94%) contrast(91%)' } : {}}
                        />
                    </div>
                </button>
            </div>
        </div>
    );
};

export default NumericStepper;
