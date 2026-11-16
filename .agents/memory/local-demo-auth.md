---
name: Local demo authentication
description: Security boundary for running Spike Hub without configured Supabase credentials.
---

When Supabase is unavailable, local sign-in is only a browser demo session. Do not treat it as real authentication, grant access to protected server data, or persist passwords in browser storage.

**Why:** Browser-only identity is not a trustworthy authentication boundary, and stored passwords would expose user credentials.

**How to apply:** Keep Supabase authoritative for real accounts and shared data. Make any local demo mode clearly labeled and limited to non-sensitive, browser-local state.
