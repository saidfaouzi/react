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

function App() {

  return (
    <div  className="App">
      <div>
          <Friends id={1} name="faouzi" isOnline={false}/>
      </div>
    </div>
  );
}

export default App;
