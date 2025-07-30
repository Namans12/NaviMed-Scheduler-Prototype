# **A Comprehensive Capstone Project Plan: An AI-Driven Smart Patient Appointment Scheduling System with Reinforcement Learning**

## **Section 1: Conceptual Framework and System Vision**

This section establishes the conceptual underpinnings of the proposed system. It moves beyond the creation of a simple booking tool to envision a comprehensive clinic operations management platform. The analysis deconstructs the inherent limitations of prevalent static scheduling systems and defines the innovative leap this project represents by introducing a dynamic, intelligent, and self-optimizing framework.

### **1.1 The Paradigm Shift from Static to Dynamic Scheduling**

The landscape of appointment management is dominated by tools that have perfected the user interface for booking but have not fundamentally evolved the underlying scheduling logic. Systems like Calendly 1 and Acuity Scheduling 2 offer exceptional ease of use for patients and administrators, allowing for the straightforward selection of available time slots. However, their operational model is fundamentally static; they operate on a first-come, first-served basis within predefined time blocks, a method that fails to account for the highly stochastic and unpredictable nature of a clinical environment.4

This static paradigm creates significant and quantifiable operational inefficiencies. The primary challenges that these systems are ill-equipped to handle include:

* **Patient No-Shows:** Missed appointments are a primary driver of lost revenue and wasted provider time. While machine learning techniques have demonstrated a strong capability to predict the likelihood of a patient no-show 5, static schedulers lack the agency to act upon this predictive information. They cannot dynamically reallocate a slot that has a high probability of becoming vacant.  
* **Variable Service Times:** A core fallacy of many scheduling systems is the assumption of uniform appointment durations, often implemented as fixed 15-minute intervals.8 Real-world clinical data, such as the Hangu Clinic dataset, unequivocally demonstrates that patient service times are heterogeneous, varying significantly based on patient characteristics like visit history and the nature of the consultation.4 A static scheduler that ignores this heterogeneity inevitably creates cascading inefficiencies, leading to either prolonged patient backlogs or significant periods of provider idle time.  
* **Provider Idle Time and Clinic Overtime:** These are the direct financial consequences of a sub-optimal schedule. Idle time represents lost productivity and revenue, while overtime incurs increased operational costs. The fundamental goal of an intelligent scheduling system is to solve a complex optimization problem: minimizing the joint costs of patient waiting, provider idleness, and clinic overtime.

The vision for this capstone project is to engineer an autonomous, self-optimizing system that transcends these limitations. It will function akin to an expert human scheduler with perfect foresight, constantly re-evaluating and optimizing the day's schedule in response to real-time events and probabilistic forecasts. The system will be built upon the principles of intra-day dynamic rescheduling, a sophisticated approach that allows for the intelligent adjustment of upcoming appointments based on observed events, such as the confirmation of a no-show or a service running longer than expected.10 This represents a paradigm shift from passive booking to active, intelligent schedule management.

A critical implication of this vision is that the project's scope extends beyond simple application development to the creation of a "digital twin" of the clinic's operations. The Reinforcement Learning (RL) agent, which forms the core of the system's intelligence, learns optimal policies by interacting with a simulated model of the clinical environment.11 This simulation, informed by real-world data distributions, must accurately model patient arrivals, no-show probabilities, and heterogeneous service times. This digital twin is not merely a training apparatus; it becomes a valuable strategic asset for the clinic. It can be used for sophisticated "what-if" analysis, allowing administrators to explore the potential impact of operational changes—such as altering clinic hours, adding a new provider, or changing patient booking rules—without disrupting real-world operations. This aligns with the capabilities of model-based RL and agent-based simulations, providing a powerful tool for strategic planning.11

### **1.2 Core Innovative Features: The Pillars of a "Smart" System**

The intelligence of the proposed system is built upon three interconnected, innovative pillars that work in concert to achieve dynamic optimization.

* **Predictive No-Show Modeling:** This is the foundational intelligence layer. Before the RL agent can act, it requires a probabilistic understanding of future events. This project will involve the development of a dedicated machine learning classification model. This model will be trained on historical appointment data, leveraging features known to correlate with no-show behavior, such as the time gap between scheduling and the appointment day, patient age, and history of prior no-shows. Various algorithms, including RandomForest, Support Vector Machines (SVM), AdaBoost, and Multi-Layer Perceptrons (MLPs), have proven effective for this task in existing research and open-source projects.6 The output of this model—a precise no-show probability for each scheduled appointment—will serve as a critical feature in the state representation provided to the RL agent, enabling it to make risk-informed decisions.  
* **Dynamic Rescheduling Engine:** This is the operational core of the project. The RL agent will not merely fill empty slots but will actively and dynamically manage the entire day's schedule as a cohesive whole. It will be endowed with a set of actions that includes the ability to proactively suggest shifting appointments—either earlier to close gaps created by cancellations or confirmed no-shows, or later to accommodate urgent cases or service overruns. This capability is directly inspired by academic research into intra-day dynamic rescheduling, which has demonstrated significant potential for cost reduction and efficiency gains.10 This feature elevates the system from a simple slot-booking tool to a genuine workflow automation engine, capable of optimizing resource allocation in real time.14  
* **Multi-Objective Optimization:** The system's true intelligence resides in its capacity to navigate the complex trade-offs inherent in clinic management. A simplistic goal, such as "see as many patients as possible," could lead to unacceptable wait times and staff burnout. Therefore, the RL agent's behavior will be guided by a sophisticated, multi-objective reward function. This function will be meticulously engineered to balance several competing priorities simultaneously:  
  1. Minimizing aggregate patient waiting time.  
  2. Maximizing provider utilization by minimizing idle time.  
  3. Minimizing clinic overtime and its associated costs.  
  4. Maximizing the total number of patients successfully served.  
     The ability to learn a policy that finds an optimal balance between these conflicting objectives is precisely why Reinforcement Learning is the ideal paradigm for this problem. It can discover non-obvious strategies for navigating these trade-offs that might elude traditional algorithms or human schedulers.16

### **1.3 The Patient and Administrator Journey Reimagined**

To illustrate the practical impact of this system, consider the reimagined user journeys for both patients and clinic administrators.

* **The Patient Experience:** A patient initiates a booking request through an integrated Large Language Model (LLM) chatbot. The system, guided by the RL agent, offers an appointment time that is not just the first available slot, but one that is optimized for the overall clinic flow. Later that week, another patient cancels their appointment, opening up a gap in the schedule. The RL agent identifies this patient as a suitable candidate to move into the earlier slot. The system's chatbot then proactively contacts the patient via their preferred communication channel (e.g., SMS, email), explaining that an earlier time has become available and offering the reschedule. The patient accepts the new, more convenient time with a simple reply. This interaction transforms a logistical optimization into a positive, personalized patient experience, demonstrating the clinic's efficiency and regard for the patient's time.15 This proactive communication also addresses a key challenge of dynamic rescheduling: patient acceptance. A system that constantly shuffles appointments without clear communication could be perceived as unreliable. By framing the reschedule as a benefit to the patient and using a conversational interface like a chatbot to "negotiate" the change, the system fosters engagement and satisfaction. To further encourage acceptance, the system could be configured to offer micro-incentives, such as a small discount on a future service or priority booking for their next appointment, turning a potential inconvenience into a tangible reward.  
* **The Administrator Experience:** The clinic administrator interacts with a dashboard that is a significant evolution from a static calendar grid. It is a living, dynamic representation of the day's operational state. The interface uses clear color-coding to display real-time availability and provider status.18 It flags appointments with a high predicted no-show risk, allowing staff to perform targeted manual outreach if desired. Most importantly, the dashboard visualizes the impact of the RL agent's optimizations, showing how the schedule has been adjusted to improve efficiency metrics. The system is designed with a "human-in-the-loop" philosophy; the administrator retains ultimate control and can override the agent's automated suggestions if a unique, un-modeled situation arises, ensuring a blend of AI-driven efficiency and human oversight.19

## **Section 2: Data Foundation: Sourcing and Synthesis**

The performance and reliability of all AI components within this system are contingent upon the quality, richness, and relevance of the underlying data. This section details a robust, privacy-centric data strategy, beginning with an analysis of available real-world datasets and culminating in a proposal for a high-fidelity synthetic data generation pipeline. This approach is necessary to overcome the limitations of public data and to provide the vast quantity of training examples required by the Reinforcement Learning agent.

