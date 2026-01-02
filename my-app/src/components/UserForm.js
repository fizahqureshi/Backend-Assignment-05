import React, { useState, useEffect } from "react"

function userform({ selecteduser, onsave }) {
  const [name, setname] = useState("")
  const [email, setemail] = useState("")

  useEffect(() => {
    selecteduser
      ? (setname(selecteduser.name), setemail(selecteduser.email))
      : (setname(""), setemail(""))
  }, [selecteduser])

  function handlesubmit(e) {
    e.preventDefault()
    onsave({
      id: selecteduser ? selecteduser.id : undefined,
      name,
      email
    })
  }

  return (
    <form onSubmit={handlesubmit} style={styles.form}>
      <h3>{selecteduser ? "Update User" : "Add User"}</h3>

      <input
        style={styles.input}
        placeholder="Name"
        value={name}
        onChange={e => setname(e.target.value)}
        required
      />

      <input
        style={styles.input}
        placeholder="Email"
        value={email}
        onChange={e => setemail(e.target.value)}
        required
      />

      <button style={styles.button}>
        {selecteduser ? "Update" : "Add"}
      </button>
    </form>
  )
}

const styles = {
  form: {
    maxWidth: "300px",
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "8px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  }
}

export default userform
