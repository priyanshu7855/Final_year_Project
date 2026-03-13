import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { LayoutDashboard, Package, FileText, CheckCircle, Clock, TrendingUp, Plus, Eye } from 'lucide-react';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalFoundItems: 0,
        totalLostItems: 0,
        pendingClaims: 0,
        approvedClaims: 0,
        availableItems: 0,
        matchedItems: 0
    });
    const [recentClaims, setRecentClaims] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [foundItemsRes, claimsRes] = await Promise.all([
                api.get('/found-items/all'),
                api.get('/claims/all')
            ]);

            const foundItems = foundItemsRes.data.data;
            const claims = claimsRes.data.data;

            setStats({
                totalFoundItems: foundItems.length,
                availableItems: foundItems.filter(item => item.status === 'available').length,
                totalLostItems: claims.length,
                pendingClaims: claims.filter(claim => claim.status === 'pending').length,
                approvedClaims: claims.filter(claim => claim.status === 'approved').length,
                matchedItems: foundItems.filter(item => item.status === 'claimed').length
            });

            setRecentClaims(claims.slice(0, 5));
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const StatCard = ({ icon: Icon, title, value, color, gradient, onClick, delay = 0 }) => (
        <div
            className={`card hover-lift hover-glow animate-slide-up animate-delay-${delay}`}
            style={{
                cursor: onClick ? 'pointer' : 'default',
                transition: 'all var(--transition-base)',
                position: 'relative',
                overflow: 'hidden',
                border: '2px solid transparent'
            }}
            onClick={onClick}
        >
            {/* Gradient overlay on hover */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `linear-gradient(135deg, ${color}10 0%, ${color}05 100%)`,
                opacity: 0,
                transition: 'opacity var(--transition-base)',
                pointerEvents: 'none'
            }} className="stat-card-overlay"></div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                position: 'relative',
                zIndex: 1
            }}>
                <div>
                    <div style={{
                        color: 'var(--gray-600)',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        marginBottom: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        {title}
                    </div>
                    <div className="hover-scale" style={{
                        fontSize: '3rem',
                        fontWeight: '800',
                        color: 'var(--gray-900)',
                        lineHeight: 1
                    }}>
                        {value}
                    </div>
                </div>
                <div className="animate-pulse" style={{
                    width: '70px',
                    height: '70px',
                    background: gradient || `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`,
                    borderRadius: 'var(--radius-xl)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 8px 16px ${color}40`
                }}>
                    <Icon size={35} color="white" strokeWidth={2.5} />
                </div>
            </div>

            {onClick && (
                <div style={{
                    marginTop: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--gray-200)',
                    color: color,
                    fontWeight: '600',
                    fontSize: '0.875rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <Eye size={16} />
                    View Details
                </div>
            )}
        </div>
    );

    if (loading) {
        return (
            <div style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh'
            }}>
                <div className="spinner" style={{ width: '60px', height: '60px' }}></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in" style={{
            flex: 1,
            padding: '3rem 0',
            background: 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)',
            minHeight: '100vh'
        }}>
            <div className="container">
                {/* Header */}
                <div className="animate-slide-up" style={{
                    marginBottom: '3rem',
                    textAlign: 'center'
                }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 2rem',
                        background: 'white',
                        borderRadius: 'var(--radius-xl)',
                        boxShadow: 'var(--shadow-lg)',
                        marginBottom: '1rem'
                    }}>
                        <div className="animate-pulse" style={{
                            width: '60px',
                            height: '60px',
                            background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%)',
                            borderRadius: 'var(--radius-lg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <LayoutDashboard size={32} color="white" strokeWidth={2.5} />
                        </div>
                        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>
                            Admin Dashboard
                        </h1>
                    </div>
                    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem', margin: 0 }}>
                        Overview of lost and found inventory management
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-3" style={{ marginBottom: '3rem' }}>
                    <StatCard
                        icon={Package}
                        title="Total Found Items"
                        value={stats.totalFoundItems}
                        color="var(--primary-blue)"
                        gradient="linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%)"
                        onClick={() => navigate('/admin/add-found-item')}
                        delay={1}
                    />
                    <StatCard
                        icon={CheckCircle}
                        title="Available Items"
                        value={stats.availableItems}
                        color="var(--accent-green)"
                        gradient="linear-gradient(135deg, var(--accent-green) 0%, #059669 100%)"
                        delay={2}
                    />
                    <StatCard
                        icon={Clock}
                        title="Pending Claims"
                        value={stats.pendingClaims}
                        color="var(--status-pending)"
                        gradient="linear-gradient(135deg, var(--status-pending) 0%, #D97706 100%)"
                        onClick={() => navigate('/admin/claims')}
                        delay={3}
                    />
                    <StatCard
                        icon={FileText}
                        title="Approved Claims"
                        value={stats.approvedClaims}
                        color="var(--status-approved)"
                        gradient="linear-gradient(135deg, var(--status-approved) 0%, #059669 100%)"
                        delay={4}
                    />
                    <StatCard
                        icon={TrendingUp}
                        title="Matched Items"
                        value={stats.matchedItems}
                        color="var(--status-matched)"
                        gradient="linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)"
                        delay={5}
                    />
                    <StatCard
                        icon={Package}
                        title="Total Claims"
                        value={stats.totalLostItems}
                        color="var(--secondary-sky)"
                        gradient="linear-gradient(135deg, var(--secondary-sky) 0%, var(--primary-blue) 100%)"
                        delay={6}
                    />
                </div>

                {/* Quick Actions */}
                <div className="card hover-lift animate-slide-up" style={{ marginBottom: '2rem' }}>
                    <h3 style={{
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '1.5rem'
                    }}>
                        <Plus size={24} color="var(--primary-blue)" />
                        Quick Actions
                    </h3>
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <button
                            onClick={() => navigate('/admin/add-found-item')}
                            className="btn btn-primary hover-lift hover-glow"
                            style={{ fontSize: '1.125rem' }}
                        >
                            <Package size={20} />
                            Add Found Item
                        </button>
                        <button
                            onClick={() => navigate('/admin/claims')}
                            className="btn btn-secondary hover-lift"
                            style={{ fontSize: '1.125rem' }}
                        >
                            <FileText size={20} />
                            Manage Claims
                        </button>
                    </div>
                </div>

                {/* Recent Claims */}
                <div className="card hover-lift animate-slide-up">
                    <h3 style={{
                        marginBottom: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '1.5rem'
                    }}>
                        <Clock size={24} color="var(--status-pending)" />
                        Recent Claims
                    </h3>
                    {recentClaims.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '3rem',
                            background: 'var(--gray-50)',
                            borderRadius: 'var(--radius-lg)',
                            border: '2px dashed var(--gray-300)'
                        }}>
                            <FileText size={48} color="var(--gray-400)" style={{ marginBottom: '1rem' }} />
                            <p style={{ color: 'var(--gray-600)', margin: 0, fontSize: '1.125rem' }}>
                                No claims submitted yet
                            </p>
                        </div>
                    ) : (
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            {recentClaims.map((claim, index) => (
                                <div
                                    key={claim._id}
                                    className={`hover-lift animate-fade-in animate-delay-${Math.min(index + 1, 6)}`}
                                    style={{
                                        padding: '1.5rem',
                                        background: 'var(--gray-50)',
                                        borderRadius: 'var(--radius-lg)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        flexWrap: 'wrap',
                                        gap: '1rem',
                                        border: '2px solid var(--gray-200)',
                                        transition: 'all var(--transition-base)'
                                    }}
                                >
                                    <div>
                                        <div style={{
                                            fontWeight: '700',
                                            marginBottom: '0.5rem',
                                            fontSize: '1.125rem',
                                            color: 'var(--gray-900)'
                                        }}>
                                            {claim.foundItem?.itemName}
                                        </div>
                                        <div style={{
                                            fontSize: '0.875rem',
                                            color: 'var(--gray-600)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <FileText size={14} />
                                            Claimed by: <strong>{claim.user?.name}</strong>
                                        </div>
                                    </div>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '1rem'
                                    }}>
                                        <span className={`badge badge-${claim.status}`} style={{
                                            fontSize: '0.875rem',
                                            padding: '0.5rem 1rem'
                                        }}>
                                            {claim.status}
                                        </span>
                                        <button
                                            onClick={() => navigate('/admin/claims')}
                                            className="btn btn-primary hover-glow"
                                            style={{ padding: '0.5rem 1.5rem' }}
                                        >
                                            <Eye size={16} />
                                            Review
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .stat-card-overlay {
                    opacity: 0;
                }
                .card:hover .stat-card-overlay {
                    opacity: 1;
                }
            `}</style>
        </div>
    );
};

export default AdminDashboard;
