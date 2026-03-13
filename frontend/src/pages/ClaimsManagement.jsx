import { useState, useEffect } from 'react';
import api from '../utils/api';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';
import { CheckCircle, XCircle, Filter } from 'lucide-react';

const ClaimsManagement = () => {
    const [claims, setClaims] = useState([]);
    const [filteredClaims, setFilteredClaims] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedClaim, setSelectedClaim] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [actionData, setActionData] = useState({
        status: '',
        adminNotes: ''
    });

    useEffect(() => {
        fetchClaims();
    }, []);

    useEffect(() => {
        filterClaims();
    }, [filter, claims]);

    const fetchClaims = async () => {
        setLoading(true);
        try {
            const response = await api.get('/claims/all');
            setClaims(response.data.data);
        } catch (error) {
            console.error('Error fetching claims:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterClaims = () => {
        if (filter === 'all') {
            setFilteredClaims(claims);
        } else {
            setFilteredClaims(claims.filter(claim => claim.status === filter));
        }
    };

    const handleReviewClaim = (claim) => {
        setSelectedClaim(claim);
        setActionData({
            status: claim.status,
            adminNotes: claim.adminNotes || ''
        });
        setShowModal(true);
    };

    const handleUpdateClaim = async (e) => {
        e.preventDefault();
        try {
            await api.put(`/claims/${selectedClaim._id}/status`, actionData);
            setShowModal(false);
            fetchClaims();
            alert('Claim updated successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update claim');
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
                {/* Header */}
                <div style={{
                    marginBottom: '2rem'
                }}>
                    <h1 style={{ marginBottom: '0.5rem' }}>Claims Management</h1>
                    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem' }}>
                        Review and manage all item claims
                    </p>
                </div>

                {/* Filters */}
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontWeight: '600'
                        }}>
                            <Filter size={20} />
                            Filter by Status:
                        </div>
                        <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            flexWrap: 'wrap'
                        }}>
                            {['all', 'pending', 'approved', 'rejected'].map(status => (
                                <button
                                    key={status}
                                    onClick={() => setFilter(status)}
                                    className={filter === status ? 'btn btn-primary' : 'btn btn-secondary'}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {status}
                                    {status !== 'all' && (
                                        <span style={{
                                            marginLeft: '0.5rem',
                                            background: 'rgba(255, 255, 255, 0.3)',
                                            padding: '0.125rem 0.5rem',
                                            borderRadius: '9999px',
                                            fontSize: '0.75rem'
                                        }}>
                                            {claims.filter(c => c.status === status).length}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Claims List */}
                {filteredClaims.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>No Claims Found</h3>
                        <p style={{ color: 'var(--gray-600)' }}>
                            {filter === 'all'
                                ? 'No claims have been submitted yet.'
                                : `No ${filter} claims at the moment.`
                            }
                        </p>
                    </div>
                ) : (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem'
                    }}>
                        {filteredClaims.map(claim => (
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
                                        <StatusBadge status={claim.status} />
                                    </div>
                                    <div style={{
                                        textAlign: 'right',
                                        color: 'var(--gray-600)',
                                        fontSize: '0.875rem'
                                    }}>
                                        <div>Submitted: {format(new Date(claim.createdAt), 'MMM dd, yyyy HH:mm')}</div>
                                        {claim.reviewedAt && (
                                            <div>Reviewed: {format(new Date(claim.reviewedAt), 'MMM dd, yyyy HH:mm')}</div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
                                    <div>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.75rem',
                                            color: 'var(--gray-700)'
                                        }}>
                                            Claimant Information
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                            <div><strong>Name:</strong> {claim.user?.name}</div>
                                            <div><strong>Email:</strong> {claim.user?.email}</div>
                                            <div><strong>Phone:</strong> {claim.user?.phone}</div>
                                        </div>
                                    </div>

                                    <div>
                                        <div style={{
                                            fontWeight: '600',
                                            marginBottom: '0.75rem',
                                            color: 'var(--gray-700)'
                                        }}>
                                            Item Details
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                                            <div><strong>Category:</strong> {claim.foundItem?.category}</div>
                                            <div><strong>Found:</strong> {format(new Date(claim.foundItem?.foundDate), 'MMM dd, yyyy')}</div>
                                            <div><strong>Location:</strong> {claim.foundItem?.foundLocation}</div>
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
                                    <div style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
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
                                        marginBottom: '1rem',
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
                                        <div style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
                                            {claim.adminNotes}
                                        </div>
                                    </div>
                                )}

                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    paddingTop: '1rem',
                                    borderTop: '1px solid var(--gray-200)'
                                }}>
                                    <button
                                        onClick={() => handleReviewClaim(claim)}
                                        className="btn btn-primary"
                                    >
                                        Review Claim
                                    </button>
                                    {claim.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => {
                                                    setSelectedClaim(claim);
                                                    setActionData({ status: 'approved', adminNotes: '' });
                                                    setShowModal(true);
                                                }}
                                                className="btn btn-success"
                                            >
                                                <CheckCircle size={20} />
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setSelectedClaim(claim);
                                                    setActionData({ status: 'rejected', adminNotes: '' });
                                                    setShowModal(true);
                                                }}
                                                className="btn btn-danger"
                                            >
                                                <XCircle size={20} />
                                                Reject
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Review Modal */}
                {showModal && selectedClaim && (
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
                            <h2 style={{ marginBottom: '1.5rem' }}>Review Claim</h2>

                            <div style={{
                                padding: '1rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '1.5rem'
                            }}>
                                <h4 style={{ marginBottom: '0.5rem' }}>
                                    {selectedClaim.foundItem?.itemName}
                                </h4>
                                <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                    Claimed by: {selectedClaim.user?.name}
                                </p>
                                <p style={{ color: 'var(--gray-600)', fontSize: '0.875rem' }}>
                                    {selectedClaim.proofDescription}
                                </p>
                            </div>

                            <form onSubmit={handleUpdateClaim}>
                                <div className="form-group">
                                    <label className="form-label">Decision *</label>
                                    <select
                                        className="form-select"
                                        value={actionData.status}
                                        onChange={(e) => setActionData({
                                            ...actionData,
                                            status: e.target.value
                                        })}
                                        required
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approve</option>
                                        <option value="rejected">Reject</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Admin Notes</label>
                                    <textarea
                                        className="form-textarea"
                                        placeholder="Add notes about your decision..."
                                        value={actionData.adminNotes}
                                        onChange={(e) => setActionData({
                                            ...actionData,
                                            adminNotes: e.target.value
                                        })}
                                        style={{ minHeight: '100px' }}
                                    />
                                </div>

                                <div style={{
                                    display: 'flex',
                                    gap: '1rem',
                                    marginTop: '2rem'
                                }}>
                                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                        Update Claim
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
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

export default ClaimsManagement;
