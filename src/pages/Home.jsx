import { LogOut, Shield } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { isAdmin } from '../config/admins';
import { Link } from 'react-router-dom';
import Map from '../components/Map';
import TransportationSidebar from '../components/TransportationSidebar';
import { useState } from 'react';

const Home = () => {
    const { user, signOut } = useAuth();
    const userIsAdmin = isAdmin(user?.email);
    const [selectedHotspot, setSelectedHotspot] = useState(null);

    return (
        <div className="w-screen h-screen relative flex overflow-hidden">
            <div className="flex-1 relative h-full">
                <Map user={user} selectedHotspot={selectedHotspot} />

                {/* User info and navigation buttons */}
                <div className="absolute top-4 left-4 bg-white border-2 border-black rounded-lg px-3 py-2 shadow-lg z-10 flex items-center gap-2">
                    <Link
                        to="/"
                        className="p-1 hover:bg-gray-100 rounded transition-colors text-black font-extrabold flex items-center gap-1.5 text-xs mr-1"
                        title="CampusTrace Overview"
                    >
                        <img src="/logo.png" alt="Logo" className="w-7 h-7 object-contain" />
                        <span className="hidden sm:inline font-bold">CampusTrace</span>
                    </Link>

                    <div className="text-xs border-l border-gray-300 pl-2">
                        <p className="font-semibold text-black leading-tight truncate max-w-[120px] sm:max-w-[160px]">{user?.user_metadata?.full_name || 'User'}</p>
                        <p className="text-[10px] text-gray-600 truncate max-w-[120px] sm:max-w-[160px]">{user?.email}</p>
                    </div>

                    {userIsAdmin && (
                        <Link
                            to="/admin"
                            className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                            title="Admin Dashboard"
                        >
                            <Shield size={18} className="text-blue-600" />
                        </Link>
                    )}

                    <button
                        onClick={signOut}
                        className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                        title="Sign out"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
            
            <TransportationSidebar 
                user={user} 
                isAdmin={userIsAdmin} 
                onHotspotSelect={setSelectedHotspot} 
            />
        </div>
    );
};

export default Home;
