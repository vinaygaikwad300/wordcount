import { useState } from "react"

export const WordCounter = () => {
    const [inputVal, setInputVal] = useState("");
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);

    const handleInput = (e) => {
        setInputVal(e.target.value);
        setCharCount(e.target.value.replace(/\s/g, "").length);
        setWordCount(e.target.value.trim().split(/\s+/).filter(word => word !== "").length);
    }

    const handleClear = () => {
        setInputVal("");
        setCharCount(0);
        setWordCount(0);
    }

    return (
        <>
            <section>
                <h1>WordCounter</h1>
                <p>Free online character and word count tool</p>
                <input className="sentence" value={inputVal} onChange={handleInput} />
            </section>
            <section>
                <button className="clearButton" onClick={handleClear}>Clear</button>
                <div className="countDiv">
                    <span className="spanLeft">Character : {charCount}</span>
                    <span className="spanRight">Word : {wordCount}</span>
                </div>
            </section>
        </>
    )
}
