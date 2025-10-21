import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./components/Card";
import PrevButton from "./components/PrevButton";
import NextButton from "./components/NextButton";

const App = () => {
  const [imgData, setImgData] = useState([]);
  const [index, setindex] = useState(1);

  useEffect(() => {
    getData();
  }, [index]);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setImgData(response.data);
  };

  return (
    <div className= " bg-black min-h-screen p-5 text-white overflow-auto">
    <Card imgData={imgData}/>

      <div className="flex justify-center items-center p-5 gap-4">
        <PrevButton index={index} setindex={setindex} setImgData={setImgData}/>
        <h3>Page {index}</h3>
        <NextButton index={index} setindex={setindex} setImgData={setImgData}/>
       
        
      </div>
    </div>
  );
};

export default App;