### **2.1 Analysis of Real-World Datasets**

A thorough review of publicly available healthcare scheduling datasets reveals that no single source is sufficient for the needs of this project. Each offers valuable pieces of the puzzle but also possesses critical limitations.

* **The Hangu Clinic Dataset:** This dataset, from a Traditional Chinese Medicine (TCM) clinic in Guangzhou, China, is a uniquely valuable resource.4 Its primary strength lies in providing real-world, heterogeneous service times for 6,637 consultation records. The data includes features such as encrypted patient and session IDs, consultation start and end times, patient gender, visit count for a specific condition, a flag for cancer-related consultations, and the patient's distance from the clinic.4 This information is critical for modeling the variable duration of appointments, a key factor in schedule optimization. However, the dataset has weaknesses: its relatively small size is not ideal for training a deep RL agent from scratch, and its specific context (TCM) may have different operational dynamics than a general practice clinic. The data is de-identified, and its use is governed by a CC-BY-NC-SA 4.0 license, which permits non-commercial use with attribution and share-alike conditions.  
* **Kaggle "No-Show Appointments" Dataset:** This is a large-scale dataset comprising approximately 110,527 medical appointments from the Brazilian public health system.21 Its main value is the presence of a clear binary target variable, "No-show," making it an excellent resource for training the predictive no-show model. It contains a rich set of features correlated with no-show behavior, including the lead time between the scheduling day and the appointment day, patient demographics (age, gender), and the presence of chronic conditions like hypertension and diabetes.21 The dataset's critical flaw, however, is the complete absence of service duration, actual check-in times, or appointment start/end times. This makes it unsuitable for training the core RL scheduling agent, which needs to learn the consequences of variable service times and patient waiting.  
* **Kaggle "Medical Appointment Scheduling System" Synthetic Dataset:** This dataset, while artificially generated, provides an invaluable structural template for the ideal data needed for this project.8 It simulates a medical office environment and, crucially, includes fields that are missing from the other real-world datasets, such as  
  check\_in\_time, appointment\_duration, start\_time, end\_time, and waiting\_time. It is built around defined operational parameters, like a 90% slot fill rate and 15-minute appointment intervals. While the data itself is not based on real patient interactions, its schema represents the comprehensive record-keeping necessary to model and optimize a clinic's workflow.

Other potential data sources, such as commercial real-world data from providers like IQVIA 25 or curated libraries from John Snow Labs 26, exist but are generally inaccessible for an academic capstone project due to high costs.

### **2.2 The Imperative for Synthetic Data Generation**

Given the limitations of existing public datasets, a strategy centered on synthetic data generation is not just beneficial but necessary for the success of this project. The rationale is threefold:

* **Addressing Data Gaps and Scarcity:** As established, no single public dataset contains the complete set of features required: patient characteristics, no-show labels, variable service durations, and actual wait times. While one could attempt to merge datasets, this is a methodologically complex and potentially flawed process. Synthetic generation allows for the creation of a single, coherent dataset with all necessary attributes.  
* **Ensuring Privacy and Regulatory Compliance:** The use of real patient data, even when de-identified, carries inherent risks and ethical considerations.27 Generative AI models can learn the statistical patterns and correlations from real data and then produce an entirely new dataset.28 This synthetic data is a perfect proxy for the original but contains no one-to-one mapping to real individuals, thereby providing a "safe harbor" from privacy regulations and eliminating the risk of re-identification.12 This is a professional, production-grade approach to data handling in healthcare.  
* **Enabling Robust Agent Training:** Reinforcement Learning agents, particularly deep RL agents, are notoriously data-hungry. They require vast amounts of experience to explore the state-action space sufficiently to learn an optimal policy. A limited real-world dataset may not contain enough examples of rare but critical events (e.g., multiple back-to-back no-shows, a sudden influx of urgent walk-ins). Synthetic data generation allows for the creation of millions of simulated "clinic days," providing the agent with a rich and diverse training environment that covers a wide range of scenarios, including these important edge cases.12

### **2.3 Proposed Hybrid Data Strategy: A Two-Stage Process**

To create a synthetic dataset that is both comprehensive and realistic, a hybrid, two-stage strategy is proposed. This approach leverages the strengths of the available real-world datasets to inform the generation process.

**Stage 1: Statistical Modeling from Real Data**

The first stage involves extracting the statistical essence from the real-world datasets. This is accomplished by training targeted machine learning models that capture key real-world dynamics.

* **Service Duration Modeling:** Using the Hangu Clinic Dataset 4  
  , a regression model (e.g., Gradient Boosting Regressor or a simple neural network) will be trained. The model's goal is to predict the service\_duration of an appointment based on input features such as visit\_count, gender, and cancer\_related status. This model will encapsulate the real-world heterogeneity of appointment lengths.  
* **No-Show Probability Modeling:** Using the large-scale Kaggle No-Show Dataset 21  
  , a classification model (e.g., Logistic Regression or a tuned RandomForest) will be trained. Its purpose is to predict the no\_show\_probability for an appointment based on features like age, the interval between scheduling and appointment day, whether an SMS reminder was received, and the patient's health conditions.

**Stage 2: High-Fidelity Synthetic Data Generation**

The second stage involves building a Python-based data generation pipeline. This script will use libraries like Faker for generating realistic mock data (names, addresses), pandas for data manipulation, and potentially more advanced generative libraries like the Synthetic Data Vault (SDV) for capturing complex correlations.30 The generator will create a comprehensive, multi-table database that mimics the ideal structure seen in the synthetic Kaggle dataset 8, but with its values informed by the models from Stage 1\.

The generation process will proceed as follows:

1. Generate a population of synthetic patients with realistic demographic distributions.  
2. Simulate appointment requests over a long period (e.g., several years).  
3. For each appointment request, use the **no-show probability model** from Stage 1 to assign a no\_show\_probability.  
4. Use the **service duration model** from Stage 1 to assign a predicted\_service\_duration.  
5. Simulate the actual outcome of the appointment: probabilistically determine if the patient was a no-show based on their assigned probability. If they attended, sample an actual\_service\_duration from a distribution centered around the predicted duration.  
6. Simulate other key operational variables like patient arrival punctuality (e.g., 84.4% of patients arrive early, with an average early arrival of 10 minutes, as per the parameters in 8).

This two-stage process yields a rich, realistic, and privacy-compliant dataset that is perfectly suited for the demanding task of training and evaluating the Reinforcement Learning agent in a safe, offline environment.

### **Table 2.1: Comparison of Candidate Datasets for Project Foundation**

| Dataset Name | Source / Type | Key Features | Missing Features | Size | License | Suitability for No-Show Model | Suitability for RL Agent |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **Hangu Clinic Dataset** | Real 4 | Heterogeneous service times, patient characteristics (visit count, gender, etc.), de-identified. | No-show labels, wait times, large volume of data. | \~6,600 records | CC-BY-NC-SA 4.0 | Poor (no target variable) | Fair (provides real service time distribution but lacks other key variables and scale) |
| **Kaggle No-Show Appointments** | Real 21 | Large scale, clear no-show target variable, patient demographics, health conditions. | Service duration, wait times, actual start/end times. | \~110,000 records | CC0: Public Domain | Excellent (large, rich feature set for classification) | Poor (lacks essential variables for simulating clinic flow) |
| **Kaggle Synthetic Scheduling System** | Synthetic 8 | Comprehensive schema including wait time, appointment duration, check-in time. | Based on simplified, uniform assumptions; not grounded in real data distributions. | \~300,000 records | Not specified | Fair (has a status field but lacks rich predictive features) | Good (provides an excellent structural template for the ideal dataset) |

## **Section 3: The Reinforcement Learning Core: Dynamic Scheduling Engine**

This section provides a detailed blueprint for the design and implementation of the project's AI centerpiece: the dynamic scheduling engine. It translates the abstract concept of "smart scheduling" into a formal, implementable Reinforcement Learning model, specifying the problem formulation, algorithm selection, and training strategy.

### **3.1 Formalizing the Problem as a Markov Decision Process (MDP)**

The foundation of any Reinforcement Learning solution is the rigorous formalization of the problem as a Markov Decision Process (MDP).11 An MDP provides the mathematical framework that defines how the agent interacts with its environment. This project will adapt and extend the MDP formulations found in academic literature on dynamic rescheduling 10 to accommodate the specific complexities of our multi-objective problem.

