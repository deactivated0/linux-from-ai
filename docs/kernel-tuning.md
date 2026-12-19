# Optional kernel performance tuning

Linux From AI starts from your hardware and workload, not from a distribution-wide kernel configuration. It can build a small, dependency-complete kernel and selectively adopt performance ideas from CachyOS, or use an unmodified upstream kernel. Nothing below is mandatory. All symbols, patch variants and feature dependencies depend on the selected revision and architecture.

## Choose a direction

| Preset | Recommended starting point | Trade-off |
| :--- | :--- | :--- |
| Minimal | Hardware-pruned source, upstream defaults, no extra patches | Fewer optional subsystems and tools |
| Balanced | Supported CPU target, sensible preemption and device I/O | Some portability/build cost |
| Low latency / gaming | Consider BORE or sched_ext, 1000 Hz, preemption, ntsync, ThinLTO | Potential power, size and maintenance cost |
| Throughput | Consider lower tick overhead, tuned I/O and TCP, CPU target | Latency and fairness trade-offs |
| Power-sensitive | Consider tickless idle and lower tick rate, retain power/thermal drivers | Responsiveness trade-offs |
| Custom | Review each option separately | More choices to resolve |

These are suggestions, not automatic configurations or benchmark claims. A requested preset must be expanded into compatible explicit selections before review; list all rejected/deferred choices and reasons.

## Feature menu

| Option | How the agent resolves it | Considerations |
| :--- | :--- | :--- |
| CPU ISA / microarchitecture | Generic, x86-64-v2/v3/v4, znver2/3/4/5, Intel family, or architecture-specific target where the pinned kernel/toolchain supports it | Check target CPU instruction sets, OS-enabled extended state where relevant, all deployment CPUs and portability policy. |
| Fair scheduler | Upstream (EEVDF on applicable releases), BORE or another compatible user-selected patch | BORE modifies fair scheduling; do not assume separate schedulers can be combined. Verify patch and symbol (e.g. SCHED_BORE) with the exact source. |
| sched_ext | CONFIG_SCHED_CLASS_EXT and required BPF, JIT and BTF settings; optional scx_lavd, scx_bpfland or other compatible userspace scheduler | More dependencies and kernel size. One active scheduler; fall back to the fair scheduler when detached or on error. |
| Tick rate | Kernel default or supported HZ choice, e.g. CONFIG_HZ_1000 | Greater tick frequency may increase overhead and power use; no guaranteed latency improvement. |
| Preemption / tickless | Supported default, voluntary, full, dynamic, RT only on request; NO_HZ_IDLE or other supported tickless mode | Validate dependencies and runtime boot settings; do not combine incompatible configs or default to RT. |
| Compiler / LTO | GCC or Clang as supported; off, ThinLTO or full LTO where supported (e.g. CONFIG_LTO_CLANG_THIN) | Check linker, assembler, objtool, architecture and external modules; potential build time/RAM cost. |
| PGO / AutoFDO / Propeller | Kernel-supported instrumentation or sample-profile optimization, e.g. CONFIG_AUTOFDO_CLANG and CONFIG_PROPELLER_CLANG when available | Requires compatible representative profiles and tools. Unprofiled builds are not PGO-optimized. |
| TCP congestion control | Preserve kernel default or enable supported CUBIC/BBR; explicit BBRv3 requires a verified compatible implementation | CONFIG_TCP_CONG_BBR alone does not establish BBRv3. Consider FQ (CONFIG_NET_SCH_FQ), qdisc and network workload. |
| Block I/O | Per-device none, mq-deadline, Kyber (CONFIG_MQ_IOSCHED_KYBER) or BFQ if present | NVMe may perform well with none; no universal fastest scheduler. |
| Windows game synchronization | CONFIG_NTSYNC where available and compatible Wine/Proton | Requires matching userspace and safe /dev/ntsync access; not a blanket game acceleration switch. |
| Virtualization | KVM and appropriate CPU vendor driver, vhost only if requested | Requires host/CPU support; omit if unnecessary. |
| Performance patches | Individual verified BORE, BBRv3, CachyOS base or selected Clear Linux-derived changes when available for the exact revision | Review each diff, prerequisites, upstream equivalents, patch conflicts, maintenance, security and licensing. Never copy a whole patchset merely for speed. |

### CPU targets

CPU specialization must be based on the target, not the machine running the agent. For example, a supported Zen 2 machine may use znver2 or a compatible x86-64-v3 build; do not select znver4 or v4 just because they are newer. Check required AVX2/AVX-512 subsets for userspace ISA levels and CPU/compiler support for kernel-specific tuning. Do not enable arbitrary SIMD use inside kernel code or override kernel compiler safety flags. Use the architecture's supported Kconfig/build mechanism or a reviewed matching CPU-target patch. Use a generic target when required for portability or when feature evidence is incomplete. x86 target flags are not ARM or RISC-V settings.

