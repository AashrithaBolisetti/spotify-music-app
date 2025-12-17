export default function Sidebar() {
  return (
    <div style={{
      width: "220px",
      background: "#000",
      padding: "20px",
      height: "100vh",
      borderRight: "1px solid #222"
    }}>
      <h2 style={{ color: "#1DB954", marginBottom: "30px" }}>
        Spotify
      </h2>

      <p style={{ marginBottom: "15px", cursor: "pointer" }}>🏠 Home</p>
      <p style={{ marginBottom: "15px", cursor: "pointer" }}>🔍 Search</p>
      <p style={{ marginBottom: "15px", cursor: "pointer" }}>🎵 Your Library</p>

      <hr style={{ border: "1px solid #222", margin: "20px 0" }} />

      <p style={{ color: "#b3b3b3" }}>Genres</p>
      <p>Pop</p>
      <p>Rock</p>
      <p>Hip-Hop</p>
    </div>
  );
}
