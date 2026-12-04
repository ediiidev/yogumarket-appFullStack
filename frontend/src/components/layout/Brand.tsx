import { Link } from "react-router";
export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="YoguMarket, inicio">
      <span className="logo-space" aria-hidden="true">
        logo
      </span>
      <span>
        Yogu<span>Market</span>
      </span>
    </Link>
  );
}