* **State Space (S):** The state is a complete "snapshot" of the clinical environment at a given point in time. The agent observes this state to make its decisions. The state representation must be comprehensive enough to capture all relevant information for intelligent scheduling. A decision point could occur at discrete time intervals (e.g., every 5 minutes) or upon specific events (e.g., a patient arrival, an appointment completion). The state, st​, at time t is a composite structure containing:  
  * current\_time: A scalar representing the current time step in the simulation (e.g., 9:05 AM).  
  * provider\_status: A vector or list where each element corresponds to a provider, indicating their current status (e.g., \[busy\_until\_9:20, free, on\_break\_until\_10:00\]).  
  * waiting\_room: A list of patient objects who have checked in but have not yet been seen. Each object contains the patient's arrival\_time and their predicted\_service\_duration.  
  * future\_schedule: A time-ordered list of all remaining appointments for the day. Each appointment object includes its scheduled\_time, a unique patient\_id, the predicted\_service\_duration, and the no\_show\_probability (obtained from the predictive model).  
* **Action Space (A):** The action space defines the set of all possible decisions the agent can make from any given state. The design of the action space is critical for balancing expressiveness with computational tractability. For a single-provider clinic, a discrete action space could be defined as:  
  * Action 0: **Do Nothing**. The agent waits for the next time step, allowing the system state to evolve naturally (e.g., a busy provider becomes free).  
  * Action 1: **Serve Next Patient**. If the provider is free and there are patients in the waiting room, this action initiates service for the patient who has been waiting the longest.  
  * Actions 2 to k: **Schedule New Request**. When a new appointment request arrives, these actions correspond to placing that appointment into one of the k available future slots. The agent must choose the optimal slot.  
  * Actions k+1 to m: **Propose Reschedule**. These are the crucial dynamic rescheduling actions. For an existing future appointment i, this action corresponds to proposing a shift to a new, earlier time slot j that has become available. This allows the agent to actively compress the schedule and reduce idle time.  
* Reward Function (R): The reward function, R(s,a,s′), is the most critical component for shaping the agent's behavior. It provides the learning signal by assigning a numerical value to the outcomes of the agent's actions. The function will be a carefully weighted sum of multiple objectives, reflecting the clinic's business priorities. The total reward at each time step is calculated as:  
  Rtotal​=wwait​Rwait​+widle​Ridle​+wovertime​Rovertime​+wcomplete​Rcomplete​+wreschedule​Rreschedule​  
  Where each component is defined as:  
  * **Patient Waiting Penalty (Rwait​):** A negative reward proportional to the total time patients spend in the waiting room. Rwait​=−cw​×∑(time spent waiting by each patient). This incentivizes the agent to minimize patient wait times.  
  * **Provider Idle Time Penalty (Ridle​):** A negative reward incurred when a provider is available but has no patient to serve. Ridle​=−ci​×(number of idle providers). This pushes the agent to maximize provider utilization.  
  * **Clinic Overtime Penalty (Rovertime​):** A significant negative reward for each time unit the clinic operates past its scheduled closing time. Rovertime​=−co​×(time past closing). This discourages the agent from creating schedules that run excessively long.  
  * **Completed Appointment Reward (Rcomplete​):** A positive reward granted for each successfully completed appointment. Rcomplete​=+cc​. This provides the primary positive incentive for the agent to serve patients.  
  * Rescheduling Action Penalty (Rreschedule​): A small negative reward for taking a rescheduling action. Rreschedule​=−cr​. This prevents the agent from developing an overly "nervous" policy where it constantly shuffles appointments, which would be disruptive to patients.  
    The weights (wwait​,widle​,…) are crucial hyperparameters that will be tuned during the training process to align the agent's learned policy with the desired operational balance of the clinic.

### **3.2 Algorithm Selection: Proximal Policy Optimization (PPO) vs. Deep Q-Network (DQN)**

The choice of RL algorithm is a critical design decision that impacts training stability, performance, and the ability to handle the problem's complexity. A comparison between two leading algorithms, Deep Q-Network (DQN) and Proximal Policy Optimization (PPO), reveals a clear choice for this project.

* **Deep Q-Network (DQN):** DQN is a seminal value-based algorithm that uses a deep neural network to approximate the optimal action-value function, Q∗(s,a).33 It learns the expected long-term reward of taking any action  
  a from any state s. While powerful, DQN has notable limitations for this problem. It is primarily designed for discrete action spaces and can struggle with the large, high-dimensional state space of the scheduling problem. Furthermore, DQN is known to suffer from training instability, often caused by an overestimation bias in its Q-value estimates, which can lead to divergent or sub-optimal policies.34  
* **Proximal Policy Optimization (PPO):** PPO is a state-of-the-art policy-based algorithm. Instead of learning a value function, it directly learns the policy, π(a∣s), which is a probability distribution over the action space given a state.34 PPO is renowned for its stability, sample efficiency, and robust performance across a wide range of complex tasks, including those with large or continuous action spaces. Its key innovation is the "clipped surrogate objective function," which constrains the size of policy updates at each training step. This prevents the agent from making destructively large changes to its policy, leading to smoother and more reliable convergence.37

For the dynamic patient scheduling problem, **PPO is the superior choice**.37 The problem's large state space, multi-objective reward structure, and the critical need for a stable and reliable policy make PPO's strengths highly advantageous. Research comparing the two algorithms on complex scheduling and dynamic resource allocation tasks consistently shows that PPO often outperforms DQN in terms of both final performance and training stability.35 PPO's architecture is better suited to navigating the nuanced trade-offs defined by our reward function and scales more effectively as the complexity of the clinic model (e.g., more providers) increases.37

### **Table 3.1: Comparison of RL Algorithms for Dynamic Patient Scheduling**

| Criterion | Deep Q-Network (DQN) | Proximal Policy Optimization (PPO) | Winner for this Project |
| :---- | :---- | :---- | :---- |
| **Algorithm Type** | Value-Based: Learns the value of state-action pairs.33 | Policy-Based: Directly learns the decision-making policy.36 | **PPO** |
| **Training Stability** | Prone to instability and overestimation bias, requiring techniques like target networks to mitigate.34 | Highly stable due to the clipped surrogate objective, which prevents large, destructive policy updates.37 | **PPO** |
| **Sample Efficiency** | Can be more sample-efficient in simpler environments but may struggle with the complexity here. | Generally more sample-efficient and robust in complex environments with large state spaces.36 | **PPO** |
| **Action Space Handling** | Primarily designed for discrete action spaces. Extensions for continuous spaces exist but can be complex. | Natively handles both discrete and continuous action spaces effectively, offering more flexibility.39 | **PPO** |
| **Ease of Tuning** | Can be sensitive to hyperparameter choices (e.g., exploration rate, replay buffer size). | Generally considered more robust and less sensitive to hyperparameters, making it easier to tune.37 | **PPO** |
| **Suitability for Dynamic Resource Allocation** | Effective, but stability can be a concern in highly dynamic environments. | Excellent. Widely used and proven for complex control and scheduling tasks due to its stability and performance.38 | **PPO** |

### **3.3 Training Strategy: Offline and Safe Reinforcement Learning**

The training methodology must prioritize safety and practicality. Given the context of healthcare, the agent cannot be trained through live trial-and-error.

* **The Necessity of Offline RL:** It is ethically impermissible and practically impossible to train the RL agent by allowing it to experiment on a live clinic schedule with real patients.19 Any action that leads to a poor outcome (e.g., excessively long wait times, missed appointments) has real-world consequences. Therefore, the agent  
  **must** be trained entirely using a static, pre-collected dataset—in this case, the large synthetic dataset generated in Section 2\.40 This paradigm is known as offline Reinforcement Learning or batch RL.  
* **The Challenge of Distributional Shift:** The primary challenge in offline RL is "distributional shift." The agent learns a policy based on the state-action distributions present in the static dataset. If the learned policy suggests taking actions in states that are rare or unseen in the training data, its performance in a live environment can be unpredictable and potentially catastrophic.19 For example, if the training data contains mostly well-managed schedules, the agent may not know how to recover from a series of unexpected events.  
* **Mitigation via Conservative Principles:** To address this risk, this project will incorporate principles from the domain of safe and conservative offline RL. While implementing a full-fledged algorithm like Conservative Q-Learning (CQL) may be beyond the scope of a standard capstone, its core philosophy can be adopted.19 The training process will be modified to include a penalty term that discourages the agent from being overly optimistic about the value of actions that deviate significantly from the behavior policy (the policy that generated the training data). This encourages the agent to learn a policy that is "pessimistic but safe," preferring to make decisions that are closer to the reasonably effective scheduling patterns observed in the training data, thus yielding a more reliable and trustworthy model.

