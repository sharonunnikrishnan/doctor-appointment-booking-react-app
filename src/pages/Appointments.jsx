const submit = async () => {
    await createAppointment({

        doctor_id,

        appointment_date,

        appointment_time
    });

    alert(
        'Appointment booked'
    );
};

export default submit;