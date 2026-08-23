import { useEffect, useState } from "react";

const TypingText = () => {
    const text = "Hi, I'm Alish Laimayum";
    const [displayText, setDisplayText] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < text.length) {
            const timeout = setTimeout(() => {
                setDisplayText(text.slice(0, index + 1));
                setIndex(index + 1);
            }, 80);

            return () => clearTimeout(timeout);
        }
    }, [index, text]);

    return (
        <h1 className="typing-text">
            {displayText}
            <span className="typing-cursor">|</span>
        </h1>
    );
};

export default TypingText;