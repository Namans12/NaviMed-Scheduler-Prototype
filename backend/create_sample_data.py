from database import get_session, init_db
from models import User, Patient, Doctor, Appointment
from crud import create_user
from sqlmodel import select
from datetime import datetime, date, timedelta
import random

def create_sample_patients():
    """Create sample patients with proper user accounts and patient records"""
    
    db = next(get_session())
    
    # Sample patient data
    sample_patients = [
        {
            "name": "John Patient",
            "email": "patient@navimed.com", 
            "age": 35,
            "gender": "Male",
            "phone": "+1-555-0101",
            "address": "123 Main St, City, State 12345",
            "date_of_birth": "1989-01-15",
            "blood_type": "O+",
            "allergies": "Penicillin",
            "conditions": "Hypertension",
            "insurance": "BlueCross BlueShield"
        },
        {
            "name": "Emily Johnson",
            "email": "emily.johnson@email.com",
            "age": 28,
            "gender": "Female", 
            "phone": "+1-555-0102",
            "address": "456 Oak Ave, City, State 12345",
            "date_of_birth": "1995-03-22",
            "blood_type": "A+",
            "allergies": "None known",
            "conditions": "None",
            "insurance": "Aetna"
        },
        {
            "name": "Robert Chen",
            "email": "robert.chen@email.com",
            "age": 67,
            "gender": "Male",
            "phone": "+1-555-0103", 
            "address": "789 Pine St, City, State 12345",
            "date_of_birth": "1957-08-10",
            "blood_type": "B+",
            "allergies": "Shellfish",
            "conditions": "Diabetes Type 2, High Cholesterol",
            "insurance": "Medicare"
        },
        {
            "name": "Sarah Williams",
            "email": "sarah.williams@email.com",
            "age": 42,
            "gender": "Female",
            "phone": "+1-555-0104",
            "address": "321 Elm St, City, State 12345", 
            "date_of_birth": "1982-12-05",
            "blood_type": "AB-",
            "allergies": "Latex",
            "conditions": "Asthma",
            "insurance": "Cigna"
        },
        {
            "name": "Michael Davis",
            "email": "michael.davis@email.com",
            "age": 29,
            "gender": "Male",
            "phone": "+1-555-0105",
            "address": "654 Maple Dr, City, State 12345",
            "date_of_birth": "1994-06-18",
            "blood_type": "O-",
            "allergies": "None known", 
            "conditions": "None",
            "insurance": "UnitedHealth"
        }
    ]
    
    created_patients = []
    
    for patient_data in sample_patients:
        # Check if user already exists
        existing_user = db.exec(select(User).where(User.email == patient_data["email"])).first()
        
        if not existing_user:
            # Create user account
            user = User(
                email=patient_data["email"],
                password="password123",  # Same password for all demo accounts
                name=patient_data["name"],
                role="patient"
            )
            db.add(user)
            db.commit()
            db.refresh(user)
            print(f"✅ Created user: {user.name} ({user.email})")
        else:
            user = existing_user
            print(f"👤 User exists: {user.name} ({user.email})")
        
        # Check if patient record exists
        existing_patient = db.exec(select(Patient).where(Patient.email == patient_data["email"])).first()
        
        if not existing_patient:
            # Create patient record
            patient = Patient(
                name=patient_data["name"],
                age=patient_data["age"],
                gender=patient_data["gender"],
                phone=patient_data["phone"],
                email=patient_data["email"],
                address=patient_data["address"],
                date_of_birth=patient_data["date_of_birth"],
                blood_type=patient_data["blood_type"],
                allergies=patient_data["allergies"],
                conditions=patient_data["conditions"],
                insurance=patient_data["insurance"],
                status="active",
                risk_level="low",
                no_show_probability=random.uniform(0.1, 0.3),  # Random no-show probability
                created_at=datetime.now()
            )
            db.add(patient)
            db.commit()
            db.refresh(patient)
            created_patients.append(patient)
            print(f"🏥 Created patient record: {patient.name} (ID: {patient.id})")
        else:
            created_patients.append(existing_patient)
            print(f"📋 Patient record exists: {existing_patient.name} (ID: {existing_patient.id})")
    
    return created_patients

