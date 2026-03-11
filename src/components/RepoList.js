import React from "react";

function RepoList({ repos }) {
  if (!repos || repos.length === 0) return null;

  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10);

  return (
    <div className="card mt-4 shadow">
      <div className="card-body">
        <h4 className="card-title">Top Repositories</h4>
        <ul className="list-group list-group-flush">
          {topRepos.map((repo) => (
            <li key={repo.id} className="list-group-item">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{repo.name}</strong>
                  {repo.description && (
                    <p className="mb-1 text-muted">{repo.description}</p>
                  )}
                </div>
                <span className="badge bg-secondary">
                  Stars: {repo.stargazers_count}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default RepoList;


