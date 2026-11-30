import { useState } from 'react';

interface StatusUser{
    name : string,
}

export default function Stat({name}: StatusUser): any
{
  const [isOnline, setCount] = useState<boolean>(false);

  function switched()
  {
    setCount(!isOnline);
  }

  return (
    <div>
          <h1>{name}</h1>
          <div>{isOnline ? "Online" : "Offline"}</div>
          <button className="GO" onClick={switched}>{isOnline ? "Go Offline" : "Go Online"}</button>
          <h1>Current state</h1>
          <div>isOnline = {isOnline ? "true" : "false"}</div>
    </div>
  );
}
