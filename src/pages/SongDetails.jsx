import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function SongDetails() {
  const { id } = useParams();
  const song = useSelector(state =>
    state.music.songs.find(s => s.id === id)
  );

  if (!song) return <h2>Song not found</h2>;

  return (
    <div style={{
      padding: "40px",
      background: "#121212",
      minHeight: "100vh"
    }}>
      <h1>{song.title}</h1>
      <p style={{ color: "#b3b3b3" }}>{song.artist}</p>

      <audio
        controls
        src={song.audio}
        style={{
          marginTop: "30px",
          width: "100%",
          accentColor: "#1DB954"
        }}
      />
    </div>
  );
}
