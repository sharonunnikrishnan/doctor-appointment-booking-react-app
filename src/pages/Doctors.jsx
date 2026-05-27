import { useEffect, useState }
    from 'react';

import api from '../api/axios';

function Doctors() {
    const [doctors, setDoctors]
        = useState([]);

    useEffect(() => {

        loadDoctors();

    }, []);

    const loadDoctors =
        async () => {
            const response =
                await api.get(
                    '/doctors'
                );

            setDoctors(
                response.data.data
            );
        };

    return (
        <>
            <h1>
                Doctors
            </h1>

            {
                doctors.map(
                    doctor => (

                        <div
                            key={doctor.id}
                        >
                            {
                                doctor.name
                            }

                            {
                                doctor.specialization
                            }
                        </div>
                    ))
            }
        </>
    );
}

export default Doctors;