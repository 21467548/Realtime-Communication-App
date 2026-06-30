import { useParams } from "react-router-dom";
import "./Room.css";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoGrid from "../components/VideoGrid";
import Chat from "../components/Chat";
import Whiteboard from "../components/Whiteboard";
import FileShare from "../components/FileShare";
import ScreenShare from "../components/ScreenShare";
import MeetingControls from "../components/MeetingControls";
import ParticipantList from "../components/ParticipantList";
import Footer from "../components/Footer";

export default function Room() {
  const { id } = useParams();

  return (
    <>
      <Navbar />

      <div className="room-layout">

        <Sidebar />

        <div className="main-content">

          <h2>Meeting Room</h2>

          <p>Room ID: {id}</p>

          <VideoGrid />

          <MeetingControls />

        </div>

        <div className="right-panel">

          <ParticipantList />

          <Chat />

          <Whiteboard />

          <FileShare />

          <ScreenShare />

        </div>

      </div>

      <Footer />
    </>
  );
}