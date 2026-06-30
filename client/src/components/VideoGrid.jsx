import VideoCard from "./VideoCard";

export default function VideoGrid() {

  return (

    <div className="video-grid">

      <VideoCard
        name="You"
        image="https://picsum.photos/500?1"
      />

      <VideoCard
        name="John"
        image="https://picsum.photos/500?2"
      />

      <VideoCard
        name="Emma"
        image="https://picsum.photos/500?3"
      />

      <VideoCard
        name="Alex"
        image="https://picsum.photos/500?4"
      />

    </div>

  );

}