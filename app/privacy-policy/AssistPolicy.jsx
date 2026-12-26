// The privacy policy of OpenAlgo Assist: the plugin for ChatGPT and Codex and its server,
// mcp.openalgo.in (marketcalls/openalgo-assist). English only: it is the text its listing declares.
// It describes server/src/index.ts (what is logged, the rate limiter) and server/wrangler.jsonc
// (Cloudflare's own request logs are off). Change it whenever one of them changes.

import { P, H3, B, A, Bullets } from './policyText'

export default function AssistPolicy() {
  return (
    <section id="openalgo-assist" className="scroll-mt-24">
      <h2 className="text-headline-sm mb-2 text-on-surface">OpenAlgo Assist</h2>
      <p className="font-label text-label-md text-on-surface-variant mb-6">Effective 26 December 2026</p>

      <P>
        This part of the policy covers <A href="/assist">OpenAlgo Assist</A>: the plugin for ChatGPT and Codex, and the
        server it uses, mcp.openalgo.in, also when you connect that server to another AI app such as Claude. It is
        published by Openflare Technologies (<A href="https://openflare.in">openflare.in</A>). In it, “we” means that
        publisher, and “your AI app” means the app in which you use OpenAlgo Assist.
      </P>

      <H3>In short</H3>
      <Bullets
        items={[
          'OpenAlgo Assist looks things up in the OpenAlgo documentation and checks scripts and workflows. You need no account and no login with us.',
          'It has no connection to your OpenAlgo or your broker. It cannot see your orders, positions, holdings or funds.',
          'Our server receives only the request that your AI app sends to it. It uses the request to write the answer and does not store it.',
          'We use no advertising, no tracking and no analytics about people. We do not sell data, and we do not use your requests to train AI models.',
        ]}
      />

      <H3>What our server receives</H3>
      <P>
        When the assistant looks something up, your AI app sends a request to our server. It holds the name of the tool and
        what the assistant wrote for it: search words, the name of an indicator, a symbol, or, if you want it checked, a
        script or a workflow. The assistant chooses this from your conversation, so it can contain words or code that you
        entered. Your AI app may add technical details of its own, for example a language, an approximate region or an
        anonymous number. We do not use them and do not record them.
      </P>
      <P>
        Like every request on the internet, it comes with an IP address. To protect the server from overload, we use the
        IP address for a few seconds to count requests, with a counter of our host Cloudflare. We do not log it.
      </P>
      <P>
        Our server does not receive your whole conversation, and it never asks for your name, your email address, a
        password, a broker login or an API key. Please do not enter any of these in the chat. If you did, change the
        password or create a new key.
      </P>

      <H3>What we keep</H3>
      <P>
        Your request is held in memory while the answer is made. Then it is gone. We do not write it to a file, a database
        or a log.
      </P>
      <P>
        We log which tool was used, when, how long it took and whether it worked. If an error happens inside our program,
        we also log a technical message. These entries do not contain your question, your script, your workflow or your IP
        address. Our host keeps them for at most 7 days.
      </P>

      <H3>Who else is involved</H3>
      <Bullets
        items={[
          <>
            <B>Cloudflare</B> hosts the server. Every request passes through its network, where the encrypted connection
            ends. Cloudflare handles the request for us and sees technical data such as the IP address and the time. It
            can do this in countries other than yours. See{' '}
            <A href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</A>.
          </>,
          <>
            <B>The company behind your AI app</B>, for example OpenAI for ChatGPT and Codex. It handles your conversation
            under its own terms and privacy policy, not under this one. Your settings there decide what it keeps.
          </>,
        ]}
      />
      <P>
        ChatGPT calls our server from OpenAI’s computers. Codex and other apps on your own computer call it directly, so
        the IP address is that of your internet connection. We share the requests with no one else.
      </P>

      <H3>Children</H3>
      <P>OpenAlgo Assist is about trading and is made for adults. It is not meant for anyone under 18.</P>

      <H3>Your rights</H3>
      <P>
        Because we store no requests and no accounts, we normally hold nothing that we could connect to you. Depending on
        where you live, the law may give you rights over your personal data, for example to see it, correct it or have it
        deleted, and to complain to an authority. To use them, or to ask a question, write to us (Contact, below).
      </P>

      <P>
        The <A href="/assist/terms">terms of use of OpenAlgo Assist</A> are on their own page.
      </P>
    </section>
  )
}
