import { useApiData } from './useApiData';

export default function Leaderboard() {
  const codespaceName = process.env.REACT_APP_CODESPACE_NAME;
  const endpoint = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev/api/leaderboard/`
    : 'http://localhost:8000/api/leaderboard/';
  const { items, error } = useApiData('Leaderboard', endpoint);

  return (
    <section>
      <h1 className="display-6 text-primary mb-3">Leaderboard</h1>
      <div className="card shadow-sm"><div className="card-body">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead><tr><th>Rank</th><th>User</th><th>Points</th></tr></thead>
            <tbody>{items.map((item, index) => (
              <tr key={item.id || index}><td>{item.rank}</td><td>{item.user}</td><td>{item.points}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div></div>
    </section>
  );
}
