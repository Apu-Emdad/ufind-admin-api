#!/bin/bash

# Set the NVM directory
export NVM_DIR="$HOME/.nvm"

# Check if nvm.sh exists and source it
if [ -s "$NVM_DIR/nvm.sh" ]; then
  \. "$NVM_DIR/nvm.sh"
else
  echo "nvm.sh not found. Please ensure NVM is installed."
  exit 1
fi

# Use Node.js version 18.18.0
nvm use 18.18.0
if [ $? -ne 0 ]; then
  echo "Failed to switch to Node.js version 18.18.0. Please ensure it is installed."
  exit 1
fi

# Start the application with PM2
pm2 start dist/main.js --name ufind-admin -i max
if [ $? -ne 0 ]; then
  echo "Failed to start the application with PM2. Please check your configuration."
  exit 1
fi

echo "Application started successfully with PM2."

# Permissions (commented out as these are instructions for the user)
# chmod +x start_pm2.sh

# Start command (commented out as these are instructions for the user)
# ./start_pm2.sh
