# Gbodimowo Isaac — Hardware & Network Infrastructure Portfolio

A monochrome, hairline-grid portfolio focused on hardware diagnostics, Cisco switching, structured cabling, wireless radios, and fault-tolerant network topologies.

## Highlights

- **Framer MCP-inspired UI**: Pure `#000000` canvas, 1px hairline rounded grids, tight-tracked display typography, and a two-pane dark node inspector.
- **Agentic build with tiny cursors**: Four tiny `9x11px` multiplayer agent cursors (`net-agent`, `hw-diag`, `topo-bot`, `cable-ops`) track live DOM coordinates to assemble the page on load, with Skip, Replay, and Cursors On/Off controls.
- **Interactive Cisco HSRP failover lab**: Click any node (`Core-R1`, `Core-R2`, `Cat2960-SW1`, `Radio-AP01`, `UPS-Rack01`) to inspect Cisco IOS configs and hardware diagnostics, or simulate a primary gateway failover.

## Development

```bash
npm install
npm run dev
```

## Verification

Under `/home/joyboy/development/femi_projects/`, verify builds on the `kiinnggss` GitHub Actions runner:

```bash
/home/joyboy/development/femi_projects/scripts/femi-ci.sh /home/joyboy/development/femi_projects/isaac-netops-portfolio
```
