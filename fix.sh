#!/bin/bash
for dir in "Devops" "Recipe Vault API" "Team Task Management API" "User Management Rest API" "digitalin" "fullstack" "fullstack1" "gclone" "hackerrank-orchestrate-october26" "intern-consultancy-crm" "karar" "mongoDB-database-Schema" "nest-sms-gateway" "quiz Arena FullStack" "quiz Arena FullStack 1" "react 12" "reactfrontend" "secure-auth-api" "workshop-1" "workshop3"; do
  echo "Fixing $dir..."
  git rm --cached "$dir" 2>/dev/null
  rm -rf "$dir/.git"
done
