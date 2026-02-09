#!/bin/bash

# Install Python dependencies
pip install -r backend/requirements.txt

# Collect static files
cd backend
python manage.py collectstatic --noinput
python manage.py migrate --noinput

# Build frontend
cd ../frontend/frontend
npm install
npm run build
