import Navbar from '@/components/Navbar';

const TEAM = [
  { name: 'Yuki Tanaka', role: 'Founder & CEO', bio: 'Anime enthusiast with a vision for global fan connectivity.' },
  { name: 'Alex Johnson', role: 'Content Director', bio: 'Expert in narrative theory and anime history.' },
  { name: 'Mei Lin', role: 'Lead Developer', bio: 'Merging code and art to build the future of anime discovery.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <Navbar />
      
      <div className="pt-32 pb-24 container mx-auto px-6">
        <section className="text-center mb-24">
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">OUR <span className="text-accent">STORY</span></h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Founded in 2020, AnimeHub was built by fans, for fans. We believe that anime is more than entertainment—it's a medium that inspires, educates, and brings people together.
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="glass rounded-[3rem] overflow-hidden aspect-video relative group">
            <img 
              src="https://images3.alphacoders.com/132/1328276.jpeg" 
              alt="Office" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div>
            <h2 className="text-4xl font-black mb-6 tracking-tight uppercase">Our Mission</h2>
            <p className="text-lg text-gray-400 mb-6 leading-relaxed">
              We strive to provide the most accurate information, thoughtful reviews, and a seamless discovery experience for the global anime community. 
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              Our platform leverages modern technology to ensure you Spend less time searching and more time watching.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-black mb-12 tracking-tight uppercase text-center">Meet the <span className="text-accent">Team</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TEAM.map((member, i) => (
              <div key={i} className="glass p-8 rounded-3xl text-center hover:bg-white/5 transition-all">
                <div className="w-24 h-24 bg-accent/20 rounded-full mx-auto mb-6 flex items-center justify-center font-black text-2xl text-accent">
                  {member.name[0]}
                </div>
                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <p className="text-accent font-bold text-sm uppercase mb-4 tracking-widest">{member.role}</p>
                <p className="text-gray-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="py-12 border-t border-white/5 mt-24">
        <div className="container mx-auto px-6 text-center text-gray-600 text-sm">
          © 2024 AnimeHub. Crafted with Passion.
        </div>
      </footer>
    </main>
  );
}
