import pandas as pd
import matplotlib.pyplot as plt
import streamlit as st

# === LOAD DATA ===
df = pd.read_csv("/Users/chasewindsor/COde/GOJHL Data/GOJHL DATA - 2024_25 Final.csv")

# Get percentile columns
percentile_cols = [col for col in df.columns if col.startswith("Percentile - ")]
stat_labels = [col.replace("Percentile - ", "") for col in percentile_cols]

# === CUSTOM RGB COLOR FUNCTION ===
def get_rgb_from_percentile(p):
    """
    Custom RGB gradient:
    - 0 percentile = red
    - 50 = white
    - 100 = blue
    """
    p = max(0, min(p, 100))  # Clamp

    if p <= 50:
        ratio = p / 50
        r, g, b = 255, int(255 * ratio), int(255 * ratio)
    else:
        ratio = (p - 50) / 50
        r, g, b = int(255 * (1 - ratio)), int(255 * (1 - ratio)), 255

    return (r / 255, g / 255, b / 255)

# === PLAYER LOOKUP LOOP ===
while True:
    player_name = input("\nEnter a player's name (or 'exit' to quit): ").strip()
    if player_name.lower() == "exit":
        break

    player_row = df[df["Player"].str.lower() == player_name.lower()]
    if player_row.empty:
        print(f"Player '{player_name}' not found.")
        continue

    percentiles = player_row[percentile_cols].values.flatten()
    colors = [get_rgb_from_percentile(p) for p in percentiles]

    # === PLOT ===
    plt.figure(figsize=(10, len(stat_labels) * 0.4))
    bars = plt.barh(stat_labels, percentiles, color=colors, edgecolor='black')
    plt.axvline(50, color='gray', linestyle='--', linewidth=1)

    # Add value labels
    for bar, value in zip(bars, percentiles):
        plt.text(value + 1, bar.get_y() + bar.get_height() / 2, f"{value:.1f}", va='center')

    plt.title(f"Percentile Breakdown: {player_name}", fontsize=14)
    plt.xlabel("Percentile")
    plt.xlim(0, 100)
    plt.tight_layout()
    plt.show()
