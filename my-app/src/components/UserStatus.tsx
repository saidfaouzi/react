import Stat from '.././App.tsx';



interface StatusUser{
    name : string,
    status : boolean
}
function UserStatus({name, status} : StatusUser): any
{
    return (
        <div>
            <h1>{name}</h1>
            <div>{status ? "Online" : "Offline"}</div>
            <button onClick={switched}>Go Online</button>
        </div>
    );
}

