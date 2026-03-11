import React, { useState } from "react";
import SearchUser from "./components/SearchUser";
import UserProfile from "./components/UserProfile";
import RepoList from "./components/RepoList";
import { fetchUser, fetchRepos } from "./services/githubApi";

function App() {

const [user,setUser]=useState(null);
const [repos,setRepos]=useState([]);
const [error,setError]=useState("");
const [loading,setLoading]=useState(false);

const handleSearch=async(username)=>{

const trimmed=username.trim();
if(!trimmed) return;

setLoading(true);
setError("");

try{
const [userData,repoData]=await Promise.all([
fetchUser(trimmed),
fetchRepos(trimmed)
]);

setUser(userData);
setRepos(repoData);
}catch(err){
setUser(null);
setRepos([]);
setError(err?.message || "Something went wrong while fetching data.");
}finally{
setLoading(false);
}

};

return(

<div className="container">

<h1>GitHub Profile Analyzer</h1>

<SearchUser onSearch={handleSearch}/>

{loading && <p className="text-muted mt-3">Loading...</p>}
{error && <div className="alert alert-danger mt-3">{error}</div>}

<UserProfile user={user}/>

<RepoList repos={repos}/>

</div>

)

}

export default App;
