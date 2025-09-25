import React from 'react'

export default function Arart(props) {
    const capiralize = (word)=>{
        const lower =word.toLowerCase();
        return lower.charAt(0).toUpperCase()+lower.slice(1)
    }
  return (

       props.alert && <div className={`alert alert-${props.alert.type} alert-dismissible fade show`} role="alert">
      <strong>{capiralize(props.alert.type)}</strong> : {props.alert.msg}
        </div>
  )
}
