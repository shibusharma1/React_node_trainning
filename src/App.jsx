import { useEffect, useMemo, useState } from "react";
import { useGlobalState } from "./provider/GlobalStateContext";
import { Flex, Image, Space, Table, Tag } from "antd";
import axios from "axios";

function App() {
  const { data, setData } = useGlobalState();

  //  const [data,SetData] =usestate([]);
  //using fetch to fetch the Data from API
  // useEffect(()=>{
  //     fetch("https://fakestoreapi.com/products")
  //     .then((res)=>res.json())
  //     .then((data)=>setData(data))
  // },[]);


  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((data) => setData(data))
      .catch((error) => console.log(error));
  },[]);

  console.log("data", data.data);



  const columns = [
    {
      title: "SN",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "category Name",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      render: (img) => <Image src={img} width={80} />,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
    },
  ];
  return (
    <>
      <Table dataSource={data.data} columns={columns} />;
    </>
  );
}

export default App;
