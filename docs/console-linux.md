# Console Linux

Design a controller-first Linux system for a TV, arcade cabinet, handheld or gaming PC. Choose a retro emulator frontend, a modern PC game launcher, or a custom combination. The projects below are references and possible separate installation choices. LFA does not produce their official images or guarantee their components work on another distribution.

## Reference projects

| Project | Style | Use as a reference for |
| :--- | :--- | :--- |
| [Batocera](https://batocera.org/) | Retro | Integrated emulation, controller navigation and a living-room frontend |
| [Recalbox](https://www.recalbox.com/) | Retro | Controller-first retro gaming and appliance-style setup |
| [Lakka](https://www.lakka.tv/) | Retro | A lightweight RetroArch-centered interface |
| [REG Linux](https://reglinux.org/) | Retro | EmulationStation-style retro gaming across supported devices |
| [GroovyArcade](https://github.com/substring/os) | CRT arcade | Arcade emulation and CRT display configuration |
| [SteamOS](https://store.steampowered.com/steamos) | Modern PC | Steam gaming mode on supported hardware |
| [Bazzite](https://bazzite.gg/) | Modern PC | Steam gaming mode and optional desktop workflows |
| [ChimeraOS](https://chimeraos.org/) | Modern PC | Controller-first PC gaming |
| [Nobara Steam-HTPC](https://nobaraproject.org/download.html) | Modern PC | Living-room PC gaming with a Steam-oriented interface |

## Architecture and hardware

Check the current official download page and release notes for the exact image, CPU instruction set, firmware mode and GPU requirements. Do not assume every x86_64 CPU meets a project's x86-64-v3 requirement or that a 32-bit image is maintained. [Lakka's PC page](https://www.lakka.tv/get/linux/generic/) lists a 32-bit PC option, but verify that the current image is actually available and supported before recommending it. If no maintained 32-bit image exists, offer a compatible custom build or explain the limitation. Check current releases for every other project as well.

Steam gaming mode, Vulkan, graphics drivers, suspend and controller support depend on the exact hardware and selected release. Consult the project's hardware requirements, including [Bazzite's compatibility guide](https://docs.bazzite.gg/Gaming/Hardware_compatibility_for_gaming/index.html) and [ChimeraOS download requirements](https://chimeraos.org/download/). For CRTs, identify the monitor's supported scan ranges and video output before proposing modes. Incorrect modes can damage some displays.

## Interview and build plan

1. Ask whether the user wants retro emulation, modern PC games, CRT arcade, a mixed setup or an official distribution. Offer automatic recommendations and accept any other project.
2. Identify CPU architecture and features, GPU and driver, RAM, storage, firmware, display resolution and refresh rate, controllers, audio and network. Ask about game libraries, suspend and desktop access.
3. If the user chooses an official OS, verify its current official installation requirements and explain the supported installation route. If they want a custom LFA build, translate the desired experience into a compatible frontend, compositor, graphics stack, game runtime and init services.
4. Resolve required firmware, graphics drivers, controller input, audio, networking, storage and updates. Add 32-bit userspace only where the chosen games or emulators require it. Consider optional desktop access and recovery.
5. Recommend a direction in plain language, explain trade-offs and record the selection in the build profile. Never bundle proprietary games, BIOS files or firmware without appropriate rights. Obtain approval for consequential installation changes.

A custom build can resemble a reference project's workflow without being that project. Do not claim official compatibility, game performance or successful boot without evidence. Follow the normal LFA non-booting checks and user-controlled first-boot policy.
