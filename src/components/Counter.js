import React, { useState } from 'react';

const Counter  = () =>  {
    const [count, setCount] = useState(0);
    
    const handleInc = () => {
        setCount(count + 1);
    };

    const handleDec = () => {
        setCount(count - 1);
    };

    return (
        <div>
            <button onClick={handleDec}>Decrement</button>
            <button onClick={handleInc}>Increment</button>
            <p>Count: {count}</p>
        </div>
    );
};

export default Counter;
