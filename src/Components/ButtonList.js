import React from 'react'
import Button from './Button'

const ButtonList = () => {
  
  const list = ["All", "Songs", "Trailers", "Cricket", "Cartoons", "Racing", "Study", "Movies", "Food",  "Films", "Bikes","Coding", "React", "C++", "Google","Watches", "Cars", "Anime" ]


  return (

    
      <div className=' flex overflow-x-scroll '>

        <button>⬅️</button>
        {list.map( (item) =>(
          <Button name={item} key={item} />
        ))}
      </div>
    
  )
}

export default ButtonList
