"""
c1_find_rows_demo.py - Concept check before Section 11. No AWS needed.

The travel assistant's tools all use one helper, find_rows(), that filters a CSV.
Here we run the SAME filtering logic on a tiny CSV written inside this file and
print every decision, so you can see exactly why a row is kept or skipped.

Run:  python concepts/c1_find_rows_demo.py
"""

import csv
import json
from io import StringIO

# A tiny "database". In Section 11 this text comes from restaurant.csv in S3.
CSV_TEXT = """Restaurant Name,City,Fine Dining
Le Bernardin,New York,Yes
Joe's Pizza,New York,No
Providence,Los Angeles,Yes
"""


def find_rows(csv_text, filters):
    rows = list(csv.DictReader(StringIO(csv_text)))   # header line -> dictionary keys
    matches = []
    for row in rows:
        checks = []
        for column, value in filters.items():
            ok = (not value) or row[column].strip().lower() == value.strip().lower()
            checks.append(ok)
            print(f"   {row['Restaurant Name']:<13} {column!r:>14} wants {value!r:<12} has {row[column]!r:<14} -> {ok}")
        keep = all(checks)                               # True only if EVERY check is True
        print(f"   => all({checks}) = {keep}\n")
        if keep:
            matches.append(row)
    return json.dumps(matches, indent=2)


print("Rows as dictionaries:")
for r in csv.DictReader(StringIO(CSV_TEXT)):
    print("  ", r)

print("\n1) Fine dining in New York  {'City': 'New York', 'Fine Dining': 'Yes'}")
print(find_rows(CSV_TEXT, {"City": "New York", "Fine Dining": "Yes"}))

print("\n2) Anything in New York  {'City': 'new york', 'Fine Dining': ''}   <- empty = no filter, case ignored")
print(find_rows(CSV_TEXT, {"City": "new york", "Fine Dining": ""}))
