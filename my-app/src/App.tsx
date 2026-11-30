import Login from './components/button.tsx'



function Navbar()
{
  return  <nav> navbar</nav>;
}

function UserProfil({color}: any)
{
  return (
    <h1 className={color}>Welcomme to my App</h1>
  );
}

interface FriendsProps{
  id : number,
  name : string,
  isOnline : boolean
}

function Friends({id, name, isOnline} : FriendsProps)
{
  return (
    <div> 
      <div>id = {id}</div>
      <div>name = {name}</div>
      <div>isOnline = {isOnline ? "online" : "offline"}</div>
    </div>
  );
}



interface StatusUser{
    name : string,
}
// function UserStatus({name, status} : StatusUser): any
// {
//     return (
//         <div>
//             <h1>{name}</h1>
//             <div>{status ? "Online" : "Offline"}</div>
//             <button onClick={switched}>Go Online</button>
//         </div>
//     );
// }

import { useState } from 'react';


function Stat({name}: StatusUser): any
{
  const [org, setCount] = useState<boolean>(false);

  function switched()
  {
    if(!org)
      setCount(true);
    else
      setCount(false);
  }



  return (
    <div>
            <h1>{name}</h1>
            <div>{org ? "Online" : "Offline"}</div>
            <button onClick={switched}>{org ? "Go Offline" : "Go Online"}</button>
    </div>
  );
}

function App() {

  return (
    <div >
      <div>
          {/* <Friends id={1} name="faouzi" isOnline={false}/> */}

        <Stat name="faouzi"/>
      </div>
    </div>
  );
}

export default App;
