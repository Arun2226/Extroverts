import { Blobs, Button, Mark } from '../components/Primitives.jsx';
import { useSignup } from '../context/SignupContext.jsx';

export function Splash() {
  const { go } = useSignup();

  return (
    <section aria-label="Welcome" className="fixed inset-0 flex flex-col overflow-y-auto bg-ink animate-paneIn">
      {/* colour field, dark ridge, and a fade into the black lower half */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[78%] overflow-hidden">
        <Blobs />
        <div className="absolute -inset-x-[14%] bottom-[-2%] h-[62%] bg-hill" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[34%] bg-fade-to-ink" />

      <div aria-hidden="true" className="absolute inset-x-0 top-[29%] z-[2] flex justify-center animate-markIn lg:top-[26%]">
        <Mark size="lg" />
      </div>

      <div className="relative z-[2] mx-auto flex min-h-screen-d w-full max-w-[520px] flex-[1_0_auto] flex-col justify-end px-6 pb-safe-bottom pt-safe-top text-center lg:max-w-[640px] lg:pb-16">
        <p className="mb-1 text-[clamp(17px,4.6vw,21px)] font-bold uppercase tracking-[.04em]">An app only for</p>
        <h1 className="mb-[22px] text-[clamp(38px,11.5vw,58px)] font-extrabold uppercase leading-[1.02] tracking-[.006em]">
          Extroverts
        </h1>
        <p className="mb-[22px] text-[clamp(15px,4.2vw,18px)] leading-[1.45]">
          <span className="text-danger">Warning:</span> Entering may lead to spontaneous dancing and unsolicited
          high-fives!
        </p>
        <Button onClick={() => go('terms')}>Continue</Button>
      </div>
    </section>
  );
}
