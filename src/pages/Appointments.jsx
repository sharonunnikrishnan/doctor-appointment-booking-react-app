import { useEffect, useState }
    from 'react';

import Navbar
    from '../components/Navbar';

import {
    getAppointments,
    deleteAppointment
}
    from '../services/appointmentService';

function Appointments() {
    const [appointments,
        setAppointments]
        = useState([]);

    const [loading,
        setLoading]
        = useState(true);

    const [message,
        setMessage]
        = useState('');

    const loadAppointments = () => {
        getAppointments()
            .then(response => {
                setAppointments(response.data || []);
            })
            .catch(error => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const cancelAppointment =
        async (id) => {
            const confirmDelete =
                window.confirm(
                    'Cancel appointment?'
                );

            if (!confirmDelete) {
                return;
            }

            try {
                await deleteAppointment(id);

                setMessage(
                    'Appointment cancelled successfully'
                );

                loadAppointments();
            }
            catch (error) {
                console.error(error);
            }
        };

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <h2>
                    My Appointments
                </h2>

                {
                    message &&
                    <div className="alert alert-success">
                        {message}
                    </div>
                }

                {
                    loading &&
                    <p>
                        Loading...
                    </p>
                }

                <table
                    className="table table-bordered"
                >

                    <thead>

                        <tr>

                            <th>
                                Doctor
                            </th>

                            <th>
                                Specialization
                            </th>

                            <th>
                                Date
                            </th>

                            <th>
                                Time
                            </th>

                            <th>
                                Status
                            </th>

                            <th>
                                Action
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            appointments.map(
                                appointment => (

                                    <tr
                                        key={
                                            appointment.id
                                        }
                                    >

                                        <td>
                                            {
                                                appointment
                                                    .doctor
                                                    ?.name
                                            }
                                        </td>

                                        <td>
                                            {
                                                appointment
                                                    .doctor
                                                    ?.specialization
                                            }
                                        </td>

                                        <td>
                                            {
                                                appointment
                                                    .appointment_date
                                            }
                                        </td>

                                        <td>
                                            {
                                                appointment
                                                    .appointment_time
                                            }
                                        </td>

                                        <td>

                                            <span
                                                className={
                                                    appointment.status === 'confirmed'
                                                        ? 'badge bg-success'
                                                        : appointment.status === 'cancelled'
                                                            ? 'badge bg-danger'
                                                            : 'badge bg-warning'
                                                }
                                            >

                                                {
                                                    appointment.status
                                                }

                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    cancelAppointment(
                                                        appointment.id
                                                    )
                                                }
                                            >
                                                Cancel
                                            </button>

                                        </td>

                                    </tr>

                                ))
                        }

                    </tbody>

                </table>

            </div>

        </>
    );
}

export default Appointments;