import pandas as pd
from backend.database import create_db_and_tables, get_session
from backend.models import Patient, Doctor, Appointment, PriorityLevel, AppointmentType, DoctorSpecialty
from backend.crud import create_patient, create_doctor, create_appointment, get_patients, get_doctors
from sqlmodel import Session
from datetime import datetime
import random
from datetime import timedelta

# 1. Load merged dataset
csv_path = 'Datasets/merged_appointments.csv'
df = pd.read_csv(csv_path)

# 2. Create DB and tables
create_db_and_tables()

# 3. Create doctors (at least 3 for RL env)
default_doctors = [
    Doctor(name='Dr. RL General', specialty=DoctorSpecialty.GENERAL, emergency_capable=True, max_patients_per_day=30),
    Doctor(name='Dr. RL Cardio', specialty=DoctorSpecialty.CARDIOLOGY, emergency_capable=True, max_patients_per_day=20),
    Doctor(name='Dr. RL Onco', specialty=DoctorSpecialty.ONCOLOGY, emergency_capable=False, max_patients_per_day=15)
]

with next(get_session()) as session:
    # Add doctors if not present
    if len(get_doctors(session)) < 3:
        for doc in default_doctors:
            create_doctor(session, doc)
    doctors = get_doctors(session)
    doctor_ids = [d.id for d in doctors]
    doctor_caps = {d.id: d.max_patients_per_day for d in doctors}
    doctor_slots = {d.id: [] for d in doctors}
    # Generate all possible slots for each doctor (15-min intervals)
    slot_days = [datetime(2025, 7, 19), datetime(2025, 7, 20), datetime(2025, 7, 21)]
    for d in doctors:
        for day in slot_days:
            start = datetime.combine(day.date(), d.working_hours_start)
            end = datetime.combine(day.date(), d.working_hours_end)
            t = start
            while t < end:
                doctor_slots[d.id].append(t)
                t += timedelta(minutes=15)
    # Shuffle slots for randomness
    for slot_list in doctor_slots.values():
        random.shuffle(slot_list)
    # 4. Import patients (deduplicate by ID)
    existing_patients = {p.id for p in get_patients(session)}
    for _, row in df.iterrows():
        pid = row['ID']
        if pid in existing_patients:
            continue
        med_hist = []
        if row.get('M.Cancer', False):
            med_hist.append('M.Cancer')
        if row.get('S.Cancer', False):
            med_hist.append('S.Cancer')
        patient = Patient(
            id=None,  # Let DB assign int PK
            name=f"Patient {pid[:6]}",
            age=30,  # Placeholder, not in data
            gender=row['Gender'],
            phone="N/A",
            email=None,
            address=row.get('Address', None),
            medical_history=','.join(med_hist) if med_hist else None,
            no_show_probability=row.get('predicted_no_show_prob', 0.0)
        )
        create_patient(session, patient)
    # 5. Import appointments
    prio_choices = [PriorityLevel.LOW, PriorityLevel.MEDIUM, PriorityLevel.HIGH, PriorityLevel.EMERGENCY]
    prio_weights = [0.5, 0.3, 0.15, 0.05]
    type_choices = [AppointmentType.CONSULTATION, AppointmentType.FOLLOW_UP, AppointmentType.EMERGENCY, AppointmentType.SPECIALIST]
    type_weights = [0.6, 0.25, 0.1, 0.05]
    for _, row in df.iterrows():
        from sqlmodel import select
        patient_name = f"Patient {row['ID'][:6]}"
        patient = session.exec(select(Patient).where(Patient.name == patient_name)).first()
        if not patient:
            continue
        # Assign to a doctor with available slots
        assigned = False
        for d in doctors:
            if doctor_caps[d.id] > 0 and doctor_slots[d.id]:
                appt_date = doctor_slots[d.id].pop()
                doctor_caps[d.id] -= 1
                assigned = True
                break
        if not assigned:
            continue  # All doctors full
        # Randomize priority and type
        priority = random.choices(prio_choices, prio_weights)[0]
        appt_type = random.choices(type_choices, type_weights)[0]
        appointment = Appointment(
            patient_id=patient.id,
            doctor_id=d.id,
            appointment_date=appt_date,
            appointment_type=appt_type,
            priority=priority,
            status="scheduled",
            notes=f"Service time: {row.get('ServTime', '')}"
        )
        create_appointment(session, appointment.dict())
    print("Merged dataset import complete!") 