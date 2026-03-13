import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plane, LogOut, User, LayoutDashboard, Search, FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { user, logout, isAuthenticated, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setMobileMenuOpen(false);
    };

    const NavLink = ({ to, icon: Icon, children, onClick }) => (
        <Link
            to={to}
            onClick={() => {
                setMobileMenuOpen(false);
                onClick?.();
            }}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'white',
                fontWeight: '600',
                textDecoration: 'none',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-md)',
                transition: 'all var(--transition-fast)',
                position: 'relative',
                overflow: 'hidden'
            }}
            onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateY(0)';
            }}
        >
            {Icon && <Icon size={20} />}
            {children}
        </Link>
    );

    return (
        <nav className="animate-gradient" style={{
            background: 'linear-gradient(135deg, #0066CC 0%, #004C99 50%, #0066CC 100%)',
            backgroundSize: '200% 200%',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            borderBottom: '2px solid rgba(255, 255, 255, 0.1)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.5rem'
            }}>
                {/* Logo */}
                <Link to="/" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    color: 'white',
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    textDecoration: 'none',
                    transition: 'transform var(--transition-fast)'
                }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <div className="animate-float" style={{
                        width: '45px',
                        height: '45px',
                        background: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: 'var(--radius-lg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid rgba(255, 255, 255, 0.3)'
                    }}>
                        <Plane size={28} strokeWidth={2.5} />
                    </div>
                    <span>Airport L&F</span>
                </Link>

                {/* Desktop Navigation Links */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}
                    className="desktop-nav">
                    {isAuthenticated ? (
                        <>
                            {isAdmin ? (
                                <>
                                    <NavLink to="/admin/dashboard" icon={LayoutDashboard}>
                                        Dashboard
                                    </NavLink>
                                    <NavLink to="/admin/add-found-item" icon={FileText}>
                                        Add Found Item
                                    </NavLink>
                                    <NavLink to="/admin/claims">
                                        Manage Claims
                                    </NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/report-lost" icon={FileText}>
                                        Report Lost Item
                                    </NavLink>
                                    <NavLink to="/my-lost-items">
                                        My Lost Items
                                    </NavLink>
                                    <NavLink to="/found-items" icon={Search}>
                                        Search Found Items
                                    </NavLink>
                                    <NavLink to="/my-claims">
                                        My Claims
                                    </NavLink>
                                </>
                            )}

                            {/* User Menu */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                paddingLeft: '1rem',
                                marginLeft: '0.5rem',
                                borderLeft: '2px solid rgba(255, 255, 255, 0.3)'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    color: 'white',
                                    padding: '0.5rem 1rem',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid rgba(255, 255, 255, 0.2)'
                                }}>
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <User size={18} />
                                    </div>
                                    <span style={{ fontWeight: '600' }}>{user?.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="hover-lift"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: 'rgba(255, 255, 255, 0.2)',
                                        color: 'white',
                                        border: '2px solid rgba(255, 255, 255, 0.3)',
                                        padding: '0.5rem 1.25rem',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontWeight: '600',
                                        transition: 'all var(--transition-base)',
                                        fontSize: '1rem'
                                    }}
                                    onMouseEnter={e => {
                                        e.target.style.background = 'rgba(255, 255, 255, 0.3)';
                                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                                    }}
                                    onMouseLeave={e => {
                                        e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                                        e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                                    }}
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn hover-lift" style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                color: 'white',
                                padding: '0.5rem 1.5rem',
                                border: '2px solid rgba(255, 255, 255, 0.3)'
                            }}>
                                Login
                            </Link>
                            <Link to="/register" className="btn hover-lift hover-glow" style={{
                                background: 'var(--accent-orange)',
                                color: 'white',
                                padding: '0.5rem 1.5rem',
                                boxShadow: '0 4px 12px rgba(255, 107, 53, 0.4)'
                            }}>
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>

            <style>{`
                @media (max-width: 1024px) {
                    .desktop-nav {
                        display: none !important;
                    }
                }
                @media (min-width: 1025px) {
                    .mobile-menu-button {
                        display: none !important;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
