import React from 'react'

function Profiles() {

    let user=JSON.parse(localStorage.getItem("user"))
  return (
    <div>
        <h1>{user.name}</h1>
        <h1>{user.email}</h1>
        <button>Delete Account</button>
    </div>
  )
}

export default Profiles