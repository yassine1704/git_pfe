import React, { useState } from 'react';

function Calculator() {
    const [display, setDisplay] = useState('0');
    const [equation, setEquation] = useState('');

    const handleNumber = (num) => {
        if (display === '0') {
            setDisplay(num);
        } else {
            setDisplay(display + num);
        }
    };

    const handleOperator = (op) => {
        setEquation(display + ' ' + op + ' ');
        setDisplay('0');
    };

    const calculate = () => {
        try {
            const fullEquation = equation + display;
            // Basic evaluation (using Function constructor for safety over eval)
            const result = new Function('return ' + fullEquation.replace('x', '*').replace(',', '.'))();
            setEquation(fullEquation + ' =');
            setDisplay(result.toString());
        } catch (error) {
            setDisplay('Error');
        }
    };

    const clear = () => {
        setDisplay('0');
        setEquation('');
    };

    const buttons = [
        { label: 'CE', type: 'special', action: clear },
        { label: 'C', type: 'special', action: clear },
        { label: '%', type: 'special', action: () => setDisplay((parseFloat(display) / 100).toString()) },
        { label: '÷', type: 'operator', action: () => handleOperator('/') },
        { label: '7', type: 'number', action: () => handleNumber('7') },
        { label: '8', type: 'number', action: () => handleNumber('8') },
        { label: '9', type: 'number', action: () => handleNumber('9') },
        { label: 'x', type: 'operator', action: () => handleOperator('*') },
        { label: '4', type: 'number', action: () => handleNumber('4') },
        { label: '5', type: 'number', action: () => handleNumber('5') },
        { label: '6', type: 'number', action: () => handleNumber('6') },
        { label: '-', type: 'operator', action: () => handleOperator('-') },
        { label: '1', type: 'number', action: () => handleNumber('1') },
        { label: '2', type: 'number', action: () => handleNumber('2') },
        { label: '3', type: 'number', action: () => handleNumber('3') },
        { label: '+', type: 'operator', action: () => handleOperator('+') },
        { label: '±', type: 'number', action: () => setDisplay((parseFloat(display) * -1).toString()) },
        { label: '0', type: 'number', action: () => handleNumber('0') },
        { label: ',', type: 'number', action: () => handleNumber('.') },
        { label: '=', type: 'equals', action: calculate },
    ];

    return (
        <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-[320px] p-6 relative">
                {/* Close Button */}
                <button className="absolute top-4 right-4 text-pink-500 hover:text-pink-700">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                {/* Display */}
                <div className="mb-8 text-right pr-2">
                    <div className="text-gray-300 text-sm h-6 mb-1">{equation || ' '}</div>
                    <div className="text-gray-800 text-5xl font-semibold overflow-hidden whitespace-nowrap">
                        {display}
                    </div>
                </div>

                {/* Buttons Grid */}
                <div className="grid grid-cols-4 gap-3">
                    {buttons.map((btn, idx) => (
                        <button
                            key={idx}
                            onClick={btn.action}
                            className={`
                                aspect-square rounded-full flex items-center justify-center text-xl font-medium transition-all shadow-md active:scale-95
                                ${btn.type === 'number' ? 'bg-white text-gray-800 hover:bg-gray-50' : ''}
                                ${btn.type === 'operator' || btn.type === 'equals' ? 'bg-[#1E5C8F] text-white hover:bg-[#154670]' : ''}
                                ${btn.type === 'special' ? 'bg-white text-[#9B924B] hover:bg-gray-50' : ''}
                            `}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Calculator;
