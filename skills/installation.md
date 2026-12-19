# Direct installation

No VM, emulator, chroot smoke test, test operating system or spare test installation. Build/configuration probes and static inspection of staged files are allowed. This reduces first-boot confidence; tell the user. ISO/live media are optional only when requested.

## Automatic system setup

Choose sensible defaults for unspecified settings from the target hardware, workload, firmware and existing preferences. Preserve an existing hostname, user data and accounts when appropriate. Otherwise derive a valid nonidentifying hostname from the chosen OS name and a collision-free username from an explicitly supplied name or neutral default. Verify naming rules and collisions. Never infer credentials from a username.

Resolve filesystem and compression, optional encryption and unlock method, bootloader, swap or zram, locale, keyboard layout, timezone, login method and privilege policy. Prefer observed settings where reliable. Use clearly labeled defaults for unknown locale settings and make them editable. Present a single summary of automatic choices and allow overrides. Encryption requires a reviewed recovery plan and explicit approval before formatting or changing existing storage.

Prompt for passwords and encryption passphrases directly through a trusted terminal tool with echo disabled and confirmation. Never ask the user to paste secrets into chat or pass them through agent-visible arguments, logs or profiles. If no secure input channel exists, defer credential setup to a local interactive step before first login. Use a locked root account with an approved privilege mechanism where supported, or a private root password prompt when needed. Never create a blank password or silently enable passwordless root access. Record only completion status and nonsecret settings.

## Plan and approve

Identify the target explicitly, including local disk identity, partition layout, mounts, filesystems, existing OS/EFI entries, firmware mode and security state. Clarify persistent vs live/removable, filesystem (Btrfs/ext4/other), root layout, compression, swap, encryption, bootloader, initramfs, Secure Boot/TPM, authentication and recovery. Keep secrets and identifying disk IDs local.

Use a dedicated staging workspace and explicit TARGET_ROOT, never host /. Check its canonical path, mount boundaries and symlinks before writing. Resolve all boot-critical blockers and the non-booting integrity gate. Show exact intended operations, physical target, impact, existing data to preserve, space requirements, backup and recovery plan. Ask for explicit approval for partitioning, formatting, overwrites, mounts affecting existing data, boot entry or security changes and other consequential actions. Do not take a profile or checkpoint as authorization.

If optional hardening is selected, review the [hardening guide](../docs/security-hardening.md). Record the exact signing chain, policy and firewall changes, recovery access, encryption unlock and rollback. Stage target policies without applying them to the host. Never enroll keys, format disks or change live access rules without the relevant explicit approval.

## Deploy

Recheck the approved disk identity and current mounts immediately before changes. Stop on ambiguity, changed identity or scope. Install to the approved filesystem; preserve existing OS/EFI entries unless explicitly approved otherwise. Create selected root layout, metadata, init services, users, mounts, modules/firmware, bootloader config and boot artifacts. Maintain correct permissions and file ownership. Verify root/boot parameters, matching modules and trusted signing chain without booting. Keep secrets protected; never silently disable Secure Boot, TPM, encryption or auth. Backups are distinct from snapshots.

Log every consequential operation, result and artifact. On a failure, inspect partial state; never replay arbitrary destructive commands. Follow [checkpoints](checkpoints.md) and [recovery](recovery.md). Do not reboot automatically. Hand off user-controlled first boot and post-install observations, clearly separating installed from verified.

## Account and privilege menu

Show these choices during setup, explain the trade-offs casually and recommend a default. Users can combine login and privilege settings.

1. Own password: enter a login password privately with confirmation.
2. Passwordless login: permit local login without a password only when explicitly chosen. Explain physical access risk and keep remote password authentication disabled unless separately approved.
3. Passwordless sudo: keep the login password and allow sudo without reauthentication for the chosen commands. Prefer a narrow allowlist. Full sudo access grants root to any process running as that user and requires explicit selection.
4. Both passwordless: explain the combined risk and require explicit approval.
5. Generated password: generate locally, present privately for safekeeping and set it securely.
6. Automatic: recommend a normal password login and authenticated privileges by default.

Distinguish passwordless login, automatic login and passwordless privilege escalation. Ask which privilege mechanism (sudo, doas or equivalent) is available and selected when relevant. Validate policy syntax with the mechanism's supported tools before deployment. Restrict command rules carefully, including shell escapes and writable programs. Preserve recovery access. Record policy choices without secrets. Never silently grant unrestricted passwordless root access.
