import { Link } from "react-router-dom";

export default function SongCard({ song }) {
  return (
    <div style={{
      background: "#181818",
      padding: "15px",
      borderRadius: "12px",
      width: "180px",
      transition: "0.3s",
    }}>
      <div style={{
        height: "160px",
        background: "#000",
        borderRadius: "8px",
        marginBottom: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#1DB954",
        fontSize: "40px"
      }}>
        🎵
      </div>

      <h4>{song.title}</h4>
      <p style={{ color: "#b3b3b3", fontSize: "14px" }}>
        {song.artist}
      </p>

      <Link
        to={`/song/${song.id}`}
        style={{
          color: "#1DB954",
          textDecoration: "none",
          fontSize: "14px"
        }}
      >
        ▶ Play
      </Link>
    </div>
  );
}
