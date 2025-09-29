import React from 'react'

const ReciepientView = ({output}) => {
  return (
    <div>
        <h1>view recipient</h1>
    <ul>
        {
           output.map((recipient,index)=><li key={index}>{recipient}</li>)
        }
    </ul>
    </div>
  )
}

export default ReciepientView