# FW Mem Guard — public documentation

**Have a `.map` file?** [Open it in the map viewer](https://itainover-create.github.io/fw-mem-guard/linker-map-viewer.html) to see what fills Flash and RAM, or compare two builds and see what grew and what pulled it in. It runs in your browser and uploads nothing.

**The link failed?** [Look up the first GNU ld message](https://itainover-create.github.io/fw-mem-guard/arm-gcc-linker-errors.html) to see what each message means and what to fix first.

**It links, but does not run?** [Use the VS Code script checks](https://itainover-create.github.io/fw-mem-guard/linker-script-checker.html) to find mistakes that the linker does not report.

**What does a line cost?** [Choose the lines that you use](https://itainover-create.github.io/fw-mem-guard/flash-ram-cost-calculator.html), with your compiler and processor, and see Flash, RAM, heap and stack.

- [region FLASH overflowed by N bytes: find what grew](https://itainover-create.github.io/fw-mem-guard/region-flash-overflowed.html)
- [The linker says 90%, but the firmware does not fit: check your linker script](https://itainover-create.github.io/fw-mem-guard/flash-overflow-not-reported.html)
- [region RAM overflowed: find what fills it](https://itainover-create.github.io/fw-mem-guard/region-ram-overflowed.html)
- [undefined reference to _exit, _sbrk or _write](https://itainover-create.github.io/fw-mem-guard/undefined-reference-exit-sbrk-write.html)
- [LOAD segment with RWX permissions](https://itainover-create.github.io/fw-mem-guard/load-segment-rwx-permissions.html)
- [What one line of C or C++ costs in Flash, measured](https://itainover-create.github.io/fw-mem-guard/flash-cost-of-one-line.html)

**In VS Code** [Download Linker Map Viewer 1.0.0](downloads/README.md) for local map comparisons and 20 linker script checks.

## C memory experiments

Use a C11 compiler for the first exercise and Python with the supplied ELF files for the other two.

- [Structure padding, alignment and sizeof](https://itainover-create.github.io/fw-mem-guard/c-struct-padding-sizeof.html)
- [Why removing const can consume 8 KiB of SRAM](https://itainover-create.github.io/fw-mem-guard/const-sram-experiment.html)
- [The Flash cost of one decimal place](https://itainover-create.github.io/fw-mem-guard/printf-flash-experiment.html)

## Your firmware links. Would you ship the change?

[**2,056 B** over the CCM limit](https://itainover-create.github.io/fw-mem-guard/stm32-ccm-ram-budget.html) · [**+8 KiB** SRAM with the same size total](https://itainover-create.github.io/fw-mem-guard/stm32-const-ram-gnu-size.html) · [**+13,468 B** Flash for the float change](https://itainover-create.github.io/fw-mem-guard/newlib-nano-printf-float-flash.html)

Try a review with the supplied STM32F407 MAP and ELF pairs. No hardware needed. [Choose a lab](https://itainover-create.github.io/fw-mem-guard/#labs) · [Watch 42 seconds of Lab 03](https://itainover-create.github.io/fw-mem-guard/firmware-memory-demo.html) · [Compare two builds from my project](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#your-builds)

For CI: [see GitHub block a pull request that adds 13,468 bytes and pass the 32-byte fix](https://github.com/itainover-create/fw-mem-guard-pr-demo), then [move a RAM limit by one byte](https://itainover-create.github.io/fw-mem-guard/github-action-memory-budget.html). Both use Action 0.6.1 with CLI 0.6.0.

### Choose a code review — no installation required

[01 · Does the recorder fit?](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#review-01) · [02 · Would you trust this size report?](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#review-02) · [03 · What should the check count?](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#review-03)

- **Trace the bytes:** [Read a GNU ld map](https://itainover-create.github.io/fw-mem-guard/FIRMWARE_MEMORY_BUDGETS.html) or [compare two Arm ELF files](https://itainover-create.github.io/fw-mem-guard/COMPARE_FIRMWARE_BUILDS.html).
- **Use my project:** [Save a baseline](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#one) → [compare two builds](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#two) → [recheck after a change](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#repeat).
- **Use CI:** [Try the two-case starter](https://itainover-create.github.io/fw-mem-guard/CI_SETUP.html#starter) on prelinked firmware. It does not configure a merge rule.
- **Something worked or got in the way?** [Share a result or blocker](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html#feedback) without uploading any project files.

## Verified firmware examples

| Firmware | Exact configuration | Independently checked growth |
|---|---|---|
| MicroPython v1.24.1 | `NUCLEO_F411RE`, STM32F411RE / Arm Cortex-M4; GNU Arm; source `ecfdd5d6f9be971852003c2049600dc7b3e2a838` | Flash +8,240 B; RAM +4,096 B |
| Zephyr v3.7.0 | `qemu_cortex_m3`, Arm Cortex-M3; `gnuarmemb`; source `36940db938a8f4a1e919496793ed439850a221c2` | Flash +0 B; RAM +256 B, attributed to `app/libapp.a(main.c.obj)` |

These are allocated-memory checks on exact paired builds, not hardware execution or blanket certification of all boards, IDEs, Zephyr configurations or nRF Connect SDK. [Evidence and file selection](https://itainover-create.github.io/fw-mem-guard/REAL_FIRMWARE.html#zephyr).


**VS Code extension:** Windows x64; macOS 15+ on Apple Silicon or Intel. **Linux x64:** separate CLI / CI package targeting glibc 2.28+, tested on Rocky Linux 8 and Ubuntu 24.04 with Node.js 22 and 24; no Linux VSIX. The compiled CLI is available from the public v0.6.0 release.

**Your build grew. Know by how much.** Compare firmware Flash/RAM and check your chosen budgets locally in VS Code.

![Installed extension running the bundled demo, with two intentional growth violations](media/results-panel.png)

[Watch the current 42-second Lab 03 walkthrough](https://itainover-create.github.io/fw-mem-guard/firmware-memory-demo.html) with annotated 0.6.0 results. The earlier 0.3.4 illustration remains in the archive below.

This repository contains public documentation, an actual results screenshot and illustrated demo media. The extension implementation is maintained separately.

- [See the 0.6.0 walkthrough and transcript](https://itainover-create.github.io/fw-mem-guard/firmware-memory-demo.html)
- [Install the stable release](https://marketplace.visualstudio.com/items?itemName=fwmemguard.fw-mem-guard) · [Open VSX](https://open-vsx.org/extension/fwmemguard/fw-mem-guard) · [Linux CLI](https://github.com/itainover-create/fw-mem-guard/releases/tag/v0.6.0)
- [English quick start](START_HERE_EN.md)
- [Firmware memory labs](https://github.com/itainover-create/fw-mem-guard-labs): three code-review exercises with ready MAP and ELF files

- [Support](SUPPORT.md) · [Privacy](PRIVACY.md)
- [Archived 0.3.4 illustrated demo](media/fw-mem-guard-demo.mp4) · [Transcript](media/demo-transcript.html)
- [Demo result](media/demo-result.json) · [Result and media provenance](media/demo-evidence.json)

Version 0.6.0 targets Windows x64, macOS Apple Silicon and macOS Intel. New budgets use occupied region extents. See the installed guide and release notes for exact scope. Inside VS Code, run **FW Mem Guard: Open User Guide** for version-matched offline help.

The archived video illustrates 0.3.4 candidate results from the bundled engine and reduced-report exporter; it is not a VS Code screen recording or an installation acceptance test. Its capture timestamp is fixed for repeatable presentation. All firmware data in it is the bundled example, not customer firmware.

Support: `fwmemguard.support@gmail.com`. Public issues are visible to everyone: review diagnostic text and remove sensitive details before posting. Do not attach source, Map/ELF, credentials or customer artifacts.

The Pages workflow stages only the explicit documentation/media allowlist. There are no analytics, embedded third-party players or upload forms. GitHub hosting policies apply.

[Verified MicroPython example and guided setup](REAL_FIRMWARE.html) · [Download the F411 build pair](samples/micropython-f411-v1.24.1.zip). Independent GNU objdump reference output and third-party notices are included.

## First comparison and compatibility

[Follow the single trial path](https://itainover-create.github.io/fw-mem-guard/TRY_IT.html): install inside VS Code, run the demo and verified MicroPython example, compare your builds, save a project, then compare after a real rebuild. Host OS and firmware target requirements are documented separately there.

## GitHub Action

The Action is published in [itainover-create/fw-mem-guard-action](https://github.com/itainover-create/fw-mem-guard-action). Its pinned release verifies the compiled CLI archive before extraction. This documentation/download repository is not an Action; do not use it in a workflow's `uses:` field. See the [CLI JSON contract](CLI_JSON.md).
