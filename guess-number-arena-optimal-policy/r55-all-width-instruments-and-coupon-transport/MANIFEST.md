# Manifest guide

The accompanying MANIFEST.sha256 lists every regular packet file except itself, by relative path and SHA-256. The author and reviewer can recompute it with sha256sum -c MANIFEST.sha256. No temporary logs/binaries, environment credentials, contestant software or external libraries are bundled.

* README, PROOF, NATIVE, WORKED-EXAMPLE: mathematical claims, native policies and caveats.
* REPRODUCE, SOURCES, HANDOFF, AUTHOR-CHECK: provenance, independent replay and continuation.
* src/: author and independent implementations; inputs/: pinned predecessor research inputs; cert/: literal compiled plan data, integer census and ablation outputs; extra/: symmetric supplementary-arm signed valuations and paired-name deficit decomposition. replay.sh and replay-extra.sh regenerate the two output groups.
