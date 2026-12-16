# Linux From AI (LFA)

**Build your own Linux with AI.**

Linux From AI is an advanced prompt skill for designing and building a personalized Linux system. It is a configurable framework, not a fixed Linux distribution. The AI interviews you about your preferences, discovers the intended hardware and guides the build and installation.

## Decide what your Linux should be

| Category | Examples of choices |
|---|---|
| Hardware | Exact-device drivers, broader compatibility, architecture and CPU optimization |
| Kernel | Custom source build, upstream stable/LTS/mainline, tinyconfig, existing config, or a verified available kernel from an external project |
| Interface | Headless, CLI/TTY, full desktop, Wayland compositor, X11 window manager, custom gaming or graphical shell |
| Init | systemd, Dinit, OpenRC, runit, s6, or another compatible init |
| Userspace | GNU, BusyBox, hybrid; glibc or musl |
| Software | Native binaries without a conventional package manager, source builds, or compatible package management |
| Storage and boot | User-selected filesystem, compression, encryption, bootloader, persistent or removable installation |
| Desktop and gaming | Graphics and audio stack, session management, Wayland/X11, UI toolkits, needed applications |
| Optimization | Minimum size, gaming, low latency, security, portability, or balanced operation |

Choices are not hardcoded. Exact drivers, firmware and dependency requirements are resolved from the selected hardware and kernel.

## Use the skill

Clone this repository in your build environment or provide [SKILL.md](SKILL.md) to your AI coding agent. Start with:

> Use the Linux From AI skill. Interview me about what Linux system I want, including the kernel, init, interface and environment. Analyze my actual hardware, propose the best components with alternatives, and prepare a personalized reproducible build profile. No VM or pre-installation system boot testing. Ask before touching my physical disks or existing boot configuration.

You can ask for a profile only, direct build, a custom kernel, installation on an approved target, or ongoing system maintenance. An example bootstrapping setup is [my-linux-setup](https://github.com/deactivated0/my-linux-setup), a separate personal profile, not a universal default.

## Installation approach

LFA intentionally does not require a pre-installation VM, emulator or test system. It guides the agent to inspect configuration and artifact integrity without booting an assembled operating system. Physical installation requires an explicitly approved target and a recovery plan. Skipping pre-installation boot validation increases the risk of an unbootable installation.

## Status

This repository contains a reusable **agent skill**, not a completed installer, distribution image, or claim of hardware support. Your agent must have the appropriate build tools, trusted source access, sufficient storage and actual hardware information to produce a system. No OS is installed by reading or cloning this repository.

Independent project; not affiliated with the official Linux From Scratch project. Linux is a registered trademark of Linus Torvalds.
