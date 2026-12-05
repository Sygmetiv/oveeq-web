# Vendor assets checklist

Files below do not exist yet. Until they are added, the page shows a vendor-tinted placeholder panel (never a broken image).
Put each file under `public/` at the exact path. Do not take images from reseller or competitor sites; use the vendor's brand/press kit or licensed photos, and confirm the licence and the vendor's brand guidelines.

Ratios and sizes follow Dell and Cisco: **intro image** is a square-ish illustration, about 1:1 (1200 x 1200 px, webp); **family images** are **4:3** (at least 800 x 600 px, webp, under about 120 KB); **product images** are 1:1 on white or transparent (1000 x 1000 px).

## HPE / Aruba (`hpe-aruba`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/hpe-aruba/intro.webp` | 1:1 | Illustration of a network switch, a wireless access point and a shield (wired, wireless, secure access) |
| `public/vendors/hpe-aruba/families/cx-switching.webp` | 4:3 | Network switch with cabling in a rack |
| `public/vendors/hpe-aruba/families/wi-fi-access-points.webp` | 4:3 | Wi-Fi access point or Wi-Fi signal over an office floor |
| `public/vendors/hpe-aruba/families/network-access-control.webp` | 4:3 | Padlock/shield over connected devices |
| `public/vendors/hpe-aruba/families/central-management.webp` | 4:3 | Dashboard showing network health across sites |

## Synology (`synology`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/synology/intro.webp` | 1:1 | Illustration of a NAS with backup and surveillance symbols |
| `public/vendors/synology/families/nas-storage.webp` | 4:3 | Desktop NAS with drive bays |
| `public/vendors/synology/families/backup.webp` | 4:3 | Servers and laptops backing up to a NAS |
| `public/vendors/synology/families/surveillance.webp` | 4:3 | IP camera and monitor with several video feeds |
| `public/vendors/synology/families/setup-support.webp` | 4:3 | Engineer configuring a NAS in an equipment room |

## ExaGrid (`exagrid`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/exagrid/intro.webp` | 1:1 | Illustration of a backup storage appliance with a protected recovery layer |
| `public/vendors/exagrid/families/tiered-backup-storage.webp` | 4:3 | Backup storage appliances in a rack |
| `public/vendors/exagrid/families/ransomware-recovery.webp` | 4:3 | Padlock over a backup storage appliance |
| `public/vendors/exagrid/families/backup-software-integration.webp` | 4:3 | Backup software connecting to a storage appliance |
| `public/vendors/exagrid/families/scale-out-growth.webp` | 4:3 | Several appliances stacked as one scale-out system |

## KEMP (`kemp`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/kemp/intro.webp` | 1:1 | Illustration of a load balancer distributing traffic across servers |
| `public/vendors/kemp/families/load-balancing.webp` | 4:3 | Traffic distributed across a group of servers |
| `public/vendors/kemp/families/web-application-firewall.webp` | 4:3 | Shield in front of web application servers |
| `public/vendors/kemp/families/global-server-load-balancing.webp` | 4:3 | Map with several connected sites |
| `public/vendors/kemp/families/deployment-options.webp` | 4:3 | Hardware appliance beside virtual and cloud icons |

## Radware (`radware`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/radware/intro.webp` | 1:1 | Illustration of an application delivery controller and a shield blocking attack traffic |
| `public/vendors/radware/families/application-delivery.webp` | 4:3 | Delivery controller in front of several servers |
| `public/vendors/radware/families/ddos-protection.webp` | 4:3 | Shield blocking a flood of attack traffic |
| `public/vendors/radware/families/web-application-security.webp` | 4:3 | Web application firewall in front of web apps |
| `public/vendors/radware/families/monitoring.webp` | 4:3 | Dashboard showing traffic and attack activity |

## F5 (`f5`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/f5/intro.webp` | 1:1 | Illustration of application traffic passing through a delivery and security layer |
| `public/vendors/f5/families/big-ip-traffic-management.webp` | 4:3 | Application traffic balanced across servers |
| `public/vendors/f5/families/application-security.webp` | 4:3 | Shield protecting web applications and APIs |
| `public/vendors/f5/families/nginx.webp` | 4:3 | Containerised apps behind a reverse proxy |
| `public/vendors/f5/families/multi-cloud-delivery.webp` | 4:3 | Apps across several clouds and data centres |

## Schneider Electric (`schneider-electric`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/schneider-electric/intro.webp` | 1:1 | Illustration of a UPS, an equipment rack and a monitoring dashboard |
| `public/vendors/schneider-electric/families/ups-systems.webp` | 4:3 | UPS units beside equipment racks |
| `public/vendors/schneider-electric/families/racks-power-distribution.webp` | 4:3 | Rack cabinets with rack PDUs |
| `public/vendors/schneider-electric/families/monitoring.webp` | 4:3 | Dashboard showing power and equipment status |
| `public/vendors/schneider-electric/families/maintenance.webp` | 4:3 | Engineer servicing a UPS in an equipment room |

## Panduit (`panduit`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/panduit/intro.webp` | 1:1 | Illustration of structured cabling, a patch panel and an overhead pathway |
| `public/vendors/panduit/families/copper-fibre-cabling.webp` | 4:3 | Patch panel with neat copper and fibre cables |
| `public/vendors/panduit/families/cabinets-cable-management.webp` | 4:3 | Network cabinet with organised cabling |
| `public/vendors/panduit/families/pathways.webp` | 4:3 | Overhead cable pathway above cabinets |
| `public/vendors/panduit/families/installation-testing.webp` | 4:3 | Engineer testing a network cable link |

Also optional: `public/assets/logos/partners/schneiderelectric-on-dark.*` (a dark-background Schneider Electric logo). Featured-platform cards for Schneider Electric and Panduit use placeholder panels until product images (1:1, white or transparent background) are supplied.


## Loose files in `public/vendors/cisco/`
These five PNGs are **not referenced anywhere in the code or CSS** (the page uses the webp files in `families/`). Nothing was deleted; remove them when you agree.
- `Switching and routing.png`
- `wireless.png`
- `network security.png`
- `Identity and access.png`
- `collabration.png` (typo in the name)


## Cybersecurity logos (`content/vendors/*.ts`)
No photos are needed for the Cybersecurity pages (capabilities use icons, platforms use built-in illustrations). Logo files to check:
- `linkshadow-on-dark.png`: the right edge is cut off (the final "W" is clipped). Please supply a corrected or official light-on-dark logo.
- CrowdStrike and GFI Software: the light-on-dark logos are recoloured versions; replace them with official on-dark files if the brand guidelines require it.
- BeyondTrust featured platforms use descriptive names with a "Placeholder" badge until the official product names are confirmed.
