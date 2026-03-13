import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import ItemCard from '../components/ItemCard';
import { Search, Filter, X } from 'lucide-react';

const categories = ['All', 'Electronics', 'Luggage', 'Documents', 'Jewelry', 'Clothing', 'Accessories', 'Other'];

const FoundItemsSearch = () => {
    const navigate = useNavigate();
    const [foundItems, setFoundItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: 'All',
        search: '',
        startDate: '',
        endDate: ''
    });
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        fetchFoundItems();
    }, []);

    const fetchFoundItems = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filters.category !== 'All') params.append('category', filters.category);
            if (filters.search) params.append('search', filters.search);
            if (filters.startDate) params.append('startDate', filters.startDate);
            if (filters.endDate) params.append('endDate', filters.endDate);

            const response = await api.get(`/found-items/all?${params.toString()}`);
            setFoundItems(response.data.data);
        } catch (error) {
            console.error('Error fetching found items:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchFoundItems();
    };

    const clearFilters = () => {
        setFilters({
            category: 'All',
            search: '',
            startDate: '',
            endDate: ''
        });
        setTimeout(() => fetchFoundItems(), 100);
    };

    const handleClaimItem = (item) => {
        navigate('/my-claims', { state: { selectedFoundItem: item } });
    };

    return (
        <div style={{
            flex: 1,
            padding: '3rem 0',
            background: 'linear-gradient(135deg, #F9FAFB 0%, #E5E7EB 100%)'
        }}>
            <div className="container">
                {/* Header */}
                <div style={{
                    marginBottom: '2rem',
                    textAlign: 'center'
                }}>
                    <h1 style={{ marginBottom: '0.5rem' }}>Search Found Items</h1>
                    <p style={{ color: 'var(--gray-600)', fontSize: '1.125rem' }}>
                        Browse through our inventory of found items
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="card" style={{ marginBottom: '2rem' }}>
                    <form onSubmit={handleSearch}>
                        <div style={{
                            display: 'flex',
                            gap: '1rem',
                            marginBottom: '1rem',
                            flexWrap: 'wrap'
                        }}>
                            <div style={{ flex: '1', minWidth: '250px' }}>
                                <div style={{ position: 'relative' }}>
                                    <Search
                                        size={20}
                                        style={{
                                            position: 'absolute',
                                            left: '1rem',
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                            color: 'var(--gray-400)'
                                        }}
                                    />
                                    <input
                                        type="text"
                                        name="search"
                                        className="form-input"
                                        placeholder="Search by name, description, or brand..."
                                        value={filters.search}
                                        onChange={handleFilterChange}
                                        style={{ paddingLeft: '3rem' }}
                                    />
                                </div>
                            </div>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <Filter size={20} />
                                Filters
                            </button>
                            <button type="submit" className="btn btn-primary">
                                Search
                            </button>
                        </div>

                        {/* Advanced Filters */}
                        {showFilters && (
                            <div style={{
                                padding: '1.5rem',
                                background: 'var(--gray-50)',
                                borderRadius: 'var(--radius-md)',
                                marginTop: '1rem'
                            }}>
                                <div className="grid grid-3">
                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label">Category</label>
                                        <select
                                            name="category"
                                            className="form-select"
                                            value={filters.category}
                                            onChange={handleFilterChange}
                                        >
                                            {categories.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label">From Date</label>
                                        <input
                                            type="date"
                                            name="startDate"
                                            className="form-input"
                                            value={filters.startDate}
                                            onChange={handleFilterChange}
                                        />
                                    </div>

                                    <div className="form-group" style={{ marginBottom: 0 }}>
                                        <label className="form-label">To Date</label>
                                        <input
                                            type="date"
                                            name="endDate"
                                            className="form-input"
                                            value={filters.endDate}
                                            onChange={handleFilterChange}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    style={{
                                        marginTop: '1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: 'none',
                                        border: 'none',
                                        color: 'var(--primary-blue)',
                                        cursor: 'pointer',
                                        fontWeight: '600'
                                    }}
                                >
                                    <X size={16} />
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </form>
                </div>

                {/* Results */}
                {loading ? (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        padding: '4rem'
                    }}>
                        <div className="spinner"></div>
                    </div>
                ) : foundItems.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>No Items Found</h3>
                        <p style={{ color: 'var(--gray-600)' }}>
                            Try adjusting your search criteria or filters
                        </p>
                    </div>
                ) : (
                    <>
                        <div style={{
                            marginBottom: '1.5rem',
                            color: 'var(--gray-600)',
                            fontWeight: '600'
                        }}>
                            Found {foundItems.length} item{foundItems.length !== 1 ? 's' : ''}
                        </div>
                        <div className="grid grid-3">
                            {foundItems.map(item => (
                                <ItemCard
                                    key={item._id}
                                    item={item}
                                    type="found"
                                    onAction={handleClaimItem}
                                    actionLabel="Claim This Item"
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default FoundItemsSearch;
