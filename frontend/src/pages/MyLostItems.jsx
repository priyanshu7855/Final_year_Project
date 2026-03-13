import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import ItemCard from '../components/ItemCard';
import StatusBadge from '../components/StatusBadge';
import { Package, Plus, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

const MyLostItems = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [lostItems, setLostItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLostItems();
    }, []);

    const fetchLostItems = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/lost-items/user/${user._id}`);
            setLostItems(response.data.data);
        } catch (error) {
            console.error('Error fetching lost items:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFindMatches = async (item) => {
        try {
            const response = await api.post('/matching/find-matches', { lostItemId: item._id });
            const matches = response.data.data;

            if (matches.length > 0) {
                alert(`Found ${matches.length} potential match(es)! Check the "Search Found Items" page.`);
                navigate('/found-items');
            } else {
                alert('No matches found at this time. Try searching the found items manually.');
                navigate('/found-items');
            }
        } catch (error) {
            console.error('Error finding matches:', error);
            alert('Error finding matches. Please try again.');
        }
    };

    if (loading) {
        return (
            <div style={{
                flex: 1,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div style={{
            flex: 1,
            padding: '3rem 0',
            background: 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)'
        }}>
            <div className="container">
                <div style={{
                    marginBottom: '2rem'
                }}>
                    <h1 style={{ marginBottom: '0.5rem' }}>
                        <Package size={32} style={{ display: 'inline', marginRight: '0.75rem' }} />
                        My Lost Items
                    </h1>
                    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem' }}>
                        Items you've reported as lost
                    </p>
                </div>

                {/* Quick Actions */}
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    marginBottom: '2rem',
                    flexWrap: 'wrap'
                }}>
                    <button
                        onClick={() => navigate('/report-lost')}
                        className="btn btn-primary"
                    >
                        <Plus size={20} />
                        Report New Lost Item
                    </button>
                    <button
                        onClick={() => navigate('/found-items')}
                        className="btn btn-secondary"
                    >
                        Search Found Items
                    </button>
                    <button
                        onClick={() => navigate('/my-claims')}
                        className="btn btn-secondary"
                    >
                        View My Claims
                    </button>
                </div>

                {/* Lost Items List */}
                {lostItems.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <Package size={64} color="var(--gray-400)" style={{ margin: '0 auto 1.5rem' }} />
                        <h3 style={{ marginBottom: '1rem' }}>No Lost Items Reported</h3>
                        <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
                            You haven't reported any lost items yet. Start by reporting an item you've lost.
                        </p>
                        <button
                            onClick={() => navigate('/report-lost')}
                            className="btn btn-primary"
                        >
                            <Plus size={20} />
                            Report Lost Item
                        </button>
                    </div>
                ) : (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        {lostItems.map(item => (
                            <div key={item._id} className="card">
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'start',
                                    marginBottom: '1.5rem',
                                    flexWrap: 'wrap',
                                    gap: '1rem'
                                }}>
                                    <div>
                                        <h3 style={{ marginBottom: '0.5rem' }}>
                                            {item.itemName}
                                        </h3>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem',
                                            flexWrap: 'wrap'
                                        }}>
                                            <StatusBadge status={item.status} />
                                            <span style={{
                                                fontSize: '0.875rem',
                                                color: 'var(--gray-600)',
                                                background: 'var(--gray-100)',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '9999px'
                                            }}>
                                                {item.category}
                                            </span>
                                        </div>
                                    </div>
                                    <div style={{
                                        textAlign: 'right',
                                        color: 'var(--gray-600)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <div>Reported: {format(new Date(item.createdAt), 'MMM dd, yyyy')}</div>
                                        <div>Lost on: {format(new Date(item.lostDate), 'MMM dd, yyyy')}</div>
                                    </div>
                                </div>

                                {/* Item Details */}
                                <div style={{
                                    padding: '1rem',
                                    background: 'var(--gray-50)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: '1rem'
                                }}>
                                    <div style={{
                                        fontWeight: '600',
                                        marginBottom: '0.5rem',
                                        color: 'var(--gray-700)'
                                    }}>
                                        Description
                                    </div>
                                    <div style={{ color: 'var(--gray-600)', marginBottom: '1rem' }}>
                                        {item.description}
                                    </div>

                                    <div className="grid grid-2" style={{ gap: '1rem' }}>
                                        <div>
                                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                                <strong>Location:</strong> {item.lostLocation}
                                            </div>
                                        </div>
                                        {item.color && (
                                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                                <strong>Color:</strong> {item.color}
                                            </div>
                                        )}
                                        {item.brand && (
                                            <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                                <strong>Brand:</strong> {item.brand}
                                            </div>
                                        )}
                                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                            <strong>Contact:</strong> {item.contactInfo}
                                        </div>
                                    </div>
                                </div>

                                {/* Potential Matches */}
                                {item.potentialMatches && item.potentialMatches.length > 0 && (
                                    <div style={{
                                        padding: '1rem',
                                        background: 'rgba(139, 92, 246, 0.1)',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: '1rem',
                                        borderLeft: '4px solid var(--status-matched)'
                                    }}>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.5rem',
                                            color: 'var(--gray-700)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Sparkles size={16} color="var(--status-matched)" />
                                            AI Found {item.potentialMatches.length} Potential Match(es)
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                            We found items that might match yours. Click "Find Matches" to view them.
                                        </div>
                                    </div>
                                )}

                                {/* Actions */}
                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    paddingTop: '1rem',
                                    borderTop: '1px solid var(--gray-200)',
                                    flexWrap: 'wrap'
                                }}>
                                    <button
                                        onClick={() => handleFindMatches(item)}
                                        className="btn btn-primary"
                                    >
                                        <Sparkles size={20} />
                                        Find Matches
                                    </button>
                                    <button
                                        onClick={() => navigate('/found-items')}
                                        className="btn btn-secondary"
                                    >
                                        Search Manually
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyLostItems;
