import { useEffect } from "react";


export default function FetchUser()
{
    useEffect(() => {
        async function fetchuser() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
            console.log(response.status);
            const data = await response.json();
            console.log(data);
        }
        fetchuser();
    }, [])
    return (
        <>

        </>
    );
}