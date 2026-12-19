# Optional Linux hardening

Linux From AI offers a security interview alongside the hardware and performance interviews. Select a threat model and explicit controls. The agent must explain costs, dependencies and recovery before applying changes. Hardening reduces particular risks and cannot guarantee a secure system.

## Suggested profiles

| Profile | Direction |
| :--- | :--- |
| Baseline | Preserve kernel mitigations, normal permissions, trusted updates and existing boot security. |
| Desktop | Consider kernel self-protection, a local firewall, application confinement and encrypted storage. Preserve graphics, gaming and development workflows. |
| Server | Consider least-privilege services, inbound allowlists, MAC policy, protected administration and audit logging. Preserve network access. |
| High assurance | Review enforced signing, measured/verified boot, MAC policy and stronger isolation against a specific threat model. Plan key recovery and console access. |
| Custom | Select individual controls and record exceptions. |

Presets are starting points. Expand them into individual choices for review. Existing protections remain intact when hardening is not selected. A profile is not approval to change firmware, disks, authentication or access rules.

## Controls to review

| Area | Options and checks |
| :--- | :--- |
| Kernel self-protection | Check supported Kconfig options such as STRICT_KERNEL_RWX, STRICT_MODULE_RWX, STACKPROTECTOR_STRONG, RANDOMIZE_BASE and hardened usercopy, allocator and freelist protections. Resolve architecture dependencies and inspect the final config. Keep CPU vulnerability mitigations enabled. |
| Boot trust | Review UEFI Secure Boot, the actual firmware to bootloader to kernel trust chain, signed initramfs or unified images where supported, and kernel lockdown. Signing a kernel alone does not authenticate a separately loaded initramfs or command line. Check bootloader capabilities and recovery keys. |
| Modules | Choose module signature verification or enforcement, or a built-in-only kernel when compatible. Enforced signatures require trusted keys and signing of all needed modules. Verify external GPU and other modules before enabling. |
| Linux Security Modules | Consider AppArmor or SELinux with compatible userspace policy tools and init integration. Check CONFIG_LSM ordering and actual enforcement. Landlock permits applications to self-confine when supported; enabling it alone does not confine all applications. Consider Yama where available. |
| Kernel runtime | Review ASLR, kernel pointer and log restrictions, ptrace policy, BPF restrictions and user namespaces. Check support and application requirements before setting sysctls. AI terminals, containers, sched_ext and debuggers may need these interfaces. |
| Network | Offer nftables or another supported firewall with explicit inbound policy, loopback, established traffic, DHCP, IPv6 control traffic and required services. Preserve remote administration and provide a rollback path before applying rules. |
| Storage | Offer LUKS2 encryption for applicable storage, with an early unlock path and independently stored recovery material. Plan backups, swap and resume compatibility. Btrfs snapshots alone do not encrypt or back up data. |
| Userspace | Prefer non-root sessions, minimal capabilities, restrictive permissions, secure authentication and service isolation. Consider supported compiler hardening for source builds and seccomp or Landlock for compatible applications. |
| Integrity and audit | Consider IMA appraisal, dm-verity or fs-verity only for suitable layouts and threat models. Choose useful audit logs, retention and update provenance. TPM measurements require a verifier or policy to provide assurance. |

## Resolution and deployment

1. Ask about threats, physical access, remote access, workloads, hardware, performance constraints and recovery. Offer a small set of relevant choices.
2. Pin the kernel and tool versions. Check each Kconfig symbol and dependency against the selected source, then inspect the normalized configuration. Verify required userspace tools, policies and init services.
3. Record requested and resolved settings, evidence, exceptions and deferred controls in the profile and lockfile. Capture config hashes, policy and rule hashes, signing certificate fingerprints and source provenance. Keep private keys and recovery secrets out of the repository and logs.
4. Stage policy files for the target root. Check syntax and dependencies with non-booting tools where available. Preserve boot-critical drivers, working networking, recovery access and the last known-good boot entry. No assembled OS boot tests are part of this workflow.
5. Obtain explicit approval before changing boot trust, partition encryption, authentication, firewall access or enforcement on a live system. Review the exact changes and recovery plan. Prefer a reversible rollout where possible. Do not apply target sysctls or firewall rules to the build host.
6. After the user's first boot, offer read-only checks of active LSMs, boot trust, module policy, firewall and relevant sysctls. Report observed, failed and unknown separately. Do not claim enforcement based only on a config file.

Avoid blanket lockdowns. Disabling user namespaces or BPF can break sandboxing and sched_ext. Irreversible sysctls such as kernel.modules_disabled require special review and are never enabled by a preset. Do not disable mitigations to improve benchmarks. Security policies and keys must survive updates and recovery.

## References

- [Kernel self-protection](https://docs.kernel.org/security/self-protection.html)
- [Kernel sysctls](https://docs.kernel.org/admin-guide/sysctl/kernel.html)
- [Linux Security Modules](https://docs.kernel.org/admin-guide/LSM/index.html)
- [AppArmor](https://docs.kernel.org/admin-guide/LSM/apparmor.html)
- [Landlock](https://docs.kernel.org/userspace-api/landlock.html)
- [Module signing](https://docs.kernel.org/admin-guide/module-signing.html)
