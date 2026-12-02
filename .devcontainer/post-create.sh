#!/usr/bin/env bash

echo 'Adding node_modules to path'
echo 'export PATH=/workspaces/node_modules/.bin:/workspaces/docsite/node_modules/.bin:$PATH' >> /home/node/.bashrc

echo 'Installing chromium for playwright for e2e tests'
vpx playwright install chromium
echo 'Installing chromium dependencies for playwright for e2e tests'
vpx playwright install-deps chromium

echo 'Updating npm...'
npm install -g npm