// ============================================================
//  Mini Stealth Configurator – script.js
// ============================================================

// Raw GitHub base for this repo (branch: main)
const RAW_BASE = "https://raw.githubusercontent.com/atrushing/Mini_Stealth/main/";

// ---------- DATA ----------

const PRINTERS = [
    { id: 1,  label: "Voron V0.1",       key: "v0",         rigid: false, img: "img/printer_v01.webp" },
    { id: 2,  label: "Voron V0.2",       key: "v0",         rigid: false, img: "img/printer_v02.webp" },
    { id: 3,  label: "Voron V2.4",       key: "v24",        rigid: false, img: "img/printer_v24.webp" },
    { id: 4,  label: "Voron Trident",    key: "v24",        rigid: false, img: "img/printer_trident.webp" },
    { id: 5,  label: "Voron Switchwire", key: "switchwire", rigid: false, img: "img/printer_switchwire.webp" },
    { id: 6,  label: "Voron Legacy",     key: "legacy",     rigid: true,  img: "img/printer_legacy.webp" },
    { id: 7,  label: "PforAnts Micron",  key: "micron",     rigid: false, img: "img/printer_micron.webp" },
    { id: 8,  label: "Sovol SV06",       key: "sovol",      rigid: true,  img: "img/printer_sv06.webp" },
    { id: 9,  label: "Prusa MK3",        key: "prusa",      rigid: true,  img: "img/printer_prusa.webp" },
    { id: 10, label: "Tiny M",           key: "tinym",      rigid: true,  img: "img/printer_tiny-m.webp" },
    { id: 11, label: "Generic (Rigid)",  key: "generic",    rigid: true,  img: "img/xcarriage_generic_mgn12h.webp" },
    { id: 12, label: "Ender-3",          key: "e3",         rigid: false, img: "img/printer_ender3.webp" },
    { id: 13, label: "Ender-6",          key: "e6",         rigid: false, img: "img/printer_ender6.webp" },
];

const CARRIAGE_OPTIONS = {
    v0: [
        { id: "mgn7", label: "MGN7",               img: "img/xcarriage_v0_mgn7_xStop.webp" },
        { id: "mgn9", label: "MGN9",               img: "img/xcarriage_v0_mgn9_xStop.webp" }
    ],
    v24: [
        { id: "standard", label: "Standard",       img: "img/xcarriage_v24_std.webp" },
        { id: "rigid",    label: "Rigid (MGN12H)", img: "img/xcarriage_generic_mgn12h.webp" },
        { id: "dab",      label: "DAB",            img: "img/xcarriage_v24_dab.webp" }
    ],
    switchwire: [
        { id: "standard", label: "Standard",       img: "img/xcarriage_switchwire_std.webp" },
        { id: "dab",      label: "DAB",            img: "img/xcarriage_switchwire_dab.webp" }
    ],
    legacy:  [{ id: "default", label: "Standard",  img: "img/xcarriage_legacy_std.webp" }],
    micron:  [
        { id: "standard", label: "Standard",       img: "img/xcarriage_micron_std.webp" },
        { id: "beacon",   label: "Beacon3D",       img: "img/xcarriage_micron_beacon.webp" },
        { id: "boop",     label: "Boop beta4",     img: "img/xcarriage_micron_boop4.webp" }
    ],
    sovol:   [{ id: "default", label: "Standard",  img: "img/xcarriage_sv06_std.webp" }],
    prusa:   [{ id: "default", label: "Standard",  img: "img/xcarriage_mk3s_std.webp" }],
    tinym:   [{ id: "default", label: "Standard",  img: "img/xcarriage_tinym_std.webp" }],
    generic: [
            { id: "mgn9c",  label: "MGN9C",        img: "img/xcarriage_generic_mgn9c.webp" },
            { id: "mgn9h",  label: "MGN9H",        img: "img/xcarriage_generic_mgn9h.webp" },
            { id: "mgn12c", label: "MGN12C",       img: "img/xcarriage_generic_mgn12c.webp" },
            { id: "mgn12h", label: "MGN12H",       img: "img/xcarriage_generic_mgn12h.webp" },
            { id: "dab",    label: "DAB (MGN12H)", img: "img/xcarriage_generic_dab.webp" }
    ],
    e3: [
            { id: "stock",       label: "Stock Metal Carriage", img: "img/xcarriage_ender3_stock.webp" },
            { id: "mgn9h_front", label: "MGN9H Front",          img: "img/xcarriage_ender3_mgn9hfront_noProbe.webp" },
            { id: "mgn9h_top",   label: "MGN9H Top",            img: "img/xcarriage_ender3_mgn9htop.webp" },
            { id: "mgn12_front", label: "MGN12 Front",          img: "img/xcarriage_ender3_mgn12front_noProbe.webp" },
            { id: "mgn12_top",   label: "MGN12 Top",            img: "img/xcarriage_ender3_mgn12top.webp" },
    ],
    e6: [
            { id: "default", label: "Standard",    img: "img/xcarriage_ender6.webp" }
    ],
};

const V0_XSTOP = [
    { id: "XStop",   label: "With X-Stop",         img: "img/xcarriage_v0_mgn7_xStop.webp" },
    { id: "NoXStop", label: "No X-Stop",           img: "img/xcarriage_v0_mgn7_noStop.webp" }
];

const DAB_XSTOP = [
    { id: "none",   label: "None",                    img: "img/xcarriage_dab_no_xstop.webp" },
    { id: "xstop",  label: "X-endstop on X-Carriage", img: "img/xcarriage_dab_xcar_xstop.webp" },
    { id: "gantry", label: "X-endstop on Gantry",     img: "img/xcarriage_dab_gantry_xstop.webp" },
];

const EXTRUDERS = [
    { id: 1,  label: "Orbiter 1.5",                    code: "Orb15",   folder: "Orbiter_1.5",                 family: "Orb15",    img: "img/extruder_Orb15.webp" },
    { id: 2,  label: "Orbiter 2.0",                    code: "Orb20",   folder: "Orbiter_2.0",                 family: "Orb20",    img: "img/extruder_Orb20.webp" },
    { id: 3,  label: "Orbiter 2.0 w/ Filament Sensor", code: "Orb20FS", folder: "Orbiter_2.0_Filament_Sensor", family: "Orb20",    img: "img/extruder_Orb20FS.webp" },
    { id: 4,  label: "Galileo 2 SA",                   code: "Gal2SA",  folder: "Galileo2_SA",                 family: "Orb20",    img: "img/extruder_G2SA.webp" },
    { id: 5,  label: "WristWatch BMG",                 code: "WWBMG",   folder: "WristWatch_BMG",              family: "Orb20",    img: "img/extruder_WWBMG.webp" },
    { id: 6,  label: "WristWatch G2SA",                code: "WWG2SA",  folder: "WristWatch_G2SA",             family: "Orb20",    img: "img/extruder_WWG2SA.webp" },
    { id: 7,  label: "WristWatch Orb2.0",              code: "WWOrb20", folder: "WristWatch_ORB2x",            family: "Orb20",    img: "img/extruder_WWOrb20.webp" },
    { id: 8,  label: "LGX Lite",                       code: "LgxLite", folder: "LGX_Lite",                    family: "LgxLite",  img: "img/extruder_LgxLite.webp", adapter: "LgxLite" },
    { id: 9,  label: "Hummingbird",                    code: "Humming", folder: "Hummingbird",                 family: "LgxLite",  img: "img/extruder_Humming.webp", adapter: "Hummingbird" },
    { id: 10, label: "VzHEXtrudort",                   code: "VzHex",   folder: "Vz-HextrudORT_CNC",           family: "LgxLite",  img: "img/extruder_VzHex.webp", adapter: "VzHEX" },
    { id: 11, label: "Creality K1",                    code: "CrealK1", folder: "Creality_K1",                 family: "LgxLite",  img: "img/extruder_CrealK1.webp", adapter: "CrealityK1", adapterV2: true },
    { id: 12, label: "Sherpa Mini",                    code: "Mini",    folder: "Sherpa_Mini",                 family: "Mini",     img: "img/extruder_mini.webp" },
    { id: 13, label: "HGX Lite",                       code: "HgxLite", folder: "HGX_Extruder",                family: "Mini",     img: "img/extruder_HgxLite.webp" },
    { id: 14, label: "ProtoXtruder",                   code: "ProtoX",  folder: "ProtoXtruder",                family: "Mini",     img: "img/extruder_ProtoX.webp", hasVersion: true },
    { id: 15, label: "Sherpa Micro",                   code: "Micro",   folder: "Sherpa_Micro",                family: "Micro",    img: "img/extruder_micro.webp" },
    { id: 16, label: "Sherpa Micro Mirrored",          code: "MicroMir",folder: "Sherpa_Micro_Mirrored",       family: "MicroMir", img: "img/extruder_microMir.webp" },
];

