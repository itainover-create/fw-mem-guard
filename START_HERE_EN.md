> This guide applies to 0.6.0. Earlier releases retain their packaged terms and accounting semantics.

Mac installation: first check **Code > About** for VS Code **1.85 or later**.
Uninstall any earlier FW Mem Guard version before **Install from VSIX**, choose
the matching architecture, and trust the folder (Restricted Mode disables the
extension). If blocked, provide the exact message and **About > Copy** text.

0.6.0 budgets use occupied linker-region extent including leading/inter-section
gaps. Existing inputs can change from PASS to FAIL after this accounting
correction. Sized ELF symbols use explicit inference or object fallback; legacy
section totals remain available separately. See the matching HTML guide.

# FW Mem Guard 0.6.0 — Quick start

Stable release. Processing stays local; there is no automatic firmware upload or product telemetry. The engine is proprietary.

## Choose the supported host

- VS Code: Windows x64; macOS 15+ Apple Silicon or Intel.
- WSL: use the Windows extension on the local UI host and the guided saved-project workflow.
- Linux x64: separate compiled CLI/CI package, glibc 2.28+ and documented dependencies; Node.js 22 or 24. There is no Linux VSIX.
- Remote-SSH, Dev Containers and browser execution are not supported.

## First useful result

1. Install fwmemguard.fw-mem-guard and select the release channel. Trust only a workspace you control.
2. Run **FW Mem Guard: Run Demo**. Its BUDGET_EXCEEDED result is intentional.
3. Try the [verified MicroPython or Zephyr pair](REAL_FIRMWARE.html). No board is required to compare supplied artifacts.
4. Run **Set Up / Update Project**. Select baseline MAP + matching ELF, then current MAP + matching ELF from two completed builds.
5. Explicitly select compatible non-overlapping Flash/RAM banks. Set aggregate total/growth limits and per-bank limits for multi-bank projects.
6. Choose **Validate and Save**. Review the results panel, section growth, effective limits and conservative object/archive contributions.
7. After another completed build, use **Compare Builds** or **Repeat Last Comparison**. Keep the baseline fixed. Use **Open Project** after restarting.

For Zephyr, select the final zephyr.map and zephyr.elf from the same completed build and image. Intermediate zephyr_pre*.map/elf files are not the final pair. Custom directories and sysbuild change the parent path; compare one image at a time.

## Inputs and outcomes

Complete GNU ld MAP plus matching ARM ELF32 little-endian ET_EXEC files; unchanged supported memory layout. Initialized RAM also occupies its Flash load image. Allocated section bytes are not runtime heap/stack peaks. Limits: 32 MiB per MAP, 64 MiB per ELF and 1 MiB per project JSON.

PASS / exit 0 means all configured comparison budgets passed. BUDGET_EXCEEDED / exit 2 means a valid comparison exceeded at least one budget. ERROR / CLI exit 1 means no valid comparison result; review the diagnostic.

Exact verified configurations: MicroPython v1.24.1 NUCLEO_F411RE and Zephyr v3.7.0 qemu_cortex_m3 with GNU Arm. A separate owner check covered the installed STM32CubeIDE 2.2.0 GNU Tools for STM32 14.3.rel1 toolchain; this does not test every IDE configuration, MCUXpresso or nRF Connect SDK. No whole-family certification is implied.

[Detailed English guide](START_HERE_EN.html) · [CLI/CI guide](https://github.com/itainover-create/fw-mem-guard/releases/tag/v0.6.0) · [GitHub Action](https://github.com/itainover-create/fw-mem-guard-action)

## Feedback

[Report a first own-project run or blocker](https://github.com/itainover-create/fw-mem-guard/issues/new?template=question.yml). Include the host, toolchain, whether you obtained a useful result and whether you returned for another comparison. This is public; do not attach proprietary firmware, source, credentials or private paths.

**Export Report for Sharing** opens a reduced JSON editor tab for review and optional Save As. It is not uploaded automatically. Totals and budgets can still be sensitive.

[Support](SUPPORT.md) · [Privacy](PRIVACY.md). See the [0.6.0 license](LICENSE.txt) for eligibility, time limits and definitions; no engine source rights are granted.

## Free use in 0.6.0

Individuals using the tool for their own purposes, and qualifying non-government organizations with no more than 15 employees AND less than USD 5 million in annual revenue, may use this release free while eligible, including on proprietary projects and internal/offline CI. Government bodies and agencies, and entities controlled by them, do not qualify for this unlimited free-use category. Other organizations may use this release free through 30 June 2027 (23:59:59 UTC), or a later date published by the licensor. An organization that ceases to qualify has 90 days from that change or through the general free-period end date, whichever is later. Continued use after the applicable free period requires a commercial license, including execution from internal mirrors. There is no date-based execution block. Affiliates are counted together, and work by consultants on behalf of a client counts as that client's use. The packaged license contains the full definitions, restrictions and separate third-party terms; future modules may have separate terms.
