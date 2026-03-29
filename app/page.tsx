import Image from 'next/image'
import WaitlistForm from '@/components/WaitlistForm'

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-brand">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    title: 'Find by dish',
    description: `Search for what you're craving, not just where to go. The best ramen or birria in your city, ranked.`,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#6B7C44]">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Rate the dish, not the vibe',
    description: 'Review individual menu items. Your friends know exactly what to order before they even arrive.',
    olive: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-brand">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Follow your friends',
    description: 'A social feed of what people you trust are eating. Real opinions, real people, real dishes.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#6B7C44]">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Map view',
    description: 'Explore top-rated dishes around you on a live map. Spot gems in your neighborhood instantly.',
    olive: true,
  },
]

const mockDishes = [
  { emoji: '🍜', name: 'Tonkotsu Ramen', restaurant: 'Ramen Danbo', rating: '4.9', bg: 'bg-brand-light' },
  { emoji: '🌮', name: 'Birria Tacos', restaurant: 'Tacos El Asador', rating: '4.8', bg: 'bg-green-50' },
  { emoji: '🍣', name: 'Omakase Set', restaurant: "Shiro's Sushi", rating: '4.9', bg: 'bg-blue-50' },
]

const friends = [
  { initials: 'MK', name: 'Maya K.', action: 'rated Birria Tacos ★ 5.0', color: 'bg-brand-light text-brand-dark' },
  { initials: 'TR', name: 'Tom R.', action: 'favorited Omakase Set', color: 'bg-blue-50 text-blue-700' },
  { initials: 'JL', name: 'Jamie L.', action: 'rated Pad Thai ★ 4.5', color: 'bg-green-50 text-green-700' },
  { initials: 'SR', name: 'Sara R.', action: 'tried Tuna Tartare', color: 'bg-brand-light text-brand-dark' },
]

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-[158px] bg-gray-100 rounded-[22px] border border-gray-200 p-3 flex-shrink-0">
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {children}
      </div>
    </div>
  )
}

function ScreenHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="px-2.5 pt-2.5 pb-2 border-b border-gray-100">
      <p className="text-[10px] font-medium text-gray-800">{title}</p>
      <p className="text-[9px] text-gray-400 mt-0.5">{subtitle}</p>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-14 md:py-20">

        {/* Badge */}
        <div className="animate-fade-up animate-delay-100">
          <span className="inline-flex items-center gap-1.5 bg-[#ECF5C3] text-[#4C6424] text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6B7C44] inline-block" />
            Coming soon
          </span>
        </div>

        {/* Hero */}
        <div className="animate-fade-up animate-delay-200">
          <h1 className="font-serif text-[clamp(3rem,9vw,5.5rem)] leading-none tracking-[-0.02em] text-gray-900 flex items-center gap-4 mb-3">
            <Image
              src="/logo_cropped.png"
              alt="DishWhere"
              width={328}
              height={328}
              style={{ height: '1em', width: 'auto', marginLeft: 0 }}
              className="block"
            />
            Dish<em className="text-brand">Where</em>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 font-light leading-relaxed mb-8">
            Discover great dishes. Remember the good ones. Skip the vibe reviews.
          </p>
        </div>

        {/* Waitlist form */}
        <div className="animate-fade-up animate-delay-300 mb-14">
          <WaitlistForm />
        </div>

        {/* Divider */}
        <div className="animate-fade-up animate-delay-400">
          <hr className="border-gray-200 mb-10" />
        </div>

        {/* Features */}
        <div className="animate-fade-up animate-delay-400 mb-14">
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#6B7C44] mb-5">Features</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden">
            {features.map((f) => (
              <div key={f.title} className="bg-white p-5">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${'olive' in f && f.olive ? 'bg-[#ECF5C3]' : 'bg-brand-light'}`}>
                  {f.icon}
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">{f.title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our story */}
        <div className="animate-fade-up animate-delay-400">
          <hr className="border-gray-200 mb-10" />
          <div className="mb-14 max-w-[600px]">
            <p className="text-[11px] font-medium tracking-widest uppercase text-[#6B7C44] mb-5">Our story</p>
            <p className="text-base text-gray-600 leading-relaxed mb-4">
              DishWhere started from two frustrations. First — great restaurants get buried under three-star Yelp reviews because the wait was long or the server was having a bad day, even when the food is exceptional. Second — you finally find a great spot, order half the menu, love it, and three months later you can't remember what you actually had.
            </p>
            <p className="text-base text-gray-600 leading-relaxed">
              The fix felt obvious: review the dish, not the experience. A hole-in-the-wall run by a family who's been perfecting their recipes for twenty years deserves to be found — even if they're a little understaffed on a Friday night. And when you do find something worth going back for, you should be able to remember exactly what to order. That's DishWhere. Honest reviews for the food itself, from people who actually ate it.
            </p>
          </div>
        </div>

        {/* Phone mockups */}
        <div className="animate-fade-up animate-delay-500 mb-14">
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#6B7C44] mb-5">A peek at the app</p>
          <div className="flex gap-4 flex-wrap">

            {/* Dish feed */}
            <div>
              <PhoneFrame>
                <ScreenHeader title="Top dishes near you" subtitle="Seattle, WA" />
                {mockDishes.map((d) => (
                  <div key={d.name} className="flex items-center gap-2 px-2.5 py-2 border-b border-gray-100 last:border-0">
                    <div className={`w-8 h-8 rounded-md ${d.bg} flex items-center justify-center text-base flex-shrink-0`}>
                      {d.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-medium text-gray-800 truncate">{d.name}</p>
                      <p className="text-[9px] text-gray-400">{d.restaurant}</p>
                    </div>
                    <p className="text-[9px] font-medium text-brand">{d.rating}</p>
                  </div>
                ))}
              </PhoneFrame>
              <p className="text-[11px] text-gray-400 text-center mt-2">Dish feed</p>
            </div>

            {/* Map */}
            <div>
              <PhoneFrame>
                <ScreenHeader title="Nearby" subtitle="Top-rated dishes" />
                <div className="h-[72px] bg-gray-50 relative overflow-hidden">
                  {/* Grid lines */}
                  {[33, 66].map((p) => (
                    <div key={`h${p}`} className="absolute w-full border-t border-gray-200" style={{ top: `${p}%` }} />
                  ))}
                  {[25, 55, 80].map((p) => (
                    <div key={`v${p}`} className="absolute h-full border-l border-gray-200" style={{ left: `${p}%` }} />
                  ))}
                  {/* Pins */}
                  <div className="absolute w-3 h-3 rounded-full bg-brand border-2 border-white" style={{ top: '30%', left: '45%' }} />
                  <div className="absolute w-2 h-2 rounded-full bg-brand border border-white" style={{ top: '55%', left: '22%' }} />
                  <div className="absolute w-2 h-2 rounded-full bg-brand border border-white" style={{ top: '20%', left: '70%' }} />
                  <div className="absolute w-2 h-2 rounded-full bg-brand border border-white" style={{ top: '65%', left: '62%' }} />
                </div>
                <div className="flex items-center gap-2 px-2.5 py-2">
                  <div className="w-8 h-8 rounded-md bg-brand-light flex items-center justify-center text-base flex-shrink-0">🍜</div>
                  <div>
                    <p className="text-[10px] font-medium text-gray-800">Tonkotsu Ramen</p>
                    <p className="text-[9px] text-gray-400">0.3 mi away · 4.9</p>
                  </div>
                </div>
              </PhoneFrame>
              <p className="text-[11px] text-gray-400 text-center mt-2">Map view</p>
            </div>

            {/* Social feed */}
            <div>
              <PhoneFrame>
                <ScreenHeader title="Friends' feed" subtitle="Recent activity" />
                <div className="p-2.5 space-y-2.5">
                  {friends.map((f) => (
                    <div key={f.name} className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full text-[9px] font-medium flex items-center justify-center flex-shrink-0 ${f.color}`}>
                        {f.initials}
                      </div>
                      <div>
                        <p className="text-[9px] font-medium text-gray-800">{f.name}</p>
                        <p className="text-[9px] text-gray-400">{f.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </PhoneFrame>
              <p className="text-[11px] text-gray-400 text-center mt-2">Social feed</p>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} DishWhere</p>
        </div>

      </div>
    </main>
  )
}
