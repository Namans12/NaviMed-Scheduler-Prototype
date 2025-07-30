import gymnasium as gym
import numpy as np
import pandas as pd
from gymnasium import spaces

APPOINTMENT_TYPE_MAP = {
    "CONSULTATION": 0,
    "FOLLOW_UP": 1,
    "EMERGENCY": 2,
    "SPECIALIST": 3
}
SPECIALTY_MAP = {
    "GENERAL": 0,
    "CARDIOLOGY": 1,
    "ONCOLOGY": 2
}

class PatientSchedulingEnv(gym.Env):
    """
    Custom Gymnasium environment for smart patient appointment scheduling.
    State: patient queue, doctor slot matrix, doctor specialties, time, emergencies, no-show prob, etc.
    Action: assign patient to doctor/slot, defer, preempt, etc.
    Reward: modular, see _calculate_reward().
    """
    metadata = {"render_modes": ["human"]}

    def __init__(self, data_path='Datasets/merged_appointments.csv', max_queue=10, n_doctors=3, n_slots=32):
        super().__init__()
        try:
            self.data = pd.read_csv(data_path)
        except FileNotFoundError:
            print(f"Warning: {data_path} not found. Creating mock data.")
            self.data = self._create_mock_data()
        self.max_queue = max_queue
        self.n_doctors = n_doctors
        self.n_slots = n_slots  # e.g., 15-min slots in 8 hours
        self.current_time = 0
        self.day_length = n_slots
        obs_len = max_queue * 5 + n_doctors * (3 + n_slots) + 2
        self.observation_space = spaces.Box(low=0, high=1, shape=(obs_len,), dtype=np.float32)
        self.action_space = spaces.MultiDiscrete([max_queue, n_doctors, n_slots, 3])
        self.reset()

    def reset(self, seed=None, options=None):
        super().reset(seed=seed)
        self.current_time = 0
        self.done = False
        self.patient_queue = self._init_patient_queue()
        self.doctor_status = self._init_doctor_status()
        self.doctor_slots = self._init_doctor_slots()
        self.emergency_flag = 0
        return self._get_obs(), {}

    def step(self, action):
        patient_idx, doctor_idx, slot_idx, action_type = action
        reward = 0
        info = {}
        reward += self._calculate_reward(patient_idx, doctor_idx, slot_idx, action_type)
        self.current_time += 1
        if self.current_time > self.day_length:
            reward -= 10
            self.done = True
        if len(self.patient_queue) == 0 or self.current_time >= self.day_length:
            self.done = True
        obs = self._get_obs()
        return obs, reward, self.done, False, info

    def _get_obs(self):
        pq = np.zeros((self.max_queue, 5))
        for i, p in enumerate(self.patient_queue[:self.max_queue]):
            pq[i, 0] = p.get('priority', 0)
            pq[i, 1] = p.get('wait_time', 0)
            pq[i, 2] = APPOINTMENT_TYPE_MAP.get(p.get('appointment_type', 'CONSULTATION'), 0)
            pq[i, 3] = p.get('no_show_prob', 0)
            pq[i, 4] = 1 if p.get('emergency', False) else 0
        ds = np.zeros((self.n_doctors, 3 + self.n_slots))
        for i, d in enumerate(self.doctor_status):
            ds[i, 0] = 1 if d.get('available', 1) else 0
            ds[i, 1] = SPECIALTY_MAP.get(d.get('specialty', 'GENERAL'), 0)
            ds[i, 2] = 1 if d.get('emergency_capable', 0) else 0
            ds[i, 3:3+self.n_slots] = self.doctor_slots[i]
        obs = np.concatenate([
            pq.flatten(),
            ds.flatten(),
            [self.current_time / self.day_length],
            [self.emergency_flag]
        ])
        return obs.astype(np.float32)

    def _init_patient_queue(self):
        patients = []
        for i in range(self.max_queue):
            patients.append({
                'priority': np.random.choice([0, 1, 2, 3]),
                'wait_time': 0,
                'appointment_type': np.random.choice(list(APPOINTMENT_TYPE_MAP.keys())),
                'no_show_prob': np.random.uniform(0, 1),
                'emergency': np.random.choice([0, 1], p=[0.9, 0.1])
            })
        return patients

    def _init_doctor_status(self):
        doctors = []
        for i in range(self.n_doctors):
            doctors.append({
                'available': 1,
                'specialty': np.random.choice(list(SPECIALTY_MAP.keys())),
                'emergency_capable': np.random.choice([0, 1])
            })
        return doctors

    def _init_doctor_slots(self):
        # 1 = available, 0 = booked
        return [np.ones(self.n_slots) for _ in range(self.n_doctors)]

    def _calculate_reward(self, patient_idx, doctor_idx, slot_idx, action_type):
        reward = 0
        # Check bounds
        if patient_idx >= len(self.patient_queue) or doctor_idx >= self.n_doctors or slot_idx >= self.n_slots:
            return -10  # Penalty for invalid action
        patient = self.patient_queue[patient_idx]
        doctor = self.doctor_status[doctor_idx]
        slot_available = self.doctor_slots[doctor_idx][slot_idx] == 1
        # Assign
        if action_type == 0 and slot_available:
            reward += 2 if patient['priority'] == 3 and slot_idx < 2 else 1
            reward -= patient['wait_time'] * 0.1
            reward -= patient['no_show_prob'] * 0.5
            reward += 0.5 if np.sum(self.doctor_slots[doctor_idx]) < self.n_slots else 0
            if patient['priority'] == 3 and slot_idx > 2:
                reward -= 5  # Emergency not handled fast
            self.doctor_slots[doctor_idx][slot_idx] = 0
            self.patient_queue.pop(patient_idx)
            doctor['available'] = 0 if np.sum(self.doctor_slots[doctor_idx]) == 0 else 1
        # Defer
        elif action_type == 1:
            patient = self.patient_queue.pop(patient_idx)
            patient['wait_time'] += 1
            self.patient_queue.append(patient)
            reward -= 0.2
        # Preempt
        elif action_type == 2 and slot_available:
            if patient['priority'] == 3:
                self.patient_queue.pop(patient_idx)
                self.doctor_slots[doctor_idx][slot_idx] = 0
                reward += 5
            else:
                reward -= 2
        # Idle doctor penalty
        for d in range(self.n_doctors):
            if np.sum(self.doctor_slots[d]) == self.n_slots:
                reward -= 0.3
        return reward

    def render(self):
        print(f"Time: {self.current_time}, Queue: {len(self.patient_queue)}, Doctors: {[np.sum(slots) for slots in self.doctor_slots]}") 
        
    def _create_mock_data(self):
        """Create mock appointment data for testing"""
        import pandas as pd
        from datetime import datetime, timedelta
        
        # Create mock appointment data
        dates = pd.date_range(start='2024-01-01', end='2024-12-31', freq='D')
        data = []
        
        for i in range(1000):  # Create 1000 mock appointments
            date = np.random.choice(dates)
            # Convert numpy datetime64 to Python datetime
            date_py = pd.to_datetime(date).to_pydatetime()
            data.append({
                'AppointmentID': i + 1,
                'PatientID': np.random.randint(1, 500),
                'DoctorID': np.random.randint(1, 4),
                'AppointmentDate': date_py.strftime('%Y-%m-%d'),
                'AppointmentTime': f"{np.random.randint(9, 17)}:00",
                'AppointmentType': np.random.choice(['consultation', 'follow_up', 'emergency']),
                'Priority': np.random.choice(['low', 'medium', 'high']),
                'Status': np.random.choice(['scheduled', 'completed', 'cancelled', 'no-show']),
                'NoShow': np.random.choice([0, 1], p=[0.85, 0.15])
            })
        
        return pd.DataFrame(data)