### **3.4 Real-Time Inference Logic**

Once the PPO agent is trained offline, its learned policy—represented by the weights of a neural network—is saved and deployed as part of the backend application. The real-time decision-making process (inference) proceeds as follows:

1. **State Construction:** When a decision is required (e.g., a new appointment request arrives, or a time step passes), the FastAPI backend queries the PostgreSQL database to gather all necessary information (current provider statuses, waiting room queue, future schedule).  
2. **State Preprocessing:** This information is assembled and preprocessed into a numerical tensor that matches the input format expected by the trained PPO model.  
3. **Model Inference:** The state tensor is passed as input to the loaded PPO policy network.  
4. **Action Selection:** The network outputs a probability distribution over the entire action space. The backend then samples an action from this distribution. This sampling ensures a degree of exploration even in the live environment, though for production stability, one might choose the action with the highest probability (greedy selection).  
5. **Action Execution:** The backend executes the selected action by updating the database—for example, creating a new appointment record in the optimal slot chosen by the agent or updating an existing record to reflect a reschedule.

## **Section 4: System Architecture and Implementation Blueprint**

This section provides the comprehensive engineering plan for constructing the full-stack, cloud-native application. It details the technology stack, the architecture of the frontend and backend components, the database schema, and the cloud deployment strategy, translating the conceptual framework into a tangible, implementable blueprint.

### **4.1 Technology Stack and Rationale**

The selection of technologies is based on modern best practices, performance, developer productivity, and seamless integration capabilities for AI models.

* **Backend (API): FastAPI (Python)**  
  * **Rationale:** FastAPI is a modern, high-performance web framework for building APIs with Python. It is chosen for its exceptional speed, which is comparable to NodeJS and Go. Its native support for asynchronous programming is critical for handling concurrent user requests and managing long-running I/O operations, such as calls to the RL model or LLM API, without blocking the server.42 Furthermore, FastAPI automatically generates interactive API documentation (via Swagger UI and ReDoc), which is invaluable for development, testing, and frontend-backend integration.43  
* **Frontend (User Interface): React (TypeScript)**  
  * **Rationale:** React is the de facto industry standard for building dynamic, component-based single-page applications (SPAs). Its vast ecosystem and community support ensure a wealth of libraries and tools. The use of **TypeScript** is strongly recommended over plain JavaScript, as it introduces static typing, which significantly improves code quality, reduces runtime errors, and enhances maintainability, especially in a complex project.43  
* **Database: PostgreSQL (SQL)**  
  * **Rationale:** PostgreSQL is a powerful, open-source object-relational database system known for its robustness, reliability, and advanced features. It is a proven choice for applications requiring data integrity and complex queries. For this project, it will be paired with **SQLModel**, a library designed for FastAPI applications that combines the features of Pydantic (for data validation) and SQLAlchemy (for database interaction/ORM), creating a seamless and intuitive data modeling experience in Python.43  
* **Cloud Provider: Microsoft Azure**  
  * **Rationale:** Azure is selected for its comprehensive suite of integrated cloud services that are well-suited for this technology stack. **Azure App Service** provides a fully managed platform for deploying containerized applications, simplifying scaling and maintenance. **Azure Database for PostgreSQL** offers a managed, secure, and scalable database solution, removing the burden of database administration. Azure also provides excellent support and tooling for Python applications and offers robust networking and security features.45  
* **Containerization: Docker**  
  * **Rationale:** Docker is essential for modern application development and deployment. It allows the entire application—backend, frontend, and dependencies—to be packaged into lightweight, portable containers. This ensures consistency between development, testing, and production environments, eliminates "it works on my machine" problems, and simplifies the deployment process to cloud services like Azure App Service.43

### **4.2 Backend Architecture (FastAPI)**

The backend will be the central nervous system of the application, handling business logic, database interactions, and communication with the AI models.

* **Project Structure:** The project will adopt the production-ready structure provided by the official full-stack-fastapi-template.43 This template establishes a clean separation of concerns with distinct  
  backend/ and frontend/ directories, includes pre-configured Docker Compose files for local development, and provides a foundation for CI/CD pipelines using GitHub Actions.  
* **Database Schema Design (SQLModel):** The following tables will form the core of the database schema. SQLModel will be used to define these as Python classes that map directly to database tables.  
  * Patient: id (PK), name (str), date\_of\_birth (date), gender (str), contact information, etc..8  
  * Provider: id (PK), name (str), specialty (str).  
  * Appointment: id (PK), patient\_id (FK to Patient), provider\_id (FK to Provider), requested\_time (datetime), scheduled\_time (datetime), predicted\_duration\_minutes (int), actual\_start\_time (datetime, nullable), actual\_end\_time (datetime, nullable), status (Enum: 'scheduled', 'completed', 'cancelled', 'no-show'), no\_show\_probability (float).  
  * ProviderAvailability: id (PK), provider\_id (FK to Provider), start\_time (datetime), end\_time (datetime), type (Enum: 'working\_hours', 'break').  
* **API Endpoint (Router) Design:** The API will expose a set of well-defined endpoints to be consumed by the frontend and the LLM chatbot.  
  * POST /api/v1/appointments/book: This is the primary endpoint for creating a new appointment. It receives a request with patient details and service type. It will then trigger the RL agent's inference logic to determine the optimal time slot, create the appointment record in the database, and return the confirmed details.  
  * PUT /api/v1/appointments/{appointment\_id}/reschedule: This endpoint is used to execute a rescheduling decision made by the RL agent (or a manual override by an administrator). It updates the scheduled\_time of an existing appointment.  
  * GET /api/v1/schedule/view: Fetches the schedule for a given date range and provider. This will be used to populate the main calendar views on the frontend.  
  * GET /api/v1/schedule/availability: Provides a simplified view of available time slots to the frontend booking components, reflecting the real-time state of the schedule as managed by the RL agent.  
  * POST /api/v1/chat: The dedicated endpoint for the LLM chatbot. It will receive the user's message and conversation history, interact with the LangChain agent, and return the chatbot's response.

### **4.3 Frontend Architecture (React)**

The frontend will provide an intuitive and responsive interface for both patients and administrators.

* **Component-Based Design:** The UI will be broken down into reusable components.  
  * SchedulingCalendar: A sophisticated component, likely built using a library like FullCalendar or a custom implementation. It will display provider schedules, color-code appointment statuses, and show available slots fetched from the /api/v1/schedule/view endpoint.  
  * BookingForm: A modal or dedicated page where patients can select a service, view available times, and enter their details to submit a booking request.  
  * AdminDashboard: A comprehensive view for clinic staff. It will feature the main calendar, along with key performance indicators (KPIs) like average patient wait time, provider utilization percentage, and no-show rates, updated in near real-time.  
  * ChatbotWidget: A floating widget, present on all pages, that opens the conversational interface for the LLM patient assistant.  
* **State Management:** For an application with a complex and dynamic state like a real-time schedule, a robust global state management solution is essential. A library such as **Redux Toolkit** or **Zustand** will be used to manage the application's state, including user authentication, schedule data, and chatbot conversation history. This ensures that data is consistent across all components and that the UI updates efficiently in response to changes from the backend.

### **4.4 Cloud Deployment on Azure**

The deployment process will be automated to ensure reliability and repeatability, following best practices for containerized applications on Azure.

