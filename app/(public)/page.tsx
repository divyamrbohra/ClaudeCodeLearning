// this page should be used only as a splash page to decide where a user should be navigated to
// when logged in --> to /heists
// when not logged in --> to /login

import { Clock8 } from "lucide-react";

export default function Home() {
  return (
    <div className="center-content">
      <div className="page-content">
        <h1>
          P<Clock8 className="logo" strokeWidth={2.75} />
          cket Heist
        </h1>
        <div>Mini heists. Major chaos.</div>
        <div className="intro-text">
          <p className="tagline">Small pranks. Big chaos.</p>
          <p>
            Welcome to Pocket Heist — your go-to playground for crafting playful
            office pranks and bite-sized challenges. Create missions, assign
            them to your crew, and watch the chaos unfold.
          </p>
          <p>Ready to stir up some trouble? Your first heist awaits.</p>
        </div>
      </div>
    </div>
  );
}
