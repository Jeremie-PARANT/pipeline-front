interface HealthCheck {
  status: string;
  database: string;
}

async function getHealthCheck(): Promise<HealthCheck | null> {
  try {
    const res = await fetch(
      `${process.env.API_URL}/healthcheck`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function Home() {
  const health = await getHealthCheck();

  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>Health Check</h1>
      {health ? (
        <table border={1} cellPadding={8}>
          <tbody>
            <tr>
              <th>status</th>
              <td>{health.status}</td>
            </tr>
            <tr>
              <th>database</th>
              <td>{health.database}</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <p>Impossible de joindre le endpoint.</p>
      )}
    </main>
  );
}
