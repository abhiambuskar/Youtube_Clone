import React, { useEffect, useState } from 'react'
import Chatmessage from './Chatmessage'
import { addmessages } from '../utils/chatSlice';
import { useDispatch, useSelector } from 'react-redux';
import { generaterandomNames, generateRandomSentence } from '../utils/helper';


const Livefeed = () => {
    const dispatch = useDispatch()
    const [Livechat, setLivechat] = useState("")

    const chatmessages = useSelector((store) => store.chat.messages)
    useEffect(()=>{

        const i = setInterval(() => {

            dispatch(
                addmessages({
                    name:generaterandomNames(),
                    message:generateRandomSentence()
                })
            )
            
        }, 2000);

        return () => clearInterval(i)

    },[])


  return (

    // <div className='mt-5'>
      
    //     <div className='w-[350px] h-[385px] m-2 bg-gray-50 border border-black rounded-lg overflow-y-scroll flex flex-col-reverse scr '>
          
    //       {chatmessages.map((c, index) =>(
    //         <Chatmessage key={index} name={c.name} message={c.message}/>
    //         ))
    //       }

    //       <form className='border border-black rounded-lg sticky bottom-0' 
    //         onSubmit={(e) =>{
    //           e.preventDefault();
    //             dispatch(
    //               addmessages({
    //               name: "Abhi",
    //               message: Livechat
    //             }),
    //             setLivechat("")
    //         )
    //         }}>
    //         <input className='p-1 m-1 w-250px] border border-black' value={Livechat}
    //         onChange={(e) => setLivechat(e.target.value)}/>
    //         <button className='bg-green-300 rounded-lg p-2 '>Send</button>
    //       </form> 
    //     </div>    
      
    //       {/* <form className='border border-black rounded-lg' 
    //         onSubmit={(e) =>{
    //           e.preventDefault();
    //             dispatch(
    //               addmessages({
    //               name: "Abhi",
    //               message: Livechat
    //             }),
    //             setLivechat("")
    //         )
    //         }}>
    //         <input className='p-1 m-1 w-250px] border border-black' value={Livechat}
    //         onChange={(e) => setLivechat(e.target.value)}/>
    //         <button className='bg-green-300 rounded-lg p-2 '>Send</button>
    //       </form>  */}

    // </div>



    // ------------------






    <div className='mt-5'>
      <div className='w-[350px] h-[385px] m-2 bg-gray-50 border border-black rounded-lg overflow-y-scroll flex flex-col scrollbar-hide'>
        
        {/* Chat Messages Container */}
        <div className='flex-1 flex flex-col-reverse p-2 overflow-y-auto'>
          {chatmessages.map((c, index) => (
            <Chatmessage key={index} name={c.name} message={c.message}/>
          ))}
        </div>

        {/* Fixed Input Form at Bottom */}
        <form 
          className='border-t border-black bg-white p-2 flex gap-2 sticky bottom-0' 
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(
              addmessages({
                name: "Abhi",
                message: Livechat
              })
            );
            setLivechat("");
          }}
        >
          <input 
            className='flex-1 p-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500' 
            value={Livechat}
            onChange={(e) => setLivechat(e.target.value)}
            placeholder="Type a message..."
          />
          <button 
            type="submit"
            className='bg-green-300 hover:bg-green-400 rounded-lg px-4 py-2 font-medium transition-colors'
          >
            Send
          </button>
        </form> 
      </div>    
    </div>

  )
}

export default Livefeed
