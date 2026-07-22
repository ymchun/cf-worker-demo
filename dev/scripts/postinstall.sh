#!/bin/sh

if [ ! -d .husky/_ ]; then
  husky

  if [ ! -e .git/hooks ]; then
    cd .git
    rm -rf hooks
    ln -s ../.husky hooks
  fi
fi
