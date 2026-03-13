import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { FileText, Sparkles } from 'lucide-react';

const categories = ['Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other'];

const ReportLostItem = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        itemName: '',
        category: 'Electronics',
        description: '',
        lostDate: '',
        lostLocation: '',
        color: '',
        brand: '',
        contactInfo: user?.phone || user?.email || ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [matches, setMatches] = useState([]);
    const [findingMatches, setFindingMatches] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await api.post('/lost-items/create', formData);
            setSuccess('Lost item reported successfully!');

            // Automatically find matches
            const lostItemId = response.data.data._id;
            findMatches(lostItemId);

            setTimeout(() => {
                navigate('/my-lost-items');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to report lost item');
        } finally {
            setLoading(false);
        }
    };

    const findMatches = async (lostItemId) => {
        setFindingMatches(true);
        try {
            const response = await api.post('/matching/find-matches', { lostItemId });
            setMatches(response.data.data);
        } catch (err) {
            console.error('Error finding matches:', err);
        } finally {
            setFindingMatches(false);
        }
    };

    return (
        <div style={{
            flex: 1,
            padding: '3rem 0',
            background: 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)'
        }}>
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="card">
                    <div className="card-header">
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%)',
                                borderRadius: 'var(--radius-lg)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <FileText size={30} color="white" />
                            </div>
                            <div>
                                <h2 className="card-title">Report Lost Item</h2>
                                <p className="card-subtitle">
                                    Provide detailed information to help us find your item
                                </p>
                            </div>
                        </div>
                    </div>

                    {error && <div className="alert alert-error">{error}</div>}
                    {success && (
                        <div className="alert alert-success">
                            {success}
                            {findingMatches && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    <Sparkles size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                    Finding potential matches with AI...
                                </div>
                            )}
                            {matches.length > 0 && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    Found {matches.length} potential match(es)! Redirecting to claims page...
                                </div>
                            )}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-2">
                            <div className="form-group">
                                <label className="form-label">Item Name *</label>
                                <input
                                    type="text"
                                    name="itemName"
                                    className="form-input"
                                    placeholder="e.g., iPhone 14 Pro"
                                    value={formData.itemName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <select
                                    name="category"
                                    className="form-select"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description *</label>
                            <textarea
                                name="description"
                                className="form-textarea"
                                placeholder="Provide detailed description including unique features, marks, or identifiers..."
                                value={formData.description}
                                onChange={handleChange}
                                required
                                style={{ minHeight: '120px' }}
                            />
                        </div>

                        <div className="grid grid-2">
                            <div className="form-group">
                                <label className="form-label">Date Lost *</label>
                                <input
                                    type="date"
                                    name="lostDate"
                                    className="form-input"
                                    value={formData.lostDate}
                                    onChange={handleChange}
                                    max={new Date().toISOString().split('T')[0]}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Location Lost *</label>
                                <input
                                    type="text"
                                    name="lostLocation"
                                    className="form-input"
                                    placeholder="e.g., Terminal 2, Gate 5"
                                    value={formData.lostLocation}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-2">
                            <div className="form-group">
                                <label className="form-label">Color</label>
                                <input
                                    type="text"
                                    name="color"
                                    className="form-input"
                                    placeholder="e.g., Black, Silver"
                                    value={formData.color}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Brand</label>
                                <input
                                    type="text"
                                    name="brand"
                                    className="form-input"
                                    placeholder="e.g., Apple, Samsung"
                                    value={formData.brand}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Contact Information *</label>
                            <input
                                type="text"
                                name="contactInfo"
                                className="form-input"
                                placeholder="Phone or email"
                                value={formData.contactInfo}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={{
                            display: 'flex',
                            gap: '1rem',
                            marginTop: '2rem'
                        }}>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                disabled={loading}
                            >
                                {loading ? 'Submitting...' : 'Report Lost Item'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => navigate('/found-items')}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ReportLostItem;