const HOTENDS = [
    { id: 1,  label: "Revo Voron",               core: "RevoVoron",       tier: "Std",     img: "img/hotend_RevoVoron.webp" },
    { id: 2,  label: "Revo Micro",               core: "RevoMicro",       tier: "Std",     img: "img/hotend_RevoMicro.webp" },
    { id: 3,  label: "Phaetus Dragon ST/HF",     core: "Dragon",          tier: "Std",     img: "img/hotend_Dragon.webp" },
    { id: 4,  label: "Phaetus Dragon UHF",       core: "Rapido",          tier: "UHF",     img: "img/hotend_DragonUHF.webp" },
    { id: 5,  label: "Phaetus Dragonfly BMO",    core: "DragonflyBMO",    tier: "Std",     img: "img/hotend_DragonflyBMO.webp" },
    { id: 6,  label: "Phaetus Dragonfly BMS6",   core: "DragonflyBMS6",   tier: "Std",     img: "img/hotend_DragonflyBMS6.webp" },
    { id: 7,  label: "Phaetus Dragonfly BMS7",   core: "DragonflyBMS7",   tier: "Std",     img: "img/hotend_DragonflyBMS7.webp" },
    { id: 8,  label: "Phaetus Rapido",           core: "Rapido",          tier: "Std",     img: "img/hotend_Rapido.webp" },
    { id: 9,  label: "Phaetus Rapido UHF",       core: "Rapido",          tier: "UHF",     img: "img/hotend_RapidoUHF.webp" },
    { id: 10, label: "Slice Mosquito",           core: "Mosquito",        tier: "Std",     img: "img/hotend_Mosquito.webp" },
    { id: 11, label: "Nitram VolcoMosq",         core: "Mosquito",        tier: "UHF",     img: "img/hotend_VolcoMosq.webp" },
    { id: 12, label: "Mellow NF Crazy Volcano",  core: "Mosquito",        tier: "UHF",     img: "img/hotend_VolcoMosq.webp" },
    { id: 13, label: "Triangle Labs TZ V6",      core: "Dragon",          tier: "Std",     img: "img/hotend_TzV6.webp" },
    { id: 14, label: "T-Volcano Dragon",         core: "Rapido",          tier: "Std",     img: "img/hotend_VolcanoDragon.webp" },
    { id: 15, label: "CHCB-V V6DM",              core: "Rapido",          tier: "Std",     img: "img/hotend_CHCB.webp" },
    { id: 16, label: "TCHC TD6S",                core: "TCHC-TD6S",       tier: "Std",     img: "img/hotend_TD6S.webp" },
    { id: 17, label: "Ancufy CHC-V6",            core: "TCHC-TD6S",       tier: "Std",     img: "img/hotend_TD6S.webp" },
    { id: 18, label: "Triangle Labs Dragon ACE", core: "DragonACE",       tier: "Std",     img: "img/hotend_DragonAce.webp" },
    { id: 19, label: "DropEffect neXtG",         core: "Dragon",          tier: "Std",     img: "img/hotend_neXtG.webp" },
    { id: 20, label: "DropEffect neXtG UHF",     core: "Rapido",          tier: "UHF",     img: "img/hotend_neXtG-UHF.webp" },
    { id: 21, label: "DropEffect XG",            core: "DropEffectXG",    tier: "Std",     img: "img/hotend_XG.webp" },
    { id: 22, label: "Bambu Lab X1",             core: "Bambu",           tier: "Std",     img: "img/hotend_X1.webp" },
    { id: 23, label: "Creality K1",              core: "CrealityK1",      tier: "UHF",     img: "img/hotend_K1.webp" },
    { id: 24, label: "Creality Spider Pro",      core: "SpiderPro",       tier: "Std",     img: "img/hotend_SpiderPro.webp" },
    { id: 25, label: "E3D V6 compatible",        core: "V6",              tier: "UHF",     img: "img/hotend_V6.webp" },
    { id: 26, label: "Goliath",                  core: "DragonACE",       tier: "Goliath", img: "img/hotend_Goliath.webp" },
];

const SHROUDS = [
    { id: "standard",  label: "Standard",       flavor: "Standard", img: "img/shroud_standardStd.webp" },
    { id: "croptop",   label: "CropTop",        flavor: "CropTop",  img: "img/shroud_cropTopStd.webp" },
    { id: "knomi",     label: "Knomi",          flavor: "Knomi",    img: "img/shroud_knomiStd.webp" },
    { id: "knomi2",    label: "Knomi2",         flavor: "Knomi2",   img: "img/shroud_knomi2Std.webp" },
    { id: "mellowfly", label: "MellowFly Halo", flavor: "Knomi2",   img: "img/shroud_knomi2Std.webp", pcb: true },
];

const FANS = [
    { id: "3010", label: "3010",    img: "img/MiniStealth_complete_3010.webp" },
    { id: "2510", label: "2510",    img: "img/MiniStealth_complete_2510.webp" },
];

