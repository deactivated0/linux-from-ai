<p align="center">
  <img src="assets/social-preview.jpg" alt="Linux From AI — Build your own Linux with AI" width="100%">
</p>

<h1 align="center">Linux From AI (LFA)</h1>

<p align="center"><strong>Your hardware. Your choices. Your Linux.</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-25c2a0?style=flat-square"></a>
  <a href="SKILL.md"><img alt="AI agent skill" src="https://img.shields.io/badge/AI-Agent%20Skill-cd182c?style=flat-square"></a>
  <img alt="Hardware-aware" src="https://img.shields.io/badge/Hardware-Aware-f5a623?style=flat-square">
  <img alt="No fixed distribution" src="https://img.shields.io/badge/Linux-Fully%20Customizable-111827?style=flat-square">
</p>

<p align="center"><a href="#quick-start">Get started</a> · <a href="#what-can-i-build">What can I build?</a> · <a href="SKILL.md">Read the skill</a> · <a href="https://github.com/deactivated0/linux-core-zero">Boot with Linux Core Zero</a> · <a href="#fastfetch-mascot">Fastfetch mascot</a></p>

## What if your Linux distribution were built around you?

Most distributions start with a predefined kernel, userspace, package manager and a set of defaults. **Linux From AI starts with your requirements.**

LFA is an open, hardware-aware agent skill that guides an AI coding agent through designing, building, installing and maintaining a personalized Linux operating system. Instead of downloading a predefined ISO or blindly running a generic installer, you choose how your system should work. The agent analyzes your target hardware, explains the trade-offs, resolves dependencies and creates a reproducible build profile.

- **Start from your goals:** a tiny console system, a desktop, a gaming rig, a server or a completely custom environment.
- **Control every layer:** kernel, init, libc, drivers, bootloader, filesystem, interface and software model.
- **Build for your hardware:** retain the necessary boot-critical drivers, firmware and dependencies instead of blindly copying a generic configuration.
- **Keep ownership:** ask the agent to explain its choices and approve consequential changes.

> This is an AI agent skill, not a downloadable distribution or a guaranteed working automated installer. Its capabilities depend on the agent, target hardware, toolchain and available sources.

## Start from bare metal with Linux Core Zero

