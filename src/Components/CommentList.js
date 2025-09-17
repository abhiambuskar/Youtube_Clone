import React from 'react'
import Commentcard from './Commentcard'

const CommentList = ({comments}) => {
  return comments.map((comment, index) =>(
    <div key={index}>
        <Commentcard  info={comment}/>
        <div className='pl-8 ml-5 border border-l-black'>
            <CommentList comments={comment.replies} />
        </div>
    </div>
  ))
}

export default CommentList
