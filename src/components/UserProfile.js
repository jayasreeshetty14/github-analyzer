
import React from "react";

function UserProfile({ user }) {

if (!user) return null;

return (

<div className="card text-center mt-4 shadow">

<img
src={user.avatar_url}
alt="avatar"
style={{width:"120px",borderRadius:"50%",margin:"20px auto"}}
/>

<h3>{user.name}</h3>
<p>@{user.login}</p>

<p>{user.bio}</p>

<div className="d-flex justify-content-around">

<div>
<h5>{user.followers}</h5>
<p>Followers</p>
</div>

<div>
<h5>{user.following}</h5>
<p>Following</p>
</div>

<div>
<h5>{user.public_repos}</h5>
<p>Repos</p>
</div>

</div>

</div>

);

}

export default UserProfile;