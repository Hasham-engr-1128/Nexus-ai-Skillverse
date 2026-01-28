import ResumeScore from "../components/ResumeScore";
import Roadmap from "../components/Roadmap";

export default function Resume() {
  return (
    <div className="page">
      <input type="file" />
      <ResumeScore score={72} />
      <Roadmap />
    </div>
  );
}
