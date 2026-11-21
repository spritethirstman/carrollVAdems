from dotenv import load_dotenv
import os


env_path = ".env"
load_dotenv(dotenv_path=env_path)



loaded = load_dotenv(dotenv_path=env_path, override=True)
print("Loaded:", loaded)



from storage.dictionaries import states, db_config

import requests
import psycopg2
from bs4 import BeautifulSoup

url = "https://en.wikipedia.org/wiki/List_of_new_members_of_the_120th_United_States_Congress"

headers = {
    "User-Agent": "CarrollVADemsResearch/1.0 (contact: your-email@example.com)"
}

response = requests.get(url, headers=headers)
response.raise_for_status()

conn = psycopg2.connect(**db_config)
cur = conn.cursor()

soup = BeautifulSoup(response.text, "html.parser")

# Find the Senate heading
senate_heading = soup.find("h2", id="Senate")

if not senate_heading:
    raise Exception("Could not find Senate heading")

# Find the first table following the heading
table = senate_heading.find_next("table")

if not table:
    raise Exception("Could not find Senate table")

# Extract the rows
rows = table.find_all("tr")

print(f"{'State':<10} {'Senator':<25} {'Party'}")

for row in rows:

    # Skip the header row
    if row.get("id") == "mwEA":
        continue

    cells = row.find_all(["th", "td"], recursive=False)

    if len(cells) < 3:
        continue

    state = cells[0].get_text(" ", strip=True)
    senator = cells[2].get_text(" ", strip=True)
    state = states[state]

    name, party = senator.split("(", 1)
    name = name.strip()
    party = party.replace(")", "").strip()
    if len(party) > 1: 
        party = party[0]

    query = """
    update senators 
    SET senatorelect = %s,
        partyelect = %s
    WHERE state = %s
    """
    cur.execute(query, (name,party,state))
    conn.commit()


