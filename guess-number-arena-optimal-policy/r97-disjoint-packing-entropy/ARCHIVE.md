# Archive transport

R97-AUDIT.tar.gz: 2519751 bytes, SHA-256 `793aed794f7d484265b3ad08aeaf25e2c8e8dd1319cdd720a033e676f647ecfa`, git blob `5b3d84007af83ca2c95c5c99b2d77c56dcfa8000`.

Recovery parts (raw bytes in numeric order):
- R97.part00: 650000 bytes; SHA-256 6a4194ca9881312350b8079d16383caa80b02408eb4aff6d289b62546283984c
- R97.part01: 650000 bytes; SHA-256 ed0d349679d4ee7187b5b964189769d9055e8ea59fc44b3de2dc5437fe37ea66
- R97.part02: 650000 bytes; SHA-256 ed7e690ce6643069793d2ce369285aae6a827febfaf17d04e2bae7652101def2
- R97.part03: 569751 bytes; SHA-256 7630eb856076268b2c9c0a057713689d816053e6b198a0977387f877ce282df6

Use `cat recovery-parts/R97.part{00,01,02,03} > R97-AUDIT.tar.gz`, verify size and hashes, then follow REPRODUCE.md. The embedded R96 input is the unchanged public archive at the PINS.tsv link. The same parent blob is also present in the unpacked display files.
