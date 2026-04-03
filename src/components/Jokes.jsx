import { useEffect, useState } from "react";

export const Jokes = () => {
    const [joke, setJoke] = useState("");
    
    useEffect(() => {
        const fetchApi = async () => {
            const result = await fetch("https://api.chucknorris.io/jokes/random");
            const response = await result.json();
            setJoke(response.value);
        }
        fetchApi();
    }, []);

    return (
        <section>
            <h1>Chucknorris Jokes</h1>
            <span>Here you can find some jokes about Chuck Norris</span>
            <div className="container">
                <span className="joke">
                    {joke}
                </span>
            </div>

        </section>
    )
}
