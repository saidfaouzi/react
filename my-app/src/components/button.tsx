
interface args{
    isOnline : boolean
    switched : () => void
}

export default function Boton({isOnline, switched} : args) {
    return (
        <div>
            <button onClick={switched}>{isOnline ? "Go online" : "Go offline"}</button>
        </div>
    );
}

// export default Login;