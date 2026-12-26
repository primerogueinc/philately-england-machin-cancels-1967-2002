#!/usr/bin/env python3
"""Validate data/cancels.csv against SCHEMA.md, data/vocab.csv and data/counties.csv.

Usage:  python3 tools/validate.py [path/to/cancels.csv]

Exits 1 on any error. Warnings do not fail the run.
Run this at the end of every entry session, before committing.
"""

import csv
import datetime as dt
import os
import re
import sys
from collections import Counter

COLUMNS = ['id', 'entered', 'denom', 'colour', 'sg', 'format', 'office_text', 'office', 'hpo',
           'town', 'county', 'postcode_area', 'region', 'lat', 'lon', 'date_text', 'date_iso',
           'time_text', 'cancel_type', 'cancel_subtype', 'slogan', 'machine_id', 'diameter_mm',
           'strike', 'legibility', 'tier', 'flags', 'location', 'photo', 'xref', 'notes']

REQUIRED = ['id', 'entered', 'denom', 'format', 'office_text', 'date_text', 'region',
            'cancel_type', 'strike', 'legibility', 'location']

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_DATA = os.path.join(ROOT, 'data', 'cancels.csv')
VOCAB_PATH = os.path.join(ROOT, 'data', 'vocab.csv')
COUNTIES_PATH = os.path.join(ROOT, 'data', 'counties.csv')

# Cancel types whose strike normally runs off the stamp onto the envelope.
ON_PAPER_TYPES = {'skeleton', 'tpo', 'paquebot', 'fpo-bfpo', 'instructional', 'registered'}

REGION_CODES = {'ENG', 'SCT', 'WLS', 'NIR', 'CHI', 'IOM', 'BFP', 'SHP', 'UNK'}

ID_RE = re.compile(r'^[A-Z]{2,8}-\d{5}$')
GEO_LOC_RE = re.compile(r'^([A-Z]{3})-([A-Z]{3})-([A-Z]{1,2})-(\d{2})$')
UNK_LOC_RE = re.compile(r'^(?:UNK|BFP|SHP)-\d{2}$')
SIG_LOC_RE = re.compile(r'^SIG-(\d{5})$')
XREF_RE = re.compile(r'^(?:[A-Za-z0-9._-]+#)?[A-Z]{2,8}-\d{5}$')


def load_vocab():
    allowed = {}
    if not os.path.exists(VOCAB_PATH):
        return allowed
    with open(VOCAB_PATH, newline='', encoding='utf-8') as fh:
        for row in csv.DictReader(fh):
            allowed.setdefault(row['field'], set()).add(row['value'])
    return allowed


def load_county_codes():
    codes = set()
    if not os.path.exists(COUNTIES_PATH):
        return codes
    with open(COUNTIES_PATH, newline='', encoding='utf-8') as fh:
        for line in fh:
            if not line.strip() or line.lstrip().startswith('#'):
                continue
            code = line.split(',')[0].strip()
            if code and code != 'code':
                codes.add(code)
    return codes


def check_date_iso(value):
    """Return (ok, message). Accepts YYYY, YYYY-MM, YYYY-MM-DD."""
    if not value:
        return True, ''
    if not re.fullmatch(r'\d{4}(-\d{2}(-\d{2})?)?', value):
        return False, 'date_iso must be YYYY, YYYY-MM or YYYY-MM-DD'
    parts = [int(p) for p in value.split('-')]
    if len(parts) >= 2 and not 1 <= parts[1] <= 12:
        return False, 'month out of range'
    if len(parts) == 3:
        try:
            dt.date(parts[0], parts[1], parts[2])
        except ValueError:
            return False, 'not a real calendar date'
    return True, ''


