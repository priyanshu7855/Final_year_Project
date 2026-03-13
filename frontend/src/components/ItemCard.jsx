import { format } from 'date-fns';
import { Calendar, MapPin, Tag, Package } from 'lucide-react';
import StatusBadge from './StatusBadge';

const ItemCard = ({ item, type = 'found', onAction, actionLabel = 'View Details' }) => {
    return (
        <div className="card" style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
        }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
            }}>
            {/* Item Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'start',
                marginBottom: '1rem'
            }}>
                <div style={{ flex: 1 }}>
                    <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: 'var(--gray-900)',
                        marginBottom: '0.5rem'
                    }}>
                        {item.itemName}
                    </h3>
                    <StatusBadge status={item.status} />
                </div>
                <div style={{
                    background: 'var(--gray-100)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <Package size={24} color="var(--primary-blue)" />
                </div>
            </div>

            {/* Category */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '0.75rem',
                color: 'var(--gray-600)'
            }}>
                <Tag size={16} />
                <span style={{ fontWeight: '600' }}>{item.category}</span>
            </div>

            {/* Description */}
            <p style={{
                color: 'var(--gray-700)',
                marginBottom: '1rem',
                flex: 1,
                lineHeight: '1.6'
            }}>
                {item.description?.length > 100
                    ? `${item.description.substring(0, 100)}...`
                    : item.description}
            </p>

            {/* Details */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                marginBottom: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--gray-200)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--gray-600)',
                    fontSize: '0.875rem'
                }}>
                    <Calendar size={16} />
                    <span>
                        {type === 'found'
                            ? `Found: ${format(new Date(item.foundDate), 'MMM dd, yyyy')}`
                            : `Lost: ${format(new Date(item.lostDate), 'MMM dd, yyyy')}`
                        }
                    </span>
                </div>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--gray-600)',
                    fontSize: '0.875rem'
                }}>
                    <MapPin size={16} />
                    <span>
                        {type === 'found' ? item.foundLocation : item.lostLocation}
                    </span>
                </div>
                {item.color && (
                    <div style={{
                        fontSize: '0.875rem',
                        color: 'var(--gray-600)'
                    }}>
                        <strong>Color:</strong> {item.color}
                    </div>
                )}
                {item.brand && (
                    <div style={{
                        fontSize: '0.875rem',
                        color: 'var(--gray-600)'
                    }}>
                        <strong>Brand:</strong> {item.brand}
                    </div>
                )}
            </div>

            {/* Action Button */}
            {onAction && (
                <button
                    onClick={() => onAction(item)}
                    className="btn btn-primary"
                    style={{
                        width: '100%',
                        marginTop: 'auto'
                    }}
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
};

export default ItemCard;
