import React, { useState, useEffect } from 'react';

const TextInput = () => {
    const [txtInput, setTxtInput] = useState('');
    const [isSubmitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setTxtInput(e.target.value);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    useEffect(() => {
        setSubmitted(false);
    }, []);

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Enter text:
                <input
                    type="text"
                    value={txtInput}
                    onChange={handleChange}
                />
            </label>
            <button type="submit">Submit</button>
            <p>Entered text: {isSubmitted ? txtInput : ""}</p>
        </form>
    );
}

export default TextInput;