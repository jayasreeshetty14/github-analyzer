import React, { useState } from "react";

function SearchUser({ onSearch }) {

  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(username);
  };

  return (
    <form  className="input-group mt-4" onSubmit={handleSubmit} >

      <input
      className="form-control"
        placeholder="Enter GitHub Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button className="btn btn-dark " type="submit">Search</button>
    </form>
  );
}

export default SearchUser;