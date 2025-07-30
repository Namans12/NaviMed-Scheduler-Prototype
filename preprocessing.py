import pandas as pd
import numpy as np
from datetime import datetime

# --- 1. Preprocess Data.csv (Hangu Outpatient Clinic) ---

def preprocess_hangu(path='Datasets/Data.csv', output_path='Datasets/cleaned_hangu.csv'):
    df = pd.read_csv(path)
    # Convert StartTime and PayTime to datetime (assuming same day for simplicity)
    df['StartTime'] = pd.to_datetime(df['StartTime'], format='%H:%M:%S', errors='coerce')
    df['PayTime'] = pd.to_datetime(df['PayTime'], format='%H:%M:%S', errors='coerce')
    # Calculate service duration in minutes if not present or if all values are null
    if 'ServTime' not in df.columns:
        df['ServTime'] = (df['PayTime'] - df['StartTime']).dt.total_seconds() / 60
    elif df['ServTime'].isnull().all():
        df['ServTime'] = (df['PayTime'] - df['StartTime']).dt.total_seconds() / 60
    # Feature engineering
    df['is_weekend'] = df['DayOfWeek'].isin(['Saturday', 'Sunday'])
    df['is_holiday'] = ~df['WorkingDay'].astype(bool)
    df['cancer_related'] = df.apply(lambda row: bool(row['M.Cancer']) or bool(row['S.Cancer']), axis=1)
    # Clean gender
    df['Gender'] = df['Gender'].map(lambda x: 'Female' if x == 'F' else ('Male' if x == 'M' else x))
    # Save cleaned
    df.to_csv(output_path, index=False)
    return df

# --- 2. Preprocess KaggleV2-May-2016.csv (No-Show) ---

def preprocess_kaggle_noshow(path='Datasets/KaggleV2-May-2016.csv', output_path='Datasets/cleaned_kaggle_noshow.csv'):
    df = pd.read_csv(path)
    # Standardize column names
    df.columns = [c.strip().lower().replace('-', '_') for c in df.columns]
    # Convert dates
    df['scheduledday'] = pd.to_datetime(df['scheduledday'], errors='coerce')
    df['appointmentday'] = pd.to_datetime(df['appointmentday'], errors='coerce')
    # Feature engineering
    df['lead_time'] = (df['appointmentday'] - df['scheduledday']).dt.days
    df['no_show'] = df['no_show'].map(lambda x: 0 if x == 'No' else (1 if x == 'Yes' else np.nan))
    # Clean gender
    if 'gender' in df.columns:
        df['gender'] = df['gender'].map(lambda x: 'Female' if x == 'F' else ('Male' if x == 'M' else x))
    # Save cleaned
    df.to_csv(output_path, index=False)
    return df

def merge_and_engineer_features(
    hangu_path='Datasets/cleaned_hangu.csv',
    kaggle_path='Datasets/cleaned_kaggle_noshow.csv',
    output_path='Datasets/merged_appointments.csv',
    synthetic_patients_path=None,
    synthetic_appointments_path=None,
    synthetic_slots_path=None
):
    """
    Merge cleaned Hangu and Kaggle datasets, engineer RL features, and optionally integrate synthetic structure.
    """
    hangu = pd.read_csv(hangu_path)
    kaggle = pd.read_csv(kaggle_path)

    # Ensure 'appointmentday' is datetime
    from pandas.api.types import is_datetime64_any_dtype
    if not is_datetime64_any_dtype(kaggle['appointmentday']):
        kaggle['appointmentday'] = pd.to_datetime(kaggle['appointmentday'], errors='coerce')

    # --- Example merge logic: ---
    # 1. For demonstration, align on gender, month, and dayofweek (not a true join, but for feature enrichment)
    hangu['Month'] = hangu['Month'].str.lower()
    kaggle['appointment_month'] = kaggle['appointmentday'].dt.month_name().str.lower()
    kaggle['appointment_dayofweek'] = kaggle['appointmentday'].dt.day_name()

    # 2. Add a placeholder for predicted no-show probability (to be replaced by model output)
    hangu['predicted_no_show_prob'] = np.nan

    # 3. Example: For each Hangu record, assign average no-show rate from Kaggle for matching gender/month/dayofweek
    for idx, row in hangu.iterrows():
        mask = (
            (kaggle['gender'] == row['Gender']) &
            (kaggle['appointment_month'] == row['Month']) &
            (kaggle['appointment_dayofweek'] == row['DayOfWeek'])
        )
        avg_noshow = kaggle.loc[mask, 'no_show'].mean()
        hangu.at[idx, 'predicted_no_show_prob'] = avg_noshow if not np.isnan(avg_noshow) else kaggle['no_show'].mean()

    # 4. Feature engineering: RL state features
    hangu['priority'] = hangu['cancer_related'].astype(int) + hangu['is_weekend'].astype(int)
    hangu['wait_time'] = np.nan  # Placeholder, can be engineered if arrival/actual start available
    # Add more RL features as needed

    # 5. Optionally, integrate synthetic structure (Data-1) here
    # (e.g., join with patients.csv, appointments.csv, slots.csv for full simulation)
    # This can be added as a future step or for advanced simulation

    # 6. Save merged dataset
    hangu.to_csv(output_path, index=False)
    print(f'Merged dataset saved to {output_path}')
    return hangu

if __name__ == '__main__':
    print('Preprocessing Hangu Data...')
    preprocess_hangu()
    print('Preprocessing Kaggle No-Show Data...')
    preprocess_kaggle_noshow()
    print('Merging and engineering features...')
    merge_and_engineer_features()
    print('All preprocessing complete.') 