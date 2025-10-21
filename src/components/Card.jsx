import React from 'react'

const Card = ({imgData}) => {
  return (
    <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-5">
        {imgData.length > 0 ? (
          imgData.map((img, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <a href={img.url} target="_blank" rel="noreferrer">
                <img
                  className="w-full h-48 object-cover hover:scale-105 transition-transform"
                  src={img.download_url}
                  alt={img.author}
                />
              </a>
              <h2 className="text-black font-semibold text-center p-2">
                {img.author}
              </h2>
            </div>
          ))
        ) : (
          <div className="flex flex-col justify-center items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-10 h-10 border-4 border-gray-300 border-t-amber-400 rounded-full animate-spin"></div>
            <h3 className="text-gray-400 text-sm mt-3 animate-pulse">
              Loading...
            </h3>
          </div>
        )}
      </div>
    </div>
  )
}

export default Card