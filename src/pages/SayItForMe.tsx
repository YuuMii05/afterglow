import { Copy, MessageSquare, Send, Share2 } from 'lucide-react';
import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { SegmentedControl } from '../components/SegmentedControl';
import { useToast } from '../components/Toast';
import messages from '../data/messages.json';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { canNativeShare, copyText, nativeShare, smsUrl, whatsappUrl } from '../services/sharing';

const s = strings.sayit;
type RecipientId = (typeof messages.recipients)[number]['id'];

function greetingFor(id: string) {
  return messages.recipients.find((r) => r.id === id)?.greeting ?? '';
}

function compose(recipient: string, message: string) {
  return `${greetingFor(recipient)}\n\n${message}`;
}

export default function SayItForMe() {
  const journey = useJourney();
  const toast = useToast();
  const [params] = useSearchParams();
  const preset = params.get('preset') === 'safety' ? messages.safety : null;
  const options = preset ? [preset, ...messages[journey]] : messages[journey];

  const [recipient, setRecipient] = useState<RecipientId>(preset ? 'trusted' : 'partner');
  const [selected, setSelected] = useState<string | null>(preset?.id ?? null);
  const [text, setText] = useState(preset ? compose('trusted', preset.text) : '');
  const textareaId = useId();
  const empty = text.trim() === '';

  const pick = (id: string, body: string) => {
    setSelected(id);
    setText(compose(recipient, body));
  };

  // The recipient only changes the greeting; the rest of her edits are kept
  const changeRecipient = (id: RecipientId) => {
    const oldGreeting = greetingFor(recipient);
    setRecipient(id);
    setText((t) => (t.startsWith(oldGreeting) ? greetingFor(id) + t.slice(oldGreeting.length) : t));
  };

  const copy = async () => {
    toast((await copyText(text)) ? s.copied : s.copyFailed, 'info');
  };

  return (
    <div className="page-container max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
        <p className="mt-3 text-lg text-muted">{s.text}</p>
      </header>

      <GlassCard>
        <SegmentedControl<RecipientId>
          label={s.recipient}
          value={recipient}
          onChange={changeRecipient}
          options={messages.recipients.map((r) => ({ value: r.id, label: r.label }))}
        />
      </GlassCard>

      <GlassCard>
        <fieldset>
          <legend className="mb-3 font-heading font-medium">{s.choose}</legend>
          <div className="grid gap-3">
            {options.map((m) => {
              const on = selected === m.id;
              return (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-soft border-2 p-4 transition duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                    on ? 'border-accent bg-surface-strong shadow-glow' : 'border-transparent bg-surface-strong/55 hover:bg-surface-strong/90'
                  }`}
                >
                  <input type="radio" name="message" checked={on} onChange={() => pick(m.id, m.text)} className="sr-only" />
                  <MessageSquare className={`mt-1 h-5 w-5 flex-none ${on ? 'text-accent' : 'text-muted'}`} aria-hidden />
                  <span className="text-lg">{m.text}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </GlassCard>

      <GlassCard>
        <label htmlFor={textareaId} className="font-heading font-medium">
          {s.yourMessage}
        </label>
        <textarea
          id={textareaId}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="mt-3 w-full resize-y rounded-soft border border-line/70 bg-surface-strong p-4 text-lg text-ink shadow-glass outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
        />
        {empty && <p className="mt-2 text-sm text-muted">{s.empty}</p>}
        <div className="mt-4 flex flex-wrap gap-3">
          <Button onClick={copy} disabled={empty} icon={<Copy className="h-5 w-5" aria-hidden />}>
            {s.copy}
          </Button>
          {canNativeShare() && (
            <Button variant="secondary" disabled={empty} onClick={() => nativeShare(text)} icon={<Share2 className="h-5 w-5" aria-hidden />}>
              {s.share}
            </Button>
          )}
          {/* Fallbacks open the chosen app with the text filled in; she still presses send herself */}
          {!empty && (
            <>
              <Button href={whatsappUrl(text)} external variant="secondary" icon={<Send className="h-5 w-5" aria-hidden />}>
                {s.whatsapp}
              </Button>
              <Button href={smsUrl(text)} variant="secondary" icon={<MessageSquare className="h-5 w-5" aria-hidden />}>
                {s.sms}
              </Button>
            </>
          )}
        </div>
        <p className="mt-4 text-sm text-muted">{s.never}</p>
      </GlassCard>
    </div>
  );
}
