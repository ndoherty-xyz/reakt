import Reakt, { useEffect, useState } from "../reakt"

function CounterValue({ val }: { val: number }) {
    return <h1>{val}</h1>
}

function Counter() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("count is now", count)
        return () => console.log("cleaning up", count)
    }, [count])

    return (
        <div>
            <p>
                this is all written with a custom react implementation called reakt. learning opp for me to better understand the tool I use everyday.
            </p>
            <CounterValue val={count} />
            <button onclick={() => setCount(prev => prev + 1)}>increment +</button>
            <p>big appreciation to <a href="https://pomb.us/build-your-own-react/" target="_blank">Build your own React</a> by Rodrigo Pombo</p>
        </div>
    )
}

export function App() {
    return (
        <Counter />
    )
}