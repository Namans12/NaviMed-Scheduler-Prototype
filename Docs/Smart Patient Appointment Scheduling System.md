# AI-Driven Smart Patient Appointment Scheduling System (Healthcare Domain)

## 1. Datasets for Appointment Scheduling

### Recommended Datasets

| Dataset Name | Description | Link/Source | Key Features |
| :-- | :-- | :-- | :-- |
| **Hangu Outpatient Clinic Dataset** | Real outpatient records with timestamps, visit type (e.g., cancer-related), patient demographics, and appointment data | GitHub, Dataset paper | Wait times, visit types, time series |
| **No-Show Appointments (Brazil)** | 110K+ medical appointments, demographics, timestamps, and no-show labels; widely used for predictive analytics/RL | Kaggle | No-show indicator, reminders, demographics |
| **Healthcare Appointment Dataset** | Simulated patient appointment data for system modeling | Kaggle | Patient info, temporal scheduling variables |

- [Hangu dataset info](https://github.com/TimKong21/Medical-Appointment-No-Show-Prediction)[^1_1]
- [No-Show Appointments (Kaggle)](https://www.kaggle.com/datasets/wajahat1064/healthcare-appointment-dataset)[^1_2][^1_1]
- [Medical Appointment Scheduling System (Kaggle)](https://www.kaggle.com/datasets/carogonzalezgaltier/medical-appointment-scheduling-system)[^1_3]

**Real datasets** are recommended for authenticity, capturing real-world complexity like no-shows, peak times, and patient characteristics[^1_4]. Synthetic datasets are useful for testing but lack this real-world depth; however, they can be useful if privacy is a concern.

## 2. Implementation Structure \& Flow

### MVP Architecture Overview

- **Frontend:** HTML, CSS, JS (React)—patient/doctor dashboards, appointment registration, admin controls
- **Backend API:** FastAPI—RL-based scheduling, slot management, authentication, user data handling
- **Database:** SQL (PostgreSQL/MySQL)—store users, appointments, doctors, model results
- **ML Pipeline:** Python (pandas, scikit-learn, TensorFlow, gym, stable-baselines3)
- **LLM Module:** Local LLM (e.g., Ollama) or cloud API (OpenAI, Gemini) for chatbot
- **Cloud/Deployment:** Azure for CI/CD, model hosting, scalable infrastructure; Vercel (or similar) for frontend deployment


### Step-by-Step Flow

#### Phase 1: Data Preprocessing \& EDA

1. **Load Dataset:**
Use pandas to load real appointment/clinic data.
2. **Clean Data:**
    - Convert date/time columns to DatetimeIndex for proper time series handling.
    - Interpolate or fill any missing days or values.
    - Remove obvious outliers with z-scores or based on domain knowledge.
3. **Feature Engineering:**
    - Extract day, month, is_weekend, is_holiday, patient characteristics.
    - Add domain features: appointment type (cancer, urgent), previous no-shows, distance, etc.
4. **Exploratory Data Analysis:**
    - Visualize patient arrivals, wait times, no-show rates using Plotly.
    - Decompose time series for trends, seasonality (e.g., flu or holiday surges).
    - Correlation analysis between features (e.g., is_holiday vs. arrivals).

#### Phase 2: RL Problem Formulation

- **Agent:** Smart scheduler (your RL model)
- **Environment:** Clinic system (patients, doctors, time slots, real-time data)
- **State:**
Current schedule, queue length, patient type, available doctors, time, previous no-shows, etc.
- **Action:**
Assign patient to the best available slot/doctor, reorder the queue.
- **Reward:**
    - Negative of total/average wait time
    - Penalties for overtime, idle slots, urgent appointment delay, or high no-shows
- **Policy:**
Adaptive strategy for slot allocation, balancing multiple objectives.

**Choose PPO or DQN as your RL algorithm for flexibility, robustness, and support in open-source libraries.**

#### Phase 3: ML/RL Model Training \& Evaluation

- **Baseline:**
Train on historical data with a simple scheduling policy (e.g., FIFO or static prioritization).
- **RL Training:**
Simulate appointment requests and scheduling using the RL agent; leverage environment/simulator built with OpenAI Gym-like structure.
- **Model Evaluation:**
    - Compare average wait times, overtime, no-show handling, and resource utilization.
    - Use cross-validation and A/B testing on test data splits.


#### Phase 4: Web Application \& System Integration

- **Real-Time Functionality:**
Patients register appointments; backend queries RL agent for optimal slot assignment.
- **Registration Flow:**

1. Patient selects preference/type (regular, urgent).
2. RL model receives state and returns the slot/doctor assignment.
3. Slot saved in db; confirmation sent (SMS/email).
- **Doctor Dashboard:**
View queue, adjust availability, see live scheduling.
- **Admin Controls:**
Manage users, doctors, system settings, trigger model retrain or evaluation.


#### Phase 5: Advanced Features

- **Intelligent Chatbot:**
Use LLM (local/OpenAI/Gemini) to answer patient FAQs, explain appointment availability or estimated wait.
- **Authentication:**
Patient and doctor login/registration via FastAPI + JWT.
- **Deployment:**
    - Backend/API to Azure Web Apps or Containers.
    - Frontend to Vercel (React static SPA).
    - Use Azure SQL or managed PostgreSQL.


#### Optional: Model Modes

- **Offline Training + Smart Scheduling (Recommended)**
    - Train RL agent on historical data; deploy model to production for inference.
    - Re-train periodically (batch), unless vast live data available.
    - **Pros:** Stable, less compute-intensive at inference, easier to debug and monitor.
- **Online Training/Realtime RL:**
    - Model keeps learning from every new appointment.
    - **Pros:** Adapts quickly, reflects changing patterns.
    - **Cons:** Computationally intensive, risk of instability if not properly monitored[^1_5].
    - **Suggested:** Use online learning for research/extension after you validate MVP results offline.


## 3. Features and Add-Ons

- Smart real-time slot allocation via RL model
- Dynamic doctor assignment for multi-doctor clinics
- Emergency/priority queue fast-tracking
- Patient/doctor/admin dashboards
- Missed appointment (no-show) prediction to inform slot overbooking
- Automated patient reminders (email/SMS/WhatsApp)
- Analytics dashboard (wait times, no-shows, resource utilization)
- Integrated chatbot for help and support
- Scalability for future expansion to multiple clinics/hospitals
- Secure authentication and authorization


## 4. Useful Dataset Links

- [Hangu Outpatient Clinic Dataset on GitHub][^1_1]
- [Medical Appointment No-Show Dataset (Kaggle)][^1_2][^1_1]
- [Medical Appointment Scheduling System (Kaggle)][^1_3]


## 5. Additional Practical Suggestions

- **Combining Datasets:**
Use the Hangu dataset for primary modeling, and enhance with the No-Show dataset to train a separate no-show prediction model. This can feed into the RL agent to anticipate likely no-shows and optimize overbooking or slot assignment accordingly.
- **MVP value:**
Prioritize basic but robust real-time scheduling and patient/doctor flows for MVP; add chatbot, advanced analytics after.
- **Real vs. Synthetic Data:**
Real data delivers better model generalization and handles edge cases. Use synthetic data only to supplement or cover privacy issues, but ensure your primary training and validation leverage real-world data wherever possible[^1_4].


## 6. References for Further Exploration

- Detailed RL healthcare applications: [Milvus quick reference][^1_6], [CapeStart overview][^1_7]
- Examples of RL in real-world scheduling: [IEEE, cloud-RL in healthcare][^1_8], [Springer patient scheduling with RL][^1_9]
- EHR-based no-show studies: [PMC Open][^1_4]

**By following this plan, you will demonstrate an end-to-end, production-ready smart healthcare scheduling system—combining the best of RL, cloud-native deployment, and modern web development for your capstone project.**

<div style="text-align: center">⁂</div>

[^1_1]: https://github.com/TimKong21/Medical-Appointment-No-Show-Prediction

[^1_2]: https://www.kaggle.com/datasets/wajahat1064/healthcare-appointment-dataset

[^1_3]: https://www.kaggle.com/datasets/carogonzalezgaltier/medical-appointment-scheduling-system

[^1_4]: https://pmc.ncbi.nlm.nih.gov/articles/PMC9041923/

[^1_5]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11599275/

[^1_6]: https://milvus.io/ai-quick-reference/how-is-rl-used-in-healthcare

[^1_7]: https://capestart.com/resources/blog/reinforcement-learning-in-health-care-why-its-important-and-how-it-can-help/

[^1_8]: https://ieeexplore.ieee.org/document/10696195/

[^1_9]: https://link.springer.com/10.1007/s10479-023-05799-0

[^1_10]: https://e-journal.uum.edu.my/index.php/jcia/article/view/23379

[^1_11]: https://www.ijraset.com/best-journal/careconnect-improving-patient-appointment-scheduling-using-markov-decision-process-with-kmeans-algorithms

[^1_12]: https://www.mdpi.com/2504-2289/8/12/180

[^1_13]: https://journals.sagepub.com/doi/10.1177/20552076241287083

[^1_14]: https://journals.sagepub.com/doi/10.1177/00375497221132574

[^1_15]: https://ieeexplore.ieee.org/document/10846228/

[^1_16]: https://ebooks.iospress.nl/doi/10.3233/SHTI240224

[^1_17]: https://journals.sagepub.com/doi/10.1177/23743735221092547

[^1_18]: https://www.sciencedirect.com/science/article/pii/S2772662223002321

[^1_19]: https://eprints.whiterose.ac.uk/id/eprint/216847/1/AI2024.pdf

[^1_20]: https://ijcat.com/archieve/volume11/issue3/ijcatr11031007.pdf

[^1_21]: https://arxiv.org/pdf/1511.05942.pdf

[^1_22]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11557935/

[^1_23]: https://arxiv.org/pdf/2402.07344.pdf

[^1_24]: https://downloads.hindawi.com/journals/jhe/2022/6334435.pdf

[^1_25]: https://arxiv.org/pdf/1904.08558.pdf

[^1_26]: https://pmc.ncbi.nlm.nih.gov/articles/PMC5341604/

[^1_27]: https://pmc.ncbi.nlm.nih.gov/articles/PMC7349722/

[^1_28]: http://arxiv.org/pdf/2204.08997.pdf

[^1_29]: https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lrh2.10393

[^1_30]: https://downloads.hindawi.com/journals/cmmm/2020/9727096.pdf

[^1_31]: https://github.com/mriffaud/Medical-Appointment-No-Shows

[^1_32]: https://www.sciencedirect.com/science/article/abs/pii/S0933365724000484

[^1_33]: https://core.ac.uk/download/pdf/302951010.pdf

[^1_34]: https://www.kaggle.com/datasets/joniarroba/noshowappointments

[^1_35]: https://www.sciencedirect.com/science/article/pii/S2665917424001272

[^1_36]: https://www.kaggle.com/datasets/marwandiab/medical-appointment-no-shows-dataset

[^1_37]: https://data.mendeley.com/datasets/wm6w2fvkfj

[^1_38]: https://janamalesova.github.io/Udacity-Data-Analyst-Nanodegree/P1/

[^1_39]: https://www.mdpi.com/2078-2489/13/11/507

