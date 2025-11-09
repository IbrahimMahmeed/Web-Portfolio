import { useState, useEffect } from 'react';
import { Code, Palette, Smartphone, ExternalLink, Github, Linkedin, Mail, Download, Menu, X } from 'lucide-react';

function App() {
  const [activeSlide, setActiveSlide] = useState<'design' | 'website'>('design');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeSlide]);

  const designProjects = [
    {
      title: 'Label Aesthetic',
      description: 'Keindahan sejati lahir dari ketulusan hati, sebagaimana Islam mengajarkan tentang ihsan dalam setiap ibadah.',
      image: '/preview/Stay Strong For Yourself.png',
      tags: ['Python', 'WebSocket', 'Docker', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Food Menu',
      description: 'Rasakan kelezatan istimewa dalam sajian - menu spesial yang dirancang untuk memanjakan selera anda.',
      image: '/preview/g6.jpg',
      tags: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Buku Hidayah',
      description: 'Hidayah, sebuah perjalanan makna yang tertulis indah untuk jiwa yang mencari pencerahan.',
      image: '/preview/HIDAYAH.png',
      tags: ['Vue.js', 'Chart.js', 'OpenWeather API', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Isra Miraj',
      description: 'Memperingati Isra Miraj Nabi Muhammad SAW – sebuah peristiwa agung penuh hikmah dan kemuliaan.',
      image: '/preview/isra.jpg',
      tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Camp Muay Thai',
      description: 'Muay Thai – seni bela diri yang mengajarkan kekuatan, disiplin, dan kehormatan.',
      image: '/preview/Muay Thai Art.jpg',
      tags: ['Python', 'TensorFlow', 'FastAPI', 'Redis'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'Rasa Ketenangan',
      description: 'Ketika rasa berpadu dengan seni, lahirlah keindahan yang tak hanya dinikmati lidah, tapi juga mata.',
      image: '/preview/baim.jpg',
      tags: ['Python', 'WebSocket', 'Docker', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#'
    }
  ];

  const webProjects = [
    {
      title: 'ShopAria - E-Commerce',
      description: 'Website E-Commerce modern yang menggabungkan gaya elegan dan performa tinggi. Dibangun dengan React, Vite, dan Tailwind CSS untuk tampilan premium, responsif, dan mudah digunakan di berbagai perangkat.',
      image: '/preview/shoparia.png',
      tags: ['React', 'Vite', 'Tailwind', 'Netlify'],
      liveUrl: 'https://shoparia.netlify.app',
      githubUrl: '#'
    },
    {
      title: 'Pondok Pesantren Al-Furqan',
      description: 'Wajah digital lembaga pendidikan Islam yang menanamkan nilai Al-Qur’an dan Sunnah dalam kehidupan santri. Dibangun dengan desain minimalis dan modern menggunakan React, Vite, dan Tailwind CSS untuk tampilan bersih, cepat, dan mudah diakses.',
      image: '/preview/Al Furqan.png',
      tags: ['React', 'Vite', 'Tailwind', 'Netlify'],
      liveUrl: 'https://pp-alfurqan-by-ibrahim.netlify.app',
      githubUrl: '#'
    },
    {
      title: 'Login Page Website Pondok Al-Furqan',
      description: 'Halaman login utama untuk sistem website Pondok Al-Furqan. Dirancang dengan Laravel/HTML statis, berfokus pada kecepatan, keamananf. Tampil modern dan responsif agar mudah diakses baik oleh admin maupun santri.',
      image: '/preview/Login Page Web.png',
      tags: ['React', 'Vite', 'Tailwind', 'Netlify'],
      liveUrl: 'https://login-page-by-ibrahim-mahmoud.netlify.app',
      githubUrl: '#'
    }
  ];

  const skills = [
    { name: 'Frontend Development', level: 90, icon: Code },
    { name: 'UI/UX Design', level: 85, icon: Palette },
    { name: 'Mobile Development', level: 95, icon: Smartphone }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0b0015] to-black relative overflow-hidden">
      {/* Interactive Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-float-slow" style={{ top: '10%', left: '10%' }}></div>
        <div className="absolute w-[400px] h-[400px] bg-gradient-to-l from-purple-500/15 to-blue-500/15 rounded-full blur-2xl animate-float-delayed" style={{ bottom: '10%', right: '10%' }}></div>
        <div className="absolute w-[300px] h-[300px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-float-medium" style={{ top: '50%', right: '20%' }}></div>
        <div className="absolute w-[200px] h-[200px] bg-blue-500/20 rounded-full blur-xl animate-pulse" style={{ left: '15%', top: '30%' }}></div>

        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/40 rounded-full animate-float"
            style={{
              left: `${i * 12 + 10}%`,
              top: `${i * 10 + 15}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${5 + i}s`
            }}
          ></div>
        ))}
      </div>

      {/* Header - Sticky */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/80 backdrop-blur-xl transition-all duration-300">
        <div className="container mx-auto px-4 flex h-16 items-center justify-between">
          <div className="flex items-center">
            <a className="flex items-center space-x-2 group" href="#">
              <span className="font-bold text-blue-400 text-xl group-hover:scale-105 transition-transform duration-200">
                Portfolio
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#about" className="relative transition-colors hover:text-blue-400 group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#projects" className="relative transition-colors hover:text-blue-400 group">
              Projects
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#skills" className="relative transition-colors hover:text-blue-400 group">
              Skills
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="relative transition-colors hover:text-blue-400 group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          <div className="hidden md:flex items-center">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-gray-700 bg-transparent hover:bg-blue-500/10 hover:border-blue-400 h-9 px-3 hover:scale-105 transition-all duration-300">
              <Download className="mr-2 h-4 w-4" />
              Resume
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-gray-800">
            <nav className="flex flex-col space-y-4 p-4">
              <a href="#about" className="text-white hover:text-blue-400 transition-colors" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#projects" className="text-white hover:text-blue-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Projects</a>
              <a href="#skills" className="text-white hover:text-blue-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Skills</a>
              <a href="#contact" className="text-white hover:text-blue-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</a>
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-gray-700 bg-transparent hover:bg-blue-500/10 h-9 px-3">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center space-y-8 animate-on-scroll">
          <h1 className="font-['Outfit'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-white">Hi, I'm </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] font-extrabold">
              Ibrahim Mahmoud
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed font-light">
            Saya pengembang full-stack yang bersemangat menciptakan pengalaman web yang indah sekaligus fungsional.
            Saya berfokus pada framework <span className="text-blue-400 font-medium">JavaScript modern</span> dan
            desain yang benar-benar berpusat pada pengguna.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects"
               className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-xl shadow-lg hover:scale-105 transition transform">
                View My Work
            </a>
            <a href="#contact"
               className="px-6 py-3 border border-gray-500 text-gray-300 font-medium rounded-xl hover:bg-gray-800/50 transition">
                Get In Touch
            </a>
          </div>

          <div className="flex justify-center gap-5 mt-10">
            <a href="https://github.com/ibrahimmehmoud" target="_blank" rel="noopener noreferrer"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Github className="h-5 w-5 relative z-10" />
            </a>

            <a href="https://linkedin.com/in/ibrahimmehmoud" target="_blank" rel="noopener noreferrer"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 via-sky-500 to-cyan-400 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Linkedin className="h-5 w-5 relative z-10" />
            </a>

            <a href="mailto:irhabysholeh@gmail.com"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Mail className="h-5 w-5 relative z-10" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto px-4 py-24 relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center animate-on-scroll">
          <div className="space-y-8">
            <h2 className="text-[42px] font-extrabold tracking-tight leading-tight
                 bg-gradient-to-r from-white via-cyan-100 to-purple-200
                 bg-clip-text text-transparent">
              Tentang Aku
            </h2>

            <p className="text-lg leading-relaxed text-gray-300">
              kenalin Saya <span className="font-semibold text-cyan-300">Ibrahim Irhabana Mahmud,</span> yang bersemangat menciptakan
              <span className="text-purple-300"> solusi digital berdampak</span>. Berbekal pengalaman lebih dari setahun,
              perjalanan saya dimulai dari rasa penasaran tentang dunia web dan kini berkembang menjadi kecintaan
              dalam merancang <span className="font-medium text-cyan-200">pengalaman pengguna yang luar biasa</span>.
            </p>
            <p className="text-lg leading-relaxed text-gray-400">
               seorang pelajar kelahiran 1 Mei 2008 yang sedang mendalami bidang 
              <span className="text-cyan-300"> Frontend Development sekaligus Desain</span>, Saya memiliki minat besar dalam kegiatan mendaki, berdakwah, fotografi, serta menciptakan hal-hal baru yang kreatif dan bermanfaat.
            </p>
          </div>  

          <div className="flex justify-center">
            <div className="relative w-[280px] h-[280px] bg-gradient-to-br from-purple-600 via-cyan-500 to-blue-600 shadow-2xl shadow-purple-500/30 p-[6px] rounded-3xl hover:scale-105 transition-transform duration-700">
              <img src="/preview/project4/portfolio.jpg"
                alt="Ibrahim Mahmoud"
                className="w-full h-full object-cover shadow-xl rounded-2xl">
              </img>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container mx-auto px-4 py-24 relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4 animate-on-scroll">
            <h2 className="text-4xl font-bold tracking-tight text-white">My Portfolio</h2>
            <p className="mx-auto max-w-[600px] text-gray-300 text-lg font-light leading-relaxed">
              Berikut adalah beberapa proyek terbaru saya yang menampilkan keterampilan dan passion saya dalam pengembangan.
            </p>
          </div>

          {/* Slide Tabs */}
          <div className="flex justify-center gap-4 animate-on-scroll">
            <button
              onClick={() => setActiveSlide('design')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeSlide === 'design'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800 border border-gray-700'
              }`}
            >
              Design Projects
            </button>
            <button
              onClick={() => setActiveSlide('website')}
              className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeSlide === 'website'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800 border border-gray-700'
              }`}
            >
              Website Projects
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {(activeSlide === 'design' ? designProjects : webProjects).map((project, index) => (
              <div
                key={index}
                className="project-card rounded-lg border border-gray-800 bg-gray-900/30 backdrop-blur-lg shadow hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 animate-on-scroll overflow-hidden group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold leading-none tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="pt-6 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-purple-900/30 text-secondary-foreground hover:bg-purple-600 hover:scale-105 transition-all duration-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-3 flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 hover:scale-105 transition-transform duration-200 shadow-lg hover:shadow-purple-500/25"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Kunjungi
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-gray-700 bg-transparent hover:bg-purple-900/20 hover:border-purple-400 h-9 w-9 hover:scale-105 transition-transform duration-200"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="container mx-auto px-4 py-24 relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4 animate-on-scroll">
            <h2 className="text-4xl font-bold tracking-tight text-white">Skills</h2>
            <p className="mx-auto max-w-[600px] text-gray-300 text-lg font-light leading-relaxed">
              Teknologi dan alat yang saya gunakan untuk mewujudkan ide-ide.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={index}
                  className="rounded-lg border border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow text-center group hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-1 animate-on-scroll"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="p-6">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-all duration-300 group-hover:scale-110">
                      <IconComponent className="h-8 w-8 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-xl font-semibold leading-none tracking-tight text-white group-hover:text-blue-400 transition-colors duration-300">
                      {skill.name}
                    </h3>
                  </div>
                  <div className="p-6 pt-0">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm font-medium">
                        <span>Kemahiran</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-gray-700 overflow-hidden">
                        <div
                          className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto px-4 py-24 relative z-10">
        <div className="space-y-12">
          <div className="text-center space-y-4 animate-on-scroll">
            <h2 className="text-4xl font-bold tracking-tight text-white">Hubungi Kami</h2>
            <p className="text-gray-300 text-lg font-light leading-relaxed">
              Saya selalu tertarik pada peluang baru dan kolaborasi. Mari kita ciptakan sesuatu yang luar biasa bersama-sama!
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Contact Form */}
            <div className="rounded-lg border border-purple-500/20 bg-gray-900/80 backdrop-blur-lg shadow-lg shadow-purple-900/20 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 animate-on-scroll">
              <div className="p-6">
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-semibold text-white">Kirimkan Pesan Pada Saya</h3>
                  <p className="text-sm text-gray-300">Saya akan menghubungi anda secepatnya.</p>
                </div>
              </div>
              <div className="p-6 pt-0 space-y-6">
                <form className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">Nama</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Nama Kamu"
                        className="flex h-10 w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 py-2 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email.Kamu@example.com"
                        className="flex h-10 w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 py-2 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Pesan</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Ceritakan tentang proyek anda..."
                      rows={5}
                      className="flex w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 py-2 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all duration-200 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-md h-10 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>

            {/* Profile Card */}
            <div className="rounded-lg border border-purple-500/20 bg-gray-900/80 backdrop-blur-lg shadow-lg shadow-purple-900/20 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 animate-on-scroll p-6 flex flex-col items-center justify-center">
              <div className="relative w-40 h-40 mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-600 rounded-full animate-pulse"></div>
                <img
                  src="/preview/project4/portfolio.jpg"
                  alt="Profile"
                  className="relative w-full h-full object-cover rounded-full ring-4 ring-purple-500/30 shadow-xl transform transition duration-500 hover:scale-110"
                />
              </div>

              <h3 className="text-2xl font-semibold text-white mb-4">Tentang Saya</h3>
              <ul className="space-y-3 text-gray-300 text-lg text-center">
                <li><strong className="text-blue-400">Email:</strong> irhabysholeh@gmail.com</li>
                <li><strong className="text-blue-400">Alamat:</strong> Surabaya, Kenjeran</li>
                <li><strong className="text-blue-400">Tanggal Lahir:</strong> 1 Mei 2008</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-10 bg-[#05000c]/80 backdrop-blur-xl">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-fuchsia-500/40 via-blue-500/40 to-purple-500/40 blur-sm"></div>

        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 relative z-10">
          <div className="text-center md:text-left text-sm text-gray-400">
            © 2025 <span className="font-semibold text-white">Ibrahim Mahmoud</span>
            <span className="text-gray-500"> | Semua hak dilindungi Undang-undang.</span>
          </div>

          <div className="flex space-x-5">
            <a href="https://github.com/ibrahimmehmoud" target="_blank" rel="noopener noreferrer"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Github className="h-5 w-5 relative z-10" />
            </a>

            <a href="https://linkedin.com/in/ibrahimmehmoud" target="_blank" rel="noopener noreferrer"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-400 via-sky-500 to-cyan-400 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Linkedin className="h-5 w-5 relative z-10" />
            </a>

            <a href="mailto:irhabysholeh@gmail.com"
               className="relative group h-11 w-11 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-all duration-500 hover:scale-110">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-lg transition duration-500"></span>
                <Mail className="h-5 w-5 relative z-10" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
