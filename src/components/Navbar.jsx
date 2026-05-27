import { Link, useNavigate }
    from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem('token');

        navigate('/');
    };

    return (

        <nav
            className="navbar navbar-expand-lg navbar-dark bg-dark"
        >

            <div className="container">

                <Link
                    className="navbar-brand"
                    to="/doctors"
                >
                    Doctor Booking
                </Link>

                <div className="navbar-nav">

                    <Link
                        className="nav-link"
                        to="/doctors"
                    >
                        Doctors
                    </Link>

                    <Link
                        className="nav-link"
                        to="/book-appointment"
                    >
                        Book Appointment
                    </Link>

                    <Link
                        className="nav-link"
                        to="/appointments"
                    >
                        My Appointments
                    </Link>

                </div>

                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;