#!/usr/bin/env python3
"""Fetch the latest official NBE indicative exchange rates for SGTVX24.

The National Bank publishes ETB per unit of foreign currency. This script
inverts those observations to calculate foreign-currency units per 1 ETB.
It deliberately does not invent SOS or Somaliland-shilling market quotes.
"""
import json
import re
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

API = "https://api.nbe.gov.et/api/filter-exchange-rates?date={date}"
REQUIRED = {"USD", "KES", "DJF"}
HEADERS = {"User-Agent": "SGTVX24-ExchangeRates/1.0 (+https://sgtx24.github.io/SGTVX24/)"}

def walk(obj):
    if isinstance(obj, dict):
        yield obj
        for value in obj.values():
            yield from walk(value)
    elif isinstance(obj, list):
        for value in obj:
            yield from walk(value)

def extract(payload):
    found = {}
    code_keys = ("currency_code", "currencyCode", "code", "currency", "iso_code", "isoCode")
    rate_keys = ("weighted_average", "weightedAverage", "weighted_average_rate",
                 "weightedAverageRate", "rate", "mid_rate", "midRate")
    for row in walk(payload):
        code = None
        for key in code_keys:
            value = row.get(key)
            if isinstance(value, str) and re.fullmatch(r"[A-Z]{3}", value.upper()):
                code = value.upper()
                break
            if isinstance(value, dict):
                for nested in ("code", "currency_code", "iso_code"):
                    candidate = value.get(nested)
                    if isinstance(candidate, str) and re.fullmatch(r"[A-Z]{3}", candidate.upper()):
                        code = candidate.upper()
                        break
        if not code:
            continue
        rate = None
        for key in rate_keys:
            value = row.get(key)
            if value is not None:
                try:
                    rate = float(str(value).replace(",", ""))
                    break
                except (TypeError, ValueError):
                    pass
        if rate and rate > 0:
            found[code] = rate
    return found

now = datetime.now(timezone.utc)
today = now.date()
rates, effective = {}, None
for offset in range(0, 8):
    day = today - timedelta(days=offset)
    url = API.format(date=day.isoformat())
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=25) as response:
            payload = json.loads(response.read().decode("utf-8"))
        candidate = extract(payload)
        if REQUIRED.issubset(candidate):
            rates, effective = candidate, day.isoformat()
            break
    except Exception as exc:
        print(f"NBE rates unavailable for {day}: {exc}")

if not rates or not effective:
    raise SystemExit("Could not retrieve a complete, verifiable NBE rate set; refusing to publish stale or invented rates.")

# NBE quotes ETB per one unit of foreign currency. Invert for the page's
# requested display: foreign-currency units per one ETB.
units = {code: round(1.0 / rates[code], 10) for code in sorted(REQUIRED)}
eat = datetime.now(ZoneInfo("Africa/Addis_Ababa"))
output = {
    "base": "ETB",
    "quote_convention": "foreign currency units per 1 ETB",
    "applicable_date": effective,
    "fetched_at_eat": eat.strftime("%Y-%m-%d %H:%M:%S EAT"),
    "source": "National Bank of Ethiopia",
    "source_url": "https://nbe.gov.et/exchange/",
    "nbe_api": "https://api.nbe.gov.et/api/filter-exchange-rates",
    "etb_per_unit": {code: rates[code] for code in sorted(REQUIRED)},
    "units_per_etb": units,
    "notice": "Indicative reference rates only; bank and exchange-provider transaction rates may differ. SOS and SLSH are not estimated."
}
Path("exchange-rates-data.json").write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Published NBE reference rates for {effective}: {', '.join(sorted(units))}")
