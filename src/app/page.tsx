'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import the map to avoid SSR issues
const DynamicMap = dynamic(() => import('../components/ui/InteractiveMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
        <p className="text-emerald-600 font-medium">Loading Interactive Map...</p>
      </div>
    </div>
  )
});

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent hydration errors
  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Full Screen with Video Background */}
      <section id="home" className="relative h-screen overflow-hidden">
        {/* Background - Video with Fallback */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="/images/mangrove-hero.jpg"
          >
            <source src="/videos/mangrove-hero.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
        </div>

        {/* Navigation */}
        <nav className={`absolute w-full top-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-white/90 backdrop-blur-lg shadow-xl' : 'bg-white/10 backdrop-blur-md'
        }`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12">
                  <img
                    src="/images/carbonseva-logo.jpg"
                    alt="CarbonSeva Logo"
                    className="w-full h-full rounded-full object-cover border-2 border-white/50 shadow-lg"
                  />
                </div>
                <div>
                  <h1 className={`text-lg font-bold transition-colors ${
                    isScrolled ? 'text-gray-900' : 'text-white'
                  }`}>
                    CarbonSeva
                  </h1>
                  <p className={`text-xs transition-colors ${
                    isScrolled ? 'text-gray-600' : 'text-white/80'
                  }`}>
                    National Blue Carbon Registry
                  </p>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center space-x-8">
                <Link href="#home" className={`font-medium transition-colors hover:scale-105 transform ${
                  isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300'
                }`}>
                  Home
                </Link>
                <Link href="#projects" className={`font-medium transition-colors hover:scale-105 transform ${
                  isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300'
                }`}>
                  Projects
                </Link>
                <Link href="#partners" className={`font-medium transition-colors hover:scale-105 transform ${
                  isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300'
                }`}>
                  Partners
                </Link>
                <Link href="#about" className={`font-medium transition-colors hover:scale-105 transform ${
                  isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300'
                }`}>
                  About
                </Link>
                <Link href="#contact" className={`font-medium transition-colors hover:scale-105 transform ${
                  isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white/90 hover:text-emerald-300'
                }`}>
                  Contact
                </Link>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <Link 
                  href="/login"
                  className={`px-6 py-2 font-medium border-2 rounded-full transition-all duration-300 hover:scale-105 transform ${
                    isScrolled 
                      ? 'text-gray-700 border-gray-300 hover:border-emerald-500 hover:text-emerald-600' 
                      : 'text-white border-white/50 hover:border-emerald-300 hover:text-emerald-300 hover:bg-white/10'
                  }`}
                >
                  Login
                </Link>
                <Link 
                  href="/register"
                  className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transform"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-40 h-full flex items-center px-6">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex items-center">
              <div className="flex-1 max-w-4xl">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-emerald-100 mb-4">
                      National Blue Carbon Registry
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full mb-6"></div>
                  </div>
                  
                  <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl">
                    Community-driven ecosystem restoration and 
                    <span className="text-emerald-300 font-semibold"> carbon credit verification</span>
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-8 mt-12">
                  <Link 
                    href="/register"
                    className="group px-12 py-5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-full text-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-500 shadow-2xl hover:shadow-emerald-500/50 hover:scale-110 transform relative overflow-hidden"
                  >
                    <span className="relative z-10">Start Your Project</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </Link>
                  <Link 
                    href="#about"
                    className="group px-12 py-5 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold rounded-full text-xl hover:from-blue-600 hover:to-cyan-700 transition-all duration-500 shadow-2xl hover:shadow-blue-500/50 hover:scale-110 transform relative overflow-hidden"
                  >
                    <span className="relative z-10">Learn More</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </Link>
                </div>
              </div>

              <div className="hidden lg:flex flex-col items-center justify-end h-full pb-12">
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-white/60 text-sm font-medium">Scroll to explore</span>
                  <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map & Stats Section - REAL LEAFLET MAP */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Real Interactive Leaflet Map */}
            <div className="relative">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Live Project Tracking</h2>
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-600">Real-time Data</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Last updated: {new Date().toLocaleTimeString()}
                  </div>
                </div>
                
                {/* Real Leaflet Map */}
                <div className="w-full h-96 rounded-xl overflow-hidden border border-gray-200">
                  <DynamicMap 
                    height="384px"
                    showControls={true}
                    showProjectMarkers={true}
                    className="w-full h-full"
                  />
                </div>
                
                {/* Map Legend */}
                <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span>Active Projects</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Credits Issued</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span>Under Verification</span>
                    </div>
                  </div>
                  <Link href="#projects" className="text-emerald-600 hover:text-emerald-700 font-medium">
                    View All Projects →
                  </Link>
                </div>
              </div>
            </div>

            {/* Enhanced Impact Stats */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Live Impact Dashboard</h2>
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="grid grid-cols-2 gap-6 mb-6">
                    <div className="text-center">
                      <div className="flex items-end justify-center space-x-1 mb-2">
                        <span className="text-4xl font-bold text-emerald-600">23</span>
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse mb-2"></div>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">Active Projects</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full w-4/5 transition-all duration-1000"></div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="flex items-end justify-center space-x-1 mb-2">
                        <span className="text-4xl font-bold text-blue-600">2,593</span>
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse mb-2"></div>
                      </div>
                      <p className="text-sm text-gray-600 font-medium">Total Registrations</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-600 h-2 rounded-full w-3/4 transition-all duration-1000"></div>
                      </div>
                    </div>
                  </div>

                  {/* Carbon Impact Metrics */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Carbon Impact</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total CO₂ Sequestered</span>
                        <span className="text-lg font-bold text-green-600">45,820 tCO₂e</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Ecosystem Area Restored</span>
                        <span className="text-lg font-bold text-blue-600">12,450 hectares</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Communities Engaged</span>
                        <span className="text-lg font-bold text-purple-600">156 communities</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-3">
                      <Link 
                        href="/register"
                        className="px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm font-medium rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 text-center"
                      >
                        Start Project
                      </Link>
                      <Link 
                        href="#projects"
                        className="px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-cyan-700 transition-all duration-200 text-center"
                      >
                        Explore Projects
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Partners Logos */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Partner Organizations</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    'Ministry of Environment',
                    'NCCR',
                    'ISRO',
                    'WWF India',
                    'TCS',
                    'TERI'
                  ].map((partner, i) => (
                    <div key={i} className="bg-gray-50 rounded-lg p-3 flex items-center justify-center h-16 hover:bg-gray-100 transition-colors group">
                      <span className="text-xs font-medium text-gray-600 group-hover:text-gray-800 text-center">
                        {partner}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover ongoing blue carbon restoration projects across India's coastal ecosystems
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Sundarbans Mangrove Restoration',
                location: 'West Bengal',
                image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
                credits: '15,000 tCO₂e',
                status: 'Active'
              },
              {
                title: 'Kerala Backwater Conservation',
                location: 'Kerala',
                image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop',
                credits: '12,500 tCO₂e',
                status: 'Credits Issued'
              },
              {
                title: 'Tamil Nadu Coastal Restoration',
                location: 'Tamil Nadu',
                image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&h=600&fit=crop',
                credits: '22,000 tCO₂e',
                status: 'Under Verification'
              }
            ].map((project, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:scale-105">
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                      project.status === 'Credits Issued' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    📍 {project.location}
                  </p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">Estimated Credits</span>
                    <span className="text-lg font-bold text-emerald-600">{project.credits}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium py-3 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&h=1080&fit=crop"
            alt="Coastal Ecosystem"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-8">About CarbonSeva</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              CarbonSeva is India's premier blockchain-powered platform for community-driven coastal ecosystem restoration. 
              We connect local communities, NGOs, and organizations to create measurable impact through science-based carbon credit verification.
            </p>
            <p className="text-lg text-white/80 leading-relaxed">
              Our advanced platform ensures transparency, traceability, and fair compensation for environmental stewardship, 
              empowering coastal communities to become guardians of our planet's most effective carbon sinks.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600">
              Ready to start your blue carbon project? Contact our team today.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="Tell us about your project or inquiry"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">Office Location</h3>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Address</p>
                      <p className="text-gray-600">National Centre for Coastal Research<br/>Chennai, Tamil Nadu, India</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Email</p>
                      <p className="text-gray-600">info@carbonseva.gov.in</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-4 h-4 bg-white rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Phone</p>
                      <p className="text-gray-600">+91 44 1234 5678</p>
                    </div>
                  </div>
                </div>
                
                {/* Contact Map */}
                <div className="bg-gradient-to-br from-emerald-100 to-teal-200 rounded-xl h-64 flex items-center justify-center overflow-hidden relative">
                  <div className="w-full h-full rounded-xl overflow-hidden">
                    <DynamicMap 
                      height="256px"
                      center={[13.0827, 80.2707]} // Chennai coordinates
                      zoom={10}
                      showControls={false}
                      showProjectMarkers={false}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg">
                    <p className="text-emerald-700 font-medium text-sm">NCCR Chennai</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10">
                  <img
                    src="/images/carbonseva-logo.jpg"
                    alt="CarbonSeva Logo"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-lg font-bold">CarbonSeva</span>
                  <p className="text-xs text-gray-400">NBCR</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering coastal communities through blockchain-based carbon credit verification and ecosystem restoration.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#home" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
                <li><Link href="#projects" className="text-gray-400 hover:text-white transition-colors">Projects</Link></li>
                <li><Link href="#partners" className="text-gray-400 hover:text-white transition-colors">Partners</Link></li>
                <li><Link href="#about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/register" className="text-gray-400 hover:text-white transition-colors">Register</Link></li>
                <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors">Login</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Support</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Chennai, Tamil Nadu</p>
                <p>info@carbonseva.gov.in</p>
                <p>+91 44 1234 5678</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2024 CarbonSeva - National Blue Carbon Registry. All rights reserved.
              </p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
