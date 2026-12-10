import Separator from '@/components/Separator';
import Panel from '@/components/Panel';

const websiteUpdates = [
  {id: 4, date: "11/29/2026", description: "The page layouts and the navigation component have been modified so that different layouts can have different navigation buttons, which will be useful for my class ePortfolios. Rounded corners have also been minimized to better reflect the previous design language of the website. This website updates section has now been added, and the home page has been completed."},
  {id: 3, date: "11/25/2026", description: "The full navigation bar has been added, the navigation buttions use the app router properly, the footer is made, and generally everything is becoming more feature complete."},
  {id: 2, date: "11/24/2026", description: "The basics for the website have been made. The background works, the general layout is right, there is a main panel, etc. The website is now resembling... a website!"},
  {id: 1, date: "11/13/2026", description: "This is the first update for the React rewrite of the website. The whole old website was deleted, and the Nextjs project was started."}
];

export default function Home() {
  return (
    <div>
      <div>
        <h1>-- welcome home --</h1>
        <Separator/>
        <Panel className="w-full text-left" padding={10}>
          <b>// what is this place?</b>
          <Separator/>
          <p>This is the personal website of me, Riley!</p>
          <p>Here, I house information about myself, projects I've worked on, class ePortfolios, and a whole host of other fun stuff.</p>
          <p>To access the rest of the site, navigation buttons can be found on the right of the bar at the top!</p>
        </Panel>
        <Separator/>
        <Panel className="w-full mt-5" padding={10}>
          <b>Website Updates</b>
          <Separator/>
          <div className="space-y-5">
            {websiteUpdates.map((p) => (
              <Panel key={p.id} padding={5}>
                <b>{p.date}</b>
                <Separator/>
                <p>{p.description}</p>
              </Panel>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}