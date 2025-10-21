import React from 'react'

const PrevButton = ({index,setindex,setImgData}) => {
  return (
    <div>
         <button
         style={{opacity:index==1?0.5:1}}
          onClick={() => {
            if (index > 1) {
              setindex(index - 1);
              setImgData([]);
            }
          }}
          className="bg-amber-400 text-sm active:scale-95 cursor-pointer text-black font-semibold px-5 py-2 rounded hover:bg-amber-500 active:scale-95 transition-all"
        >
          Prev
        </button>
    </div>
  )
}

export default PrevButton