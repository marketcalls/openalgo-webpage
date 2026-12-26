import { withOg } from "@/lib/og"
import { P, H3, B, A, Bullets } from "@/app/privacy-policy/policyText"

// The terms that OpenAlgo Assist's listing in the plugin directory points to. English only. They are for
// OpenAlgo Assist alone, not for the OpenAlgo software, which has its own licence (/licensing).
export const metadata = withOg(
  {
    title: { absolute: "OpenAlgo Assist: Terms of Use" },
    description:
      "The terms of use of OpenAlgo Assist, the read-only assistant for ChatGPT, Codex, Claude and other AI apps: what it does, no investment advice, your responsibilities and liability.",
  },
  "assist",
  "/assist/terms",
)

export default function AssistTerms() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="mb-10">
        <h1 className="text-display-md mb-4 text-on-surface">OpenAlgo Assist: Terms of Use</h1>
        <p className="font-label text-label-md text-on-surface-variant">Effective 26 December 2026</p>
      </div>

      <P>
        These terms are for <A href="/assist">OpenAlgo Assist</A>: the plugin for ChatGPT and Codex, and its server,
        mcp.openalgo.in, also when you connect that server to another AI app such as Claude. The publisher is Openflare
        Technologies (<A href="https://openflare.in">openflare.in</A>), called “we” here. By using OpenAlgo Assist you
        accept these terms. If you do not accept them, please do not use it.
      </P>

      <H3>1. What it does</H3>
      <P>
        OpenAlgo Assist helps you understand OpenAlgo and build your own indicators, alerts, scanners and backtests with
        it. It reads the OpenAlgo documentation, and it checks scripts and workflows. It has no connection to your
        OpenAlgo or your broker, and it cannot place, change or cancel an order. It is free of charge.
      </P>

      <H3>2. No investment advice</H3>
      <P>
        OpenAlgo Assist is for research and learning. Nothing it says is a recommendation to buy, sell or hold anything,
        and it is not investment, legal or tax advice. We are not your broker and not your adviser. A backtest is a
        calculation on past prices with assumptions; it does not predict results. You can lose money when you trade, with
        some products more than you put in. The decisions are yours, and so is the responsibility for them.
      </P>

      <H3>3. Check the answers</H3>
      <P>
        The answers are written by the AI of the app that you use, for example ChatGPT. They can be wrong, incomplete or
        out of date, even when they name a page of the documentation. Read and test code, settings and workflows before
        you use them. Try everything that can lead to an order in OpenAlgo’s sandbox mode first.
      </P>

      <H3>4. Your responsibilities</H3>
      <Bullets
        items={[
          'You are at least 18 years old.',
          'You keep passwords, one-time codes, API keys and broker logins out of the chat.',
          'You follow the law of your country, the rules of your exchange and your broker, and the terms of your AI app.',
          'You do not disturb the server: no attacks, no attempts to get around its limits, no automated mass requests.',
        ]}
      />

      <H3>5. Your content and ours</H3>
      <P>
        What you enter stays yours. We use it only to answer the request, as the{' '}
        <A href="/privacy-policy#openalgo-assist">privacy policy</A> describes. As far as we have any rights in the code
        that the assistant writes for you, you may use and change it freely. OpenAlgo, its documentation and its tools have
        their own licences, listed under <A href="/licensing">Licensing</A>. The plugin is published under the Apache
        License 2.0 and the server under the AGPL-3.0; for their source code, those licences apply.
      </P>

      <H3>6. Availability</H3>
      <P>
        We run OpenAlgo Assist without a promise that it is always available or free of faults. We may change it, limit it
        or end it at any time.
      </P>

      <H3>7. Liability</H3>
      <P>
        OpenAlgo Assist is provided “as is” and free of charge. As far as the law allows, we give no warranty of any kind,
        and we are not liable for losses that come from using it or from not being able to use it. This includes trading
        losses, lost profits, lost data and decisions made on the basis of an answer. <B>What the law does not let anyone
        exclude stays as it is</B>, and so do your rights as a consumer.
      </P>

      <H3>8. Other companies</H3>
      <P>
        ChatGPT and Codex are products of OpenAI. Other AI apps, brokers and exchanges that are named belong to their
        owners. They do not offer, check or support OpenAlgo Assist.
      </P>

      <H3>9. Changes, law and contact</H3>
      <P>
        We may change these terms; the date at the top shows the current version. The law of India applies. If you use
        OpenAlgo Assist as a consumer in another country, the protection that its law gives you stays in place.
      </P>
      <P>
        Questions: rajandran@openalgo.in, or the community on <A href="/discord">Discord</A>.
      </P>
    </div>
  )
}
