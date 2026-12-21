# Interview option descriptions

Use these short descriptions when presenting choices. Show only the options relevant to the user's goals and target. Accept other choices and automatic selection. For each recommendation, give one reason tied to the user's hardware or goals and mention a material drawback when relevant.

## Init and service management

* **systemd**: Integrated init and service manager with dependency handling, logging and session services. Its user record support has drawn privacy and scope concerns around optional birth-date metadata.
* **Dinit**: Lightweight service manager with dependency support and a `dinitctl` control tool. Check logging and desktop session integration separately.
* **OpenRC**: Script-based service management with familiar shell scripts. It is commonly paired with a separate init such as SysVinit.
* **runit**: Small process supervision suite with simple service directories. Dependency coordination may need extra setup.
* **s6**: Modular supervision suite. Add s6-rc when dependency-aware service management is needed.

### systemd and privacy

The [systemd user record specification](https://systemd.io/USER_RECORD/) includes an optional `birthDate` field. The [upstream change](https://github.com/systemd/systemd/pull/40954) and [discussion](https://github.com/systemd/systemd/issues/40974) provide context for the debate.

* **Privacy**: An exact birth date is personal information if collected or stored.
* **Government compliance**: Age-related legal requirements motivated discussion of this field. Applicable rules vary by jurisdiction.
* **Future restrictions**: Other software could use age metadata for access decisions. This is a possible downstream use.
* **Scope**: Critics question the inclusion of personal metadata in a service-management project. Upstream also uses user records for broader account and session management.

The field is optional. Its presence in the schema alone does not require every user to provide a date or establish an age-verification mechanism. Check the selected distribution's account tools and policies before describing their behavior.

## Software management

* **Pacman**: Binary package manager used by Arch and its derivatives. Use a compatible repository and ABI.
* **APT**: Dependency-aware front end for Debian packages. Fits Debian-compatible repositories.
* **DNF**: Manages RPM packages and dependencies on Fedora and related systems.
* **APK**: Compact package manager used by Alpine. Check musl compatibility for binaries.
* **XBPS**: Binary package tools used by Void Linux. Repository and target ABI must match.
* **Zypper**: RPM package manager used by openSUSE and related systems.
* **Portage**: Gentoo's source-oriented package manager, with configurable builds and optional binary packages. Builds can take substantial time.
* **Nix**: Manages isolated software store paths and reproducible environments. Full NixOS system management is a separate choice.
* **Guix**: Declarative package management with transactional profiles. Verify platform and integration support.
* **Tracked native binaries**: Install verified compatible artifacts with a file and dependency manifest. The build must supply updates and rollback.
* **Source builds**: Compile pinned sources for the target. Plan for toolchains, build time and dependency tracking.
* **Hybrid**: Combine compatible acquisition methods. Assign one owner to each installed path and keep package databases consistent.

Package managers need compatible repositories, libraries and installation conventions. Check these before recommending one for an independent root. Never mix distribution repositories without verified compatibility.

## Desktop and compositor choices

* **KDE Plasma**: Integrated desktop with a panel, settings and applications.
* **GNOME**: Integrated desktop centered on its shell and workspaces.
* **Xfce**: Modular desktop with a traditional panel and window workflow.
* **LXQt**: Modular Qt desktop with a traditional layout.
* **labwc**: Wayland stacking compositor with an Openbox-style workflow. Choose a panel and other session components separately.
* **Sway**: Wayland tiling compositor with an i3-style configuration.
* **Hyprland**: Wayland compositor with dynamic tiling and visual effects.

## Security and optimization choices

* **Baseline security**: Preserve existing protections and trusted update practices.
* **Desktop hardening**: Consider encryption, application confinement and a local firewall.
* **Server hardening**: Consider restricted services, inbound rules and audit logging.
* **Custom hardening**: Select controls for the user's threat model and recovery plan.
* **Balanced performance**: Start with supported defaults and workload-appropriate tuning.
* **Low latency**: Consider supported preemption and scheduling options, with possible power costs.
* **Minimal size**: Remove optional components after checking runtime and recovery dependencies.

## Other common choices

| Area | Option | Short description |
| :--- | :--- | :--- |
| Kernel | Upstream stable | Regular fixes and a relatively recent kernel. |
| Kernel | Longterm | Extended maintenance for supported release series. |
| Kernel | Mainline RC | Early access to changes with higher regression risk. |
| Kernel | Custom build | Select drivers and features for the target. Requires maintenance. |
| Kernel | Verified prebuilt | Faster setup with the shipped configuration and matching modules. |
| Userspace | GNU tools | Broad utility compatibility. |
| Userspace | BusyBox | Compact multi-call utilities with a smaller option set. |
| Userspace | Hybrid | Combine utilities after checking command compatibility. |
| libc | glibc | Broad Linux application compatibility. |
| libc | musl | Compact libc used by Alpine and others. Check binary compatibility. |
| Interface | Headless | Remote or service-only operation. |
| Interface | TTY | Local text console. |
| Interface | Desktop environment | Integrated graphical session and applications. |
| Interface | Standalone compositor | Build a Wayland session around chosen components. |
| Filesystem | ext4 | Widely supported journaling filesystem. |
| Filesystem | Btrfs | Subvolumes, checksums and snapshots. Plan backup and recovery. |
| Filesystem | XFS | Scalable filesystem suited to large files and workloads. |
| Boot | GRUB | Flexible bootloader with broad platform support. |
| Boot | Limine | Bootloader supporting several boot protocols. Check target firmware support. |
| Storage security | LUKS | Block encryption with an unlock and recovery plan. |
| Audio | PipeWire | Routes audio and video with a compatible session manager. |
| Audio | ALSA | Linux audio drivers and low-level userspace interface. |

For desktop choices, describe the actual role of the selected desktop, compositor, shell, session manager and audio components. Verify compatibility with the chosen init and target hardware. For security and performance options, explain costs and request separate approval for consequential changes.

## Example interview

For a lightweight desktop, I recommend Dinit if its service and session integration fits your selected desktop.

* **Dinit**: Lightweight service manager with dependency support.
* **systemd**: Integrated service and session tools. Optional birth-date metadata has prompted privacy concerns.
* **OpenRC**: Script-based service management, usually paired with a separate init.
* **runit**: Small process supervisor with simple service directories.
* **s6**: Modular supervision, with s6-rc available for service dependencies.

Choose one, name another option, or let me recommend a compatible setup. Expand the systemd privacy note if the user wants details.

For an independent build with no compatible distribution repository, I recommend tracked native binaries if you want to avoid a package manager. You will need a manifest and an update and rollback process.

* **Tracked native binaries**: Verified artifacts with file ownership and dependency tracking.
* **Source builds**: Compile pinned sources locally. Plan for build time and toolchain maintenance.
* **Package manager**: Choose one with a compatible repository and ABI.
* **Hybrid**: Combine methods with clear ownership of installed files.

Choose one or describe your own update strategy.
