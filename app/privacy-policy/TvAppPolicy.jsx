// The OpenAlgo TV app's privacy policy, linked from its Google Play listing through
// https://openalgo.in/privacy-tv. English only: it is the text the app's listing declares. It follows
// the OpenAlgo Mobile section (MobileAppPolicy.jsx); the TV is charting only (the device scopes
// read:market and read:charts), so it reads no account data and sends no orders. Change it whenever
// the TV app starts storing or sending anything new (marketcalls/openalgo-tv).

const P = ({ children }) => <p className="text-on-surface-variant leading-relaxed mb-4">{children}</p>

const H3 = ({ children }) => (
  <h3 className="text-lg font-semibold text-on-surface mt-8 mb-3">{children}</h3>
)

function Bullets({ items }) {
  return (
    <ul className="space-y-2 text-on-surface-variant mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto mb-4 rounded-lg ghost-border">
      <table className="w-full text-left text-sm">
        <thead className="surface-low">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-on-surface align-top">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], i) => (
            <tr key={i} className="border-t border-outline-variant">
              <td className="px-4 py-3 text-on-surface align-top">{a}</td>
              <td className="px-4 py-3 text-on-surface-variant align-top leading-relaxed">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const code = (s) => <code className="font-mono text-[0.9em]">{s}</code>

export default function TvAppPolicy() {
  return (
    <section id="openalgo-tv" className="scroll-mt-24">
      <h2 className="text-headline-sm mb-2 text-on-surface">OpenAlgo TV app</h2>
      <p className="font-label text-label-md text-on-surface-variant mb-6">Effective 8 December 2026</p>

      <P>
        This part of the policy covers the OpenAlgo TV app for Android TV (package {code('in.openalgo.tv')}),
        published by Openflare Technologies (<a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">openflare.in</a>), from Google Play and from GitHub Releases. In it, “we” means
        that publisher, and “your server” means the OpenAlgo server whose address you enter in the app.
      </P>

      <H3>In short</H3>
      <Bullets
        items={[
          'OpenAlgo TV shows charts, watchlists and option chains from an OpenAlgo server that you run or choose. The app sends your data to that server and to nowhere else.',
          'It is charting only: it never places, changes or cancels an order, and it never reads your orders, positions, holdings or funds.',
          'The app needs no server of ours, and it has no account with us and no analytics, advertising, crash-reporting or tracking code. We receive none of your data, with two exceptions described below: our demo server, if you sign in to it, and the statistics Google Play gives every publisher.',
          "What the app keeps is kept on your TV, in the app's own private storage. Your sign-in is kept in Android's secure storage. The app never asks for, holds or sends your OpenAlgo API key, and it never records sound.",
        ]}
      />

      <H3>What the app sends, and where</H3>
      <P>
        The app talks to your server only: its web address (for example {code('https://algo.example.com')}, or{' '}
        {code('http://192.168.1.20:5000')} on a home network) and its live feed. What it sends to your server:
      </P>
      <Bullets
        items={[
          <>
            <strong className="text-on-surface">Sign-in.</strong> To sign in, the app asks your server for a short code
            that you approve on your OpenAlgo web, from a phone or a computer. With that request it sends this TV’s
            name, which is the TV model as Android reports it, so your server can list the TV on its Connected devices
            page, and the two permissions it asks for: Market data and Charts. After you approve, your server gives
            the app sign-in tokens, which the app sends back to your server with each request and to renew or end the
            sign-in.
          </>,
          <>
            <strong className="text-on-surface">What you look at.</strong> Requests for the data the screens show:
            quotes, market depth, charts and their history, option chains, the symbols you search for, and the chart
            setup and watchlists saved on your OpenAlgo web, which the app reads and never changes.
          </>,
        ]}
      />
      <P>
        Your server, and the broker account it is connected to, handle this data under their own terms. We do not
        operate your server or your broker, and we cannot see what they hold. Like any web server, your server and
        the networks in between see the TV’s IP address.
      </P>
      <P>
        Connections to a server on the internet must use https. The app allows plain http only for private and local
        addresses (for example {code('192.168.x.x')} and {code('10.x.x.x')}), so that an OpenAlgo server at home
        works; anyone on the networks in between could read that traffic.
      </P>

      <H3>Our demo server</H3>
      <P>
        We run one OpenAlgo server, demo.openalgo.in, for Google Play’s review of our apps and for demonstrations. It
        runs in OpenAlgo’s sandbox (Analyze) mode. If you sign in to it, it receives what any server receives
        (above): this TV’s name, the permissions asked for, your requests, and the TV’s IP address. We use that data
        only to run the demo server, share it with no one, and delete it whenever the demo server is reset. Signing
        out of the app ends the sign-in there.
      </P>

      <H3>Google Play</H3>
      <P>
        If you install the app from Google Play, Google gives us, as it gives every publisher, install statistics
        and, from people who chose to share usage and diagnostics data with Google, reports of crashes and of the app
        not responding, with the device model, Android version and country. These come from Google, not from the app,
        under Google’s privacy policy.
      </P>

      <H3>GitHub Releases</H3>
      <P>
        The version on GitHub Releases is the same app as the one on Google Play. Neither contacts GitHub or any
        address other than your server: the app has no update check and opens no web pages.
      </P>

      <H3>What the app keeps on your TV</H3>
      <P>Everything below lives in the app’s private storage, which other apps cannot read.</P>
      <Table
        head={['Where', 'What']}
        rows={[
          [
            'Android secure storage (encrypted with a key in the Android Keystore)',
            'Your sign-in tokens for your server.',
          ],
          [
            "The app's storage database",
            "Your server's address, its version and broker name; the sign-in record (this TV's name, the device id your server issued, the permissions granted); your settings, such as the theme; and a copy of the chart setup and watchlists from your OpenAlgo web, so the app opens quickly.",
          ],
        ]}
      />
      <P>
        Changes you make to charts on the TV are kept only until the app is opened again; nothing the TV does is
        written to your server.
      </P>

      <H3>Logs</H3>
      <P>
        The app keeps a short log (the last 500 lines) in memory only, never in a file, with tokens, codes and keys
        masked. It is gone when Android ends the app, and it is never sent anywhere.
      </P>

      <H3>Backups</H3>
      <P>
        Android’s backup is turned off for this app, so none of its data goes into your Google backup.
      </P>

      <H3>Permissions</H3>
      <Table
        head={['Android permission', 'What the app uses it for']}
        rows={[
          [<>Internet ({code('INTERNET')})</>, 'Talking to your server.'],
          [<>Vibration ({code('VIBRATE')})</>, 'Declared by a library the app includes. The TV app does not vibrate.'],
          [
            <>Biometrics ({code('USE_BIOMETRIC')}, {code('USE_FINGERPRINT')})</>,
            'Declared by a library the app includes. The TV app has no app lock and never asks for a fingerprint or face.',
          ],
          [
            <>Install referrer service ({code('BIND_GET_INSTALL_REFERRER_SERVICE')})</>,
            'Declared by a library the app includes. The app never asks where it was installed from.',
          ],
          [
            code('in.openalgo.tv.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'),
            "Internal to the app (added by Android's support library); it grants nothing to other apps.",
          ],
        ]}
      />
      <P>
        The app does not ask for the microphone, location, camera, contacts, phone, notifications, photos or shared
        storage, and it does not use the advertising ID.
      </P>

      <H3>How long data is kept, and how to delete it</H3>
      <Bullets
        items={[
          <>
            <strong className="text-on-surface">On your TV.</strong> Until you remove it. Signing out in the app’s
            Settings deletes the sign-in on the TV and asks your server to end it. Clearing the app’s storage in
            Android’s settings, or uninstalling the app, deletes everything the app keeps.
          </>,
          <>
            <strong className="text-on-surface">On your server.</strong> What your server keeps (for example its list
            of signed-in devices) is up to whoever runs it. Your OpenAlgo web’s Connected devices page signs this TV
            out at any time.
          </>,
          <>
            <strong className="text-on-surface">With us.</strong> Unless you sign in to our demo server, the app sends
            us nothing, so we hold nothing of yours from it. Data on our demo server is kept as described under “Our
            demo server” above; to have it deleted sooner, write to us (Contact, below). Google Play’s statistics and
            reports are kept by Google under its own policy.
          </>,
        ]}
      />

      <H3>Security</H3>
      <Bullets
        items={[
          "The sign-in tokens are kept in Android's secure storage, sent only to your server, and never put in a log, a backup or the chart page.",
          'The chart page runs with no network access of its own: everything it shows comes through the app from your server.',
          'The app asks only for the Market data and Charts permissions, so it cannot place orders or read your account even if your server would allow it.',
        ]}
      />

      <H3>Children</H3>
      <P>
        OpenAlgo TV is meant for adults who run OpenAlgo. It is not directed to children.
      </P>

      <H3>Changes and contact</H3>
      <P>
        When the app’s handling of data changes, this section changes with a new effective date; the history of the
        app is public in its source repository,{' '}
        <a href="https://github.com/marketcalls/openalgo-tv" className="text-primary hover:underline">
          github.com/marketcalls/openalgo-tv
        </a>
        , where questions and reports can also be filed as issues. For privacy questions you can also write to the
        email address under Contact, below. OpenAlgo TV is free software under the AGPL-3.0 licence.
      </P>
    </section>
  )
}