* **Deployment Workflow:** The strategy will be based on the official Microsoft tutorial for deploying a FastAPI and PostgreSQL application.46  
* **Step-by-Step Plan:**  
  1. **Containerize Application:** Create a Dockerfile for the FastAPI backend. For the React frontend, a multi-stage Dockerfile will be created to first build the static assets (npm run build) and then copy them into a lightweight Nginx container for efficient serving.47  
  2. **Provision Azure Resources:** Using the Azure Portal or Azure CLI, provision the necessary services: an **Azure App Service** configured to run Docker containers and an **Azure Database for PostgreSQL \- Flexible Server**.  
  3. **Configure Secure Networking:** A Virtual Network (VNet) will be set up to ensure that the App Service can communicate with the PostgreSQL database over a private, secure connection, isolating database traffic from the public internet.46  
  4. **Implement CI/CD Pipeline:** A GitHub Actions workflow will be configured in the project repository. This workflow will be triggered on every push to the main branch. It will automatically:  
     * Build the backend and frontend Docker images.  
     * Push the images to a container registry (e.g., Azure Container Registry).  
     * Deploy the new image versions to the Azure App Service, ensuring a seamless and automated update process.44  
  5. **Manage Secrets and Configuration:** All sensitive information, such as the AZURE\_POSTGRESQL\_CONNECTIONSTRING, LLM API keys, and application secret keys, will not be hardcoded. They will be stored securely as environment variables within the Azure App Service configuration or, for higher security, in **Azure Key Vault**.46

## **Section 5: Conversational Interface: The LLM-Powered Patient Assistant**

This section outlines the design and integration of the LLM-powered chatbot, which serves as a primary patient-facing interface. The focus is on creating a highly functional, intelligent, and practical conversational agent by leveraging a modern orchestration framework and a pragmatic model selection strategy.

### **5.1 Functional Requirements**

The chatbot must be more than a simple FAQ bot; it must be a capable assistant that can perform meaningful actions within the scheduling system. Its core functions will include:

* **Core Scheduling Tasks:** The chatbot must be able to understand natural language requests to book, cancel, and query existing appointments.48  
* **FAQ Handling:** It should be able to answer common questions about the clinic, such as operating hours, location, services offered, and insurance policies.  
* **Contextual Conversation:** The chatbot must maintain the context of a conversation. It should remember previous user messages and its own responses within a single session to provide a natural and coherent dialogue.48  
* **Proactive Reschedule Negotiation:** A key innovative function will be its role as the primary interface for negotiating AI-driven reschedules. When the RL agent identifies an opportunity to move an appointment, the chatbot will initiate contact with the patient to propose and confirm the change.

### **5.2 Architecture and Framework: LangChain**

To build a chatbot with these advanced capabilities, an orchestration framework is essential. **LangChain** will be used as the core framework for this purpose.49 LangChain abstracts away much of the complexity of building LLM applications by providing a set of powerful, modular components:

