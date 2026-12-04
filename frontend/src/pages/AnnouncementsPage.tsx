import AnnouncementCard from "../features/announcements/components/AnnouncementCard";
//import AnnouncementList from "../features/announcements/components/AnnouncementList";

export default function AnnouncementsPage() {
  return (
    <section className="section wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">YoguMarket</div>
          <h1>Novedades</h1>
          <p>Conoce las últimas noticias y novedades.</p>
        </div>
      </div>

      <AnnouncementCard />
    </section>
  );
}
