#!/usr/bin/env bash
set -euo pipefail
rm -f code.zip
zip -r code.zip code evaluation README.md log.txt \
  -x 'code/__pycache__/*' 'code/*.pyc' 'evaluation/__pycache__/*' 'evaluation/*.pyc'
echo "wrote code.zip"