def create_sample_appointments(patients):
    """Create sample appointments to test the scheduling system"""
    
    db = next(get_session())
    doctors = db.exec(select(Doctor)).all()
    
    if not doctors:
        print("❌ No doctors found! Please run database initialization first.")
        return []
    
    # Create appointments for the next few days
    base_date = datetime.now().date()
    appointments = []
    
    for i, patient in enumerate(patients[:3]):  # Create appointments for first 3 patients
        appointment_date = base_date + timedelta(days=i + 1)
        doctor = random.choice(doctors)
        
        appointment = Appointment(
            patient_id=patient.id,
            doctor_id=doctor.id,
            appointment_date=appointment_date.strftime("%Y-%m-%d"),
            appointment_time="09:00:00",
            appointment_type=random.choice(["checkup", "consultation", "follow-up"]),
            priority=random.choice(["normal", "urgent"]),
            status="scheduled",
            duration=30,
            notes=f"Scheduled appointment for {patient.name}",
            created_at=datetime.now(),
            updated_at=datetime.now()
        )
        
        db.add(appointment)
        appointments.append(appointment)
    
    db.commit()
    
    for apt in appointments:
        db.refresh(apt)
        print(f"📅 Created appointment: Patient {apt.patient_id} with Doctor {apt.doctor_id} on {apt.appointment_date}")
    
    return appointments

def show_queue_status():
    """Display current patient queue and scheduling status"""
    
    db = next(get_session())
    
    # Get all patients
    patients = db.exec(select(Patient)).all()
    appointments = db.exec(select(Appointment)).all()
    doctors = db.exec(select(Doctor)).all()
    
    print("\n" + "="*50)
    print("🏥 PATIENT SCHEDULING QUEUE STATUS")
    print("="*50)
    
    print(f"\n📊 SUMMARY:")
    print(f"   👥 Total Patients: {len(patients)}")
    print(f"   🩺 Available Doctors: {len(doctors)}")
    print(f"   📅 Scheduled Appointments: {len(appointments)}")
    
    print(f"\n🏥 PATIENT QUEUE:")
    for patient in patients:
        # Check if patient has appointments
        patient_appointments = [apt for apt in appointments if apt.patient_id == patient.id]
        status = "✅ Scheduled" if patient_appointments else "⏳ Waiting"
        risk_indicator = "🔴" if patient.risk_level == "high" else "🟡" if patient.risk_level == "medium" else "🟢"
        
        print(f"   {risk_indicator} {patient.name} (ID: {patient.id}) - {status}")
        if patient_appointments:
            for apt in patient_appointments:
                print(f"      └── {apt.appointment_date} at {apt.appointment_time} (Doctor {apt.doctor_id})")
    
    print(f"\n🩺 DOCTOR AVAILABILITY:")
    for doctor in doctors:
        doctor_appointments = [apt for apt in appointments if apt.doctor_id == doctor.id]
        load = len(doctor_appointments)
        availability = "🔴 Busy" if load >= 3 else "🟡 Moderate" if load >= 2 else "🟢 Available"
        
        print(f"   {availability} {doctor.name} ({doctor.specialty}) - {load} appointments")

if __name__ == "__main__":
    print("🚀 Setting up Patient Scheduling System...")
    
    # Initialize database
    init_db()
    
    # Create sample patients
    print("\n📝 Creating sample patients...")
    patients = create_sample_patients()
    
    # Create sample appointments  
    print("\n📅 Creating sample appointments...")
    appointments = create_sample_appointments(patients)
    
    # Show queue status
    show_queue_status()
    
    print(f"\n✅ Setup complete! Your patient scheduling system is ready.")
    print(f"🔗 Backend API: http://localhost:8000")
    print(f"🌐 Frontend: http://localhost:3001") 