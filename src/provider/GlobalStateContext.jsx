
import { createContext,useContext,useState } from 'react';
// import { Connect } from 'vite';

//create context function context haru create grna lai help grxa
const GlobalStateContext = createContext(); //create contex helps to create the context

export const GlobalStateProvider = ({children})=>{
    const [count,setCount] = useState(0)
    const [name,setName] = useState('bibek')
    const [query,setQuery] = useState('')
    const [data,setData] =useState([]);
    

    return(
        <GlobalStateContext.Provider value = {{count,setCount,name,setName,query,setQuery,data,setData}}>
        {children}
        </GlobalStateContext.Provider>

    );
}

export const useGlobalState = ()=>useContext(GlobalStateContext)