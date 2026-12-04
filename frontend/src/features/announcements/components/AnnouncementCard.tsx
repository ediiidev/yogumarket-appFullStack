import { demoAnnouncements } from "../../../data/demo";
export default function AnnouncementCard() {
  return (
    <div className="announcement-grid">
      {demoAnnouncements.map((a) => (
        <article className="announcement" key={a.title}>
          <span className="eyebrow">{a.category}</span>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
          <small>{a.date} · Demo</small>
        </article>
      ))}
    </div>
  );
}