Optimizing the kernel does not optimize the userspace. If requested, separately select compatible rebuilt packages or source-compiled applications for the verified ISA. A binary built for a newer instruction set may fail on older CPUs.

### Scheduler, storage and networking

A sched_ext-capable kernel does not activate a userspace scheduler automatically. Verify the selected scheduler against the kernel BPF API, libbpf/runtime requirements and architecture. Provide only one active scheduler service for the chosen init system (Dinit, OpenRC, s6, systemd, etc.). Enable hot-switching only when the selected program supports safe detach/attach; preserve the native scheduler fallback. Verify whether BORE and sched_ext coexist in the exact patch variant.

Distinguish compiled-in support from an active tuning policy. Resolve per-device I/O rules for the selected disks; inspect available scheduler names in sysfs after installation before applying the reviewed setting. Apply TCP congestion control and qdisc policy only when supported and approved. TCP tuning cannot be assumed to reduce UDP game latency. Never replace network settings blindly.

### Profile-guided optimization

Acquire a trustworthy, compatible and representative existing profile with provenance, or defer profiling to after installation. When no valid profile exists, build a normal kernel (or explicitly requested profiling-capable baseline); after the user's first real boot, gather approved workload samples, derive profiles using the documented toolchain, and build a new reviewed kernel if requested. Record source/kernel revision, architecture, workload, compiler, profile SHA-256 and method. Do not claim the initial build was profile-optimized without profile data. No pre-install system boot, VM, emulator, chroot smoke test, or test installation.

### Gaming and system tuning are separate

Proton-CachyOS, Steam/Wayland integration, NVIDIA HDR, FSR/DLSS, Vulkan, game overlays, VRAM management, DNS/mirrors and userspace tool rewrites are not compiler flags or universal kernel options. Offer them separately if the user wants them; verify graphics driver, hardware, game, runtime and license support. Avoid automatically adding a desktop, gaming packages or daemons to a minimal/headless system. Keep CPU power/thermal settings, GPU behavior and storage/sysctl rules explicit and workload-specific.

## Resolution contract

- Preserve exact kernel choice, required device support, portability, secure boot, signing, TPM, mitigations and recovery. Never disable security as a performance preset.
- Pin the compatible source and patch revisions (including license, trusted verification and digests) and inspect the actual config. If a choice is unavailable on the desired mainline release, explain the blocker and offer upstream-only, a compatible pinned patched release, or a supported prebuilt kernel. Require the user's choice.
- For prebuilt kernels, inspect rather than modify built-in settings. A custom hardware-pruned image requires a source build.
- Record preferences in optional `kernel.performance` in the [profile schema](../schemas/profile.schema.json); retain `kernel.patches`, `kernel.compiler` and `kernel.tuning` for selected source/implementation details. Store resolved choices and evidence in the lockfile and static review. A preset name alone is insufficient.
- Before deployment, verify normalized .config, dependency closure, patch provenance, toolchain/ABI, module/firmware pairing, early boot support and signing. Do not run the assembled operating system. After the actual first boot, measurements (boot time, idle memory, frame times, throughput, power) are optional and must be labeled by method and workload. Do not promise FPS or size improvements.

## Upstream references

- [CachyOS kernel documentation](https://wiki.cachyos.org/features/kernel/), [kernel recipes](https://github.com/CachyOS/linux-cachyos) and [versioned patches](https://github.com/CachyOS/kernel-patches)
- [Linux scheduler extension documentation](https://docs.kernel.org/scheduler/sched-ext.html) and [scx scheduler implementations](https://github.com/sched-ext/scx)
- [Linux AutoFDO](https://docs.kernel.org/dev-tools/autofdo.html) and [Propeller](https://docs.kernel.org/dev-tools/propeller.html)
- [Linux block scheduler selection](https://docs.kernel.org/block/switching-sched.html)
- [Original inspiration video](https://www.youtube.com/watch?v=0hMot4ZoEOQ) (concepts must be checked against primary sources and the pinned kernel, not accepted as build instructions).

## Hardware suitability assessment

Before recommending a preset, assess each optimization independently using the target CPU architecture, instruction flags, OS extended-state support where relevant, kernel version, toolchain, available RAM/storage, workload and portability needs. Use evidence from the physical target or a clearly identified inventory. Never infer the target from the build host.

Classify each option as **supported**, **conditional**, **unsupported** or **unknown**. Separately assess likely benefit as **likely useful**, **uncertain** or **unlikely useful**, with reasons. A supported feature can still be a poor fit. Older CPUs may lack AVX2 or AVX-512, while features such as scheduling changes can still be available. Avoid blanket conclusions based on CPU age.

For unsupported targets, explain the missing requirement and offer a compatible generic build or a less demanding option. For uncertain benefits, say so and retain the baseline unless the user chooses otherwise. Do not promise speedups or require pre-installation boot tests. Offer optional measurements after installation. Report evidence, dependencies, trade-offs and confidence for every recommendation. The user retains the final choice among compatible options.
