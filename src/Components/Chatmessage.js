import React from 'react'

const Chatmessage = ({name, message}) => {
  return (
    <div className='flex items-center shadow-sm'>
       <img alt="user" className='h-12 m-2 p-2  hover:cursor-pointer' src="https://cdn-icons-png.flaticon.com/512/149/149071.png"/>
        <span className='font-bold pr-2'>{name}</span>
        <span className='text-sm'>{message}</span>
    </div>
  )
}

export default Chatmessage
