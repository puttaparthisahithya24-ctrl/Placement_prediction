import pandas as pd
import random

rows = []

company_types = ["service", "startup", "product", "ai_ml"]

for _ in range(13000):
    mcq = random.randint(40, 100)
    coding = random.randint(35, 100)
    github = random.randint(30, 100)
    resume = random.randint(30, 100)

    avg = (mcq + coding + github + resume) / 4

    if avg < 55:
        readiness = 0
        company = "service"
        salary = random.randint(3, 5)

    elif avg < 75:
        readiness = 1
        company = random.choice(["service", "startup"])
        salary = random.randint(5, 8)

    elif avg < 88:
        readiness = 2
        company = random.choice(["startup", "product"])
        salary = random.randint(8, 15)

    else:
        readiness = 2
        company = random.choice(["product", "ai_ml"])
        salary = random.randint(15, 25)

    rows.append([
        mcq, coding, github, resume,
        readiness, company, salary
    ])

df = pd.DataFrame(rows, columns=[
    "mcq_score",
    "coding_score",
    "github_score",
    "resume_score",
    "placement_readiness",
    "company_type",
    "salary_lpa"
])

df.to_csv("Backend/data/synthetic_training_data.csv", index=False)
print("Dataset created successfully")