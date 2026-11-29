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


function App() {

  return (
    <div  className="App">
      <div>
          <UserProfil color="color"/>
          <Navbar />
          <Login username="HAppy"/> 
      </div>
    </div>
  );
}

export default App;