* **Prompt Templates:** These allow for the dynamic construction of prompts sent to the LLM. This includes creating sophisticated "system messages" that define the chatbot's persona and rules of engagement (e.g., "You are Zora, a friendly and professional scheduling assistant for the 'Evergreen Clinic.' You must always verify the patient's identity before making changes to an appointment.").48  
* **Models:** LangChain provides a standardized interface for interacting with a wide variety of LLMs, whether they are accessed via a cloud API (like OpenAI) or hosted locally (with Ollama). This makes it easy to switch between models for experimentation or to implement a hybrid strategy.  
* **Memory:** This component is crucial for enabling contextual conversations. LangChain offers several types of memory modules that can store and retrieve conversation history, which is then included in subsequent prompts to the LLM, allowing it to "remember" what was discussed earlier.49  
* **Tools:** This is the most critical component for making the chatbot functional. Tools are simply Python functions that the LLM is given access to and can decide to call to interact with the external world (in this case, our application's backend). This mechanism, often referred to as function calling or agentic behavior, is how the chatbot will execute tasks like checking for available slots or booking an appointment.49

### **5.3 Model Selection: A Hybrid Approach (Ollama vs. Cloud APIs)**

The choice of the underlying LLM is a critical decision with significant trade-offs in performance, cost, privacy, and maintenance.51

* **Local LLMs (via Ollama):**  
  * **Pros:** Using a tool like Ollama to run open-source models (e.g., Llama 3, Mistral) locally on the application server offers complete data privacy and security, as no patient data is sent to a third-party provider. It also eliminates per-token API costs, making it potentially more economical at very high volumes.51  
  * **Cons:** This approach requires substantial hardware resources (a powerful GPU and significant RAM) on the server. The performance (latency) of local models can be slower than optimized cloud APIs, and their reasoning and instruction-following capabilities, while rapidly improving, may still lag behind top-tier commercial models.55 Managing, scaling, and ensuring the high availability of local models in a production environment can also be complex.56  
* **Cloud APIs (OpenAI/Gemini):**  
  * **Pros:** Services like OpenAI (GPT-4o) and Google (Gemini 1.5 Pro) provide access to state-of-the-art models with superior performance, reliability, and reasoning capabilities. They are hosted on highly scalable infrastructure, are easy to integrate, and require no hardware maintenance.57  
  * **Cons:** The primary drawbacks are the per-token costs, which can become significant with high usage, and the fact that conversation data must be sent to the third-party provider, which raises data privacy concerns.51

Recommended Hybrid Strategy (Router Chain):  
To balance these trade-offs, a sophisticated "router" architecture is proposed. This approach uses multiple LLMs, selecting the best one for each specific task.

1. An incoming user query is first sent to a **lightweight, fast, locally-hosted model** (e.g., Llama 3 8B running on Ollama). This model acts as an intelligent, low-cost router.  
2. The router model's task is to classify the user's intent.  
3. **Simple Intents**, such as greetings ("Hello"), simple FAQs ("What are your hours?"), or basic conversation, are handled directly by the local model. This provides near-instantaneous responses at zero marginal cost.  
4. **Complex or Tool-Using Intents**, such as "Find me the earliest available slot next week for a 30-minute check-up with Dr. Smith" or "I need to cancel my appointment on Tuesday," are routed to a more powerful and reliable **cloud API** (e.g., GPT-4o or Gemini 1.5 Flash). These top-tier models are significantly better at structured reasoning, understanding complex constraints, and correctly formatting the arguments for function calls (tools).  
5. This hybrid approach, implemented using LangChain's RouterChain, optimizes the system for both cost and performance. It provides the cost-efficiency and privacy benefits of local models for the majority of simple interactions, while reserving the power and reliability of a premium cloud model for the critical, action-oriented tasks.

### **Table 5.1: LLM Chatbot Model Comparison and Hybrid Strategy Justification**

| Criterion | Cloud API (e.g., OpenAI, Gemini) | Local Model (via Ollama) | Recommended Hybrid Approach |
| :---- | :---- | :---- | :---- |
| **Performance/Accuracy** | State-of-the-art; superior for complex reasoning and function calling.55 | Good for simpler tasks, but may lag in accuracy and consistency for complex instructions.55 | **Optimal:** Uses the high-performance cloud API for complex tasks and the efficient local model for simple ones. |
| **Cost** | Usage-based (per token); can become expensive at scale.51 | No per-token cost, but requires significant upfront and ongoing hardware/maintenance investment.51 | **Cost-Effective:** Drastically reduces API calls by handling the bulk of simple queries locally, minimizing token consumption.52 |
| **Data Privacy** | Data is sent to a third-party provider, which can be a concern for sensitive information.51 | Maximum privacy; all data remains within the application's infrastructure.53 | **Balanced:** Sensitive or complex queries are sent to the API, but simple, non-sensitive chatter remains local. Policies can be set to sanitize data before sending. |
| **Maintenance/Scalability** | Fully managed and highly scalable infrastructure provided by the vendor.58 | Requires significant in-house expertise to maintain, scale, and ensure high availability.56 | **Manageable:** Reduces the load on the local model, simplifying its hardware requirements, while leveraging the cloud for scalable, complex processing. |
| **Latency** | Highly optimized for low latency, providing fast responses.55 | Can be slower, especially on CPU or less powerful GPUs, potentially impacting user experience.55 | **Optimized UX:** Provides instant responses for simple queries via the local model, while managing user expectations (e.g., with a "thinking..." indicator) for complex queries to the cloud. |

### **5.4 Integration with the FastAPI Backend via LangChain Tools**

The connection between the LLM and the application's business logic will be achieved through LangChain Tools. These are Python functions that wrap the application's API endpoints, making them "callable" by the LLM.

The implementation process is as follows:

1. Define a set of Python functions within the backend codebase. Each function will make an HTTP request to one of the internal FastAPI endpoints.  
2. **Example Tool Definitions:**  
   * get\_available\_slots(date\_range: str, service\_type: str) \-\> str: This function would call the GET /api/v1/schedule/availability endpoint, passing the parameters. It would return a JSON string of available slots.  
   * book\_appointment(slot\_id: int, patient\_name: str, patient\_dob: str) \-\> str: This function would call POST /api/v1/appointments/book with the provided details and return a confirmation message.  
   * cancel\_appointment(first\_name: str, last\_name: str, appointment\_date: str) \-\> str: This function would first query the database to find the appointment ID and then call a DELETE /api/v1/appointments/{id} endpoint.  
3. These functions are then described and registered as Tools within the LangChain agent. The descriptions are critical, as they tell the LLM what each tool does and what arguments it expects.  
4. When a user sends a message like, "I need to book an appointment for a cleaning next week," the LangChain agent, powered by the cloud LLM, will parse this request. It will recognize the need to find available slots, select the get\_available\_slots tool, infer the date\_range and service\_type from the message, and execute the tool. It will then use the tool's output to formulate a natural language response to the user.

## **Section 6: Strategic Roadmap for Project Execution and Evaluation**

This final section provides a pragmatic, actionable plan for executing the capstone project. It breaks down the development process into manageable phases, defines clear and measurable criteria for success, and outlines potential avenues for future work and extension.

### **6.1 Phased Implementation Plan**

A phased approach is recommended to manage complexity and ensure steady progress. The project can be divided into four distinct phases, each with specific milestones.

* **Phase 1: Foundation \- Data and Core Models (Weeks 1-3)**  
  * **Objective:** To create the data foundation upon which all AI components will be built.  
  * **Milestone 1.1:** Conduct a thorough analysis of the Hangu Clinic 4 and Kaggle No-Show 21 datasets. Develop, train, and evaluate the initial statistical models: a regression model for service duration and a classification model for no-show probability.  
  * **Milestone 1.2:** Design and implement the synthetic data generation pipeline in Python. Use the models from Milestone 1.1 to produce a large-scale, high-fidelity, and comprehensive dataset suitable for training the RL agent. Validate the statistical properties of the synthetic data against the real data.  
* **Phase 2: The Reinforcement Learning Engine (Weeks 4-6)**  
  * **Objective:** To develop and train the core intelligent scheduling agent.  
  * **Milestone 2.1:** Implement the clinic simulation environment in Python. This environment will load the synthetic dataset and allow an agent to interact with it, simulating the progression of a clinic day.  
  * **Milestone 2.2:** Formalize and implement the Markov Decision Process (MDP) in code. This includes defining the State, Action, and Reward structures precisely as outlined in Section 3\.  
  * **Milestone 2.3:** Implement and train the Proximal Policy Optimization (PPO) agent offline using the synthetic dataset. This will involve significant hyperparameter tuning (e.g., learning rate, discount factor, reward weights) and iterative training runs to achieve a convergent and effective policy.  
* **Phase 3: Backend and API Development (Weeks 7-9)**  
  * **Objective:** To build the server-side application that will host the models and expose the system's functionality.  
  * **Milestone 3.1:** Set up the full-stack project repository using the full-stack-fastapi-template as a starting point.44 Configure the Docker environment for local development.  
  * **Milestone 3.2:** Implement the PostgreSQL database schema using SQLModel. Develop all core API endpoints for CRUD (Create, Read, Update, Delete) operations on patients, appointments, and providers.  
  * **Milestone 3.3:** Integrate the trained and saved PPO model into the backend. The /api/v1/appointments/book endpoint will be modified to call the model for inference to select the optimal slot. Deploy an initial version of the backend and database to Azure for testing.  
* **Phase 4: Frontend and Chatbot Integration (Weeks 10-12)**  
  * **Objective:** To build the user-facing interfaces and complete the end-to-end system.  
  * **Milestone 4.1:** Develop the primary React components for the frontend, including the SchedulingCalendar and the AdminDashboard. Connect these components to the backend API to display and interact with schedule data.  
  * **Milestone 4.2:** Build the LLM-powered chatbot using LangChain, implementing the proposed hybrid (Ollama \+ Cloud API) router strategy. Develop the LangChain tools that connect the chatbot to the FastAPI backend. Integrate the ChatbotWidget into the frontend application.  
  * **Milestone 4.3:** Conduct comprehensive end-to-end testing of the entire system. Perform bug fixing, final UI/UX polishing, and prepare the project documentation and final presentation.

### **6.2 Evaluation Metrics and Success Criteria**

The success of the project must be evaluated using a combination of quantitative and qualitative metrics that assess both the AI's performance and the overall system's effectiveness.

* **Reinforcement Learning Agent Performance (Offline Evaluation):**  
  * **Cumulative Reward:** The primary metric during the training phase. A graph of the cumulative reward per episode should show a clear upward trend, indicating that the agent is successfully learning to maximize its reward function.  
  * **Simulated Clinic KPIs:** After training, the final policy will be evaluated by running it in the simulation environment for a large number of "days" (e.g., 1,000). The following KPIs will be measured and compared against a baseline scheduler (e.g., a simple first-come-first-served algorithm):  
    * Mean Patient Wait Time (in minutes).  
    * Mean Provider Utilization (as a percentage).  
    * Mean Clinic Overtime (in minutes per day).  
    * Effective No-Show Rate (the final rate after the system's interventions).  
      A successful project will demonstrate a statistically significant improvement (e.g., a 5-7% reduction in total operational cost, as suggested by related research 10\) across these KPIs compared to the baseline.  
* **System Performance:**  
  * **API Response Time:** Measure the latency (e.g., p95, p99) for critical API endpoints, particularly the /api/v1/appointments/book endpoint, which involves a model inference step. Response times should be within acceptable limits for a responsive web application.  
  * **Chatbot Task Completion Rate:** Evaluate the chatbot's ability to successfully complete key tasks (e.g., booking an appointment, answering a question) without errors or requiring human intervention.  
* **User Experience (Qualitative):**  
  * Conduct user acceptance testing (UAT) with a small group of peers or potential users. Gather feedback on the clarity of the booking interface, the usability of the admin dashboard, and the naturalness and helpfulness of the chatbot's conversations.

### **6.3 Future Work and Extensions**

This capstone project provides a strong foundation for numerous advanced extensions, pushing it closer to a commercial-grade healthcare operations platform.

* **Multi-Provider and Multi-Resource Scheduling:** The current model focuses on a single provider. A major extension would be to adapt the RL environment to handle a clinic with multiple providers, specialized equipment, and different rooms. This transforms the problem into a more complex variant of the Job Shop Scheduling Problem (JSSP), a well-known challenge in operations research that DRL is increasingly being applied to.16  
* **Online Fine-Tuning and Continuous Learning:** While initially trained offline for safety, a future version could implement a "shadow mode." In this mode, the live system would record the agent's decisions in parallel with the actual clinic operations without executing them. This collected data (new state-action-reward tuples) could then be used to periodically and safely fine-tune the agent's policy, allowing it to adapt to long-term changes in clinic dynamics.19  
* **Causal Inference Integration:** The current no-show model is predictive, identifying correlations. A more advanced approach would be to incorporate causal inference techniques to understand the *causal drivers* of no-shows. This could lead to more effective interventions and a more robust model, aligning with emerging research in Causal Deep Reinforcement Learning (Causal-DRL).19  
* **Advanced Patient Profiling with LLMs:** The LLM's capabilities could be extended beyond the chatbot. It could be used in a HIPAA-compliant manner to perform information extraction on unstructured clinical notes, creating richer, more nuanced patient feature vectors. This enhanced patient profile could then be used to improve the accuracy of both the no-show prediction model and the service duration model, feeding better information into the RL agent's state.

#### **Works cited**

1. Calendly: Free Online Appointment Scheduling Software, accessed July 18, 2025, [https://calendly.com/](https://calendly.com/)  
2. Acuity Scheduling: Online Appointment Scheduling Software, accessed July 18, 2025, [https://acuityscheduling.com/](https://acuityscheduling.com/)  
3. The best appointment schedulers and booking apps in 2025 \- Zapier, accessed July 18, 2025, [https://zapier.com/blog/best-appointment-scheduling-apps/](https://zapier.com/blog/best-appointment-scheduling-apps/)  
4. A Dataset of Service Time and Related Patient Characteristics from an Outpatient Clinic, accessed July 18, 2025, [https://www.mdpi.com/2306-5729/8/3/47](https://www.mdpi.com/2306-5729/8/3/47)  
5. Harnessing Machine Learning to Predict Patient No-Show Rates: Techniques and Implications for Healthcare Administration | Simbo AI, accessed July 18, 2025, [https://www.simbo.ai/blog/harnessing-machine-learning-to-predict-patient-no-show-rates-techniques-and-implications-for-healthcare-administration-3064644/](https://www.simbo.ai/blog/harnessing-machine-learning-to-predict-patient-no-show-rates-techniques-and-implications-for-healthcare-administration-3064644/)  
6. huacenxu/Predicting-Patients-No-Shows \- GitHub, accessed July 18, 2025, [https://github.com/huacenxu/Predicting-Patients-No-Shows](https://github.com/huacenxu/Predicting-Patients-No-Shows)  
7. Mah-En/Predicting-Medical-Appointment-No-Shows-using-MLPs \- GitHub, accessed July 18, 2025, [https://github.com/Mah-En/Predicting-Medical-Appointment-No-Shows-using-MLPs](https://github.com/Mah-En/Predicting-Medical-Appointment-No-Shows-using-MLPs)  
8. Medical Appointment Scheduling System \- Kaggle, accessed July 18, 2025, [https://www.kaggle.com/datasets/carogonzalezgaltier/medical-appointment-scheduling-system](https://www.kaggle.com/datasets/carogonzalezgaltier/medical-appointment-scheduling-system)  
9. A Dataset of Service Time and Related Patient Characteristics from an Outpatient Clinic, accessed July 18, 2025, [https://ideas.repec.org/a/gam/jdataj/v8y2023i3p47-d1080180.html](https://ideas.repec.org/a/gam/jdataj/v8y2023i3p47-d1080180.html)  
10. Intra-day dynamic rescheduling under patient no ... \- ScholarSpace, accessed July 18, 2025, [https://scholarspace.manoa.hawaii.edu/bitstreams/48893284-cf06-4ac0-a89c-d551975f56ee/download](https://scholarspace.manoa.hawaii.edu/bitstreams/48893284-cf06-4ac0-a89c-d551975f56ee/download)  
11. Reinforcement Learning in Personalized Medicine: A Comprehensive Review of Treatment Optimization Strategies \- PMC, accessed July 18, 2025, [https://pmc.ncbi.nlm.nih.gov/articles/PMC12096033/](https://pmc.ncbi.nlm.nih.gov/articles/PMC12096033/)  
12. Synthetic data generation: Building trust by ensuring privacy and quality | IBM, accessed July 18, 2025, [https://www.ibm.com/products/blog/synthetic-data-generation-building-trust-by-ensuring-privacy-and-quality](https://www.ibm.com/products/blog/synthetic-data-generation-building-trust-by-ensuring-privacy-and-quality)  
13. abhirup-ghosh/medical-appointment-no-shows: LightGBM no-show predictor \+ AWS deployment (EC2 \+ Elastic Beanstalk) \- GitHub, accessed July 18, 2025, [https://github.com/abhirup-ghosh/medical-appointment-no-shows](https://github.com/abhirup-ghosh/medical-appointment-no-shows)  
14. 6 Ways to Improve Patient Scheduling with Automation \- FlowForma, accessed July 18, 2025, [https://www.flowforma.com/demo-library/how-to-automate-patient-scheduling-process](https://www.flowforma.com/demo-library/how-to-automate-patient-scheduling-process)  
15. Machine Learning in Scheduling: The Future of Appointment Management | TIMIFY, accessed July 18, 2025, [https://www.timify.com/en/blog/machine-learning-scheduling/](https://www.timify.com/en/blog/machine-learning-scheduling/)  
16. A Production Scheduling Framework for Reinforcement Learning Under Real-World Constraints \- arXiv, accessed July 18, 2025, [https://www.arxiv.org/pdf/2506.13566](https://www.arxiv.org/pdf/2506.13566)  
17. arXiv:2411.07634v1 \[cs.AI\] 12 Nov 2024, accessed July 18, 2025, [https://arxiv.org/pdf/2411.07634?](https://arxiv.org/pdf/2411.07634)  
18. Easy Patient Scheduling \- Key Features of Modern Practice Management Systems, accessed July 18, 2025, [https://moldstud.com/articles/p-easy-patient-scheduling-key-features-of-modern-practice-management-systems](https://moldstud.com/articles/p-easy-patient-scheduling-key-features-of-modern-practice-management-systems)  
19. Deep Reinforcement Learning for Personalized Clinical Decision Support \- Preprints.org, accessed July 18, 2025, [https://www.preprints.org/manuscript/202507.1207/v1](https://www.preprints.org/manuscript/202507.1207/v1)  
20. fenghaolin/HanguData \- GitHub, accessed July 18, 2025, [https://github.com/fenghaolin/HanguData](https://github.com/fenghaolin/HanguData)  
21. Medical Appointment No Shows \- Kaggle, accessed July 18, 2025, [https://www.kaggle.com/joniarroba/noshowappointments/activity](https://www.kaggle.com/joniarroba/noshowappointments/activity)  
22. Healthcare No Shows Appointments Dataset \- Kaggle, accessed July 18, 2025, [https://www.kaggle.com/datasets/iamtanmayshukla/healthcare-no-shows-appointments-dataset](https://www.kaggle.com/datasets/iamtanmayshukla/healthcare-no-shows-appointments-dataset)  
23. No Show \-investigate dataset \- Kaggle, accessed July 18, 2025, [https://www.kaggle.com/datasets/raniahelmy/no-show-investigate-dataset](https://www.kaggle.com/datasets/raniahelmy/no-show-investigate-dataset)  
24. mriffaud/Medical-Appointment-No-Shows \- GitHub, accessed July 18, 2025, [https://github.com/mriffaud/Medical-Appointment-No-Shows](https://github.com/mriffaud/Medical-Appointment-No-Shows)  
25. Real World & Health Data Sets \- IQVIA, accessed July 18, 2025, [https://www.iqvia.com/solutions/real-world-evidence/real-world-data-and-insights](https://www.iqvia.com/solutions/real-world-evidence/real-world-data-and-insights)  
26. Healthcare DataSets | Medical Data Sets \- John Snow Labs, accessed July 18, 2025, [https://www.johnsnowlabs.com/welcome-to-the-healthcare-data-library/](https://www.johnsnowlabs.com/welcome-to-the-healthcare-data-library/)  
27. Machine learning for medical imaging: methodological failures and recommendations for the future \- PMC, accessed July 18, 2025, [https://pmc.ncbi.nlm.nih.gov/articles/PMC9005663/](https://pmc.ncbi.nlm.nih.gov/articles/PMC9005663/)  
28. What is synthetic data? \- MOSTLY AI, accessed July 18, 2025, [https://mostly.ai/what-is-synthetic-data](https://mostly.ai/what-is-synthetic-data)  
29. Synthetic Data vs Real Data: Benefits, Challenges in 2025 \- Research AIMultiple, accessed July 18, 2025, [https://research.aimultiple.com/synthetic-data-vs-real-data/](https://research.aimultiple.com/synthetic-data-vs-real-data/)  
30. Generate Synthetic Data for eCommerce and Healthcare with Python \- Medium, accessed July 18, 2025, [https://medium.com/@velmohan33/generate-synthetic-data-for-ecommerce-and-healthcare-with-python-ad436970874a](https://medium.com/@velmohan33/generate-synthetic-data-for-ecommerce-and-healthcare-with-python-ad436970874a)  
31. sdv: MIT created Python library for generating Synthetic Data \- Reddit, accessed July 18, 2025, [https://www.reddit.com/r/Python/comments/1b9pion/sdv\_mit\_created\_python\_library\_for\_generating/](https://www.reddit.com/r/Python/comments/1b9pion/sdv_mit_created_python_library_for_generating/)  
32. Synthetic Data in Health Overview | NHS England DART, accessed July 18, 2025, [https://nhsx.github.io/AnalyticsUnit/synthetic.html](https://nhsx.github.io/AnalyticsUnit/synthetic.html)  
33. A Comparison Study of DQN and PPO Based Reinforcement Learning for Scheduling Workflows in the Cloud, accessed July 18, 2025, [https://iwaciii2021.bit.edu.cn/docs/2021-12/f82acbb613964d32b461de42928867c6.pdf](https://iwaciii2021.bit.edu.cn/docs/2021-12/f82acbb613964d32b461de42928867c6.pdf)  
34. PPO vs DQN Output Layer Activation Function : r/reinforcementlearning \- Reddit, accessed July 18, 2025, [https://www.reddit.com/r/reinforcementlearning/comments/hllzwr/ppo\_vs\_dqn\_output\_layer\_activation\_function/](https://www.reddit.com/r/reinforcementlearning/comments/hllzwr/ppo_vs_dqn_output_layer_activation_function/)  
35. Using Reinforcement Learning Algorithms to Dynamically Allocate Computing Resources in Cloud Environments, accessed July 18, 2025, [https://www.jsr.org/hs/index.php/path/article/download/7473/3453/55175](https://www.jsr.org/hs/index.php/path/article/download/7473/3453/55175)  
36. Deep Q-Learning versus Proximal Policy Optimization: Performance Comparison in a Material Sorting Task \- ResearchGate, accessed July 18, 2025, [https://www.researchgate.net/publication/371290548\_Deep\_Q-Learning\_versus\_Proximal\_Policy\_Optimization\_Performance\_Comparison\_in\_a\_Material\_Sorting\_Task](https://www.researchgate.net/publication/371290548_Deep_Q-Learning_versus_Proximal_Policy_Optimization_Performance_Comparison_in_a_Material_Sorting_Task)  
37. Why is PPO Better Than DQN? A Comprehensive Guide for ..., accessed July 18, 2025, [https://www.byteplus.com/en/topic/514175](https://www.byteplus.com/en/topic/514175)  
38. Deep Reinforcement Learning for Dynamic Resource Allocation in Wireless Networks, accessed July 18, 2025, [https://arxiv.org/html/2502.01129v1](https://arxiv.org/html/2502.01129v1)  
39. What is the Difference Between PPO and DQN? \- BytePlus, accessed July 18, 2025, [https://www.byteplus.com/en/topic/514194](https://www.byteplus.com/en/topic/514194)  
40. Online and Offline Reinforcement Learning \- GeeksforGeeks, accessed July 18, 2025, [https://www.geeksforgeeks.org/deep-learning/online-and-offline-reinforcement-learning/](https://www.geeksforgeeks.org/deep-learning/online-and-offline-reinforcement-learning/)  
41. Online vs offline learning? \- Cross Validated \- Stack Exchange, accessed July 18, 2025, [https://stats.stackexchange.com/questions/897/online-vs-offline-learning](https://stats.stackexchange.com/questions/897/online-vs-offline-learning)  
42. The Ultimate FastAPI \+ React Full Stack Project (Deploy This and You're Set) \- YouTube, accessed July 18, 2025, [https://www.youtube.com/watch?v=\_1P0Uqk50Ps](https://www.youtube.com/watch?v=_1P0Uqk50Ps)  
43. Full Stack FastAPI Template \- FastAPI, accessed July 18, 2025, [https://fastapi.tiangolo.com/project-generation/](https://fastapi.tiangolo.com/project-generation/)  
44. Full stack, modern web application template. Using FastAPI, React, SQLModel, PostgreSQL, Docker, GitHub Actions, automatic HTTPS and more., accessed July 18, 2025, [https://github.com/fastapi/full-stack-fastapi-template](https://github.com/fastapi/full-stack-fastapi-template)  
45. how to deploy a FastAPI python app to Azure App Service Web App (Linux) from a Windows machine running VSCode \- Learn Microsoft, accessed July 18, 2025, [https://learn.microsoft.com/en-us/answers/questions/2140437/how-to-deploy-a-fastapi-python-app-to-azure-app-se](https://learn.microsoft.com/en-us/answers/questions/2140437/how-to-deploy-a-fastapi-python-app-to-azure-app-se)  
46. Tutorial: Deploy a Python FastAPI web app with PostgreSQL \- Azure ..., accessed July 18, 2025, [https://learn.microsoft.com/en-us/azure/app-service/tutorial-python-postgresql-app-fastapi](https://learn.microsoft.com/en-us/azure/app-service/tutorial-python-postgresql-app-fastapi)  
47. Deploying a Full-Stack Application with React, FastAPI, and PostgreSQL Using Docker Compose \- Ukpono Obott, accessed July 18, 2025, [https://ukponoobott.medium.com/deploying-containerized-applications-387875a8a2d2](https://ukponoobott.medium.com/deploying-containerized-applications-387875a8a2d2)  
48. Building a Booking ChatBot with Spring Boot and LangChain4j: A Complete Guide \- Medium, accessed July 18, 2025, [https://medium.com/@giuseppetrisciuoglio/building-a-booking-chatbot-with-spring-boot-and-langchain4j-a-complete-guide-1a22b8ad6a51](https://medium.com/@giuseppetrisciuoglio/building-a-booking-chatbot-with-spring-boot-and-langchain4j-a-complete-guide-1a22b8ad6a51)  
49. LangChain Explained: The Ultimate Framework for Building LLM Applications | DigitalOcean, accessed July 18, 2025, [https://www.digitalocean.com/community/conceptual-articles/langchain-framework-explained](https://www.digitalocean.com/community/conceptual-articles/langchain-framework-explained)  
50. Build a Chatbot | 🦜️ LangChain, accessed July 18, 2025, [https://python.langchain.com/docs/tutorials/chatbot/](https://python.langchain.com/docs/tutorials/chatbot/)  
51. When to use OpenAI vs. open source LLMs in production \- LogRocket Blog, accessed July 18, 2025, [https://blog.logrocket.com/openai-vs-open-source-llm/](https://blog.logrocket.com/openai-vs-open-source-llm/)  
52. Ollama vs. OpenAI & Gemini: It's Not a Fight, It's a Cost-Saving Love Story \- Medium, accessed July 18, 2025, [https://medium.com/@sivagurum/ollama-vs-openai-gemini-its-not-a-fight-it-s-a-cost-saving-love-story-406cca3f5651](https://medium.com/@sivagurum/ollama-vs-openai-gemini-its-not-a-fight-it-s-a-cost-saving-love-story-406cca3f5651)  
53. Deploy LLMs Locally Using Ollama: The Ultimate Guide to Local AI Development \- Apidog, accessed July 18, 2025, [https://apidog.com/blog/deploy-local-ai-llms/](https://apidog.com/blog/deploy-local-ai-llms/)  
54. Build a Personal Chatbot with Ollama and Open WebUI \- Codesphere, accessed July 18, 2025, [https://codesphere.com/articles/build-a-personal-chatbot-with-ollama-and-open-webui](https://codesphere.com/articles/build-a-personal-chatbot-with-ollama-and-open-webui)  
55. Why I Stopped Using Ollama and Local Models (And Switched Back to OpenAI) \- Medium, accessed July 18, 2025, [https://medium.com/@Shamimw/why-i-stopped-using-ollama-and-local-models-and-switched-back-to-openai-2d125f303e1c](https://medium.com/@Shamimw/why-i-stopped-using-ollama-and-local-models-and-switched-back-to-openai-2d125f303e1c)  
56. From Ollama to OpenLLM: Running LLMs in the Cloud \- BentoML, accessed July 18, 2025, [https://www.bentoml.com/blog/from-ollama-to-openllm-running-llms-in-the-cloud](https://www.bentoml.com/blog/from-ollama-to-openllm-running-llms-in-the-cloud)  
57. Your Ultimate Guide to Gemini API vs. OpenAI API: Making the Right Choice, accessed July 18, 2025, [https://www.aibusinessasia.com/en/p/your-ultimate-guide-to-gemini-api-vs-openai-api-making-the-right-choice/](https://www.aibusinessasia.com/en/p/your-ultimate-guide-to-gemini-api-vs-openai-api-making-the-right-choice/)  
58. LLMs and Agents in Production — Day 2 — LLM APIs | by Ebrahim Mousavi \- Medium, accessed July 18, 2025, [https://medium.com/@ebimsv/llms-and-agents-in-production-day-2-e5363d23a292](https://medium.com/@ebimsv/llms-and-agents-in-production-day-2-e5363d23a292)  
59. Production best practices \- OpenAI Platform, accessed July 18, 2025, [https://platform.openai.com/docs/guides/production-best-practices](https://platform.openai.com/docs/guides/production-best-practices)  
60. Online vs Offline Machine Learning – What's the Difference? | JFrog ML \- Qwak, accessed July 18, 2025, [https://www.qwak.com/post/online-vs-offline-machine-learning-whats-the-difference](https://www.qwak.com/post/online-vs-offline-machine-learning-whats-the-difference)