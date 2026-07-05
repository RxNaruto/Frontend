import { createContext, useContext, useState } from "react";
const CountContext = createContext();


function CountContextProvider({ children }) {
  const [count, setCount] = useState(0);
  return <CountContext.Provider value={{ count, setCount }}>
    {children}
  </CountContext.Provider>

}
function Parent() {
  return (
    <CountContextProvider>
      <Increase />
      <Decrease />
      <Value />

    </CountContextProvider>

  )
}

function Increase() {
  const { count, setCount } = useContext(CountContext);
  return <button onClick={() => {
    setCount(count + 1);
  }}>
    increase
  </button>
}

function Decrease() {
  const { count, setCount } = useContext(CountContext);
  return <button onClick={() => {
    setCount(count - 1);
  }}>
    decrease
  </button>
}

function Value() {
  const { count } = useContext(CountContext);
  return <div>
    {count}
  </div>
}

function App() {

  return <div>
    <Parent />
  </div>
}

export default App;