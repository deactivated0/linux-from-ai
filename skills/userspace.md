# Userspace and software model

Let the user choose PID 1/init (Dinit, systemd, OpenRC, runit, s6 or another compatible system), libc, GNU/BusyBox/hybrid tools, shell, software sources and applications. Verify init can act as PID 1 and supply service dependencies, mount/device management, logging, networking, login and shutdown. Verify the selected desktop's seat/session interfaces separately.

## Runtime closure

Resolve compiler/target ABI and architecture, filesystem layout, C/C++ runtime, ELF interpreter, library SONAMEs and dependencies, certificates, DNS/NSS, locale/timezone, credentials and required runtime data. Inspect foreign/untrusted ELF statically (for example readelf); do not execute it with ldd or run the assembled target system. Keep host toolchain and runtime libraries separate. Build from a verified dependency graph or extract compatible packages with safe paths, modes and symlinks; avoid unsupported repository mixing.

## Software acquisition

Offer source builds, compatible package managers, tracked native binaries, or a hybrid. No conventional package manager does not mean no accounting. Keep a per-artifact source/version/hash/license, dependency list, installed path ownership, mode, symlink and digest manifest. Reject unexpected path collisions, shared file replacement and ABI mismatches. Keep package database ownership consistent in hybrid systems.

Use official releases or trusted compatible sources; resolve an AI terminal's architecture, runtime dependencies, TLS certificates and credentials if requested. Prefer independently verifiable native executables when available; do not pipe downloads into a privileged shell. If a tool requires an unsupported runtime, explain and offer alternatives. Keep build-only tools out of the installed root unless requested.

For unspecified account and locale settings, resolve sensible defaults using [system setup](installation.md). Preserve existing identities where appropriate, stage nonsecret account configuration, and arrange private interactive credential entry. Never store plaintext passwords or expose them to the agent.

Show relevant init choices such as Dinit, systemd, OpenRC, runit and s6, and software management choices such as a compatible package manager, tracked native binaries, source builds or a hybrid. Give each displayed option a short description using the [interview option guide](../docs/interview-options.md). Name a compatible package manager and its repository constraints when relevant. Mention the systemd privacy note when presenting systemd, and expand it on request. Offer a recommendation with a reason and explain maintenance costs. Automatic selection remains available.

Resolve login authentication and privilege escalation independently using [the account menu](installation.md#account-and-privilege-menu). Install and configure only the selected supported privilege tool. Validate policy syntax and keep secrets out of manifests and agent context.
