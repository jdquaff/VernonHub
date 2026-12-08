import { Link } from 'react-router-dom';
import { TOWN } from '../config';
import { brandFor, setVillage, useBrand, VILLAGES } from '../lib/brand';
import { useEvents } from '../lib/events';

export default function AboutPage() {
  const { feed } = useEvents();
  const brand = useBrand();
  return (
    <div className="stack">
      <section className="card pad prose" id="settings">
        <h2>Settings</h2>
        <div className="setting setting-stacked">
          <div className="setting-text">
            <h3 id="village-label">Villages mode</h3>
            <p className="muted small">
              Pick your village and the app calls itself by its name: {brandFor('Rockville').name}, “Today in Rockville” and so on. Events, news and
              official names such as the Town of {TOWN.name} stay as they are.
            </p>
          </div>
          <div className="chips" role="radiogroup" aria-labelledby="village-label">
            {[null, ...VILLAGES].map((v) => {
              const on = brand.village === v;
              return (
                <button
                  key={v ?? 'town'}
                  role="radio"
                  aria-checked={on}
                  className={`chip chip-btn${on ? ' on' : ''}`}
                  onClick={() => setVillage(v)}
                >
                  {v ?? `All of ${TOWN.name}`}
                </button>
              );
            })}
          </div>
        </div>
        <p className="muted small">
          Already added the app to your home screen? Your phone keeps the name it had when you added it. To change it there, remove the app from your
          home screen and add it again.
        </p>
      </section>

      <section className="card pad prose">
        <h2>About {brand.name}</h2>
        <p>
          {brand.name} gathers what’s happening around {brand.place}, Connecticut{brand.village ? '' : ', and its villages (Rockville, Talcottville and Dobsonville)'} — library
          programs, school events, public meetings, trails, town contacts and a little local history — into one place you can keep on your phone’s
          home screen.
        </p>
        <p>
          This is a community project. <strong>It isn’t run by the Town of Vernon</strong>, and the official versions of all records, schedules and
          contact details are on the Town’s, schools’ and library’s own websites.
        </p>

        <h3>What we promise</h3>
        <ul>
          <li>Free for residents.</li>
          <li>Minimal data collection, never sold, no ads.</li>
          <li>No paid placement for businesses.</li>
        </ul>

        <h3>Add it to your home screen</h3>
        <p>
          <strong>iPhone:</strong> open this site in Safari, tap Share, then “Add to Home Screen”.
          <br />
          <strong>Android:</strong> open it in Chrome, tap the ⋮ menu, then “Add to Home screen” or “Install app”.
        </p>

        <h3>Where the information comes from</h3>
        <ul>
          <li>Events: the calendars listed on the <Link to="/calendar">Calendar</Link> page, refreshed several times a day.</li>
          <li>Town news: the Town of Vernon website.</li>
          <li>Weather and alerts: the National Weather Service.</li>
          <li>Trails and parks: the Town of Vernon website and OpenStreetMap.</li>
          <li>History: the Town of Vernon website (including the Vernon Historical Society’s National Register nomination for Talcottville) and Wikipedia.</li>
          <li>Contacts: the Town’s department directory and the Vernon Public Schools, Parks &amp; Recreation and Rockville Public Library websites.</li>
        </ul>
        {feed && (
          <p className="muted small">
            Calendar last updated {new Date(feed.generatedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}.
          </p>
        )}

        <h3>Privacy</h3>
        <p>
          We count visits anonymously with GoatCounter. No cookies, no accounts, nothing that identifies you. Your Explore stamps and quiz score are
          saved only in this browser. When you check in on Explore or sort Outdoors by distance, your location is used on your device only. It is never
          sent anywhere or saved.
        </p>
        <p>
          The forecast comes straight from the National Weather Service, town news pictures load from the Town website’s image service, and visit
          counts go to GoatCounter. Like any website, those services see your device’s internet address. GoatCounter doesn’t keep it: it uses it only
          to look up your country and to avoid counting one visit twice. With each visit it records the page, the site that linked to it, and your
          browser, operating system, language and screen width. Nothing else about you is sent.
        </p>

        <h3>Help improve it</h3>
        <p>
          Spotted a wrong number, a missing trail or an event calendar we should include?{' '}
          {TOWN.feedbackUrl ? (
            <a href={TOWN.feedbackUrl} target="_blank" rel="noreferrer">
              Send a correction
            </a>
          ) : (
            'Let the people who run this site know.'
          )}
        </p>
      </section>
    </div>
  );
}
