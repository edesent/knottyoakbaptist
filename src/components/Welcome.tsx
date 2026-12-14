import { site } from "@/lib/site";
import { OakLeaf } from "./Mark";

export default function Welcome() {
  return (
    <section id="welcome" className="relative py-28 md:py-36 bg-paper-grain overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Pastor portrait — placeholder */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] max-w-sm mx-auto lg:max-w-none">
              <div className="absolute -inset-4 bg-forest-800/90 rounded-sm -rotate-2" />
              <div className="relative w-full h-full rounded-sm overflow-hidden shadow-xl">
                <img
                  src="/776.png"
                  alt="Pastor Justin Martin"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-paper px-5 py-3 shadow-lg">
                <p className="eyebrow text-brass-dark">{site.pastor.shortName}</p>
                <p className="font-serif text-xl text-ink mt-1">Our Pastor</p>
              </div>
            </div>
          </div>

          {/* Letter from the pastor */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5 text-brass">
              <OakLeaf className="w-5 h-5" />
              <p className="eyebrow">A Word of Welcome</p>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink font-medium leading-[1.05] tracking-tight">
              Welcome to
              <span className="block italic text-forest-800 mt-1">
                Knotty Oak Baptist Church.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-lg text-ink-body leading-relaxed max-w-2xl">
              <p>
                I first walked in here as a teenager who had never been to
                church. I didn&rsquo;t have it figured out, and nobody expected
                me to. They treated me like I already belonged. The more I
                watched them, the more I could see they were real. Nobody was
                putting on a show. That made me take what they believed
                seriously, and I wanted what they had. That&rsquo;s how I came
                to Jesus. It changed everything for me, and now I get to pastor
                the same church that loved me.
              </p>
              <p>
                Jesus changed my life, and He can change yours. If you&rsquo;re
                looking for somewhere to belong, or you have questions about
                God, come see for yourself.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <p className="font-serif italic text-xl text-ink">
                {site.pastor.name}
              </p>
              <div className="h-5 w-px bg-ink-faint" />
              <a
                href={`tel:${site.phones.pastorTel}`}
                className="text-sm font-medium text-forest-700 hover:text-forest-900 transition-colors"
              >
                {site.phones.pastor}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
