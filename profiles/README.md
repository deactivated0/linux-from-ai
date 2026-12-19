# Starter profiles

All six JSON profiles are **draft plans**. They demonstrate configurable choices with no fixed distro defaults, exact versions, detected devices, or installation authorizations. Copy a profile into a private build workspace and have the agent complete it with you. Replace any illustrative choice with your preferred compatible component.

| Profile | Illustrative direction |
| :--- | :--- |
| [Minimal](minimal.json) | Tinyconfig-based kernel, Dinit, BusyBox, Btrfs, tracked native software |
| [Gaming](gaming.json) | Candidate external performance kernel, Wayland, compatible 32-bit runtime |
| [Console](console.json) | Controller-first retro, modern PC gaming or custom console plan, with hardware and frontend choices pending |
| [Desktop](desktop.json) | Source kernel, OpenRC, GNU userspace and user-selected Wayland environment |
| [Server](server.json) | Longterm kernel, s6, GNU tools, headless services |
| [Embedded](embedded.json) | ARM64 candidate, board-aware kernel, BusyBox init and minimal userspace |

For a package manager choice, replace the illustrative manager text with the exact selected compatible stack. For embedded hardware, confirm target architecture and board boot chain before resolving anything. The [profile schema](../schemas/profile.schema.json) supports custom component names; validation checks structure, not compatibility. See the [workflow](../docs/workflow.md).

## Optional kernel performance preferences

The optional `kernel.performance` object records requested tuning knobs separately from driver minimization. Existing profiles without it remain valid. A draft preset is a recommendation only; resolve compatible selections and obtain user approval before changing the build. Omitted options leave the baseline unchanged unless a necessary decision remains pending. For example:

```json
"performance": {
  "preset": "custom",
  "cpu_target": "znver2",
  "fair_scheduler": "upstream",
  "sched_ext": true,
  "sched_ext_scheduler": "scx_lavd",
  "tick_hz": 1000,
  "lto": "thin",
  "ntsync": true
}
```

This fragment is an illustrative request, not a compatible configuration or build approval. Use it only on suitable target hardware and source after reviewing dependencies. See [kernel tuning](../docs/kernel-tuning.md).

## Optional hardening preferences

Add a `security.hardening` object to request a policy. Omitted settings preserve the existing baseline or remain undecided. For example, a draft request could be

```json
{
  "preset": "custom",
  "threat_model": "Desktop with untrusted applications",
  "kernel_self_protection": "recommended",
  "boot_trust": "preserve",
  "lsm": "apparmor",
  "firewall": "inbound-allowlist",
  "service_sandboxing": true
}
```

This is a preference example and requires compatibility and policy review. See [optional hardening](../docs/security-hardening.md).

## Additional build directions

* **Console Linux:** Use the [console draft](console.json) and [reference guide](../docs/console-linux.md) for retro, modern PC gaming, CRT arcade or a custom direction. Resolve game and emulator licenses separately.
* **IoT device:** A small headless or local-control system with board-specific networking, sensors, watchdog, authentication and recoverable updates.
* **Specific device:** A handheld, router, kiosk, single-board computer or other appliance. Request the exact model and revision, boot chain and hardware inventory before selecting drivers and firmware.

These are interview directions that can be expressed in a draft profile. Existing JSON examples remain starting points.
