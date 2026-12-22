[FW Mem Guard](index.html) · [English guide](START_HERE_EN.html) · [Privacy](PRIVACY.html)

# FW Mem Guard Support

Help with installation, project setup and Flash/RAM comparisons. Guide for FW Mem Guard 0.6.0; engine 0.3.0.

<div class="contact">

**Contact**

Support: `fwmemguard.support@gmail.com`

Copy this address into your email service to report a problem or share feedback. The extension does not send reports or files automatically.

</div>

[Open a public problem report or question](https://github.com/itainover-create/fw-mem-guard/issues/new/choose). Public issues are visible to everyone. Include only reviewed information you are authorized to share.

**Can’t see the address or a command?** In FW Mem Guard 0.6.0, VS Code’s Default High Contrast theme can hide text formatted as code (command names, file names and the support email address) in the bundled English Quick Start and Support pages. Select the text to reveal it, switch to another color theme, such as Default Dark Modern, or use this online Support page: fwmemguard.support@gmail.com. The address is also on the [Marketplace listing](https://marketplace.visualstudio.com/items?itemName=fwmemguard.fw-mem-guard).

## Before reporting a problem

- **Demo shows BUDGET_EXCEEDED / exit 2:** this is expected. The bundled example intentionally exceeds its budgets.
- **Project comparison shows BUDGET_EXCEEDED:** read the effective limits. Use Edit Budgets only when changing your intended policy.
- **Manual profile error:** a .fwmg.json project belongs in Open Project, not Manual Profile Comparison.
- **Map/ELF mismatch:** select matching artifacts from the same completed build, then repeat.
- **Missing or incomplete file:** wait for the build to finish, correct the input paths and repeat.
- **WSL read remains pending:** reconnect. If it stays stuck, save your work, run Developer: Reload Window, then Open Project and compare again.
- **Blocked native executable:** include the exact error. Follow your organization's IT policy; do not disable security controls to run the extension.

## What to include

Include this short template in your email. Copy the relevant diagnostic from FW Mem Guard: Open Output.

    Extension version (copy installed version):
    OS and processor: Windows x64 / macOS Apple Silicon / macOS Intel
    VS Code version:
    Workspace: local / WSL
    Command used:
    Expected result:
    Actual result and full error:
    What worked before the first blocker:
    Steps to reproduce:
    Map and ELF sizes (if relevant):

Review paths and identifiers before sharing. Start with the diagnostic text. Do not attach proprietary source, Map or ELF files unless you are authorized to share them. Do not send passwords or access tokens.

## Supported scope

Local Windows x64 and macOS Intel/Apple Silicon (macOS 15+); guided WSL access on Windows. GNU ld Map with GNU Arm ELF32 little-endian, one or more explicitly selected non-overlapping Flash/RAM banks, with aggregate and per-bank budgets. Maximum 64 MiB per ELF and 32 MiB per Map. Remote-SSH, Dev Containers, Codespaces, a Linux VSIX, and IAR/Keil are not supported. Linux CLI/CI is separate. The results panel shows sized ELF symbols where supported, labels inferred names and keeps unresolved bytes visible.

<span class="small">Publisher: FW Mem Guard · Extension ID: fwmemguard.fw-mem-guard · Local processing; no automatic telemetry or report upload. Use the support address above or the public issue forms.</span>

## Attach a reduced report to a support request

After a completed run, use **Export Report for Sharing**. The report opens first in a new, unsaved editor tab; no report file is created on disk. Review its contents, then use **Save As** to save a separate `.fwmg-report.json` file if you choose to attach it to your support email. No file is uploaded automatically.

Reduced reports exclude paths, filenames and symbols but still reveal memory usage and limits. Share only what your organization permits; your email provider and the recipient receive what you send. There is no need to attach Map/ELF files or source code. Saved reports are static snapshots.

If a run failed or was cancelled, there is no new report to export. Describe the error and review any diagnostic text before sending it. Run a fresh successful operation when you need a new result.

## Free use in 0.6.0

Individuals using the tool for their own purposes, and qualifying non-government organizations with no more than 15 employees AND less than USD 5 million in annual revenue, may use this release free while eligible, including on proprietary projects and internal/offline CI. Government bodies and agencies, and entities controlled by them, do not qualify for this unlimited free-use category. Other organizations may use this release free through 30 June 2027 (23:59:59 UTC), or a later date published by the licensor. An organization that ceases to qualify has 90 days from that change or through the general free-period end date, whichever is later. Continued use after the applicable free period requires a commercial license, including execution from internal mirrors. There is no date-based execution block. Affiliates are counted together, and work by consultants on behalf of a client counts as that client's use. The packaged license contains the full definitions, restrictions and separate third-party terms; future modules may have separate terms.
