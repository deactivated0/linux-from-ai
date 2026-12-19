# Kernel selection and configuration

Offer upstream stable, longterm, mainline release candidates (RC), a development branch, user patches, or a verified external/prebuilt kernel such as CachyOS if available for the selected platform. Ask what "latest" means; resolve the exact release at build time from trusted sources. Explain RC/development stability expectations. Never silently substitute another kernel or downgrade to obtain a patch.

## Hardware-minimal source kernel

Start with the actual target hardware report and user-selected workload. Support tinyconfig, defconfig, supplied .config or a pruned configuration. Tinyconfig alone is not bootable. Resolve the required drivers and their complete transitive Kconfig, Kbuild and firmware dependencies using [drivers](drivers.md) and [firmware](firmware.md). Do not copy a distribution's entire config or use localmodconfig as the only evidence.

Retain boot-critical storage and root filesystem, initramfs if required, ELF execution, proc/sysfs/devtmpfs, TTY/display and keyboard, required networking, hotplug, thermal/power, requested security, recovery, CPU/platform support and selected userspace features. Include only needed device drivers plus explicitly agreed fallback/portability coverage. Do not mistake currently unloaded drivers for unnecessary ones. Select built-ins versus modules deliberately; early boot support must be built in or present in the matching initramfs.

## Optional performance interview

Driver minimization and performance tuning are independent. A tiny hardware-tailored kernel can still use selected performance features. Offer the following presets as recommendations, never as authorization to add dependencies or patches:

- Minimal: upstream scheduling, no extra performance patches or profiling; prioritize size and required functionality.
- Balanced: choose supported CPU tuning, preemption and I/O policy for everyday use.
- Low latency/gaming: consider a higher tick rate, supported preemption, BORE or sched_ext, ntsync and ThinLTO where useful.
- Throughput/server: consider workload-appropriate I/O/congestion control, CPU tuning and lower tick overhead.
- Power-sensitive/embedded: consider tickless idle, low overhead, device-specific power management and a smaller dependency set.
- Custom: any compatible combination, including none.

Use [the tuning guide](../docs/kernel-tuning.md) for actionable choices and dependency/trade-off checks. Show a compact menu covering CPU/ISA, fair scheduler, sched_ext, tick rate, preemption, compiler/LTO, profile-guided optimization, network congestion control, per-device I/O scheduler, optional patches and workload subsystems. Allow selection individually or via a preset, with exact values reviewed by the user. Omitted choices are not permission; leave existing defaults unchanged, or mark pending when a choice matters. Keep optional services and userspace packages opt-in.

## Build and resolution procedure

1. Pin the exact base release/tag/commit, architecture, toolchain and verified patch revisions. Inspect the matching upstream Kconfig and documentation; for CachyOS-inspired changes consult the exact compatible [CachyOS packaging recipe](https://github.com/CachyOS/linux-cachyos) and [patch collection](https://github.com/CachyOS/kernel-patches). Never apply patches from an unrelated kernel series, duplicate patches already present, or fetch a moving head at build time.
2. Resolve the hardware and workload baseline; review selected tuning separately. Explain added kernel size, RAM, build time, runtime services, compatibility and security implications. A stock kernel or patchset may not support every combination.
3. Review patch order, scope, license and trust; check clean application, symbol availability and dependency closure. Do not conflate a successful patch application with compatibility. Reject conflicts, missing dependencies and unsupported combinations; ask for a supported alternative, not a silent fallback.
4. Generate the .config, apply reviewed changes with the pinned tree's supported config tooling, normalize with olddefconfig (or appropriate Kconfig target), then inspect final symbols and diff against the baseline. Never treat a requested symbol as enabled merely because it appeared in a fragment. Recheck required drivers, root filesystem, init, firmware, architecture and security.
5. Record selected versus actually resolved options, final .config hash, actual build flags, patch order and SHA-256 hashes, compiler/linker, profile provenance where applicable, kernel/module artifacts, and dependencies. Build only on request, using kernel-supported compiler/architecture settings. Do not blindly inject application CFLAGS, -march=native, unsafe math flags or disable mitigations to obtain performance.
6. Check configuration and static artifact metadata without booting or running the assembled OS. Maintain a recovery kernel or recovery path as agreed. Apply runtime settings only to the approved target using its chosen init/device manager; validate availability after the user-controlled first boot, recording actual observations separately.

## Optional hardening

Use the [security hardening guide](../docs/security-hardening.md) to select compatible kernel self-protection, signing, lockdown and LSM settings. Check actual Kconfig and boot policy for the pinned revision. Preserve required drivers and mitigations. Prebuilt kernels can only provide their shipped capabilities. Review security and performance choices together, particularly BPF, user namespaces and external modules.

## Prebuilt kernels

Verify official package/artifact origin, exact architecture, ABI, config, module release, required firmware, initramfs, filesystem/storage support, signing and external module prerequisites. Extract only what is compatible; do not assume a distribution-specific package works independently. An existing binary kernel is not hardware-pruned by excluding module files. Preserve version-matched modules and do not edit signed images. Build-time options cannot be changed on a prebuilt image; inspect shipped features and offer only supported runtime settings, a matching variant or an explicitly approved source build. If a requirement cannot be fulfilled, ask the user to choose an alternative.

Use [compatibility](compatibility.md), [optimization](optimization.md) and [reproducibility](reproducibility.md). No pre-installation boot testing, fabricated performance measurements or mandatory third-party patchset.

## Assess hardware suitability

Before offering performance presets, follow the [hardware suitability assessment](../docs/kernel-tuning.md#hardware-suitability-assessment). Classify support and expected benefit separately for each option using target evidence. Explain unsupported features and offer compatible alternatives. Old hardware can still benefit from some scheduler or kernel improvements. Keep the baseline when evidence is missing and ask the user only for information needed to resolve important choices.

During the interview, explicitly offer a custom source build, an upstream release or a verified prebuilt kernel. Ask about the desired version, patches and configuration when relevant. Explain your recommended choice based on the target hardware and workload.
