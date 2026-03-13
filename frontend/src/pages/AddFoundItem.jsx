import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Package, Plus, Calendar, MapPin, Palette, Tag, Archive } from 'lucide-react';

const categories = ['Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other'];

const AddFoundItem = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        itemName: '',
        category: 'Electronics',
        description: '',
        foundDate: '',
        foundLocation: '',
        color: '',
        brand: '',
        storageLocation: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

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
            await api.post('/found-items/create', formData);
            setSuccess('Found item added successfully!');

            setTimeout(() => {
                navigate('/admin/dashboard');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add found item');
            setTimeout(() => setLoading(false), 100);
        }
    };

    return (
        <div className="animate-fade-in" style={{
            flex: 1,
            padding: '3rem 0',
            background: 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)',
            minHeight: '100vh'
        }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div className="card hover-lift animate-slide-up" style={{
                    background: 'white',
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden'
                }}>
                    {/* Header with gradient */}
                    <div style={{
                        background: 'linear-gradient(135deg, var(--accent-green) 0%, #059669 100%)',
                        padding: '2.5rem',
                        color: 'white',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div className="animate-float" style={{
                            position: 'absolute',
                            top: '-20px',
                            right: '-20px',
                            width: '150px',
                            height: '150px',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '50%',
                            filter: 'blur(40px)'
                        }}></div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1.5rem',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: 'var(--radius-xl)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px solid rgba(255, 255, 255, 0.3)'
                            }}>
                                <Plus size={40} color="white" strokeWidth={3} />
                            </div>
                            <div>
                                <h2 style={{
                                    fontSize: '2rem',
                                    marginBottom: '0.5rem',
                                    fontWeight: '800',
                                    color: 'white'
                                }}>
                                    Add Found Item
                                </h2>
                                <p style={{
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    fontSize: '1.125rem',
                                    margin: 0
                                }}>
                                    Register a new item to the found inventory
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Content */}
                    <div style={{ padding: '2.5rem' }}>
                        {error && (
                            <div className="alert alert-error animate-slide-up" style={{ marginBottom: '1.5rem' }}>
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="alert alert-success animate-slide-up" style={{ marginBottom: '1.5rem' }}>
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {/* Basic Information Section */}
                            <div style={{
                                marginBottom: '2rem',
                                padding: '1.5rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '2px solid var(--gray-200)'
                            }}>
                                <h3 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    marginBottom: '1.5rem',
                                    color: 'var(--gray-800)',
                                    fontSize: '1.25rem'
                                }}>
                                    <Package size={24} color="var(--accent-green)" />
                                    Basic Information
                                </h3>

                                <div className="grid grid-2">
                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Tag size={16} />
                                            Item Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="itemName"
                                            className="form-input hover-glow"
                                            placeholder="e.g., iPhone 14 Pro"
                                            value={formData.itemName}
                                            onChange={handleChange}
                                            required
                                            style={{
                                                transition: 'all var(--transition-base)'
                                            }}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Package size={16} />
                                            Category *
                                        </label>
                                        <select
                                            name="category"
                                            className="form-select hover-glow"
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
                                        className="form-textarea hover-glow"
                                        placeholder="Provide detailed description including unique features, marks, or identifiers..."
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                        style={{ minHeight: '120px' }}
                                    />
                                </div>
                            </div>

                            {/* Location & Date Section */}
                            <div style={{
                                marginBottom: '2rem',
                                padding: '1.5rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '2px solid var(--gray-200)'
                            }}>
                                <h3 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    marginBottom: '1.5rem',
                                    color: 'var(--gray-800)',
                                    fontSize: '1.25rem'
                                }}>
                                    <MapPin size={24} color="var(--secondary-sky)" />
                                    Location & Date
                                </h3>

                                <div className="grid grid-2">
                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Calendar size={16} />
                                            Date Found *
                                        </label>
                                        <input
                                            type="date"
                                            name="foundDate"
                                            className="form-input hover-glow"
                                            value={formData.foundDate}
                                            onChange={handleChange}
                                            max={new Date().toISOString().split('T')[0]}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <MapPin size={16} />
                                            Location Found *
                                        </label>
                                        <input
                                            type="text"
                                            name="foundLocation"
                                            className="form-input hover-glow"
                                            placeholder="e.g., Terminal 2, Gate 5"
                                            value={formData.foundLocation}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Additional Details Section */}
                            <div style={{
                                marginBottom: '2rem',
                                padding: '1.5rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-lg)',
                                border: '2px solid var(--gray-200)'
                            }}>
                                <h3 style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    marginBottom: '1.5rem',
                                    color: 'var(--gray-800)',
                                    fontSize: '1.25rem'
                                }}>
                                    <Palette size={24} color="var(--accent-orange)" />
                                    Additional Details
                                </h3>

                                <div className="grid grid-2">
                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Palette size={16} />
                                            Color
                                        </label>
                                        <input
                                            type="text"
                                            name="color"
                                            className="form-input hover-glow"
                                            placeholder="e.g., Black, Silver"
                                            value={formData.color}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}>
                                            <Tag size={16} />
                                            Brand
                                        </label>
                                        <input
                                            type="text"
                                            name="brand"
                                            className="form-input hover-glow"
                                            placeholder="e.g., Apple, Samsung"
                                            value={formData.brand}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}>
                                        <Archive size={16} />
                                        Storage Location *
                                    </label>
                                    <input
                                        type="text"
                                        name="storageLocation"
                                        className="form-input hover-glow"
                                        placeholder="e.g., Lost & Found Office, Shelf A3"
                                        value={formData.storageLocation}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div style={{
                                display: 'flex',
                                gap: '1rem',
                                marginTop: '2rem'
                            }}>
                                <button
                                    type="submit"
                                    className="btn btn-primary hover-lift hover-glow"
                                    style={{ flex: 1, fontSize: '1.125rem', padding: '1rem' }}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                            Adding Item...
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={20} />
                                            Add Found Item
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary hover-lift"
                                    onClick={() => navigate('/admin/dashboard')}
                                    style={{ padding: '1rem 2rem' }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddFoundItem;
