import { useEffect, useState } from "react";

// const age: number = 21;

// function hello() {
//     console.log("Hello");
// }

// console.log("Outside");

// function App() {
//     const [count, setCount] = useState<number>(0)
//     useEffect(() => {
//         document.title = `hello ${count}`
//         console.log(count);
//     }, [count])

//  return (
//     <>
//     <button onClick={() => setCount(prev => prev + 1)}>
//         {count}
//     </button>
//     </>
//  );
// }
interface User {
    name: string,
    email: string
}
function App() {

    const [info, setInfo] = useState<User | null>(null)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(
        () => {
            async function getUser() {

                setLoading(true);
                setError(null);
                try {
                    console.log("Sending request");
                    const response = await fetch(
                        "https://jsonplaceholder.typicode.com/users/2"
                    );

                    if (!response.ok) {
                        throw new Error("Failed to fetch user");
                    }

                    const data = await response.json();

                    setInfo({
                        name: data.name,
                        email: data.email
                    })
                }
                catch (error) {
                    setError("request failed")
                }
                finally {
                    setLoading(false);
                }
            }

            getUser();
            return () => {
                console.log("Cleanup");
            };
        }, []
    );

    return (
        <div>
            {loading && <div>Loading...</div>}

            {error && <div>{error}</div>}

            {info && (
                <div>
                    <div>Name: {info.name}</div>
                    <div>Email: {info.email}</div>
                </div>
            )}
        </div>
    );
}

export default App;