[**Linux Core Zero (LCZ)**](https://github.com/deactivated0/linux-core-zero) is the companion project and an optional way to get started without an existing Linux installation. It provides a minimal bootable x86_64 UEFI environment with a TTY, networking, on-demand AI coding agents and the bundled LFA skill.

| Project | Role |
| :--- | :--- |
| [Linux Core Zero](https://github.com/deactivated0/linux-core-zero) | Boot a minimal live environment and launch the AI agent of your choice. |
| [Linux From AI](https://github.com/deactivated0/linux-from-ai) | Guide the agent through hardware discovery, system design, building and approved installation of your own Linux system. |

1. Download the full or netboot ISO from [Linux Core Zero releases](https://github.com/deactivated0/linux-core-zero/releases) and boot it on supported hardware.
2. Connect to the network, then run `ai` to select and install your preferred agent.
3. Launch the agent and request **Execute LFA**. LCZ provides the bundled skill and can resolve the latest official LFA snapshot with `lfa --resolve`.
4. Choose the system you want and review the agent's build and installation plan.

LCZ runs in RAM and does not automatically install or modify disks. It is experimental; boot and agent compatibility are not guaranteed. LFA can also be used independently in an existing Linux build environment.

## Quick start

### 1. Get the skill

Clone the project in a Linux build environment with your preferred AI coding agent installed:

```bash
git clone https://github.com/deactivated0/linux-from-ai.git
cd linux-from-ai
```

Alternatively, install the complete skill using the [agent setup guide](docs/agent-setup.md) for **Codex, Claude Code, OpenCode or another agent**. Keep the linked modules and schemas together; copying only SKILL.md is not sufficient.

### 2. Start a conversation

Copy this into your agent:

```text
Use the Linux From AI skill in SKILL.md.

Interview me about the system I want. Analyze my target hardware,
recommend compatible components, and let me choose the kernel,
init, userspace, package manager, filesystem, bootloader, interface
and optimization priorities.

Create a reproducible build profile and explain all trade-offs.
Do not boot or test an assembled system before installation.
Do not modify disks or existing boot settings without my approval.
```

The agent should interview you before making assumptions. You can request a plan only, a custom kernel, a staged build, an approved installation or assistance maintaining an existing LFA system.

### 3. Review your build profile

Expect a list of selected components, hardware evidence, required drivers and firmware, dependency versions, verified sources, build artifacts, installation plan and recovery options. Approve the decisions you want before execution.

## How it works

```mermaid
flowchart TD
    A["Your goals and preferences"] --> B["Read-only hardware audit"]
    B --> C["Select kernel, init, interface and software"]
    C --> D["Review compatible build profile"]
    D --> E{"What do you want?"}
    E -->|Plan only| F["Reproducible configuration"]
    E -->|Build| G["Stage verified sources and artifacts"]
    G --> H["Non-booting integrity checks"]
    H --> I{"Approve exact installation target?"}
    I -->|No| F
    I -->|Yes| J["Install with recovery plan"]
    J --> K["User-controlled first boot and maintenance"]
```

The workflow deliberately separates design, build and installation. A cloned repository does not change your operating system.

## Every component is your choice

| Layer | Possible choices |
| :--- | :--- |
| **Hardware scope** | Exact physical machine, hardware class, portable build, sanitized hardware inventory |
| **Architecture** | x86_64, ARM64 or another supported target |
| **Kernel** | Custom upstream source build, stable, LTS, mainline RC, verified prebuilt CachyOS or other compatible external kernel |
| **Kernel configuration** | tinyconfig, defconfig, existing .config, hardware-pruned configuration, user patches |
| **Optional kernel performance** | CPU-specific targets, EEVDF/BORE, sched_ext, tick/preemption, LTO/AutoFDO, BBR, device I/O policies and gaming/virtualization features |
| **Init system** | Dinit, systemd, OpenRC, runit, s6 or another compatible init |
| **Userspace** | BusyBox, GNU, hybrid; musl or glibc |
| **Software distribution** | Tracked native binaries, source builds, compatible package management, hybrid |
| **Interface** | Headless, console/TTY, Wayland, X11, custom graphical shell |
| **Desktop** | KDE Plasma, GNOME, Xfce, LXQt, labwc, Sway, Hyprland, custom compositor or shell |
| **Graphics and audio** | GPU-specific drivers, Mesa/vendor userspace, Vulkan/OpenGL, ALSA, PipeWire |
| **Filesystem** | Btrfs, ext4, XFS or another supported filesystem; compression and encryption |
| **Boot** | Limine, GRUB or another compatible bootloader; UEFI or BIOS as appropriate |
| **Security** | Secure Boot, TPM, disk encryption, backups, signing, rollback and optional hardening profiles |
| **Optimization** | Minimal installed size, low latency, gaming, stability, battery life, hardening or portability |

These are possibilities, not mandatory dependencies or claims that every combination works. Compatibility is resolved for each individual build.

### Hardware-aware, not hardware-guessing

The skill directs the agent to collect read-only hardware evidence, identify the target CPU architecture, PCI/USB devices, storage, GPU, network, audio, input and platform features, then map them to the selected kernel. It resolves driver dependencies and firmware rather than treating the currently loaded module list as complete.

A tailored source kernel can omit unnecessary drivers when selected compatibility policy permits. Prebuilt kernels retain their original configuration and must be assessed for ABI, module, firmware and boot compatibility.

### Build only the kernel you need. Tune it your way.

Start with the drivers your hardware actually requires. Keep the boot, storage, input, recovery and security dependency closure, then choose optional performance features inspired by CachyOS.

| Choose your direction | Example options |
| :--- | :--- |
| Minimal | Hardware-pruned upstream kernel, no extra performance patches |
| Balanced | Compatible CPU target, preemption and sensible I/O |
| Gaming / low latency | BORE or sched_ext, 1000 Hz, ntsync, Clang ThinLTO |
| Throughput | CPU tuning, workload-specific I/O and TCP congestion control |
| Power-sensitive | Tickless idle, lower tick overhead and hardware power features |
| Custom | Select individual features, verified patches or none |

The agent first checks whether your hardware supports each option and whether it is likely to help your workload. It explains limitations on older CPUs and recommends compatible alternatives. These are suggestions, not mandatory defaults or guaranteed speedups. LFA checks the exact CPU, selected kernel version, configuration, toolchain and patch compatibility. It can offer profile-guided optimizations when valid profiles exist and defer profiling until after installation otherwise. Gaming applications and userspace ISA optimizations remain separate choices.

[Explore the optional kernel tuning guide](docs/kernel-tuning.md).

The agent must never assume a cloud runner or VM is your physical PC. If the target machine is unavailable, supply a sanitized inventory from it.

## Optional security hardening

Choose a baseline, desktop, server, high assurance or custom policy. LFA can guide you through kernel self-protection, signed boot and modules, AppArmor or SELinux, Landlock, sysctls, firewall rules, encryption and service isolation.

The agent reviews your workload, hardware, recovery path and compatibility before proposing changes. Existing protections are preserved. Enforcement and boot trust require the appropriate kernel, userspace policies and approved configuration. See the [hardening guide](docs/security-hardening.md).

## Automatic system setup

LFA can choose the hostname, username, locale, keyboard, timezone, filesystem, encryption recommendation, bootloader, swap and login settings from your hardware and preferences. The agent presents one summary for review and accepts overrides. Passwords are entered privately in a trusted terminal. Disk and security changes still require approval.

## Conversational recommendations

The agent explains choices in plain language throughout the workflow. For example, “For your setup, I’d recommend Btrfs because you want snapshots and rollback.” It bases suggestions on your hardware and goals, selects routine defaults and presents a reviewable summary. You can override recommendations at any point. The interview gives each displayed option a short description and explains significant trade-offs. See the [interview option guide](docs/interview-options.md) for init systems, package managers and other choices.

## What can I build?

Start with one of the editable [starter profiles](profiles/), or describe your own system. These are draft choices, not prebuilt distributions, verified compatibility or installation permission.

| Profile | Example request |
| :--- | :--- |
| [**Minimal Linux**](profiles/minimal.json) | Build a persistent x86_64 system using a small custom kernel, Dinit, BusyBox, Btrfs and a CLI, with tracked native binaries instead of a package manager. |
| [**Gaming Linux**](profiles/gaming.json) | Use a verified performance-oriented kernel, appropriate GPU drivers, Vulkan, a Wayland interface and the required gaming runtime. Keep Secure Boot intact. |
| [**Custom desktop**](profiles/desktop.json) | Design a Wayland environment with my preferred compositor, shell, terminal, GUI toolkit and applications. |
| [**Console Linux**](docs/console-linux.md) | Choose retro emulation, Steam-style PC gaming, CRT arcade or a custom controller-first system. |
| **IoT device** | Build a small networked device with selected sensors, secure connectivity, a watchdog and a recoverable update mechanism. |
| **Specific device** | Target my exact handheld, single-board computer, kiosk, router or appliance using its board-specific boot chain, drivers and interface. |
| **Developer workstation** | Choose a stable kernel, a compatible libc/toolchain, a development environment and an update strategy. |
| [**Headless server**](profiles/server.json) | Configure a workload-specific kernel, minimal services, secure networking and an auditable update/recovery process. |
| [**Embedded appliance**](profiles/embedded.json) | Begin with board-specific kernel and boot requirements, small userspace and only the required devices. |
| **Kernel-only build** | Build a kernel for my existing Linux system with my chosen configuration, hardware support and verified sources. |

### Console Linux options

Explore [Batocera, Recalbox, Lakka, REG Linux, GroovyArcade, SteamOS, Bazzite, ChimeraOS and Nobara Steam-HTPC](docs/console-linux.md). LFA can plan a custom experience inspired by these projects or help assess an official OS separately. Check each project's current CPU, GPU and image requirements, especially for 32-bit PCs. Start with the [console draft profile](profiles/console.json).

## The skill, organized by responsibility

| Capability | Modules |
| :--- | :--- |
| Hardware intelligence | [Hardware discovery](skills/hardware.md), [driver resolution](skills/drivers.md), [firmware](skills/firmware.md) |
| Build your stack | [Kernel](skills/kernel.md), [userspace](skills/userspace.md), [desktop](skills/desktop.md) |
| Make compatible choices | [Compatibility rules](skills/compatibility.md), [optimization](skills/optimization.md) |
| Reproduce and resume | [Reproducibility](skills/reproducibility.md), [checkpoints](skills/checkpoints.md) |
| Install and maintain | [Installation](skills/installation.md), [maintenance](skills/maintenance.md), [recovery](skills/recovery.md) |

An agent starts with [SKILL.md](SKILL.md) and reads relevant modules as it works. It records the build profile, hardware report, immutable source lock and resumable checkpoint using [four versioned JSON schemas](schemas/). [Draft example artifacts](examples/) demonstrate their structure without invented versions, hardware or hashes.

The [workflow guide](docs/workflow.md) explains the phases, static integrity gates and handoff. This is a structured agent workflow, not an automatically executing driver detector or installation engine.

## What makes LFA different?

| Traditional approach | Linux From AI approach |
| :--- | :--- |
| Choose a distribution image | Describe the system you want |
| Adapt to its default stack | Select compatible components yourself |
| Use a generic hardware configuration | Identify the actual target and resolve its drivers |
| Follow static installation instructions | Get an interactive configuration interview and build plan |
| Use the distribution's package ecosystem | Choose a compatible package manager, source builds or tracked native binaries |
| Maintain the distribution's defaults | Maintain an explicit, individualized version and file manifest |

Linux From Scratch (LFS) is a separate project centered on learning to construct a system through its documented source-build process. LFA is an independent AI-guided workflow that allows both source builds and compatible verified binaries. It is not an official LFS edition or replacement.

## Installation and safety

LFA follows a direct deployment approach: **no pre-installation VM, emulator or assembled-system boot tests.** It does not require an ISO.

Before any installation, the agent checks staged artifacts without booting the assembled OS and must:

- Verify sources, hashes, signatures, architecture and dependency closure.
- Identify the intended physical target, existing partitions and mounts.
- Obtain explicit approval before partitioning, formatting, changing EFI entries, overwriting data or modifying security settings.
- Preserve an approved recovery path and backups; snapshots alone are not backups.

> [!IMPORTANT]
> Skipping pre-installation boot testing increases the risk of an unbootable system. Non-booting checks cannot prove physical compatibility, performance or first-boot success. Never assume an AI-generated build has been installed or verified until it actually has.

## Updates without a package manager?

Yes, if that is what you choose. The agent can source verified, compatible native binaries or build from source. Without a conventional package manager, it must still track installed files, exact versions, integrity hashes, dependency ownership, ABI requirements and rollback procedures.

A compatible agent may help maintain the system, but LFA does not require an AI service running in the background or unrestricted root access. Updates should be staged, reviewed and reversible.

## Fastfetch mascot

<p align="center">
  <img src="assets/mascot.png" alt="Dark illustrated Tux mascot with crimson spiral eyes and minimal circuitry" width="180">
  <img src="assets/fastfetch/preview.png" alt="The matching colored Fastfetch ASCII art" width="320">
</p>

The LFA Tux mascot has a detailed, hand-refined **54-column × 32-line ASCII logo** with crimson spiral eyes, graphite feathers, cream shading and golden feet. The preview above is rendered from the actual color-tagged text, not a fabricated system-information screenshot.

<details>
<summary>View the plain ASCII artwork</summary>

```text
                       ..:**###**:..
                    .-#8%#8MMMMM##8#-.
                  .'##8%MWW@@@@@@@@MM#8##'.
                 /###8%M@@@@@@@@@@@@@M####\
                /###8%M@@@@@@@@@@@M.-+#####\
                |###8%M@@@@@@@@@@Mo-'M#####|
                |###8M@@@@@MMMM@@@@@M.-+####|
                |##\____%@@@@@@%____/#####|
                |##(((@)))#8##(((@)))####|
                |###\___/M@@@@M\___/######|
                \####M.-===^===-.########/
                 \###/====/ \====\######|
                 |###\====\_/====/######|
                /####'---------.'#####|#|
               /####M\__;;;;;__/M#####|#\
              /####M/::;;;;;;:::\M####'+-###\
            ./####M/:::,,....,,:::\M######|##\
           /####8M/::,,.......,,::::\M#####o####\
          /#####8M/::,...........,,:::;\M########\
         /#####88M|::,............,,:::;|M########\
        /######88M|::,.............,,:::;|MM########\
       /#######8MM|::,.............,,:::;;|MM########\
       |#######8MM\:::,,...........,,:::;;/MM########|
       |########8MM\:::,..........,,:::;;/MMM#######|
     .-''''-.##M8MM\:::,........,,:::;;/MMMM##.-''''-.
    /==++====+\%%#\\:::,,.....,,:::;;//%%/+====++==\
   /===+==***o\%%#\\:::,,...,,:::;;//%%/o***==+===\
  (==++***oo@@)@@\\;;;;,..,:::;;;//@@(@@oo***++==)
   \==+***oo@@/%%#\;;;;::;;:;;;;/#%%\@@oo***+==/
    \++**oo@@/%%@@###MM\_____/MM###@@%%\@@oo**++/
     '---#@@@@#-'#####################'-#@@@@#---'
             '----'                     '----'
```

</details>

With [Fastfetch](https://github.com/fastfetch-cli/fastfetch) installed, run from the cloned repository to display the nine-color logo:

```bash
fastfetch --logo-type file --logo ./assets/fastfetch/logo-color.txt \
  --logo-color-1 '38;2;99;105;113' \
  --logo-color-2 '38;2;143;150;158' \
  --logo-color-3 '38;2;195;199;201' \
  --logo-color-4 '38;2;233;226;213' \
  --logo-color-5 '38;2;180;170;155' \
  --logo-color-6 '38;2;250;194;64' \
  --logo-color-7 '38;2;183;126;30' \
  --logo-color-8 '38;2;246;55;72' \
  --logo-color-9 '38;2;160;31;51'
```

For monochrome terminals:

```bash
fastfetch --logo-type file-raw --logo ./assets/fastfetch/logo.txt
```

The logo is optional and changes only the artwork, not your operating system identity. The actual information shown by Fastfetch comes from your machine. Appearance varies slightly by terminal font and color support.

[Plain ASCII logo](assets/fastfetch/logo.txt) · [Color logo](assets/fastfetch/logo-color.txt) · [Mascot artwork](assets/mascot.png) · [Social preview](assets/social-preview.jpg)

## Repository layout

```text
linux-from-ai/
├── SKILL.md              Main workflow and agent entry point
├── skills/               13 focused reference modules
├── profiles/             Five editable starter profiles
├── schemas/              Four JSON Schema contracts
├── examples/             Draft hardware, lock and checkpoint files
├── docs/                 Agent setup and workflow
├── assets/               Tux mascot, banner, Fastfetch ASCII
├── .github/              Issue forms and pull request template
├── CONTRIBUTING.md       Contribution and static validation guide
├── ROADMAP.md            Available features and future opportunities
├── README.md
└── LICENSE
```

## Frequently asked questions

**Do I need an ISO?** No. Direct installation is supported by the workflow when the target is explicitly approved. You may still ask for an image if needed.

**Can I use a specific kernel or init system?** Yes. Specify your preferred kernel version, project, config or init system. The agent should verify availability and compatibility instead of silently substituting.

**Does LFA install only my hardware's drivers?** A custom source build can be tailored to your hardware and selected portability requirements. Boot-critical support and transitive dependencies must remain. A prebuilt kernel cannot be treated as a freshly pruned kernel.

**Do I need a particular AI provider?** No provider is mandatory. Use an agent that can read the skill and access the required tools. Agent capabilities and installation methods vary.

**How many megabytes will my finished system use?** There is no fixed size. Disk usage and RAM depend on your chosen kernel, drivers, firmware, userspace and applications. The agent should report estimates separately from measured results.

**Is it a finished distribution?** No. This repository is a reusable specification for AI-guided Linux creation. It includes no built OS, benchmark results or guaranteed hardware support.

## Contributing

Have a better configuration interview, hardware-detection approach, reproducible build strategy or clearer documentation? Open an [issue](https://github.com/deactivated0/linux-from-ai/issues) or submit a [pull request](https://github.com/deactivated0/linux-from-ai/pulls). Read the [contribution guide](CONTRIBUTING.md), use the relevant issue template, and check the [roadmap](ROADMAP.md). Explain the problem, the proposed change, known limitations and any evidence that supports it.

## License and credits

The project-authored skill, documentation and ASCII logo are available under the [MIT License](LICENSE). Linux, external software and third-party components retain their own licenses.

Tux was originally created by Larry Ewing (lewing@isc.tamu.edu) using GIMP. LFA's mascot and banner are AI-generated visual tributes to Tux. Linux is a registered trademark of Linus Torvalds. LFA is independent and is not affiliated with the official Linux From Scratch project.

<p align="center"><strong>Build the Linux you want, not the Linux somebody else chose for you.</strong></p>

## Account setup choices

LFA offers your own password, passwordless local login, passwordless sudo, both passwordless, a locally generated password or automatic setup. Login and privilege policies can be combined independently. Passwordless sudo requires explicit approval. See [the account menu](skills/installation.md#account-and-privilege-menu).
