# Smart AI Patient Appointment System

### 1. States:

Each state should capture the current hospital/clinic condition. For example:

- Queue of waiting patients (with their features)
- Doctor availability
- Time of day
- Emergency case present (Yes/No)

Example state vector:

```python
[
    [patient1_priority, patient1_wait_time, patient1_appointment_type],
    ...
    [doctor1_availability, doctor1_specialty],
    current_time
]
```

### Actions:

- Assign patient `i` to doctor `j`
- Reorder the queue
- Defer scheduling for a specific patient
- Reserve slots for predicted emergencies

### Rewards:

- Negative reward for patient wait time
- Positive reward for high doctor utilization
- Large penalty for ignoring emergency cases
- Bonus for scheduling that aligns with appointment type and doctor specialty

### 2. **Input Features for Patients**

For each patient:

- Arrival time
- Appointment type (Consultation / Follow-up / Emergency / Surgery)
- Priority level (Low, Medium, High, Emergency)
- Estimated time required
- Historical no-show probability
- Demographics (age, gender — optional, if you're simulating real-world data)

---

### 3. **Doctor Schedule Management**

Each doctor may have:

- Availability window (e.g., 10AM-1PM, 3PM-5PM)
- Specialization (cardiology, general physician, etc.)
- Max patients per hour (capacity)

This makes the action space dynamic and constrained.

### 4. Evaluation Metrics

To compare the RL agent vs rule-based systems (like FCFS):

- Average patient waiting time
- Doctor idle time
- Emergency patient response time
- Queue length over time
- Patient throughput

## 1. Doctor Setup

You can start simple and expand as needed.

| Parameter | Suggestion |
| --- | --- |
| **Number of Doctors** | Start with **3–5 doctors**, scale to 10+ if needed |
| **Working Hours** | e.g., 9 AM – 5 PM (split into time slots of 15 mins) |
| **Specialization** | General, Pediatrics, Cardiology (adds realism) |
| **Max Patients/Hour** | 4 per hour (15-min slots) or use dynamic slot length |

Each doctor should have a schedule matrix like:

```python
doctor_schedule = {
    'doctor_id': 1,
    'specialty': 'General',
    'slots': {
        '09:00': 'free',
        '09:15': 'booked',
        ...
    }
}
```

---

## 2. Patient Priority & Emergency Handling

### Priority Levels

| Priority Type | Score | Use Case |
| --- | --- | --- |
| Emergency | 3 | Accident, cardiac arrest, etc. |
| High | 2 | Serious symptoms, senior age |
| Medium | 1 | Mild illness |
| Low | 0 | Routine checkups, follow-ups |

You can derive this from:

- Arrival type
- Age
- Symptoms
- Historical records

### Emergency Handling Rules

- Always preempt the queue
- Assign nearest available doctor
- If no doctor is free, **preempt** a low-priority appointment (reschedule)

---

## 3. Queueing Policy

Queue is dynamic and ordered by:

1. **Priority**
2. **Waiting time**
3. **Predicted duration** (optional)

### Policy Algorithm:

- **Sorted Queue**: `[ (priority_score, arrival_time, patient_id) ]`
- **Tiebreaker**: Use `arrival_time` or `urgency score`
- Emergency patients always jump to the front (priority 3)

---

## 4. Slot Allotment Logic

Here’s how it works:

### Step-by-Step Logic:

```python
for patient in arrival_queue:
    if patient.priority == "Emergency":
        assign_to_nearest_free_doctor(patient)
        if none_free:
            preempt_lower_priority_slot(patient)
    else:
        best_slot = find_best_fit_slot(patient)
        if best_slot:
            assign_slot(patient, best_slot)
        else:
            add_to_wait_queue(patient)
```

### `find_best_fit_slot()` can be based on:

- Earliest free slot
- Doctor specialization match
- Predicted consultation duration fit

---

## Optional Enhancements (Highly Recommended)

### Predictive No-Show Logic

- If a patient has high no-show probability, overbook slightly or deprioritize them in tight queues.

### Reinforcement Learning Agent

- Takes the patient state and current doctor availability as input.
- Outputs action: assign to `Doctor X at Time Y` or `wait/defer`.

### Dynamic Slot Duration

- For complex cases, increase slot size from 15 → 30 minutes dynamically.
- Use RL reward penalty for over-allocating doctor time.

## Detailed Doctor Configuration (Based on Your Types)

| Doctor ID | Specialization | Assigned Type | Slot Duration | Availability | Max Patients/Day | Emergency Handling | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | Cardiologist | Type A | 30 mins | 9:00 AM – 1:00 PM | ~8 | Yes (high priority) | Handles heart-related emergencies |
| D2 | Neurologist | Type A | 30 mins | 10:00 AM – 2:00 PM | ~8 | Yes | For strokes, seizures, and neuro pain |
| D3 | General Physician (Internal Medicine) | Type B | 15 mins | 9:00 AM – 5:00 PM | ~30 | Limited | Default for non-critical general cases |
| D4 | General Surgeon | Type B | 45 mins | 11:00 AM – 3:00 PM | ~5–6 | Yes | Pre-booked or emergency surgical cases |
| D5 | Gynecologist/Obstetrician | Type C | 20 mins | 10:00 AM – 4:00 PM | ~18 | Conditional | Only emergency deliveries or maternal trauma |
| D6 | Orthopedic Surgeon | Type D | 20–30 mins | 1:00 PM – 6:00 PM | ~10–12 | Limited | Trauma/fracture-based priority |

---

## Expanded Explanation Per Doctor Type

---

### Type A – Specialist Emergency-Capable (Cardiologist, Neurologist)

- Handles **critical cases**
- Short consultation windows (early part of the day)
- RL agent must **prioritize emergencies**
- Idle slots = large penalty
- State should reflect:
    - Specialization match
    - High severity priority override
    - Preemption allowed for emergencies

---

### Type B – General/Internal Medicine & Surgery

- General Physician is the **default for all basic or fallback cases**
- Surgeon handles **pre-booked cases** or **emergency surgery**
- Scheduling logic:
    - GP: High flexibility, short slots
    - Surgeon: Long slots, fewer patients/day
- RL must avoid overbooking surgeons unless required

---

### Type C – OB/GYN

- Gender-aware routing (women only)
- Can have **pregnancy-related emergencies**
- May support **pre-scheduled follow-ups**
- Suggestion: Add boolean feature `is_female_patient` in state vector to route here

---

### Type D – Orthopedic

- Focus on:
    - Fractures
    - Joint injuries
    - Physical trauma
- Moderate emergency importance
- Usually **non-life-threatening**, so priority = medium unless specified

---

## State Vector Design (for RL Agent Input)

```python
doctor_state = {
    "id": D1,
    "type": "A",  # or enum 0–3
    "specialty": "Cardiologist",
    "is_emergency_capable": 1,
    "slot_duration": 30,
    "available_slots": [1, 1, 0, 1],  # 15-min intervals
    "patients_seen_today": 4,
    "max_patients": 8
}

```

## Suggested Action Structure

Each action can be:

```python
{
    "assign_patient_id": 109,
    "to_doctor_id": D3,
    "at_time": "10:15"
}
```

Or if you're doing **policy-based selection** (e.g. DQN), you could encode actions as:

`[doctor_id, time_slot_index]`

---

## Your Simulation Logic Should:

1. **Match patient to doctor by:**
    - Specialization
    - Priority
    - Slot availability
    - Emergency handling capacity
2. **Prioritize Type A (Cardio/Neuro) in high severity**
3. **Fall back to Type B if specialization not required**
4. **Preempt lowest-priority patient in queue if emergency arrives**
5. **Avoid idle time for specialists — penalize it in reward function**

---

## Sample Python Dictionary for Doctors

```python
doctors = {
    "D1": {"specialty": "Cardiologist", "type": "A", "slot_duration": 30, "start_time": "09:00", "end_time": "13:00", "emergency_capable": True},
    "D2": {"specialty": "Neurologist", "type": "A", "slot_duration": 30, "start_time": "10:00", "end_time": "14:00", "emergency_capable": True},
    "D3": {"specialty": "Internal Medicine", "type": "B", "slot_duration": 15, "start_time": "09:00", "end_time": "17:00", "emergency_capable": False},
    "D4": {"specialty": "General Surgeon", "type": "B", "slot_duration": 45, "start_time": "11:00", "end_time": "15:00", "emergency_capable": True},
    "D5": {"specialty": "Gynecologist", "type": "C", "slot_duration": 20, "start_time": "10:00", "end_time": "16:00", "emergency_capable": True},
    "D6": {"specialty": "Orthopedic Surgeon", "type": "D", "slot_duration": 30, "start_time": "13:00", "end_time": "18:00", "emergency_capable": False}
}
```