def check_location(value, county_codes):
    """Return (errors, warnings) for one location code."""
    errs, warns = [], []
    if not value:
        return errs, warns
    if UNK_LOC_RE.fullmatch(value) or SIG_LOC_RE.fullmatch(value):
        return errs, warns
    m = GEO_LOC_RE.fullmatch(value)
    if not m:
        errs.append('location %r does not match REG-CTY-AREA-NN, UNK-NN, BFP-NN, SHP-NN or SIG-NNNNN' % value)
        return errs, warns
    region, county, _area, _card = m.groups()
    if region not in REGION_CODES:
        errs.append('location region segment %r is not a known region code' % region)
    if county_codes and county not in county_codes:
        warns.append('location county segment %r is not in data/counties.csv' % county)
    return errs, warns


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_DATA
    if not os.path.exists(path):
        print('ERROR: no such file: %s' % path)
        return 1

    allowed = load_vocab()
    county_codes = load_county_codes()
    errors, warnings = [], []

    with open(path, newline='', encoding='utf-8') as fh:
        reader = csv.DictReader(fh)
        header = reader.fieldnames or []
        if header != COLUMNS:
            missing = [c for c in COLUMNS if c not in header]
            extra = [c for c in header if c not in COLUMNS]
            msg = 'header does not match the schema.'
            if missing:
                msg += ' missing: %s.' % ', '.join(missing)
            if extra:
                msg += ' unexpected: %s.' % ', '.join(extra)
            if not missing and not extra:
                msg += ' columns are out of order.'
            errors.append(('header', msg))
            rows = []
        else:
            rows = list(reader)

    seen_ids = Counter()
    sig_cards = {}

    for n, row in enumerate(rows, start=2):
        def get(k):
            return (row.get(k) or '').strip()

        rid = get('id') or '<no id>'
        where = 'line %d (%s)' % (n, rid)
        is_example = rid.upper().startswith('EXAMPLE')

        for col in REQUIRED:
            if not get(col):
                errors.append((where, 'required field empty: %s' % col))

        seen_ids[get('id')] += 1

        if not is_example and get('id') and not ID_RE.fullmatch(get('id')):
            errors.append((where, 'id %r must be a series prefix plus five digits, e.g. MC-00147' % get('id')))

        for field in ('format', 'region', 'legibility', 'cancel_type'):
            v = get(field)
            if v and field in allowed and v not in allowed[field]:
                errors.append((where, '%s=%r is not in data/vocab.csv' % (field, v)))

        if get('strike') and get('strike') not in {'1', '2', '3', '4', '5'}:
            errors.append((where, 'strike must be 1-5, got %r' % get('strike')))

        if get('tier') and get('tier') not in {'0', '1', '2', '3'}:
            errors.append((where, 'tier must be blank or 0-3, got %r' % get('tier')))

        ok, msg = check_date_iso(get('date_iso'))
        if not ok:
            errors.append((where, '%s: %r' % (msg, get('date_iso'))))

        if get('entered') and not re.fullmatch(r'\d{4}-\d{2}-\d{2}', get('entered')):
            errors.append((where, 'entered must be YYYY-MM-DD, got %r' % get('entered')))

        pa = get('postcode_area')
        if pa and not re.fullmatch(r'[A-Z]{1,2}', pa):
            errors.append((where, 'postcode_area is 1-2 capital letters with no digits, got %r' % pa))

        loc_errs, loc_warns = check_location(get('location'), county_codes)
        errors.extend((where, m) for m in loc_errs)
        warnings.extend((where, m) for m in loc_warns)

        sig = SIG_LOC_RE.fullmatch(get('location'))
        if sig:
            digits = sig.group(1)
            sig_cards.setdefault(digits, []).append(where)
            if not is_example and get('id') and not get('id').endswith(digits):
                errors.append((where, 'SIG card number %s does not match the item id %s - '
                                      'a SIG card is numbered with its own item id' % (digits, get('id'))))

        for token in [t.strip() for t in get('flags').split(';') if t.strip()]:
            if 'flags' in allowed and token not in allowed['flags']:
                warnings.append((where, 'flag %r is not listed in data/vocab.csv' % token))

        for token in [t.strip() for t in get('xref').split(';') if t.strip()]:
            if not XREF_RE.fullmatch(token):
                errors.append((where, 'xref %r must be an id (MC-00210) or repo#id '
                                      '(commemoratives#CM-00042)' % token))
            elif '#' not in token and token == get('id'):
                errors.append((where, 'xref points at its own row'))

        if get('photo') and not os.path.exists(os.path.join(ROOT, get('photo'))):
            warnings.append((where, 'photo not found on disk: %s' % get('photo')))

        year = get('date_iso')[:4]
        if year.isdigit() and not 1967 <= int(year) <= 2002:
            warnings.append((where, 'date %s is outside the 1967-2002 scope' % year))

        if get('cancel_type') in ON_PAPER_TYPES and get('format') == 'off-paper':
            warnings.append((where, 'cancel_type=%s recorded as off-paper: these strikes normally run '
                                    'onto the envelope and should be kept on piece' % get('cancel_type')))

        if get('office') and not get('county'):
            warnings.append((where, 'office identified but county blank'))

        if get('slogan') and not get('cancel_type').startswith('machine'):
            warnings.append((where, 'slogan text present but cancel_type is %r' % get('cancel_type')))

        tier = get('tier')
        if tier in {'2', '3'} and get('location') and not SIG_LOC_RE.fullmatch(get('location')):
            warnings.append((where, 'tier %s but filed geographically - tier 2+ belongs in the '
                                    'significant-items card box as SIG-%s' % (tier, get('id')[-5:])))

    for rid, count in seen_ids.items():
        if count > 1 and rid:
            errors.append(('id ' + rid, 'duplicate id used %d times - ids are never reused' % count))

    for digits, places in sig_cards.items():
        if len(places) > 1:
            errors.append(('SIG-' + digits, 'SIG card number reused by %d rows: %s'
                           % (len(places), '; '.join(places))))

    for where, msg in warnings:
        print('WARN  %s: %s' % (where, msg))
    for where, msg in errors:
        print('ERROR %s: %s' % (where, msg))

    print('\n%d rows, %d errors, %d warnings' % (len(rows), len(errors), len(warnings)))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main())
