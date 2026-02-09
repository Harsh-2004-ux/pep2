import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    if (e.key === "Enter") {
      if (!username) return;

      setLoading(true);
      setError("");
      setUser(null);
      setRepos([]);

      try {
        const userRes = await fetch(
          `https://api.github.com/users/${username}`
        );

        if (userRes.status === 404) {
          throw new Error("User not found");
        }

        const userData = await userRes.json();
        setUser(userData);

        const repoRes = await fetch(
          `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
        );
        const repoData = await repoRes.json();
        setRepos(repoData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="container">
      <h1>GitHub User Search</h1>

      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        onKeyDown={handleSearch}
      />

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {user && (
        <div className="profile">
          <img src={user.avatar_url} alt="avatar" />
          <h2>{user.name || user.login}</h2>
          <p>{user.bio || "No bio available"}</p>
          <p>Followers: {user.followers}</p>
        </div>
      )}

      {repos.length > 0 && (
        <>
          <h3>Latest Repositories</h3>
          {repos.map((repo) => (
            <div className="repo" key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.name}
              </a>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default App;
