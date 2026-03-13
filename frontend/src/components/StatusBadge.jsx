const StatusBadge = ({ status }) => {
    const getStatusClass = () => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return 'badge-pending';
            case 'approved':
                return 'badge-approved';
            case 'rejected':
                return 'badge-rejected';
            case 'active':
                return 'badge-active';
            case 'matched':
                return 'badge-matched';
            case 'claimed':
                return 'badge-claimed';
            case 'available':
                return 'badge-available';
            default:
                return 'badge-active';
        }
    };

    return (
        <span className={`badge ${getStatusClass()}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