const PROBE_OPTIONS = {
    v0:         [{ id: "none", label: "None", img: "img/xcarriage_v0_mgn9_xStop.webp" },
                 { id: "zeroclick", label: "ZeroClick", img: "img/shroud_zeroClick.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    v24:        [{ id: "none", label: "None", img: "img/xcarriage_v24_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" },
                 { id: "omron", label: "Omron", img: "img/probe_v24_omron.webp" },
                 { id: "eddy", label: "BTT Eddy", img: "img/probe_v24_eddy.webp" },
                 { id: "pinda", label: "PINDA", img: "img/probe_v24_pinda.webp" },
                 { id: "micro", label: "MicroProbe", img: "img/probe_v24_microProbe.webp" },
                 { id: "beacon", label: "Beacon", img: "img/probe_v24_beacon.webp" },
                 { id: "euclid", label: "Euclid", img: "img/probe_v24_euclid.webp" },
                 { id: "diffir", label: "DiffIR", img: "img/probe_v24_diffIR.webp" },
                 { id: "bltouch", label: "BLTouch", img: "img/probe_v24_blTouch.webp" }],
    switchwire: [{ id: "none", label: "None", img: "img/xcarriage_switchwire_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" },
                 { id: "omron", label: "Omron", img: "img/probe_switchwire_omron.webp" },
                 { id: "eddy", label: "BTT Eddy", img: "img/probe_switchwire_eddy.webp" },
                 { id: "pinda", label: "PINDA", img: "img/probe_switchwire_pinda.webp" },
                 { id: "micro", label: "MicroProbe", img: "img/probe_switchwire_microProbe.webp" },
                 { id: "beacon", label: "Beacon", img: "img/probe_switchwire_beacon.webp" },
                 { id: "euclid", label: "Euclid", img: "img/probe_switchwire_euclid.webp" },
                 { id: "diffir", label: "DiffIR", img: "img/probe_switchwire_diffIR.webp" },
                 { id: "bltouch", label: "BLTouch", img: "img/probe_switchwire_blTouch.webp" }],
    e3:         [{ id: "none", label: "None", img: "img/xcarriage_ender3_stock.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    e6:         [{ id: "none", label: "None", img: "img/xcarriage_ender6.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    legacy:     [{ id: "none", label: "None", img: "img/xcarriage_legacy_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    micron:     [{ id: "none", label: "None", img: "img/xcarriage_micron_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    sovol:      [{ id: "none", label: "None", img: "img/xcarriage_sv06_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" },
                 { id: "pinda", label: "PINDA", img: "img/xcarriage_sv06_pinda.webp" }],
    prusa:      [{ id: "none", label: "None", img: "img/xcarriage_mk3s_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" },
                 { id: "pinda", label: "PINDA", img: "img/xcarriage_mk3s_pinda.webp" }],
    tinym:      [{ id: "none", label: "None", img: "img/xcarriage_tinym_std.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" }],
    generic:    [{ id: "none", label: "None", img: "img/xcarriage_generic_mgn12h.webp" },
                 { id: "pl", label: "ProbeLeft", img: "img/shroud_probeLeft.webp" },
                 { id: "pr", label: "ProbeRight", img: "img/shroud_probeRight.webp" },
                 { id: "omron", label: "Omron", img: "img/probe_generic_omron.webp" },
                 { id: "eddy", label: "BTT Eddy", img: "img/probe_generic_eddy.webp" },
                 { id: "pinda", label: "PINDA", img: "img/probe_generic_pinda.webp" },
                 { id: "micro", label: "MicroProbe", img: "img/probe_generic_microProbe.webp" },
                 { id: "beacon", label: "Beacon", img: "img/probe_generic_beacon.webp" },
                 { id: "euclid", label: "Euclid", img: "img/probe_generic_euclid.webp" },
                 { id: "diffir", label: "DiffIR", img: "img/probe_generic_diffIR.webp" },
                 { id: "crtouch", label: "CRTouch", img: "img/probe_generic_crTouch.webp" },
                 { id: "bltouch", label: "BLTouch", img: "img/probe_generic_blTouch.webp" }],
};

const PROBE_BRACKETS = [
    { id: "micro",    label: "MicroProbe",      img: "img/sideProbe_microProbe.webp" },
    { id: "bltouch",  label: "BL-Touch",        img: "img/sideProbe_blTouch.webp" },
    { id: "eddy",     label: "BTT Eddy",        img: "img/sideProbe_eddy.webp" },
    { id: "crtouch",  label: "CR-Touch",        img: "img/sideProbe_crTouch.webp" },
    { id: "diffir",   label: "Differential IR", img: "img/sideProbe_diffIR.webp" },
    { id: "pinda",    label: "PINDA",           img: "img/sideProbe_PINDA.webp" },
];

const BRIDGES = [
    { id: "umbilical", label: "Umbilical PCB",      img: "img/bridge_umbilical.webp" },
    { id: "chain",     label: "Cable Chain",        img: "img/bridge_cablechain.webp" },
    { id: "high",      label: "High Strain Relief", img: "img/bridge_strainhigh.webp" },
    { id: "low",       label: "Low Strain Relief",  img: "img/bridge_strainlow.webp" },
];

const CHAIN_HOLES = [
    { id: "2h", label: "2-Hole",           img: "img/cablechain_2hole.webp" },
    { id: "3h", label: "3-Hole",           img: "img/cablechain_3hole.webp" },
];

const LEDS = [
    { id: "status", label: "NeoPixel",     img: "img/led_neopixel.webp" },
    { id: "barf",   label: "Rainbow Barf", img: "img/led_rainbowbarf.webp" },
];

const DEFAULT_PREVIEW = "img/MiniStealth_complete_3010.webp";

// ---------- PROBE COMPATIBILITY CHARTS ----------
// 1 = compatible, 0 = incompatible

const probeCompatMgn9Rigid = {
    Std:     {beacon: 1, bltouch: 0, eddy: 0, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    UHF:     {beacon: 1, bltouch: 0, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    Goliath: {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
};

const probeCompatMgn12Rigid = {
    Std:     {beacon: 1, bltouch: 0, eddy: 0, diffir: 1, euclid: 1, micro: 1, omron: 0, pinda: 1},
    UHF:     {beacon: 1, bltouch: 0, eddy: 0, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    Goliath: {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
};

const probeCompatV24 = {
    Std:     {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    UHF:     {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    Goliath: {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
};

const probeCompatSwitchwire = {
    Std:     {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    UHF:     {beacon: 1, bltouch: 1, eddy: 1, diffir: 1, euclid: 1, micro: 1, omron: 1, pinda: 1},
    Goliath: {beacon: 0, bltouch: 0, eddy: 0, diffir: 0, euclid: 0, micro: 0, omron: 1, pinda: 0},
};

const GENERIC_XSTOP = [
    { id: "none",    label: "None",                    img: "img/xcarriage_generic_xstop_none.webp" },
    { id: "xcar",    label: "X-endstop on X-Carriage", img: "img/xcarriage_generic_xstop_xcar.webp" },
    { id: "gantry",  label: "X-endstop on Gantry",     img: "img/xcarriage_generic_xstop_gantry.webp" },
];

const BOOP_VARIANTS = [
    { id: "pcb",   label: "PCB",   img: "img/xcarriage_micron_boop4_pcb.webp" },
{ id: "wired", label: "Wired", img: "img/xcarriage_micron_boop4_wired.webp" }, // if you have a separate image
];

function getCompatChart(pk, style) {
    if (pk === "generic") {
        if (style === "mgn9c" || style === "mgn9h") return probeCompatMgn9Rigid;
        if (style === "mgn12c" || style === "mgn12h") return probeCompatMgn12Rigid;
    }
    if (pk === "v24") {
        if (style === "rigid") return probeCompatMgn12Rigid;
        return probeCompatV24;
    }
    if (pk === "switchwire") return probeCompatSwitchwire;
    return null; // no restrictions
}

// ---------- STATE ----------
const S = {
    printer: 0,
    carriage: 0,
    v0xstop: 1,         // 1 = With X-Stop
    dabXstop: 2,        // 1 = None, 2 = X-endstop on X-Carriage, 3 = Gantry
    genericXstop: 1,    // 1 = None, 2 = X-Carriage, 3 = Gantry
    extruder: 0,
    hotend: 0,
    shroud: 0,
    fan: 0,
    probe: 0,
    probeBracket: 0,
    bridge: 0,
    chainHoles: 1,      // 1 = 2-hole, 2 = 3-hole
    led: 0,
    protoVersion: 1,    // 1 = v1, 2 = v2
    boopVariant: 1,     // 1 = PCB, 2 = Wired
};

// ---------- HELPERS ----------
function $(id) { return document.getElementById(id); }
function show(id) { const el = $(id); if (el) el.classList.remove("hidden"); }
function hide(id) { const el = $(id); if (el) el.classList.add("hidden"); }

function setPreview(src, label) {
    const img = $("preview-img");
    const lbl = $("preview-label");
    if (!img) return;
    img.src = src || DEFAULT_PREVIEW;
    img.style.display = "block";
    if (lbl) lbl.textContent = label || "Hover over an option to preview";
}

function renderOptions(containerId, items, selectedIdx, onPick, disabledFn) {
    const c = $(containerId);
    if (!c) return;
    c.innerHTML = "";

    items.forEach((item, i) => {
        const d = document.createElement("div");
        d.className = "opt" + (i + 1 === selectedIdx ? " selected" : "") +
        (disabledFn && disabledFn(item) ? " disabled" : "");
        d.textContent = item.label;

        d.onmouseenter = () => {
            if (item.img) setPreview(item.img, item.label);
        };
            d.onmouseleave = () => {
                setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
            };

            d.onclick = () => {
                if (!d.classList.contains("disabled")) onPick(i + 1, item);
            };
                c.appendChild(d);
    });
}

function getExtruderCode(ext) {
    // Returns the short code used in the filenames
    return ext.code;   // We already store the correct code in the EXTRUDERS table
}

function printerKey()   { return S.printer ? PRINTERS[S.printer - 1].key : null; }
function printerRigid() { return S.printer ? PRINTERS[S.printer - 1].rigid : false; }
function carriageStyle() {
    if (!S.carriage) return null;
    const opts = CARRIAGE_OPTIONS[printerKey()];
    return opts ? opts[S.carriage - 1].id : null;
}
function isRigid() {
    if (printerRigid()) return true;
    const style = carriageStyle();
    const pk = printerKey();
    // DAB on Switchwire is NOT rigid-compatible
    if (style === "dab" && pk === "switchwire") return false;
    return style === "rigid" || style === "dab";
}
function extruderData() { return S.extruder ? EXTRUDERS[S.extruder - 1] : null; }
function hotendData()   { return S.hotend ? HOTENDS[S.hotend - 1] : null; }
function tier()         { return hotendData() ? hotendData().tier : "Std"; }

function getProbeOptions(pk, style) {
    let opts = PROBE_OPTIONS[pk] || [{ id: "none", label: "None" }];

    // Deep copy so we don’t mutate the original
    opts = opts.map(o => ({ ...o }));

    if (pk === "v24" && style === "rigid") {
        opts.forEach(o => {
            if (o.id === "none")  o.img = "img/probe_generic_noProbe.webp";
            if (o.id === "beacon")  o.img = "img/probe_generic_beacon.webp";
            if (o.id === "bltouch")  o.img = "img/probe_generic_blTouch.webp";
            if (o.id === "diffir")   o.img = "img/probe_generic_diffIR.webp";
            if (o.id === "eddy") o.img = "img/probe_generic_eddy.webp";
            if (o.id === "euclid")  o.img = "img/probe_generic_euclid.webp";
            if (o.id === "micro")  o.img = "img/probe_generic_microProbe.webp";
            if (o.id === "omron")   o.img = "img/probe_generic_omron.webp";
            if (o.id === "pinda") o.img = "img/probe_generic_pinda.webp";
        });
    }
    if (pk === "e3") {
        if (style === "mgn9h_front" || style === "mgn12_front") {
            return [
                { id: "none",  label: "None",       img: style === "mgn9h_front"
                    ? "img/xcarriage_ender3_mgn9hfront_noProbe.webp"
                    : "img/xcarriage_ender3_mgn12front_noProbe.webp" },
                { id: "pl",    label: "ProbeLeft",   img: "img/shroud_probeLeft.webp" },
                { id: "pr",    label: "ProbeRight",  img: "img/shroud_probeRight.webp" },
                { id: "beacon", label: "Beacon",     img: "img/xcarriage_ender3_mgn9hfront_beacon.webp" },
                { id: "micro",  label: "MicroProbe", img: "img/xcarriage_ender3_mgn9hfront_microProbe.webp" }
            ];
        }
        return [
            { id: "none", label: "None", img: "img/xcarriage_ender3_stock.webp" },
            { id: "pl",   label: "ProbeLeft",  img: "img/shroud_probeLeft.webp" },
            { id: "pr",   label: "ProbeRight",  img: "img/shroud_probeRight.webp" }
        ];
    }
    //return PROBE_OPTIONS[pk] || [{ id: "none", label: "None" }];
    return opts;
}

// ---------- MAIN UPDATE ----------
function update() {
    const pk = printerKey();
    const style = carriageStyle();
    const ext = extruderData();
    const hot = hotendData();
    const t = tier();

    // Printer
    renderOptions("opt-printer", PRINTERS, S.printer, (idx) => {
        S.printer = idx;
        S.carriage = 0;
        S.v0xstop = 0;
        S.dabXstop = 0;
        S.probe = 0;
        S.probeBracket = 0;
        update();
    }, null,
    (item) => `printer:${item.key}`);

    // X-Carriage
    if (pk) {
        const opts = CARRIAGE_OPTIONS[pk] || [];
        if (opts.length === 1) {
            S.carriage = 1;
            hide("sec-carriage");
        } else {
            show("sec-carriage");
            renderOptions("opt-carriage", opts, S.carriage, (idx) => {
                S.carriage = idx;
                S.v0xstop = 0;
                S.dabXstop = 0;
                S.probe = 0;
                S.probeBracket = 0;
                update();
            });
        }

        // When building V0 X-Stop row
        const rail = carriageStyle(); // "mgn7" or "mgn9"
        const v0Images = {
            XStop:   rail === "mgn7" ? "img/xcarriage_v0_mgn7_xStop.webp"  : "img/xcarriage_v0_mgn9_xStop.webp",
            NoXStop: rail === "mgn7" ? "img/xcarriage_v0_mgn7_noStop.webp" : "img/xcarriage_v0_mgn9_noStop.webp"
        };

        // V0 X-Stop
        if (pk === "v0" && S.carriage) {
            let row = $("v0-xstop-row");
            if (S.v0xstop === 0) S.v0xstop = 1;
            if (!row) {
                row = document.createElement("div");
                row.id = "v0-xstop-row";
                row.className = "options";
                row.style.marginTop = ".5rem";
                $("sec-carriage").appendChild(row);
            }
            row.innerHTML = "";
            V0_XSTOP.forEach((item, i) => {
                const d = document.createElement("div");
                d.className = "opt" + (S.v0xstop === i + 1 ? " selected" : "");
                d.textContent = item.label;

                // Hover preview
                d.onmouseenter = () => {
                    if (v0Images[item.id]) setPreview(v0Images[item.id], item.label);
                };
                    d.onmouseleave = () => {
                        setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
                    };

                    d.onclick = () => { S.v0xstop = i + 1; update(); };
                    row.appendChild(d);
            });
        } else {
            const row = $("v0-xstop-row");
            if (row) row.remove();
        }

        // DAB X-Stop (V2.4 or Generic)
        if ((pk === "v24" || pk === "generic") && style === "dab") {
            // Ensure a default is selected
            if (S.dabXstop === 0) S.dabXstop = 2;   // default to X-endstop on X-Carriage

            let row = $("dab-xstop-row");
            if (!row) {
                row = document.createElement("div");
                row.id = "dab-xstop-row";
                row.className = "options";
                row.style.marginTop = ".5rem";
                $("sec-carriage").appendChild(row);
            }
            row.innerHTML = "";
            DAB_XSTOP.forEach((item, i) => {
                const d = document.createElement("div");
                d.className = "opt" + (S.dabXstop === i + 1 ? " selected" : "");
                d.textContent = item.label;

                // Hover preview
                d.onmouseenter = () => {
                    if (item.img) setPreview(item.img, item.label);
                };
                    d.onmouseleave = () => {
                        setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
                    };

                    d.onclick = () => { S.dabXstop = i + 1; update(); };
                    row.appendChild(d);
            });

        } else {
            const row = $("dab-xstop-row");
            if (row) row.remove();
        }
    } else {
        hide("sec-carriage");
    }

    // Hotend
    renderOptions("opt-hotend", HOTENDS, S.hotend, (idx) => {
        S.hotend = idx;
        S.shroud = 0;
        S.fan = 0;
        update();
    }, null,
    (item) => {
        if (item.tier === "Goliath") return "hotend:Goliath";
        if (item.core === "Rapido" && item.tier === "UHF") return "hotend:Rapido"; // or hotend_RapidoUHF if you prefer
        return `hotend:${item.core}`;
    });

    // Probe (hidden when DAB is selected)
    if (pk && S.carriage && style !== "dab"
        && !(pk === "micron" && (style === "beacon" || style === "boop"))) {
        show("sec-probe");
        const probeOpts = getProbeOptions(pk, style);
        const chart = getCompatChart(pk, style);
        const currentTier = tier();

        renderOptions("opt-probe", probeOpts, S.probe, (idx) => {
            S.probe = idx;
            S.probeBracket = 0;
            update();
        }, (item) => {
            // Disable incompatible probes
            if (!chart || !currentTier) return false;
            if (["none", "pl", "pr", "zeroclick"].includes(item.id)) return false;
            const compat = chart[currentTier];
            return compat ? !compat[item.id] : false;
        });

        // Side-mount bracket sub-selection
        const probeItem = probeOpts[S.probe - 1];
        if (probeItem && (probeItem.id === "pl" || probeItem.id === "pr")) {
            show("sec-probebracket");
            renderOptions("opt-probebracket", PROBE_BRACKETS, S.probeBracket, (idx) => {
                S.probeBracket = idx;
                update();
            }, null,
            (item) => `bracket:${item.id}`);
        } else {
            hide("sec-probebracket");
            S.probeBracket = 0;   // clear so it doesn’t linger
        }
    } else {
        hide("sec-probe");
        hide("sec-probebracket");
    }

    // Extruder
    renderOptions("opt-extruder", EXTRUDERS, S.extruder, (idx) => {
        S.extruder = idx;
        update();
    }, null,
    (item) => `extruder:${item.code}`);

    // ProtoXtruder version sub-selection
    if (ext && ext.hasVersion) {
        let row = $("proto-version-row");
        if (!row) {
            row = document.createElement("div");
            row.id = "proto-version-row";
            row.className = "options";
            row.style.marginTop = ".5rem";
            $("sec-extruder").appendChild(row);
        }
        row.innerHTML = "";

        [
            { id: 1, label: "Version 1", img: "img/protoXtruder1.webp" },
            { id: 2, label: "Version 2", img: "img/protoXtruder2.webp" }
        ].forEach((item, i) => {
            const d = document.createElement("div");
            d.className = "opt" + (S.protoVersion === i + 1 ? " selected" : "");
            d.textContent = item.label;

            // Hover preview
            d.onmouseenter = () => {
                if (item.img) setPreview(item.img, item.label);
            };
                d.onmouseleave = () => {
                    setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
                };

                d.onclick = () => { S.protoVersion = i + 1; update(); };
                row.appendChild(d);
        });

    } else {
        const row = $("proto-version-row");
        if (row) row.remove();
    }

    // Generic Rigid - xStop options
    if (pk === "generic" && style && style !== "dab") {
        if (S.genericXstop === 0) S.genericXstop = 1;

        let row = $("generic-xstop-row");
        if (!row) {
            row = document.createElement("div");
            row.id = "generic-xstop-row";
            row.className = "options";
            row.style.marginTop = ".5rem";
            $("sec-carriage").appendChild(row);
        }
        row.innerHTML = "";

        GENERIC_XSTOP.forEach((item, i) => {
            const d = document.createElement("div");
            d.className = "opt" + (S.genericXstop === i + 1 ? " selected" : "");
            d.textContent = item.label;
            d.onmouseenter = () => { if (item.img) setPreview(item.img, item.label); };
            d.onmouseleave = () => setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
            d.onclick = () => { S.genericXstop = i + 1; update(); };
            row.appendChild(d);
        });
    } else {
        const row = $("generic-xstop-row");
        if (row) row.remove();
    }

    // Boop Variants
    if (pk === "micron" && style === "boop") {
        if (S.boopVariant === 0) S.boopVariant = 1;   // default PCB

        let row = $("boop-variant-row");
        if (!row) {
            row = document.createElement("div");
            row.id = "boop-variant-row";
            row.className = "options";
            row.style.marginTop = ".5rem";
            $("sec-carriage").appendChild(row);
        }
        row.innerHTML = "";

        BOOP_VARIANTS.forEach((item, i) => {
            const d = document.createElement("div");
            d.className = "opt" + (S.boopVariant === i + 1 ? " selected" : "");
            d.textContent = item.label;
            d.onmouseenter = () => { if (item.img) setPreview(item.img, item.label); };
            d.onmouseleave = () => setPreview(DEFAULT_PREVIEW, "Hover over an option to preview");
            d.onclick = () => { S.boopVariant = i + 1; update(); };
            row.appendChild(d);
        });
    } else {
        const row = $("boop-variant-row");
        if (row) row.remove();
    }

    // Motor Bridge
    if (ext) {
        show("sec-bridge");
        renderOptions("opt-bridge", BRIDGES, S.bridge, (idx) => {
            S.bridge = idx;
            S.chainHoles = 0;
            update();
        }, null,
        (item) => `bridge:${item.id}`);

        const bridgeItem = BRIDGES[S.bridge - 1];
        if (bridgeItem && bridgeItem.id === "chain") {
            // Ensure a default is selected
            if (S.chainHoles === 0) S.chainHoles = 1;   // default to 2-hole

            show("opt-chainholes");
            renderOptions("opt-chainholes", CHAIN_HOLES, S.chainHoles, (idx) => {
                S.chainHoles = idx;
                update();
            });
        } else {
            hide("opt-chainholes");
        }
    } else {
        hide("sec-bridge");
    }

    // Shroud + Fan
    if (hot) {
        show("sec-shroud");
        const shroudOpts = t === "Goliath" ? SHROUDS.filter(s => s.id === "croptop") : SHROUDS;
        renderOptions("opt-shroud", shroudOpts, S.shroud, (idx) => {
            S.shroud = idx;
            S.fan = 0;
            update();
        }, null,
        (item) => `shroud:${item.id}`);

        if (S.shroud) {
            show("sec-fan");
            const fanOpts = t === "Goliath" ? FANS.filter(f => f.id === "2510") : FANS;
            renderOptions("opt-fan", fanOpts, S.fan, (idx) => { S.fan = idx; update(); });
        } else {
            hide("sec-fan");
        }
    } else {
        hide("sec-shroud");
        hide("sec-fan");
    }

    // LED
    if (S.shroud) {
        show("sec-led");
        renderOptions("opt-led", LEDS, S.led, (idx) => { S.led = idx; update(); }, null,
                      (item) => `led:${item.id}`);
    } else {
        hide("sec-led");
    }

    buildFileList();
}

// ---------- FILE LIST ----------
function buildFileList() {
    const el = $("filelist");
    if (!S.printer || !S.extruder || !S.hotend) {
        el.classList.add("hidden");
        return;
    }

    const pk    = printerKey();
    const style = carriageStyle();
    const ext   = extruderData();
    const hot   = hotendData();
    const t     = tier();
    const rigid = isRigid();
    const lengthFolder = (t === "Std") ? "Standard" : t;

    const files = [];           // { cat, file }
    const stlPaths = [];        // plain paths for zip

    const add = (cat, path) => {
        if (!path) return;
        files.push({ cat, file: path });
        if (path.endsWith(".stl")) stlPaths.push(path);
    };

    function getSafeProbeToken(preferred, length, pk, style) {
        // Only needed when length is Goliath and the printer has limited support
        if (length !== "Goliath") return preferred;

        // Printers that fully support Goliath keep the preferred token
        if (pk === "v24" || pk === "generic") return preferred;

        // Fallback chain for limited printers (Switchwire, etc.)
        if (preferred === "NoProbe") return "NoProbe";
        return "Omron";          // safest universal fallback
    }

    // ===== X-CARRIAGE =====
    let probeToken = "NoProbe";
    if (S.probe) {
        const probeOpts = getProbeOptions(pk, style);
        const probeItem = probeOpts[S.probe - 1];
        if (probeItem) {
            const map = {
                none: "NoProbe", zeroclick: "NoProbe", pl: "NoProbe", pr: "NoProbe",
                beacon: "Beacon", bltouch: "BLTouch", eddy: "BTTEddy",
                crtouch: "CRTouch", diffir: "DiffIR", euclid: "Euclid",
                micro: "MicroProbe", omron: "Omron", pinda: "PINDA"
            };
            probeToken = map[probeItem.id] || "NoProbe";
        }
    }

    // Apply fallback for Goliath on limited printers
    probeToken = getSafeProbeToken(probeToken, t, pk, style);

    if (pk === "v0") {
        const rail = style === "mgn7" ? "MGN7" : "MGN9";
        const xstop = S.v0xstop === 1 ? "XStop" : "NoXStop";
        add("X-Carriage", `Common_Parts/V0_x-carriages/V0_x-carriage_${rail}_${xstop}.stl`);
        add("X-Carriage", `Common_Parts/V0_x-carriages/XY_Joint_Left_Upper_V0.2.stl`);
        add("X-Carriage", `Common_Parts/V0_x-carriages/XY_Joint_Right_Upper_V0.2.stl`);
        add("X-Carriage", `Common_Parts/V0_x-carriages/V0_Gantry_NoDrop_Nut_Spacers.stl`);
    }
    else if (pk === "v24") {
        const rail = style === "MGN12H";
        if (style === "dab") {
            add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_v0.8.stl`);
            if (S.dabXstop === 1) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_v0.8.stl`);
            if (S.dabXstop === 2) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_X_Stop_v0.8.stl`);
            if (S.dabXstop === 3) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_GantryPod_X_Stop_v0.8.stl`);
        } else if (style === "rigid") {
            const rail = "MGN12H";
            const lengthFolder = (t === "Std") ? "Standard" : t;

            add("X-Carriage", `Common_Parts/MGN12H_Front_Rigid/${lengthFolder}/MGN12H_Front_Rigid_${t}_${probeToken}.stl`);
            add("X-Carriage", `Common_Parts/MGN12H_Front_Rigid/[a]_belt_clamp_x2.stl`);

            // MicroProbe mount (only the combinations that exist)
            if (probeToken === "MicroProbe") {
                if (t === "Std") {
                    add("X-Carriage", `Common_Parts/MGN12H_Front_Rigid/Standard/MGN12H_Front_Rigid_Std_MicroProbe_Mount.stl`);
                } else if (t === "UHF") {
                    add("X-Carriage", `Common_Parts/MGN12H_Front_Rigid/UHF/MGN12H_Front_Rigid_UHF_MicroProbe_Mount.stl`);
                }
                // Goliath MicroProbe mount is part of x-carriage – skip
            }
        }
        else {
            // Standard V2.4 carriage
            const lengthFolder = (t === "Std") ? "Standard" : t;
            add("X-Carriage", `Common_Parts/V2.4_x-carriages/${lengthFolder}/V24_x-carriage_${t}_${probeToken}.stl`);
        }
    }
    else if (pk === "switchwire") {
        const safeLength = (t === "Goliath") ? "UHF" : t;
        const safeLengthFolder = (safeLength === "Std") ? "Standard" : safeLength;
        if (style === "dab") {
            add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Switchwire_front.stl`);
            add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Switchwire_back.stl`);
        } else {
            add("X-Carriage", `Common_Parts/Switchwire_x-carriages_MGN12/${safeLengthFolder}/SW_x-carriage_${safeLength}_${probeToken}.stl`);
        }
    }
    else if (pk === "legacy") {
        add("X-Carriage", `Common_Parts/Voron_Legacy/Legacy_x-carriage_Left.stl`);
        add("X-Carriage", `Common_Parts/Voron_Legacy/Legacy_x-carriage_Right.stl`);
        add("X-Carriage", `Common_Parts/Voron_Legacy/Belt_Clamp_x2.stl`);
    }
    else if (pk === "micron") {
        if (style === "beacon") {
            add("X-Carriage", `Common_Parts/Micron_x-carriages/Micron_x-carriage_MGN9C_Beacon.stl`);
            add("X-Carriage", `Common_Parts/Micron_x-carriages/Micron_Probe_Mount_Beacon.stl`);
        } else if (style === "boop") {
            if (S.boopVariant === 2) {
                add("X-Carriage", `Common_Parts/Micron_x-carriages/Micron_Boop-beta4_Front_Wired.stl`);
            } else {
                add("X-Carriage", `Common_Parts/Micron_x-carriages/Micron_Boop-beta4_Front_PCB.stl`);
            }
        } else {
            add("X-Carriage", `Common_Parts/Micron_x-carriages/Micron_x-carriage_MGN9C.stl`);
        }
    }
    else if (pk === "sovol") {
        add("X-Carriage", `Common_Parts/Sovol_SV06_x-carriages/Sovol_SV06_x-carriage_Front${t === "UHF" ? "_UHF" : ""}.stl`);
        add("X-Carriage", `Common_Parts/Sovol_SV06_x-carriages/Sovol_SV06_x-carriage_Back.stl`);
    }
    else if (pk === "prusa") {
        add("X-Carriage", `Common_Parts/Prusa_x-carriages/Prusa_x-carriage_Front${probeToken === "PINDA" ? "_PINDA" : ""}.stl`);
        add("X-Carriage", `Common_Parts/Prusa_x-carriages/Prusa_x-carriage_Back.stl`);
    }
    else if (pk === "tinym") {
        add("X-Carriage", `Common_Parts/Tiny-M/Tiny-M_x-carriage_Left.stl`);
        add("X-Carriage", `Common_Parts/Tiny-M/Tiny-M_x-carriage_Right.stl`);
    }
    else if (pk === "generic") {
        if (style === "dab") {
            add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_v0.8.stl`);
            if (S.dabXstop === 1) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_v0.8.stl`);
            if (S.dabXstop === 2) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_X_Stop_v0.8.stl`);
            if (S.dabXstop === 3) add("X-Carriage", `Mini_Stealth_DAB/DAB_Mini_Stealth_Z_Stop_boss_GantryPod_X_Stop_v0.8.stl`);
        } else {
            const rail = style.toUpperCase(); // mgn9c → MGN9C
            add("X-Carriage", `Common_Parts/${rail}_Front_Rigid/${lengthFolder}/${rail}_Front_Rigid_${t}_${probeToken}.stl`);
            add("X-Carriage", `Common_Parts/${rail}_Front_Rigid/[a]_belt_clamp_x2.stl`);

            if (probeToken === "MicroProbe") {
                // Only these combinations exist according to your list
                const mountMap = {
                    // rail + length → path
                    "MGN12C_Std": "Common_Parts/MGN12C_Front_Rigid/Standard/MGN12C_Front_Rigid_Std_MicroProbe_Mount.stl",
                    "MGN12C_UHF": "Common_Parts/MGN12C_Front_Rigid/UHF/MGN12C_Front_Rigid_UHF_MicroProbe_Mount.stl",
                    "MGN12H_Std": "Common_Parts/MGN12H_Front_Rigid/Standard/MGN12H_Front_Rigid_Std_MicroProbe_Mount.stl",
                    "MGN12H_UHF": "Common_Parts/MGN12H_Front_Rigid/UHF/MGN12H_Front_Rigid_UHF_MicroProbe_Mount.stl",
                    "MGN9C_UHF":  "Common_Parts/MGN9C_Front_Rigid/UHF/MGN9C_Front_Rigid_UHF_MicroProbe_Mount.stl",
                    "MGN9H_UHF":  "Common_Parts/MGN9H_Front_Rigid/UHF/MGN9H_Front_Rigid_UHF_MicroProbe_Mount.stl",
                };

                const key = `${rail}_${t}`;          // e.g. MGN12H_Std
                if (mountMap[key]) {
                    add("X-Carriage", mountMap[key]);
                }
            }

            // X-Stop extras
            if (S.genericXstop === 2) {
                add("X-Carriage", `Common_Parts/${rail}_Front_Rigid/${rail}_Front_Rigid_X-Stop_Mount.stl`);
            } else if (S.genericXstop === 3) {
                add("X-Carriage", `Common_Parts/${rail}_Front_Rigid/${rail}_Rigid_x-carriage_Gantry_X_stop_Boss.stl`);
            }
        }
    }

    // ===== Ender-3 =====
    else if (pk === "e3") {
        if (style === "stock") {
            // Stock metal carriage adapters
            if (t === "UHF" || t === "Goliath") {
                add("X-Carriage", `Common_Parts/Ender_3/Ender_3_Mini_Stealth_Mount_UHF.stl`);
            } else {
                add("X-Carriage", `Common_Parts/Ender_3/Ender_3_Mini_Stealth_Mount_v1.1.stl`);
            }
        }
        else if (style === "mgn9h_front") {
            if (probeToken === "Beacon") {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN9H_Front_x-carriage_Beacon.stl`);
            } else if (probeToken === "MicroProbe") {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN9H_Front_x-carriage_MicroProbe.stl`);
            } else {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN9H_Front_x-carriage.stl`);
            }
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/1mm_thick_MGN9H_Spacer.stl`);
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Belt_Clamping_Wedge.stl`);
        }
        else if (style === "mgn9h_top") {
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN9H_Top_x-carriage.stl`);
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Belt_Clamping_Wedge.stl`);
        }
        else if (style === "mgn12_front") {
            if (probeToken === "Beacon") {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN12CH_Front_x-carriage_Beacon.stl`);
            } else if (probeToken === "MicroProbe") {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN12CH_Front_x-carriage_MicroProbe.stl`);
            } else {
                add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN12CH_Front_x-carriage_v1.2.stl`);
            }
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Belt_Clamping_Wedge.stl`);
        }
        else if (style === "mgn12_top") {
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Ender3_MGN12CH_Top_x-carriage_v1.1.stl`);
            add("X-Carriage", `Common_Parts/Ender_3/Switchwire_Style_Mount/Belt_Clamping_Wedge.stl`);
        }
    }

    // ===== Ender-6 =====
    else if (pk === "e6") {
        add("X-Carriage", `Common_Parts/Ender_6/Ender_6_Mini_Stealth_Mount.stl`);
    }

    // ===== CORE =====
    if (ext && hot) {
        const family = ext.family;
        const hotendGroup = hot.core;

        if (rigid) {
            add("Core", `Extruders/${ext.folder}/Cores/RigidCores/MiniStealth_CoreRigid_${family}_${hotendGroup}.stl`);
        } else {
            add("Core", `Extruders/${ext.folder}/Cores/MiniStealth_Core_${family}_${hotendGroup}.stl`);
        }

        if (hotendGroup === "V6") {
            if (rigid) {
                add("Core", `Extruders/${ext.folder}/Cores/RigidCores/MiniStealth_CoreRigid_V6_Clamp.stl`);
            } else {
                add("Core", `Extruders/${ext.folder}/Cores/MiniStealth_Core_V6_Clamp.stl`);
            }
        }
    }

    // ===== SHROUD =====
    if (ext && hot && S.shroud) {
        const shroudItem = SHROUDS[S.shroud - 1];
        const fanItem = S.fan ? FANS[S.fan - 1] : null;

        // Body
        let body = "Standard";
        if (S.probe) {
            const probeOpts = getProbeOptions(pk, style);
            const probeItem = probeOpts[S.probe - 1];
            if (probeItem) {
                if (probeItem.id === "pl") body = "ProbeLeft";
                else if (probeItem.id === "pr") body = "ProbeRight";
                else if (probeItem.id === "zeroclick") body = "ZeroClick";
            }
        }

        // Display + Fan (special handling for Goliath)
        let display, fanSize, fanFolder;

        if (t === "Goliath") {
            display   = "CropTop";
            fanSize   = "2510";
            fanFolder = "Goliath";
        } else {
            // Normal logic
            display = "NoDisplay";
            if (shroudItem) {
                if (shroudItem.id === "croptop") display = "CropTop";
                else if (shroudItem.id === "knomi") display = "Knomi";
                else if (shroudItem.id === "knomi2" || shroudItem.id === "mellowfly") display = "Knomi2";
            }

            fanSize = fanItem ? fanItem.id : "3010";
            fanFolder = fanSize;
        }

        add("Shroud", `Extruders/${ext.folder}/Shrouds/${fanFolder}/[a]_MiniStealth_Shroud_${ext.code}_${body}_${display}_${t}_${fanSize}.stl`);
    }

    // ===== MOTOR BRIDGE + CABLE DOOR + ADAPTER =====
    if (ext) {
        // Determine the correct code (handles ProtoXtruder v1/v2)
        let code = ext.code;
        if (ext.folder === "ProtoXtruder") {
            code = (S.protoVersion === 2) ? "ProtoX2" : "ProtoX";
        }

        // --- Motor Bridge ---
        if (S.bridge) {
            const bridgeItem = BRIDGES[S.bridge - 1];

            if (bridgeItem) {
                if (bridgeItem.id === "umbilical") {
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_UmbilicalPCB.stl`);
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_UmbilicalPCB_Mount.stl`);
                }
                else if (bridgeItem.id === "chain") {
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_CableChain.stl`);

                    // Default to 2hole if the user hasn't chosen yet
                    const holes = (S.chainHoles === 2) ? "3hole" : "2hole";
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_CableChain_${holes}.stl`);
                }
                else if (bridgeItem.id === "high") {
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_StrainHigh.stl`);
                }
                else if (bridgeItem.id === "low") {
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_MotorBridge_${code}_StrainLow.stl`);
                }
            }
        }

        // --- Cable Door ---
        // Not required for CropTop / Goliath
        if (S.shroud) {
            const shroudItem = SHROUDS[S.shroud - 1];
            const isCropTop = shroudItem && (shroudItem.id === "croptop" || t === "Goliath");

            if (!isCropTop) {
                add("Bridge", `Extruders/${ext.folder}/MiniStealth_CableDoor_${code}.stl`);

                // Special case: LGX Lite + Umbilical
                if (ext.folder === "LGX_Lite" && S.bridge && BRIDGES[S.bridge - 1]?.id === "umbilical") {
                    add("Bridge", `Extruders/${ext.folder}/MiniStealth_CableDoor_LGXLite_Umbilical_PCB.stl`);
                }
            }
        }

        // --- LGX-family Adapter Plates ---
        if (ext.adapter) {
            if (ext.folder === "Creality_K1") {
                add("Core", `Extruders/${ext.folder}/MiniStealth_LGXcoreAdapterPlate_CrealK1_v2.stl`);
            } else {
                add("Core", `Extruders/${ext.folder}/MiniStealth_LGXcoreAdapterPlate_${code}.stl`);
            }
        }
    }

    // ===== PERIPHERALS =====
    add("Peripherals", "Common_Parts/BlowerGuide_x2.stl");
    add("Peripherals", "Common_Parts/BlowerGuide_Gluing-tool_M3x20.stl");
    add("Peripherals", "Common_Parts/StatusLED_Logo_Diffuser.stl");

    if (S.led) {
        const ledItem = LEDS[S.led - 1];
        if (ledItem.id === "barf") {
            add("Peripherals", "Common_Parts/StatusLED_Carrier_RainbowBarf.stl");
        } else {
            add("Peripherals", "Common_Parts/StatusLED_Carrier_Standard.stl");
        }
    }

    // --- Side-Mount Probe Brackets ---
    if (S.probe && S.probeBracket) {
        const probeOpts = getProbeOptions(pk, style);
        const probeItem = probeOpts[S.probe - 1];

        // Only relevant when user selected ProbeLeft or ProbeRight
        if (probeItem && (probeItem.id === "pl" || probeItem.id === "pr")) {
            const bracket = PROBE_BRACKETS[S.probeBracket - 1];
            if (bracket) {
                // Map to the actual filename tokens we standardized
                const bracketMap = {
                    micro:   "MicroProbe",
                    bltouch: "BLTouch",
                    eddy:    "BTTEddy",
                    crtouch: "CRTouch",
                    diffir:  "DiffIR",
                    pinda:   "PINDA"
                };
                const name = bracketMap[bracket.id] || bracket.id;
                add("Peripherals", `Common_Parts/SideMount-Probe_Bracket_${name}.stl`);
            }
        }
    }

    // ===== STORE PATHS FOR ZIP / COPY =====
    window._lastStlPaths = stlPaths;

    // ===== RENDER (grouped) =====
    if (files.length === 0) {
        el.classList.add("hidden");
        updateActionButtons();
        return;
    }

    // Group files by category, preserve first-seen order
    const groups = {};
    const order = [];

    files.forEach(f => {
        if (!groups[f.cat]) {
            groups[f.cat] = [];
            order.push(f.cat);
        }
        groups[f.cat].push(f.file);
    });

    let html = "<h3>Required Files</h3>";

    order.forEach(cat => {
        // Skip Note here; we add it ourselves at the end
        if (cat === "Note") return;

        html += `<div class="cat">${cat}</div>`;
        groups[cat].forEach(file => {
            html += `${file}\n`;
        });
    });

    // Note + slim extruder folder button
    if (ext) {
        const extruderUrl = `https://github.com/atrushing/Mini_Stealth/tree/main/Extruders/${encodeURIComponent(ext.folder)}`;
        const label = ext.label;

        html += `<div class="note-block">`;
        html += `<div class="cat">Note</div>`;
        html += `<div class="note-text">Visit the Extruder folder for optional extras (release levers, idler arms, reverse bowden fittings, etc.) and check the readme.md for important assembly details.</div>`;
        html += `<div class="note-actions"><a class="folder-btn" href="${extruderUrl}" target="_blank" rel="noopener noreferrer">📁 ${label} 📁</a></div>`;
        html += `</div>`;
    }

    el.innerHTML = html;
    el.classList.remove("hidden");
    updateActionButtons();
}

function isConfigComplete() {
    // Core requirements
    if (!S.printer || !S.extruder || !S.hotend) return false;

    const pk = printerKey();
    const style = carriageStyle();

    // Carriage required when the printer has a choice
    const carriageOpts = CARRIAGE_OPTIONS[pk] || [];
    if (carriageOpts.length > 1 && !S.carriage) return false;

    // Shroud + fan once hotend is chosen
    if (!S.shroud) return false;
    if (tier() !== "Goliath" && !S.fan) return false;

    // Bridge once extruder is chosen
    if (!S.bridge) return false;
    if (BRIDGES[S.bridge - 1]?.id === "chain" && !S.chainHoles) return false;

    // Optional but nice: LED
    if (!S.led) return false;

    return true;
}

function updateActionButtons() {
    const complete = isConfigComplete();
    ["btn-copy-list", "btn-download-all"].forEach(id => {
        const btn = $(id);
        if (!btn) return;
        btn.classList.toggle("complete", complete);
        btn.classList.toggle("incomplete", !complete);
    });
}

async function downloadAllStls() {
    const paths = window._lastStlPaths || [];
    if (!paths.length) {
        alert("No files to download. Complete a configuration first.");
        return;
    }

    const btn = $("btn-download-all");
    if (btn) {
        btn.disabled = true;
        btn.textContent = "Preparing zip…";
    }

    const zip = new JSZip();
    const folder = zip.folder("MiniStealth_Files");
    let failed = 0;

    for (const path of paths) {
        const url = RAW_BASE + path.split("/").map(encodeURIComponent).join("/");
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(res.status + " " + res.statusText);
            const blob = await res.blob();
            // Keep relative path structure inside the zip
            folder.file(path, blob);
        } catch (err) {
            console.warn("Failed:", path, err);
            failed++;
        }
    }

    if (btn) btn.textContent = "Building zip…";

    const content = await zip.generateAsync({ type: "blob" });
    const stamp = new Date().toISOString().slice(0, 10);
    saveAs(content, `MiniStealth_Config_${stamp}.zip`);

    if (btn) {
        btn.disabled = false;
        btn.textContent = failed
        ? `Download All (.zip) — ${failed} failed`
        : "Download All (.zip)";
    }
}

(async function trackVisit() {
    const el = document.getElementById("visit-count");
    if (!el) return;

    // Use your own namespace/key so it stays unique to this site
    const key = "atrushing-ministealth-configurator";
    const url = `https://countapi.mileshilliard.com/api/v1/hit/${key}`;
    // const url = `https://api.countapi.xyz/hit/github.io/${key}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        el.textContent = data.value ? `${data.value}` : "";
    } catch {
        el.textContent = "";
    }
})();

