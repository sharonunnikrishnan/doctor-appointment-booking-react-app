import { useEffect, useState }
    from 'react';

import Navbar
    from '../components/Navbar';

import { getDoctors }
    from '../services/doctorService';

import { createAppointment }
    from '../services/appointmentService';

function BookAppointment() {
    const [doctors, setDoctors]
        = useState([]);

    const [doctorId, setDoctorId]
        = useState('');

    const [appointmentDate,
        setAppointmentDate]
        = useState('');

    const [appointmentTime,
        setAppointmentTime]
        = useState('');

    const [message, setMessage]
        = useState('');

    const [error, setError]
        = useState('');

    useEffect(() => {
        getDoctors()
            .then(response => {
                setDoctors(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    }, []);


    const submit =
        async (e) => {
            e.preventDefault();

            setMessage('');
            setError('');

            try {
                await createAppointment({

                    doctor_id:
                        doctorId,

                    appointment_date:
                        appointmentDate,

                    appointment_time:
                        appointmentTime
                });

                setMessage(
                    'Appointment booked successfully'
                );

                setDoctorId('');
                setAppointmentDate('');
                setAppointmentTime('');

            }
            catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Booking failed'
                );
            }
        };

    return (

        <>
            <Navbar />

            <div className="container mt-4">

                <div className="row justify-content-center">

                    <div className="col-md-6">

                        <div className="card">

                            <div className="card-body">

                                <h3>
                                    Book Appointment
                                </h3>

                                {
                                    message &&
                                    <div
                                        className="alert alert-success"
                                    >
                                        {message}
                                    </div>
                                }

                                {
                                    error &&
                                    <div
                                        className="alert alert-danger"
                                    >
                                        {error}
                                    </div>
                                }

                                <form
                                    onSubmit={submit}
                                >

                                    <div className="mb-3">

                                        <label>
                                            Doctor
                                        </label>

                                        <select
                                            className="form-select"
                                            value={doctorId}
                                            onChange={e =>
                                                setDoctorId(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        >

                                            <option value="">
                                                Select Doctor
                                            </option>

                                            {
                                                doctors.map(
                                                    doctor => (

                                                        <option
                                                            key={
                                                                doctor.id
                                                            }
                                                            value={
                                                                doctor.id
                                                            }
                                                        >
                                                            {
                                                                doctor.name
                                                            }
                                                            {' - '}
                                                            {
                                                                doctor.specialization
                                                            }
                                                        </option>

                                                    ))
                                            }

                                        </select>

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Appointment Date
                                        </label>

                                        <input
                                            type="date"
                                            className="form-control"
                                            value={
                                                appointmentDate
                                            }
                                            onChange={e =>
                                                setAppointmentDate(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>

                                    <div className="mb-3">

                                        <label>
                                            Appointment Time
                                        </label>

                                        <input
                                            type="time"
                                            className="form-control"
                                            value={
                                                appointmentTime
                                            }
                                            onChange={e =>
                                                setAppointmentTime(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />

                                    </div>

                                    <button
                                        className="btn btn-primary"
                                    >
                                        Book Appointment
                                    </button>

                                </form>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>
    );
}

export default BookAppointment;