import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
    MapPin, 
    Sparkles, 
    Shield, 
    Layers, 
    Bot, 
    Zap, 
    Download, 
    CheckCircle2, 
    Crosshair, 
    Lock, 
    ArrowRight, 
    ChevronDown, 
    ExternalLink, 
    BarChart3, 
    Menu, 
    X, 
    LogIn, 
    Building2, 
    Lightbulb, 
    Trash2, 
    AlertOctagon, 
    Footprints,
    Wrench,
    Check
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { isAdmin } from '../config/admins';

const Landing = () => {
    const { user, signInWithGoogle } = useAuth();
    const userIsAdmin = user ? isAdmin(user?.email) : false;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('pin');
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const categories = [
        { name: 'Infrastructure', icon: Wrench, color: 'bg-amber-100 text-amber-900 border-amber-400', desc: 'Broken tiles, damaged stairs, elevator breakdowns' },
        { name: 'Lighting', icon: Lightbulb, color: 'bg-yellow-100 text-yellow-900 border-yellow-400', desc: 'Dark pathways, flickering or dead streetlights' },
        { name: 'Safety & Mobility', icon: AlertOctagon, color: 'bg-rose-100 text-rose-900 border-rose-400', desc: 'Crowded bottlenecks, vehicle-pedestrian hazards' },
        { name: 'Cleanliness', icon: Trash2, color: 'bg-emerald-100 text-emerald-900 border-emerald-400', desc: 'Overflowing dustbins, water puddles, litter' },
        { name: 'Accessibility', icon: Footprints, color: 'bg-sky-100 text-sky-900 border-sky-400', desc: 'Blocked wheelchair ramps, steep curbs' },
        { name: 'Other Issues', icon: Layers, color: 'bg-purple-100 text-purple-900 border-purple-400', desc: 'General campus maintenance and facility concerns' },
    ];

    const faqs = [
        {
            q: 'What is CampusTrace?',
            a: 'CampusTrace is a clean, minimal map-based tool created for VIT Vellore students and staff to report physical campus issues and help administrators resolve them faster.'
        },
        {
            q: 'How do I place a report on the map?',
            a: 'Just click anywhere on the campus map to drop a pin. You can drag the pin to fine-tune its exact spot, then click the pin to open the quick report popup and submit!'
        },
        {
            q: 'What are the AI Hotspots?',
            a: 'CampusTrace uses Google Gemini AI to analyze all campus reports and automatically cluster them into overarching mobility bottlenecks and high-friction zones with severity ratings.'
        },
        {
            q: 'Is signing in required?',
            a: 'Yes, signing in with your Google account ensures all reports are genuine and allows you to track the issues you have submitted.'
        },
        {
            q: 'How do campus admins resolve tickets?',
            a: 'Authorized admins have a special dashboard where they can see all live pins, click to zoom directly to the location, mark issues as resolved, and export CSV reports.'
        }
    ];

    return (
        <div className="min-h-screen bg-[#fcfcfb] text-black font-sans selection:bg-yellow-300 selection:text-black">
            
            {/* Top Navigation */}
            <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    
                    {/* Brand */}
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="CampusTrace Logo" className="w-10 h-10 object-contain" />
                        <div className="flex items-baseline gap-2">
                            <span className="font-black text-xl tracking-tight">CampusTrace</span>
                            <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 border-2 border-black px-1.5 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">
                                VIT VELLORE
                            </span>
                        </div>
                    </div>

                    {/* Desktop Links */}
                    <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
                        <a href="#how-it-works" className="text-gray-700 hover:text-black hover:underline transition-all">How It Works</a>
                        <a href="#features" className="text-gray-700 hover:text-black hover:underline transition-all">Features</a>
                        <a href="#categories" className="text-gray-700 hover:text-black hover:underline transition-all">Categories</a>
                        <a href="#ai-hotspots" className="text-gray-700 hover:text-black hover:underline transition-all">AI Hotspots</a>
                        <a href="#faq" className="text-gray-700 hover:text-black hover:underline transition-all">FAQ</a>
                    </nav>

                    {/* CTA Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <>
                                {userIsAdmin && (
                                    <Link
                                        to="/admin"
                                        className="px-3 py-2 text-xs font-bold bg-sky-200 hover:bg-sky-300 text-black rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] flex items-center gap-1.5 transition-all hover:translate-x-[1px] hover:translate-y-[1px]"
                                    >
                                        <Shield size={14} />
                                        Admin
                                    </Link>
                                )}
                                <Link
                                    to="/app"
                                    className="px-4 py-2 text-sm font-black bg-yellow-300 hover:bg-yellow-400 text-black rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 transition-all hover:translate-x-[1px] hover:translate-y-[1px]"
                                >
                                    <MapPin size={16} />
                                    Open Map
                                </Link>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={signInWithGoogle}
                                    className="px-3 py-2 text-xs font-bold text-gray-700 hover:text-black flex items-center gap-1.5 transition-colors"
                                >
                                    <LogIn size={14} />
                                    Sign In
                                </button>
                                <Link
                                    to="/app"
                                    className="px-4 py-2 text-sm font-black bg-yellow-300 hover:bg-yellow-400 text-black rounded-lg border-2 border-black shadow-[3px_3px_0px_0px_#000] flex items-center gap-2 transition-all hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px]"
                                >
                                    <span>Launch Map</span>
                                    <ArrowRight size={16} />
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000]"
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden bg-white border-b-2 border-black px-4 py-4 space-y-3 font-bold text-sm">
                        <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-1">How It Works</a>
                        <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-1">Features</a>
                        <a href="#categories" onClick={() => setMobileMenuOpen(false)} className="block py-1">Categories</a>
                        <a href="#ai-hotspots" onClick={() => setMobileMenuOpen(false)} className="block py-1">AI Hotspots</a>
                        <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-1">FAQ</a>
                        <div className="pt-2 border-t-2 border-black flex flex-col gap-2">
                            <Link
                                to="/app"
                                className="w-full text-center px-4 py-2.5 bg-yellow-300 text-black font-black rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
                            >
                                Open Campus Map
                            </Link>
                            {userIsAdmin && (
                                <Link
                                    to="/admin"
                                    className="w-full text-center px-4 py-2 bg-sky-200 text-black font-bold text-xs rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]"
                                >
                                    Admin Dashboard
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </header>

            {/* Hero Section */}
            <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
                
                {/* Toon Pill Tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000] text-xs font-bold mb-6">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-black animate-pulse"></span>
                    <span>Interactive Campus Map for VIT Vellore</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-6">
                    See an issue on campus? <br />
                    <span className="bg-yellow-300 px-3 py-0.5 border-2 border-black rounded-lg inline-block shadow-[3px_3px_0px_0px_#000] mt-1">
                        Pin it. Trace it. Fix it.
                    </span>
                </h1>

                <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto mb-8 font-medium">
                    CampusTrace is a minimal, interactive map for students to pinpoint broken infrastructure, lighting issues, and hazards — giving university admins instant visibility and AI hotspot clusters.
                </p>

                {/* Big Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
                    <Link
                        to="/app"
                        className="w-full sm:w-auto px-8 py-4 text-base font-black bg-yellow-300 hover:bg-yellow-400 text-black rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center gap-3 transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none"
                    >
                        <MapPin size={20} />
                        <span>Launch Campus Map</span>
                        <ArrowRight size={20} />
                    </Link>

                    <a
                        href="#how-it-works"
                        className="w-full sm:w-auto px-8 py-4 text-base font-bold bg-white hover:bg-gray-50 text-black rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#000] flex items-center justify-center gap-2 transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000]"
                    >
                        <span>See How It Works</span>
                    </a>
                </div>

                {/* Toon Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    <div className="bg-white border-2 border-black rounded-xl p-4 text-center shadow-[3px_3px_0px_0px_#000]">
                        <p className="text-2xl sm:text-3xl font-black text-black">100+</p>
                        <p className="text-xs font-bold text-gray-600 mt-1">Campus Nodes Mapped</p>
                    </div>
                    <div className="bg-emerald-100 border-2 border-black rounded-xl p-4 text-center shadow-[3px_3px_0px_0px_#000]">
                        <p className="text-2xl sm:text-3xl font-black text-emerald-900">2-Step</p>
                        <p className="text-xs font-bold text-emerald-800 mt-1">Click &amp; Drag Pinpoint</p>
                    </div>
                    <div className="bg-purple-100 border-2 border-black rounded-xl p-4 text-center shadow-[3px_3px_0px_0px_#000]">
                        <p className="text-2xl sm:text-3xl font-black text-purple-900">25+</p>
                        <p className="text-xs font-bold text-purple-800 mt-1">AI Hotspot Clusters</p>
                    </div>
                    <div className="bg-sky-100 border-2 border-black rounded-xl p-4 text-center shadow-[3px_3px_0px_0px_#000]">
                        <p className="text-2xl sm:text-3xl font-black text-sky-900">Instant</p>
                        <p className="text-xs font-bold text-sky-800 mt-1">Realtime Map Sync</p>
                    </div>
                </div>
            </section>

            {/* How It Works - 3 Toon Cards */}
            <section id="how-it-works" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t-2 border-black">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="text-xs font-black uppercase tracking-wider bg-rose-200 border-2 border-black px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        Simple 3-Step Flow
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black mt-3">How CampusTrace Works</h2>
                    <p className="text-sm text-gray-600 mt-2 font-medium">Submitting a report takes less than 15 seconds.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Step 1 */}
                    <div className="bg-yellow-50 border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] relative flex flex-col justify-between">
                        <div>
                            <div className="w-9 h-9 bg-yellow-300 border-2 border-black rounded-lg font-black flex items-center justify-center text-base mb-4 shadow-[2px_2px_0px_0px_#000]">
                                1
                            </div>
                            <h3 className="text-lg font-black mb-2">Click &amp; Drag Pin</h3>
                            <p className="text-sm text-gray-700 leading-relaxed font-medium">
                                Click on the campus map where you noticed an issue. Drag the marker to adjust its exact location (SJT, TT, Foodys, etc.).
                            </p>
                        </div>
                        <div className="mt-5 bg-white border-2 border-black rounded-lg p-2.5 text-xs font-bold text-gray-800 flex items-center gap-2">
                            <span>📍</span> Pin dropped at exact coordinates
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-sky-50 border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] relative flex flex-col justify-between">
                        <div>
                            <div className="w-9 h-9 bg-sky-300 border-2 border-black rounded-lg font-black flex items-center justify-center text-base mb-4 shadow-[2px_2px_0px_0px_#000]">
                                2
                            </div>
                            <h3 className="text-lg font-black mb-2">Select Category</h3>
                            <p className="text-sm text-gray-700 leading-relaxed font-medium">
                                Click the pin to open the report modal. Choose from Lighting, Infrastructure, Cleanliness, Safety, or Accessibility, then submit.
                            </p>
                        </div>
                        <div className="mt-5 bg-white border-2 border-black rounded-lg p-2.5 text-xs font-bold text-gray-800 flex items-center gap-2">
                            <span>📝</span> Form submitted securely
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-emerald-50 border-2 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] relative flex flex-col justify-between">
                        <div>
                            <div className="w-9 h-9 bg-emerald-300 border-2 border-black rounded-lg font-black flex items-center justify-center text-base mb-4 shadow-[2px_2px_0px_0px_#000]">
                                3
                            </div>
                            <h3 className="text-lg font-black mb-2">Track &amp; Resolve</h3>
                            <p className="text-sm text-gray-700 leading-relaxed font-medium">
                                Gemini AI groups reports into actionable hotspot clusters, while administrators view tickets and mark them as resolved.
                            </p>
                        </div>
                        <div className="mt-5 bg-white border-2 border-black rounded-lg p-2.5 text-xs font-bold text-gray-800 flex items-center gap-2">
                            <span>✅</span> Marked resolved on dashboard
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Feature Tabs */}
            <section id="features" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t-2 border-black">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs font-black uppercase tracking-wider bg-purple-200 border-2 border-black px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        Under The Hood
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black mt-3">What Makes CampusTrace Unique</h2>
                </div>

                {/* Tab Switcher */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    <button
                        onClick={() => setActiveTab('pin')}
                        className={`px-4 py-2 text-xs sm:text-sm font-black rounded-lg border-2 border-black transition-all ${
                            activeTab === 'pin'
                                ? 'bg-yellow-300 shadow-[3px_3px_0px_0px_#000]'
                                : 'bg-white hover:bg-gray-100 shadow-[1px_1px_0px_0px_#000]'
                        }`}
                    >
                        📍 2-Step Pin Placement
                    </button>
                    <button
                        onClick={() => setActiveTab('ai')}
                        className={`px-4 py-2 text-xs sm:text-sm font-black rounded-lg border-2 border-black transition-all ${
                            activeTab === 'ai'
                                ? 'bg-purple-300 shadow-[3px_3px_0px_0px_#000]'
                                : 'bg-white hover:bg-gray-100 shadow-[1px_1px_0px_0px_#000]'
                        }`}
                    >
                        🤖 Gemini AI Hotspots
                    </button>
                    <button
                        onClick={() => setActiveTab('admin')}
                        className={`px-4 py-2 text-xs sm:text-sm font-black rounded-lg border-2 border-black transition-all ${
                            activeTab === 'admin'
                                ? 'bg-sky-300 shadow-[3px_3px_0px_0px_#000]'
                                : 'bg-white hover:bg-gray-100 shadow-[1px_1px_0px_0px_#000]'
                        }`}
                    >
                        🛡️ Admin Dashboard
                    </button>
                </div>

                {/* Tab Content Box */}
                <div className="bg-white border-2 border-black rounded-2xl p-6 sm:p-8 shadow-[5px_5px_0px_0px_#000]">
                    {activeTab === 'pin' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-black mb-3">Two-Step Precise Pinpoint Placement</h3>
                                <p className="text-sm text-gray-700 mb-4 font-medium leading-relaxed">
                                    No vague text complaints. Students mark the exact location on the custom Swiss/Toon vector map so maintenance teams know precisely where to go.
                                </p>
                                <ul className="space-y-2 text-xs sm:text-sm font-bold text-gray-800">
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-emerald-600 font-bold" />
                                        <span>Click anywhere to drop temporary pin</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-emerald-600 font-bold" />
                                        <span>Drag marker to adjust to exact walkway or stair</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-emerald-600 font-bold" />
                                        <span>Click pin to pop open category and description modal</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-yellow-50 border-2 border-black rounded-xl p-5 shadow-[3px_3px_0px_0px_#000]">
                                <div className="flex items-center justify-between border-b-2 border-black pb-2 mb-3">
                                    <span className="text-xs font-mono font-bold">Map Preview • SJT / TT Area</span>
                                    <span className="text-[10px] bg-emerald-300 font-bold border border-black px-1.5 py-0.5 rounded">GPS Ready</span>
                                </div>
                                <div className="space-y-2 text-xs font-mono">
                                    <div className="p-2.5 bg-white border-2 border-black rounded-lg flex items-center justify-between shadow-[2px_2px_0px_0px_#000]">
                                        <span className="font-bold">📍 [12.9715, 79.1594]</span>
                                        <span className="bg-rose-100 text-rose-800 border border-black px-1.5 py-0.5 rounded font-sans font-bold text-[10px]">Draggable</span>
                                    </div>
                                    <p className="text-[11px] text-gray-600">Drag to adjust, then click marker to submit issue report.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'ai' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-black mb-3">Google Gemini 3.1 Flash Lite Analysis</h3>
                                <p className="text-sm text-gray-700 mb-4 font-medium leading-relaxed">
                                    Instead of drowning in dozens of duplicate notes, our integrated Gemini AI clusters all reports into overarching mobility bottlenecks with severity ratings from 1 to 5.
                                </p>
                                <ul className="space-y-2 text-xs sm:text-sm font-bold text-gray-800">
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-purple-600 font-bold" />
                                        <span>Clusters 20–30 granular campus problem statements</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-purple-600 font-bold" />
                                        <span>Calculates severity and friction factors</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-purple-600 font-bold" />
                                        <span>One-click AI refresh directly inside the map sidebar</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-purple-50 border-2 border-black rounded-xl p-5 shadow-[3px_3px_0px_0px_#000] space-y-3">
                                <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000]">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-black text-xs">Vertical Gap at SJT Elevators</p>
                                        <span className="bg-rose-200 text-rose-900 border border-black text-[10px] font-bold px-1.5 py-0.5 rounded">Severity 5/5</span>
                                    </div>
                                    <p className="text-[11px] text-gray-600">Peak ground floor congestion during class switchovers.</p>
                                </div>
                                <div className="p-3 bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_#000]">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="font-black text-xs">TT Gate Pathway Bottleneck</p>
                                        <span className="bg-amber-200 text-amber-900 border border-black text-[10px] font-bold px-1.5 py-0.5 rounded">Severity 4/5</span>
                                    </div>
                                    <p className="text-[11px] text-gray-600">Narrow bidirectional pinch point with poor evening lighting.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'admin' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl font-black mb-3">Admin Triage &amp; One-Click CSV Export</h3>
                                <p className="text-sm text-gray-700 mb-4 font-medium leading-relaxed">
                                    Campus staff can filter reports, click to fly the map camera directly to coordinates, update ticket statuses, and export audit data.
                                </p>
                                <ul className="space-y-2 text-xs sm:text-sm font-bold text-gray-800">
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-sky-600 font-bold" />
                                        <span>Click report to auto-center map on issue location</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-sky-600 font-bold" />
                                        <span>Mark as Resolved with automatic database update</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check size={16} className="text-sky-600 font-bold" />
                                        <span>Download full CSV export for estate office planning</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-sky-50 border-2 border-black rounded-xl p-5 shadow-[3px_3px_0px_0px_#000] space-y-2.5">
                                <div className="p-3 bg-white border-2 border-black rounded-lg flex items-center justify-between shadow-[2px_2px_0px_0px_#000]">
                                    <div>
                                        <span className="text-[10px] font-mono text-gray-500 font-bold">#102 • Infrastructure</span>
                                        <p className="font-bold text-xs">Broken tile near Foodys</p>
                                    </div>
                                    <span className="bg-emerald-200 text-emerald-900 border border-black px-2 py-0.5 rounded text-[10px] font-black">RESOLVED</span>
                                </div>
                                <div className="p-3 bg-white border-2 border-black rounded-lg flex items-center justify-between shadow-[2px_2px_0px_0px_#000]">
                                    <div>
                                        <span className="text-[10px] font-mono text-gray-500 font-bold">#103 • Lighting</span>
                                        <p className="font-bold text-xs">Lamp out near PRB</p>
                                    </div>
                                    <button className="bg-yellow-300 hover:bg-yellow-400 text-black border border-black px-2 py-0.5 rounded text-[10px] font-black">Mark Done</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Categories Grid */}
            <section id="categories" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t-2 border-black">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-xs font-black uppercase tracking-wider bg-emerald-200 border-2 border-black px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        Issue Categories
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black mt-3">What Can You Report?</h2>
                    <p className="text-sm text-gray-600 mt-2 font-medium">Clear categories for quick routing to the right campus department.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {categories.map((cat, idx) => {
                        const Icon = cat.icon;
                        return (
                            <div 
                                key={idx} 
                                className="bg-white border-2 border-black rounded-xl p-5 shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-transform"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`p-2 rounded-lg border-2 border-black ${cat.color} shadow-[1px_1px_0px_0px_#000]`}>
                                        <Icon size={18} />
                                    </div>
                                    <h3 className="font-black text-base">{cat.name}</h3>
                                </div>
                                <p className="text-xs text-gray-600 font-medium leading-relaxed">{cat.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* AI Hotspots Callout Box */}
            <section id="ai-hotspots" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t-2 border-black">
                <div className="bg-purple-100 border-2 border-black rounded-2xl p-8 sm:p-10 shadow-[6px_6px_0px_0px_#000] text-center max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-black shadow-[2px_2px_0px_0px_#000] mb-4">
                        <Sparkles size={14} className="text-purple-600" />
                        <span>Powered by Gemini 3.1 Flash Lite</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black mb-3">
                        Autonomous Campus Hotspot Detection
                    </h2>

                    <p className="text-sm text-gray-700 font-medium max-w-xl mx-auto mb-6 leading-relaxed">
                        CampusTrace automatically turns hundreds of student pins into high-level spatial mobility insights, pinpointing physical barriers, vertical bottlenecks, and safety zones without manual sorting.
                    </p>

                    <Link
                        to="/app"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-300 hover:bg-yellow-400 text-black font-black text-sm rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_#000] transition-all hover:translate-x-[1px] hover:translate-y-[1px]"
                    >
                        <span>Open Hotspot Sidebar on Map</span>
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Minimal FAQ Section */}
            <section id="faq" className="py-16 px-4 sm:px-6 max-w-3xl mx-auto border-t-2 border-black">
                <div className="text-center mb-10">
                    <span className="text-xs font-black uppercase tracking-wider bg-yellow-200 border-2 border-black px-2.5 py-1 rounded shadow-[2px_2px_0px_0px_#000]">
                        FAQ
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-black mt-3">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <div 
                            key={index} 
                            className="bg-white border-2 border-black rounded-xl overflow-hidden shadow-[3px_3px_0px_0px_#000]"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-black text-sm sm:text-base hover:bg-gray-50 transition-colors"
                            >
                                <span>{faq.q}</span>
                                <ChevronDown 
                                    size={18} 
                                    className={`shrink-0 transition-transform duration-200 ${
                                        openFaq === index ? 'rotate-180 text-black' : 'text-gray-600'
                                    }`} 
                                />
                            </button>
                            {openFaq === index && (
                                <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-700 font-medium leading-relaxed border-t-2 border-black bg-gray-50">
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom CTA Banner */}
            <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto border-t-2 border-black text-center">
                <div className="bg-yellow-300 border-2 border-black rounded-2xl p-8 sm:p-12 shadow-[6px_6px_0px_0px_#000]">
                    <h2 className="text-3xl sm:text-4xl font-black mb-3">
                        Make VIT Vellore better, one pin at a time.
                    </h2>
                    <p className="text-sm sm:text-base text-gray-800 font-bold max-w-lg mx-auto mb-6">
                        Open the live map and start reporting genuine campus issues today.
                    </p>
                    <Link
                        to="/app"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-black hover:bg-gray-800 text-white font-black text-base rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#fff] transition-all hover:translate-x-[1px] hover:translate-y-[1px]"
                    >
                        <MapPin size={18} />
                        <span>Launch CampusTrace Map</span>
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Minimal Footer */}
            <footer className="border-t-2 border-black bg-white py-8 text-xs font-bold">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="Logo" className="w-7 h-7 object-contain" />
                        <span className="text-gray-800">CampusTrace • Built for VIT Vellore</span>
                    </div>

                    <div className="flex items-center gap-5">
                        <Link to="/app" className="hover:underline">Map</Link>
                        <Link to="/login" className="hover:underline">Sign In</Link>
                        {userIsAdmin && <Link to="/admin" className="hover:underline">Admin</Link>}
                        <a 
                            href="https://github.com/shresthkushwaha/CampusTrace" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:underline flex items-center gap-1"
                        >
                            <span>GitHub</span>
                            <ExternalLink size={12} />
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