// Wire the button once
document.addEventListener("DOMContentLoaded", () => {
    const btn = $("btn-download-all");
    if (btn) btn.addEventListener("click", downloadAllStls);
});

async function copyFileList() {
    const el = $("filelist");
    if (!el || el.classList.contains("hidden")) {
        alert("No file list to copy yet.");
        return;
    }

    // Prefer plain text of the list only
    const text = el.innerText.trim();

    try {
        await navigator.clipboard.writeText(text);
        const btn = $("btn-copy-list");
        if (btn) {
            const prev = btn.textContent;
            btn.textContent = "Copied!";
            setTimeout(() => { btn.textContent = prev; }, 1200);
        }
    } catch (err) {
        console.warn(err);
        alert("Could not copy to clipboard.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const copyBtn = $("btn-copy-list");
    const dlBtn   = $("btn-download-all");

    if (copyBtn) copyBtn.addEventListener("click", copyFileList);
    if (dlBtn)   dlBtn.addEventListener("click", downloadAllStls);

    updateActionButtons();
});

// ---------- INIT ----------
function init() {
    const previewImg = $("preview-img");
    previewImg.src = "img/MiniStealth_complete_3010.webp";
    previewImg.style.display = "block";
    $("preview-label").textContent = "Hover over an option to preview"
    update();
}
init();
