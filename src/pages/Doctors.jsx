import { useEffect, useState }
    from 'react';

import Navbar
    from '../components/Navbar';

import { getDoctors }
    from '../services/doctorService';

function Doctors() {
    const [doctors, setDoctors]
        = useState([]);

    const [loading, setLoading]
        = useState(true);

    useEffect(() => {
        getDoctors()
            .then(response => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <h2>
                    Available Doctors
                </h2>

                {
                    loading &&
                    <p>
                        Loading...
                    </p>
                }

                <div className="row">

                    {
                        doctors.map(
                            doctor => (

                                <div
                                    className="col-md-4 mb-3"
                                    key={doctor.id}
                                >

                                    <div
                                        className="card"
                                    >

                                        <div
                                            className="card-body"
                                        >

                                            <h5>
                                                {
                                                    doctor.name
                                                }
                                            </h5>

                                            <p>
                                                {
                                                    doctor.specialization
                                                }
                                            </p>

                                            <p>
                                                Experience:
                                                {
                                                    doctor.experience
                                                }
                                                years
                                            </p>

                                            <p>
                                                ₹
                                                {
                                                    doctor.consultation_fee
                                                }
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            ))
                    }

                </div>

            </div>
        </>
    );
}

export default Doctors;