# NaviMed Scheduler — Prototype (Dupe of [NaviMed-Scheduler](https://github.com/Namans12/NaviMed-Scheduler))

Single-patient-queue prototype of **[`NaviMed-Scheduler`](https://github.com/Namans12/NaviMed-Scheduler)**, copied 2026-07-30. Reinforcement-learning appointment scheduling with a FastAPI backend and a Next.js frontend.

> ### Near-identical to `Capstone-Main`
>
> [`Capstone-Main`](https://github.com/Namans12/Capstone-Main) shares **310 of this repo's files** — 99% overlap. They are the same project under two names, submitted a day apart. See [Related repositories](#related-repositories).

## What this repo is

An AI-driven patient appointment scheduler: a PPO reinforcement-learning agent optimises booking to reduce no-shows and waiting time, with predictive analytics behind an admin dashboard. For the full product description, model details, and API surface, see the **[canonical README in `NaviMed-Scheduler`](https://github.com/Namans12/NaviMed-Scheduler#readme)**.

This copy narrows the scope to **a single patient queue** rather than multi-queue scheduling, and is the most complete of the family by file count.

## How it differs from `NaviMed-Scheduler`

110 files there, 337 here — a substantial expansion.

### Added

| Area | Files |
|---|---|
| Documentation | `API_Documentation.md` (13 KB), `QUICK_START.md`, `Docs/` including design notes |
| User management | `add_users.py`, `create_users.py`, `backend/add_users.py` |
| Database tooling | `backend/reset_db.py`, `backend/reset_clean_db.py`, `backend/database_mysql.py`, `backend/create_sample_data.py` |
| RL environment | `backend/rl_env.py` |
| Frontend | Restructured under `frontend/app/`, plus `package.json` at the root |

Plus ~245 further files — largely frontend components and dataset artefacts.

### Removed

Large training datasets that live in the original: `Datasets/datafile.csv` (615 KB), `Datasets/merged_appointments.csv` (1 MB), and the admin dashboard under `frontend/src/app/admin/`, along with several image assets.

## Model artefacts

Three trained PPO checkpoints are committed:

```
ppo_patient_scheduler.zip
ppo_patient_scheduler_20250723_223824.zip
ppo_patient_scheduler_enhanced_20250723_225241.zip
```

`_enhanced` is the latest. `best_models/` holds additional checkpoints, and `patient_scheduling.db` is the working SQLite database.

## Tech Stack

Python · FastAPI · Stable-Baselines3 (PPO) · SQLite / MySQL · Next.js · React · TypeScript

## Prerequisites

- Python 3.9+
- Node.js 18+
- MySQL, only if using `backend/database_mysql.py` instead of SQLite

## Installation

```bash
git clone https://github.com/Namans12/NaviMed-Scheduler-Prototype.git
cd NaviMed-Scheduler-Prototype

python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Frontend:

```bash
cd frontend
npm install
```

## Usage

Backend:

```bash
python run_server.py
```

Frontend, in a second terminal:

```bash
cd frontend && npm run dev
```

### Database setup

```bash
python backend/reset_clean_db.py       # fresh empty schema
python backend/create_sample_data.py   # populate with sample data
python create_users.py                 # create user accounts
```

### Training

```bash
python train_rl_agent.py
```

Reads the preprocessed dataset and writes a new PPO checkpoint. `preprocessing.py` and `import_merged_data.py` prepare the data first.

## Documentation

- [`QUICK_START.md`](QUICK_START.md) — fastest path to a running system
- [`API_Documentation.md`](API_Documentation.md) — full endpoint reference
- [`Docs/`](Docs/) — design notes and background

## Related Repositories

Four repositories share this codebase. None were merged.

| Repo | Created | Files | Relationship |
|---|---|---|---|
| [`NaviMed-Scheduler`](https://github.com/Namans12/NaviMed-Scheduler) | 2025-07-10 | 110 | **Original** — 12 commits, most development history. Holds the full training datasets |
| [`NaviMed`](https://github.com/Namans12/NaviMed) | 2025-07-24 | 195 | TypeScript-forward rebuild with a redesigned UI; datasets moved to the repo root |
| **this repo** | 2025-07-30 | 337 | Single-queue prototype; most files, best documentation |
| [`Capstone-Main`](https://github.com/Namans12/Capstone-Main) | 2025-07-31 | 311 | **99% identical to this repo** — same project, submitted under the capstone name |

If you are consolidating: this repo has the documentation, `NaviMed-Scheduler` has the history and datasets, `NaviMed` has the newer UI.
