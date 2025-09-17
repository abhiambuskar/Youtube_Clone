import React from 'react'
import { commentdata } from '../utils/constants'

const Commentcard = ({info}) => {
    const {name, comment, replies} = info
  return (
    <div className='flex bg-gray-200 rounded-lg my-2'>
        <img alt="user" className='h-12 m-2 p-2  hover:cursor-pointer' src="https://cdn-icons-png.flaticon.com/512/149/149071.png"/>
        <div className='text-sm p-2 m-1'>
            <p>{name}</p>
            <p>{comment}</p>
            
        </div>
    </div>
  )
}

export default Commentcard
