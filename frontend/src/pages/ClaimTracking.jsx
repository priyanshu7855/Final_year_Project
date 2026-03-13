import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';
import { Clock, CheckCircle, XCircle, FileText, AlertCircle } from 'lucide-react';

const ClaimTracking = () => {
    const { user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [claims, setClaims] = useState([]);
    const [lostItems, setLostItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showClaimModal, setShowClaimModal] = useState(false);
    const [selectedFoundItem, setSelectedFoundItem] = useState(null);
    const [claimFormData, setClaimFormData] = useState({
        lostItemId: '',
        proofDescription: ''
    });

    useEffect(() => {
        fetchData();

        // Check if redirected from found items search
        if (location.state?.selectedFoundItem) {
            setSelectedFoundItem(location.state.selectedFoundItem);
            setShowClaimModal(true);
        }
    }, [location]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [claimsRes, lostItemsRes] = await Promise.all([
                api.get(`/claims/user/${user._id}`),
                api.get(`/lost-items/user/${user._id}`)
            ]);
            setClaims(claimsRes.data.data);
            setLostItems(lostItemsRes.data.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitClaim = async (e) => {
        e.preventDefault();
        try {
            await api.post('/claims/create', {
                lostItemId: claimFormData.lostItemId,
                foundItemId: selectedFoundItem._id,
                proofDescription: claimFormData.proofDescription
            });

            setShowClaimModal(false);
            setClaimFormData({ lostItemId: '', proofDescription: '' });
            fetchData();
            alert('Claim submitted successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to submit claim');
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending':
                return <Clock size={20} color="var(--status-pending)" />;
            case 'approved':
                return <CheckCircle size={20} color="var(--status-approved)" />;
            case 'rejected':
                return <XCircle size={20} color="var(--status-rejected)" />;
            default:
                return <AlertCircle size={20} color="var(--gray-400)" />;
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
                    <h1 style={{ marginBottom: '0.5rem' }}>My Claims</h1>
                    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem' }}>
                        Track the status of your item claims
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
                        <FileText size={20} />
                        Report Lost Item
                    </button>
                    <button
                        onClick={() => navigate('/found-items')}
                        className="btn btn-secondary"
                    >
                        Search Found Items
                    </button>
                </div>

                {/* Claims List */}
                {claims.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>No Claims Yet</h3>
                        <p style={{ color: 'var(--gray-600)', marginBottom: '2rem' }}>
                            You haven't submitted any claims. Start by reporting a lost item or searching for found items.
                        </p>
                        <button
                            onClick={() => navigate('/found-items')}
                            className="btn btn-primary"
                        >
                            Search Found Items
                        </button>
                    </div>
                ) : (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        {claims.map(claim => (
                            <div key={claim._id} className="card">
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
                                            {claim.foundItem?.itemName}
                                        </h3>
                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.75rem'
                                        }}>
                                            {getStatusIcon(claim.status)}
                                            <StatusBadge status={claim.status} />
                                        </div>
                                    </div>
                                    <div style={{
                                        textAlign: 'right',
                                        color: 'var(--gray-600)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <div>Submitted: {format(new Date(claim.createdAt), 'MMM dd, yyyy')}</div>
                                        {claim.reviewedAt && (
                                            <div>Reviewed: {format(new Date(claim.reviewedAt), 'MMM dd, yyyy')}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-2" style={{ marginBottom: '1rem' }}>
                                    <div>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.5rem',
                                            color: 'var(--gray-700)'
                                        }}>
                                            Lost Item
                                        </div>
                                        <div style={{ color: 'var(--gray-600)' }}>
                                            {claim.lostItem?.itemName}
                                        </div>
                                    </div>
                                    <div>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.5rem',
                                            color: 'var(--gray-700)'
                                        }}>
                                            Found Item
                                        </div>
                                        <div style={{ color: 'var(--gray-600)' }}>
                                            {claim.foundItem?.itemName}
                                        </div>
                                    </div>
                                </div>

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
                                        Proof of Ownership
                                    </div>
                                    <div style={{ color: 'var(--gray-600)' }}>
                                        {claim.proofDescription}
                                    </div>
                                </div>

                                {claim.adminNotes && (
                                    <div style={{
                                        padding: '1rem',
                                        background: claim.status === 'approved'
                                            ? 'rgba(16, 185, 129, 0.1)'
                                            : 'rgba(239, 68, 68, 0.1)',
                                        borderRadius: 'var(--radius-md)',
                                        borderLeft: `4px solid ${claim.status === 'approved'
                                            ? 'var(--accent-green)'
                                            : 'var(--accent-red)'
                                            }`
                                    }}>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.5rem',
                                            color: 'var(--gray-700)'
                                        }}>
                                            Admin Notes
                                        </div>
                                        <div style={{ color: 'var(--gray-600)' }}>
                                            {claim.adminNotes}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Claim Modal */}
                {showClaimModal && (
                    <div style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: '1rem'
                    }}>
                        <div className="card" style={{
                            maxWidth: '600px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflow: 'auto'
                        }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>Submit Claim</h2>

                            <div style={{
                                padding: '1rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '1.5rem'
                            }}>
                                <h4 style={{ marginBottom: '0.5rem' }}>
                                    {selectedFoundItem?.itemName}
                                </h4>
                                <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
                                    {selectedFoundItem?.description}
                                </p>
                            </div>

                            <form onSubmit={handleSubmitClaim}>
                                <div className="form-group">
                                    <label className="form-label">Select Your Lost Item *</label>
                                    {lostItems.length === 0 ? (
                                        <div style={{
                                            padding: '1rem',
                                            background: 'rgba(245, 158, 11, 0.1)',
                                            border: '1px solid var(--status-pending)',
                                            borderRadius: 'var(--radius-md)',
                                            color: 'var(--gray-700)',
                                            marginBottom: '1rem'
                                        }}>
                                            <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                                You haven't reported any lost items yet. Please report a lost item first before claiming.
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowClaimModal(false);
                                                    navigate('/report-lost');
                                                }}
                                                className="btn btn-primary"
                                                style={{ marginTop: '0.75rem', fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                                            >
                                                Report Lost Item
                                            </button>
                                        </div>
                                    ) : (
                                        <select
                                            className="form-select"
                                            value={claimFormData.lostItemId}
                                            onChange={(e) => setClaimFormData({
                                                ...claimFormData,
                                                lostItemId: e.target.value
                                            })}
                                            required
                                        >
                                            <option value="">-- Select Lost Item --</option>
                                            {lostItems.map(item => (
                                                <option key={item._id} value={item._id}>
                                                    {item.itemName} - {item.category} - Lost on {format(new Date(item.lostDate), 'MMM dd, yyyy')}
                                                </option>
                                            ))}
                                        </select>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Proof of Ownership *</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Provide details to prove this item belongs to you (serial number, unique features, purchase details, etc.)"
                                        value={claimFormData.proofDescription}
                                        onChange={(e) => setClaimFormData({
                                            ...claimFormData,
                                            proofDescription: e.target.value
                                        })}
                                        required
                                        style={{ minHeight: '120px' }}
                                    />
                                </div>

                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    marginTop: '2rem'
                                }}>
                                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                        Submit Claim
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            setShowClaimModal(false);
                                            setClaimFormData({ lostItemId: '', proofDescription: '' });
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClaimTracking;
