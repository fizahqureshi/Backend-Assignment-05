import React from "react";
const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <div style={styles.container}>
      {users.length ? (
        users.map((user) => (
          <div key={user.id} style={styles.card}>
            <h4>{user.name}</h4>
            <p>{user.email}</p>

            <div style={styles.actions}>
              <button onClick={() => onEdit(user)}>Edit</button>
              <button onClick={() => onDelete(user.id)}>Delete</button>
            </div>
          </div>
        ))
      ) : (
        <p>No users found</p>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    width: "200px",
    borderRadius: "8px",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
  },
};

export default UserList;
