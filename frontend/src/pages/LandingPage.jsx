import { Link } from 'react-router-dom';
import { Search, FileText, CheckCircle, Shield, Zap, Globe } from 'lucide-react';

const LandingPage = () => {
    return (
        <div style={{ flex: 1 }}>
            {/* Hero Section */}
            <section className="animate-gradient" style={{
                background: 'linear-gradient(135deg, #0066CC 0%, #004C99 50%, #0066CC 100%)',
                color: 'white',
                padding: '6rem 0',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <h1 className="animate-fade-in" style={{
                        fontSize: '3.5rem',
                        fontWeight: '800',
                        marginBottom: '1.5rem',
                        color: 'white',
                        textShadow: '0 4px 8px rgba(0,0,0,0.2)'
                    }}>
                        Airport Lost & Found
                    </h1>
                    <p className="animate-fade-in animate-delay-1" style={{
                        fontSize: '1.5rem',
                        marginBottom: '2.5rem',
                        color: 'rgba(255, 255, 255, 0.95)',
                        maxWidth: '800px',
                        margin: '0 auto 2.5rem',
                        textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        Advanced inventory management system with AI-powered matching to reunite passengers with their lost belongings
                    </p>
                    <div className="animate-fade-in animate-delay-2" style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap'
                    }}>
                        <Link to="/register" className="btn hover-lift hover-glow" style={{
                            background: 'var(--accent-orange)',
                            color: 'white',
                            fontSize: '1.125rem',
                            padding: '1rem 2.5rem'
                        }}>
                            Get Started
                        </Link>
                        <Link to="/login" className="btn hover-lift" style={{
                            background: 'white',
                            color: 'var(--primary-blue)',
                            fontSize: '1.125rem',
                            padding: '1rem 2.5rem'
                        }}>
                            Sign In
                        </Link>
                    </div>
                </div>

                {/* Floating decorative elements */}
                <div className="animate-float" style={{
                    position: 'absolute',
                    top: '10%',
                    left: '5%',
                    width: '100px',
                    height: '100px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    filter: 'blur(40px)'
                }}></div>
                <div className="animate-float animate-delay-3" style={{
                    position: 'absolute',
                    bottom: '15%',
                    right: '8%',
                    width: '150px',
                    height: '150px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '50%',
                    filter: 'blur(50px)'
                }}></div>
            </section>

            {/* Features Section */}
            <section style={{
                padding: '5rem 0',
                background: 'white'
            }}>
                <div className="container">
                    <h2 className="animate-fade-in" style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '3rem'
                    }}>
                        Why Choose Our System?
                    </h2>
                    <div className="grid grid-3">
                        <div className="card hover-lift animate-slide-up animate-delay-1" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-blue-dark) 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <Zap size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>AI-Powered Matching</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Advanced AI algorithms match lost items with found inventory using text similarity analysis
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-2" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--secondary-sky) 0%, var(--primary-blue) 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <Search size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Smart Search</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Filter and search through found items by category, date, location, and more
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-3" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--accent-green) 0%, #059669 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <CheckCircle size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Claim Tracking</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Track your claims in real-time with status updates and admin notifications
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-4" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, var(--accent-orange) 0%, #DC2626 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <Shield size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Secure & Reliable</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Enterprise-grade security with JWT authentication and role-based access control
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-5" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <FileText size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Easy Reporting</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Simple and intuitive interface to report lost items with detailed descriptions
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-6" style={{
                            textAlign: 'center',
                            padding: '2rem'
                        }}>
                            <div className="animate-pulse" style={{
                                width: '80px',
                                height: '80px',
                                background: 'linear-gradient(135deg, #EC4899 0%, #BE185D 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1.5rem'
                            }}>
                                <Globe size={40} color="white" />
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>24/7 Access</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Access the system anytime, anywhere from any device with internet connection
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section style={{
                padding: '5rem 0',
                background: 'var(--gray-50)'
            }}>
                <div className="container">
                    <h2 className="animate-fade-in" style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '3rem'
                    }}>
                        How It Works
                    </h2>
                    <div className="grid grid-3">
                        <div className="card hover-lift animate-slide-up animate-delay-1" style={{ textAlign: 'center' }}>
                            <div className="animate-float" style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--primary-blue)',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem',
                                fontSize: '1.5rem',
                                fontWeight: '800'
                            }}>
                                1
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Report Lost Item</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Create an account and submit details about your lost item including description, date, and location
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-2" style={{ textAlign: 'center' }}>
                            <div className="animate-float animate-delay-2" style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--secondary-sky)',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem',
                                fontSize: '1.5rem',
                                fontWeight: '800'
                            }}>
                                2
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>AI Matching</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Our AI system automatically searches and matches your lost item with found inventory
                            </p>
                        </div>

                        <div className="card hover-lift animate-slide-up animate-delay-3" style={{ textAlign: 'center' }}>
                            <div className="animate-float animate-delay-4" style={{
                                width: '60px',
                                height: '60px',
                                background: 'var(--accent-green)',
                                color: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 1rem',
                                fontSize: '1.5rem',
                                fontWeight: '800'
                            }}>
                                3
                            </div>
                            <h3 style={{ marginBottom: '1rem' }}>Claim & Retrieve</h3>
                            <p style={{ color: 'var(--gray-600)' }}>
                                Submit a claim with proof of ownership and track the approval process until retrieval
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="animate-gradient" style={{
                padding: '4rem 0',
                background: 'linear-gradient(135deg, #0066CC 0%, #004C99 50%, #0066CC 100%)',
                color: 'white'
            }}>
                <div className="container">
                    <div className="grid grid-3">
                        <div className="animate-fade-in animate-delay-1" style={{ textAlign: 'center' }}>
                            <div className="hover-scale" style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                marginBottom: '0.5rem'
                            }}>
                                10,000+
                            </div>
                            <div style={{
                                fontSize: '1.125rem',
                                color: 'rgba(255, 255, 255, 0.9)'
                            }}>
                                Items Recovered
                            </div>
                        </div>
                        <div className="animate-fade-in animate-delay-2" style={{ textAlign: 'center' }}>
                            <div className="hover-scale" style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                marginBottom: '0.5rem'
                            }}>
                                95%
                            </div>
                            <div style={{
                                fontSize: '1.125rem',
                                color: 'rgba(255, 255, 255, 0.9)'
                            }}>
                                Match Accuracy
                            </div>
                        </div>
                        <div className="animate-fade-in animate-delay-3" style={{ textAlign: 'center' }}>
                            <div className="hover-scale" style={{
                                fontSize: '3rem',
                                fontWeight: '800',
                                marginBottom: '0.5rem'
                            }}>
                                24/7
                            </div>
                            <div style={{
                                fontSize: '1.125rem',
                                color: 'rgba(255, 255, 255, 0.9)'
                            }}>
                                System Availability
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="animate-fade-in" style={{
                padding: '5rem 0',
                textAlign: 'center',
                background: 'white'
            }}>
                <div className="container">
                    <h2 style={{
                        fontSize: '2.5rem',
                        marginBottom: '1.5rem'
                    }}>
                        Ready to Find Your Lost Items?
                    </h2>
                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--gray-600)',
                        marginBottom: '2rem',
                        maxWidth: '600px',
                        margin: '0 auto 2rem'
                    }}>
                        Join thousands of passengers who have successfully recovered their belongings
                    </p>
                    <Link to="/register" className="btn btn-primary hover-lift hover-glow" style={{
                        fontSize: '1.125rem',
                        padding: '1rem 2.5rem'
                    }}>
                        Create Free Account
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                background: 'var(--gray-900)',
                color: 'white',
                padding: '2rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <p style={{ color: 'rgba(255, 255, 255, 0.7)', margin: 0 }}>
                        © 2026 Airport Lost & Found. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
