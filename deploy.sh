#!/bin/bash

echo ""
echo "DEPLOYMENT STARTED"
echo "================================="
echo ""

docker-compose -f docker-compose.prod.yml --env-file .env.prod build

# deployments commands steps
# set -a; . ./.env.prod; set +a | docker stack deploy -c docker-compose.prod.yml rekognition-backend --with-registry-auth
# ends

docker service ls

exit 1