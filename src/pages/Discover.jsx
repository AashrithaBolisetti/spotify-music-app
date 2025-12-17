import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getSongs } from "../redux/features/musicSlice";
import SongCard from "../components/SongCard";
import Sidebar from "../components/Sidebar";

export default function Discover() {
  const dispatch = useDispatch();
  const { songs, loading, error } = useSelector((state) => state.music);

  useEffect(() => {
    dispatch(getSongs());
  }, [dispatch]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading songs</h2>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ padding: "30px", flex: 1 }}>
        <h1 style={{ marginBottom: "20px" }}>
          Discover Music
        </h1>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          {songs.map(song => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </div>
    </div>
  );
}
