from stable_baselines3 import PPO
from stable_baselines3.common.vec_env import DummyVecEnv
from stable_baselines3.common.callbacks import EvalCallback, StopTrainingOnRewardThreshold
from rl_env import PatientSchedulingEnv
import gymnasium as gym
import numpy as np
from datetime import datetime
import os

def make_env():
    """Create and return the environment"""
    return PatientSchedulingEnv()

if __name__ == '__main__':
    print("Initializing Enhanced Patient Scheduling RL Training...")
    
    # Create environment
    env = make_env()
    print(f"Environment created with observation space: {env.observation_space}")
    print(f"Action space: {env.action_space}")
    
    # Create evaluation environment
    eval_env = DummyVecEnv([make_env])
    
    # Wrap environment for stable baselines
    vec_env = DummyVecEnv([make_env])
    
    # Create logs directory
    log_dir = "./ppo_logs/"
    os.makedirs(log_dir, exist_ok=True)
    
    # Create timestamped run name
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    run_name = f"PPO_Enhanced_{timestamp}"
    
    # Initialize PPO agent with improved hyperparameters
    model = PPO(
        'MlpPolicy', 
        vec_env, 
        verbose=1,
        tensorboard_log=log_dir,
        learning_rate=2e-4,  # Slightly lower learning rate for stability
        n_steps=4096,        # Increased steps per update
        batch_size=128,      # Larger batch size
        n_epochs=10,
        gamma=0.995,         # Higher discount factor for long-term rewards
        gae_lambda=0.98,     # Higher GAE lambda
        clip_range=0.2,
        ent_coef=0.005,      # Reduced entropy coefficient for more exploitation
        vf_coef=0.5,         # Value function coefficient
        max_grad_norm=0.5,   # Gradient clipping
        policy_kwargs=dict(
            net_arch=[256, 256, 128]  # Larger network architecture
        )
    )
    
    print("Enhanced PPO model initialized with improved hyperparameters")
    print("Network architecture: [256, 256, 128]")
    
    # Setup early stopping callback
    stop_callback = StopTrainingOnRewardThreshold(reward_threshold=50.0, verbose=1)
    
    # Setup evaluation callback
    eval_callback = EvalCallback(
        eval_env,
        best_model_save_path=f"./best_models/{run_name}/",
        log_path=f"./eval_logs/{run_name}/",
        eval_freq=10000,  # Evaluate every 10k steps
        deterministic=True,
        render=False,
        n_eval_episodes=10,
        callback_on_new_best=stop_callback
    )
    
    # Create directories for callbacks
    os.makedirs(f"./best_models/{run_name}/", exist_ok=True)
    os.makedirs(f"./eval_logs/{run_name}/", exist_ok=True)
    
    print("Starting enhanced training with early stopping and evaluation...")
    print("Training will stop early if average reward reaches 50.0")
    
    # Train the agent with more timesteps
    total_timesteps = 500_000
    model.learn(
        total_timesteps=total_timesteps, 
        tb_log_name=run_name,
        callback=eval_callback
    )
    
    # Create timestamped model name
    model_name = f"ppo_patient_scheduler_enhanced_{timestamp}"
    
    # Save the model
    model.save(model_name)
    print(f"Model saved as {model_name}.zip")
    
    # Also save as the default name for the service to load
    model.save('ppo_patient_scheduler')
    print("Model also saved as ppo_patient_scheduler.zip (default)")
    
    print("\nRunning comprehensive evaluation...")
    
    # Extended evaluation loop
    env = make_env()
    episode_rewards = []
    episode_lengths = []
    patients_served_list = []
    emergency_served_list = []
    
    for episode in range(20):  # More evaluation episodes
        episode_reward = 0
        episode_length = 0
        obs, info = env.reset()
        
        for step in range(env.day_length):
            action, _states = model.predict(obs, deterministic=True)
            obs, reward, done, truncated, info = env.step(action)
            episode_reward += reward
            episode_length += 1
            
            if done or truncated:
                break
        
        episode_rewards.append(episode_reward)
        episode_lengths.append(episode_length)
        patients_served_list.append(env.total_patients_served)
        emergency_served_list.append(env.emergency_patients_served)
        
        print(f"Episode {episode + 1}: Reward = {episode_reward:.2f}, "
              f"Patients Served = {env.total_patients_served}, "
              f"Emergencies = {env.emergency_patients_served}")
    
    # Calculate comprehensive statistics
    avg_reward = np.mean(episode_rewards)
    reward_std = np.std(episode_rewards)
    avg_patients_served = np.mean(patients_served_list)
    avg_emergency_served = np.mean(emergency_served_list)
    avg_episode_length = np.mean(episode_lengths)
    
    print(f"\n{'='*60}")
    print("ENHANCED TRAINING RESULTS")
    print(f"{'='*60}")
    print(f"Average reward over 20 episodes: {avg_reward:.2f}")
    print(f"Reward standard deviation: {reward_std:.2f}")
    print(f"Reward range: [{min(episode_rewards):.2f}, {max(episode_rewards):.2f}]")
    print(f"Average patients served per episode: {avg_patients_served:.1f}")
    print(f"Average emergencies handled per episode: {avg_emergency_served:.1f}")
    print(f"Average episode length: {avg_episode_length:.1f}")
    print(f"Success rate (positive rewards): {sum(1 for r in episode_rewards if r > 0) / len(episode_rewards) * 100:.1f}%")
    
    print(f"\nTraining completed successfully!")
    print(f"Total training timesteps: {total_timesteps:,}")
    print(f"To view detailed training metrics, run: tensorboard --logdir={log_dir}")
    print(f"Model files created:")
    print(f"  - {model_name}.zip (timestamped enhanced version)")
    print(f"  - ppo_patient_scheduler.zip (default for service)")
    print(f"  - Best model saved in: ./best_models/{run_name}/")
    
    # Performance assessment
    if avg_reward > 20:
        print(f"\n🎉 EXCELLENT PERFORMANCE! Average reward > 20")
    elif avg_reward > 10:
        print(f"\n✅ GOOD PERFORMANCE! Average reward > 10")
    elif avg_reward > 0:
        print(f"\n👍 DECENT PERFORMANCE! Positive average reward")
    else:
        print(f"\n⚠️  NEEDS IMPROVEMENT! Consider further hyperparameter tuning") 