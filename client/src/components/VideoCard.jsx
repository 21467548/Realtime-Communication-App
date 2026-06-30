export default function VideoCard({ image, name }) {

  return (

    <div className="video-card">

      <img src={image} alt={name} />

      <h4>{name}</h4>

    </div>

  );

}