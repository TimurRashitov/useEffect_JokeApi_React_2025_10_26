import { useEffect, useState, type JSX } from "react"
import styles from "./JokeApi.module.css"

/* - Воспользоваться любой сторонней Api из списка https://pxstudio.pw/blog/15-besplatnyh-api-dlya-napisaniya-testovyh-prilozhenij
 - Получить объект или массив с данными(в общем, то, что возвращает ваша Api) при помощи fetch в хуке useEffect.
 - Хук должен срабатывать только при mount компонента.
 - Полученные данные используйте в разметке (после return). */

export default function JokeApi():JSX.Element {
    const [jokeStr1, setJokeStr1] = useState<string>("");
    const [jokeStr2, setJokeStr2] = useState<string>("");

    
    async function getJoke():Promise<void>{
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const obj = await response.json();
        const {setup, punchline} = obj;
        setJokeStr1(setup);
        setJokeStr2(punchline);
    }

    useEffect(()=>{getJoke()},[]);

    return (
        <div className={styles.container}>
            <h1>Joke: </h1>
            <p className={styles.textP}>{jokeStr1}</p>
            <p className={styles.textP}>{jokeStr2}</p>
            <button type="button" className={styles.btn} onClick={getJoke}>Next Joke</button>
        </div>
    )
}