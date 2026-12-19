# Optimization

Ask which matters most: installed space, idle memory, responsiveness, game latency, throughput, battery, stability, security or portability. Do not optimize a metric the user did not choose at the expense of required functionality.

Measure or estimate component sizes separately: kernel, modules, firmware, userspace, optional apps, build tools, filesystem allocator/snapshot effects. Use staged artifact sizes for actual data when available; label estimates as estimates. Remove optional services/dev packages only after dependency and recovery review. Choose architecture-specific tuning, compression, compiler/LTO, scheduling and power policies only when supported by the pinned components and hardware; avoid unsupported or security-weakening flags. Do not assume newer kernels or aggressive compiler tuning are faster.

Use [kernel selection](kernel.md) and the [optional kernel tuning guide](../docs/kernel-tuning.md) to independently review hardware pruning and CachyOS-inspired performance choices. Prefer upstream features when they meet the goal, but allow verified version-matched patches, CPU targets, scheduler variants, tick/preemption settings, LTO and profile-guided optimization. Leave unselected options at the baseline. A preference such as gaming or minimal is not a blanket authorization for patches, runtime daemons or security changes. Distinguish kernel build-time choices from runtime policies, tuned userspace packages, GPU/game runtimes and network/storage configuration. Explain additional dependencies and likely costs rather than claiming universal wins.

Keep the build usable, recoverable and maintainable. Document each tuning choice, expected effect and trade-off. Boot time, idle memory, input latency, workload throughput and physical performance are only measurable after the user boots the installed OS. No pre-install OS tests and no fabricated benchmarks.

Security hardening is independently selectable. Preserve existing mitigations and review the cost and compatibility of additional controls with [the hardening guide](../docs/security-hardening.md). Never disable security controls as an automatic performance optimization.
