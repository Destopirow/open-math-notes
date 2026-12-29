# Inventory

7 immutable input files, 20 byte-replayable certificate files, implementation/check sources (standard-library Python, C++ and Node), replay.sh, explanatory Markdown and a SHA-256 manifest. MANIFEST.sha256 covers every regular file in this directory **except itself**, using paths relative to the packet root. No symlinks, binaries, transient work directories, external/private credentials, or compiled output are included. Root independent audit and scripts are included; the manifest excludes itself.
