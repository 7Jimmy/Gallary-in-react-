import React from 'react'

const NextButton = ({index,setindex,setImgData}) => {
  return (
    <div><button
          onClick={() => {
            console.log(index);
            setindex(index + 1);
            setImgData([]);
          }}
          className="bg-amber-400 text-sm active:scale-95 cursor-pointer text-black font-semibold px-5 py-2 rounded hover:bg-amber-500 active:scale-95 transition-all"
        >
          Next
        </button></div>
  )
}

export default NextButton