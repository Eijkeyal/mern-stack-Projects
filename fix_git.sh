#!/bin/bash
echo "Finding hidden .git folders..."
find . -mindepth 2 -name .git -type d -prune | while read -r gitdir; do
  folder=$(dirname "$gitdir")
  echo "Fixing: $folder"
  git rm -rf --cached "$folder" 2>/dev/null
  rm -rf "$gitdir"
done
echo "Done cleaning. Now adding files back..."
git add .
git commit -m "Fix ALL submodules into normal folders"
git push
