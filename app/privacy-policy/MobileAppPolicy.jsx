// The OpenAlgo Mobile app's privacy policy, linked from the app (Account, "Privacy policy") and from
// its Google Play listing through https://openalgo.in/privacy. English only: it is the text the app's
// listing declares. Its source is docs/play/privacy-policy.md in marketcalls/openalgo-mobile; change
// both together whenever the app starts storing or sending anything new.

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
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-outline-variant">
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

export default function MobileAppPolicy() {
  return (
    <section id="openalgo-mobile" className="scroll-mt-24">
      <h2 className="text-headline-sm mb-2 text-on-surface">OpenAlgo Mobile app</h2>
      <p className="font-label text-label-md text-on-surface-variant mb-6">Effective 4 December 2026</p>

      <P>
        This part of the policy covers the OpenAlgo Mobile app for Android (package {code('in.openalgo.mobile')}),
        published by Openflare Technologies (<a href="https://openflare.in" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">openflare.in</a>), from Google Play and from GitHub Releases. In it, “we” means
        that publisher, and “your server” means the OpenAlgo server whose address you enter in the app, including its
        live feed address.
      </P>

      <H3>In short</H3>
      <Bullets
        items={[
          'OpenAlgo Mobile works only with an OpenAlgo server that you run or choose. The app sends your data to that server and to nowhere else.',
          'The app needs no server of ours, and it has no account with us and no analytics, advertising, crash-reporting or tracking code. We receive none of your data, with two exceptions described below: our demo server, if you sign in to it, and the statistics Google Play gives every publisher.',
          "What the app keeps is kept on your phone, in the app's own private storage. Your sign-in is kept in Android's secure storage. The app never asks for, holds or sends your OpenAlgo API key.",
        ]}
      />

      <H3>What the app sends, and where</H3>
      <P>
        The app talks to your server only: its web address (for example {code('https://algo.example.com')}, or{' '}
        {code('http://192.168.1.20:5000')} on a home network) and its live feed address, which the server names or you
        enter. When the live feed is on a different host from the server, the app asks before it sends your sign-in
        there. What it sends to your server:
      </P>
      <Bullets
        items={[
          <>
            <strong className="text-on-surface">Sign-in.</strong> To sign in, the app asks your server for a short code
            that you approve on your OpenAlgo web. With that request it sends this phone’s name, which is the phone
            model as Android reports it (for example “Pixel 8”), so your server can list the phone on its Connected
            devices page, and the permissions it asks for. After you approve, your server gives the app sign-in
            tokens, which the app sends back to your server with each request and to renew or end the sign-in.
          </>,
          <>
            <strong className="text-on-surface">What you look at.</strong> Requests for the data the screens show:
            quotes, market depth, charts and their history, option chains, symbol searches you type, your orders,
            trades, positions, holdings and funds, and the chart setup saved on your OpenAlgo web.
          </>,
          <>
            <strong className="text-on-surface">What you do.</strong> The orders and GTT orders you place, modify or
            cancel, positions you close, and the inputs of the tools you run (for example the symbols, amounts and
            dates of a portfolio backtest).
          </>,
        ]}
      />
      <P>
        Your server, and the broker account it is connected to, handle this data under their own terms. We do not
        operate your server or your broker, and we cannot see what they hold. Like any web server, your server and
        the networks in between see the phone’s IP address.
      </P>
      <P>
        Connections to a server on the internet must use https. The app allows plain http only for private and local
        addresses (for example {code('192.168.x.x')}, {code('10.x.x.x')}, {code('100.64.x.x')} as some VPNs use, and{' '}
        {code('.local')} names), so that an OpenAlgo server at home works, and then shows a “Not encrypted” warning:
        anyone on the networks in between could read that traffic.
      </P>

      <H3>Our demo server</H3>
      <P>
        We run one OpenAlgo server, demo.openalgo.in, for Google Play’s review of the app and for demonstrations. It
        runs in OpenAlgo’s sandbox (Analyze) mode. If you sign in to it, it receives what any server receives
        (above): this phone’s name, the permissions asked for, your requests and the sandbox orders you place, and
        the phone’s IP address. We use that data only to run the demo server, share it with no one, and delete it
        whenever the demo server is reset. Signing out of the app ends the sign-in there.
      </P>

      <H3>Google Play</H3>
      <P>
        If you install the app from Google Play, Google gives us, as it gives every publisher, install statistics
        and, from people who chose to share usage and diagnostics data with Google, reports of crashes and of the app
        not responding, with the phone model, Android version and country. These come from Google, not from the app,
        under Google’s privacy policy.
      </P>

      <H3>The version from GitHub Releases</H3>
      <P>
        The Google Play version never contacts GitHub. The version published on GitHub Releases asks GitHub
        ({code('api.github.com')}) once a day whether a newer release exists. That request carries no information
        about you or your server; GitHub sees the phone’s IP address. It can be turned off under Account, “Check for
        app updates”. When it finds a newer release, its “View” button opens the release page on github.com in your
        browser.
      </P>

      <H3>Links you open</H3>
      <P>
        Some buttons open a page in your browser rather than in the app: your server’s approval page for the sign-in
        code, its login, Action Center, admin and home pages, this privacy policy, and links on the chart and tool
        pages (for example the “Chart by OpenAlgo” link to openalgo.in). The browser and that website’s own policy
        apply to those pages. The app cannot read them. The chart and tool pages inside the app run with no network
        access of their own: everything they show comes through the app from your server.
      </P>

      <H3>What the app keeps on your phone</H3>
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
            "Your server's address and live feed address, its version and broker name; the sign-in record (this phone's name, the device id your server issued, the permissions granted, the sign-in addresses, when you signed in); your settings; your watchlists, chart drawings, chart settings and saved strategies; data from your server kept to load faster (recent candle history for the tools, what the server supports); in the GitHub version, the last update check.",
          ],
          ['A database file', 'The instrument lists from your server, used for search.'],
          [
            "The app's files",
            "A copy of the chart setup from your OpenAlgo web, and the chart's study code from your server (in the cache folder).",
          ],
          [
            "The app's cache folder",
            "A backup file or a tool's export, written only when you choose to share it.",
          ],
        ]}
      />
      <P>
        The app does not keep your orders, positions, holdings or funds: it reads them from your server each time.
      </P>

      <H3>Logs and diagnostics</H3>
      <P>
        The app keeps a short log (the last 500 lines) in memory only, never in a file, with tokens, codes and keys
        masked. It is gone when Android ends the app. Account, “Diagnostics” shows a report about the connection and
        the last log lines, masked again; “Copy diagnostics” puts it on the clipboard only when you tap it, and
        nothing is sent anywhere.
      </P>

      <H3>Backups</H3>
      <P>
        Android’s cloud backup is turned off for this app, so none of its data goes into your Google backup. From
        version 0.4.0 the app’s data is also left out of direct phone-to-phone transfers when you move to a new
        phone.
      </P>
      <P>
        The app’s own backup (Account, “Back up and restore”) writes a file only when you ask for it. The file holds
        your watchlists, chart drawings, chart settings and saved strategies; it never holds the sign-in or the server
        address. Android’s share sheet then lets you choose where it goes (for example Files, Google Drive or email);
        that destination’s terms apply.
      </P>

      <H3>Permissions</H3>
      <Table
        head={['Android permission', 'What the app uses it for']}
        rows={[
          [<>Internet ({code('INTERNET')})</>, 'Talking to your server.'],
          [
            <>Network state ({code('ACCESS_NETWORK_STATE')}, {code('ACCESS_WIFI_STATE')})</>,
            'Knowing whether the phone is online, so it retries when the network comes back.',
          ],
          [<>Vibration ({code('VIBRATE')})</>, 'Light haptic feedback.'],
          [
            <>Biometrics ({code('USE_BIOMETRIC')}, {code('USE_FINGERPRINT')})</>,
            'The app lock. Android shows the fingerprint, face or PIN prompt; the app only learns whether it succeeded.',
          ],
          [
            <>Screen capture detection ({code('DETECT_SCREEN_CAPTURE')})</>,
            'Declared by the library that hides the app\'s content from screenshots and the recent-apps screen when you turn that on (Account, "Hide content in screenshots and recent apps"). The app does nothing when a screenshot is taken.',
          ],
          [
            <>Install referrer service ({code('BIND_GET_INSTALL_REFERRER_SERVICE')})</>,
            'Declared by a library the app includes. The app never asks where it was installed from.',
          ],
          [
            code('in.openalgo.mobile.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'),
            "Internal to the app (added by Android's support library); it grants nothing to other apps.",
          ],
        ]}
      />
      <P>
        The app does not ask for location, camera, microphone, contacts, phone, SMS, notifications, photos or shared
        storage, and it does not use the advertising ID.
      </P>

      <H3>How long data is kept, and how to delete it</H3>
      <Bullets
        items={[
          <>
            <strong className="text-on-surface">On your phone.</strong> Until you remove it. Account, “Sign out of
            this device” deletes the sign-in on the phone and asks your server to end it; tick “Also delete watchlists
            and saved data on this phone” to delete your content as well. The server address and your settings stay,
            so you can sign in again. Clearing the app’s storage in Android’s settings, or uninstalling the app,
            deletes everything the app keeps.
          </>,
          <>
            <strong className="text-on-surface">On your server.</strong> What your server keeps (for example its order
            logs and its list of signed-in devices) is up to whoever runs it. Your OpenAlgo web’s Connected devices
            page signs this phone out at any time.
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
          "The sign-in tokens are kept in Android's secure storage, sent only to your server, and never put in a log, a backup file or the chart and tool pages.",
          'The chart and tool pages run with no network access of their own and can only ask the app for a fixed set of requests to your server.',
          'The app lock (on by default when the phone has a screen lock) asks for your fingerprint, face or PIN after the app has been in the background for the time you set.',
        ]}
      />

      <H3>Children</H3>
      <P>
        OpenAlgo Mobile is meant for adults who hold a broker account and run OpenAlgo. It is not directed to
        children.
      </P>

      <H3>Changes and contact</H3>
      <P>
        When the app’s handling of data changes, this section changes with a new effective date; the history of the
        text is public in the app’s source repository,{' '}
        <a href="https://github.com/marketcalls/openalgo-mobile" className="text-primary hover:underline">
          github.com/marketcalls/openalgo-mobile
        </a>
        , where questions and reports can also be filed as issues. For privacy questions you can also write to the
        email address under Contact, below. OpenAlgo Mobile is free software under the AGPL-3.0 licence.
      </P>
    </section>
  )
}
