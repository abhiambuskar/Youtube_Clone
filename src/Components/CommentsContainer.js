import React from 'react'
import { commentdata } from '../utils/constants'
import Commentcard from './Commentcard'
import CommentList from './CommentList'

const CommentsContainer = () => {
    const data = commentdata
    // console.log("Comment data is " + data)
  return (
    <div className=''>
       <h1 className='font-bold text-xl'>Comments</h1>
       <CommentList comments={data} />
       
    </div>
  )
}

export default CommentsContainer
