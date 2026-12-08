import { useState } from 'react';
import Boton from './button.tsx';

interface StatusUser{
    name : string,
}

export default function Stat({name}: StatusUser)
{
  const [isOnline, setCount] = useState<boolean>(false);

  function switched()
  {
    setCount(!isOnline);


    console.log(isOnline);
  }

  return (
    <div>
          <h1>{name}</h1>
          <div>{isOnline ? "Online" : "Offline"}</div>
          <Boton isOnline={isOnline} switched={switched} />
          <h1>Current state</h1>
          <div>isOnline = {isOnline ? "true" : "false"}</div>
    </div>
  );
}

