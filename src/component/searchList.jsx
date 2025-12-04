import { useEffect, useMemo, useState } from "react";   
import { useGlobalState } from "../provider/GlobalStateContext";

function SearchList(){
    const items =["apple","baanana","litchi","papaya"]

    const [query,setQuery] = useState('')

    const filterItems=useMemo(()=>{
        console.log('hello');
        return items.filter(item=> item.toLowerCase().includes(query.toLocaleLowerCase()))
},['query'])

//  const { data,setData } = useGlobalState();

// //  const [data,SetData] =usestate([]);
// //using fetch to fetch the Data from API
// useEffect(()=>{
//     fetch("https://fakestoreapi.com/products")
//     .then((res)=>res.json())
//     .then((data)=>setData(data))
// },[]);

// console.log("data",data);





return (
    <>
    <input type="text" placeholder="search..." onChange={(e)=>setQuery(e.target.value)}/>
    <ul>
        {filterItems.map((item,index)=>(<li key={index}>{item}</li>))}
    </ul>
    </>
    )
}

export default SearchList;
