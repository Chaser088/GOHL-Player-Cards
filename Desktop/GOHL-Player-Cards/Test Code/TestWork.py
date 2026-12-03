import pandas as pd
from scipy.stats import percentileofscore

# Load the Excel file
file_path = "Summary.xlsx"
df = pd.read_excel(file_path, sheet_name="Summary")

# Drop rows where Points ('P') are missing
df = df.dropna(subset=["P"])

# Calculate the percentile for each player's points
df["Points Percentile"] = df["P"].apply(lambda x: percentileofscore(df["P"], x, kind='rank'))

# Sort the players from highest to lowest percentile
df = df.sort_values(by="Points Percentile", ascending=False)

# Save the results to a CSV
df.to_csv("players_with_percentiles.csv", index=False)

print("Done! Output saved to 'players_with_percentiles.csv'")
print(df.head())
df_sorted = df.sort_values(by="P", ascending=False)
print(df_sorted[["Player", "Team", "P"]].head(10))
top_scorers = df[df["P"] >= 100]
print(top_scorers[["Player", "P"]])
df.to_csv("CleanedSummary.csv", index=False)
import pandas as pd
import matplotlib.pyplot as plt

# Load the correct file
df = pd.read_csv('players_with_percentiles.csv')

# Get the first 5 players
df = df.head(5)

# Set up the plot
fig, ax = plt.subplots(figsize=(10, 6))

# Create bars for each player
bars = ax.bar(df['Player'], df['Points Percentile'], color='skyblue')

# Add player name, position, and percentile as labels above each bar
for bar, (_, row) in zip(bars, df.iterrows()):
    label = f"{row['Player']} ({row['Pos']}): {row['Points Percentile']:.0f}%"
    ax.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 1, label,
            ha='center', va='bottom', fontsize=9, rotation=45)

# Set labels and title
ax.set_xlabel('Players')
ax.set_ylabel('Percentile')
ax.set_title('Top 5 Players by Points Percentile')
ax.set_ylim(0, 110)

plt.tight_layout()
plt.show()

