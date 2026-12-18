---
"com-udawg-www": minor
---

⛓️ The Proof-of-Reserve now reads the network named by `NEXT_PUBLIC_TRON_NETWORK` (D25): `mainnet` on udawg.com, `shasta` (the Shasta UDAWG v1 copy) on the dev site, and `local` with the TRE node and `NEXT_PUBLIC_UDAWG_V1_ADDRESS`. A blank or unknown value fails the build instead of falling back to mainnet. `NEXT_PUBLIC_TRONGRID_URL` is now only an override.
