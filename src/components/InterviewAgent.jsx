import { useEffect, useRef, useState } from "react";

export default function InterviewAgent() {
  const videoRef = useRef(null);
  const [rating, setRating] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(stream => {
        videoRef.current.srcObject = stream;
      });
  }, []);

  return (
    <div className="card">
      <video ref={videoRef} autoPlay muted width="300"></video>
      <button onClick={() => setRating("7.5 / 10")}>Finish Interview</button>
      {rating && <p>Final Rating: {rating}</p>}
    </div>
  );
}
