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


## Software & Platforms

Software pages show built-in illustrations (`VendorArt`) wherever no file is supplied, so nothing is broken without these. Add real images only when they are licensed (vendor press/brand kit). Paths follow the convention above; then set the `image` field in `content/vendors/<slug>.ts` (the tour/overview components need no change).

Ratios: **overview image** about 3:2 (1536 x 1024 px, webp, shown inside a window frame); **area (tour) image** 4:3 (800 x 600 px or larger, webp; photos fill the box, near-square logos and very wide white diagrams are shown whole); **featured platform images** 1:1 on white or transparent (1000 x 1000 px).

Microsoft: overview, Microsoft 365, Azure, Identity and devices and Windows Server and SQL Server images are done (`public/vendors/microsoft/`). Only the three featured-platform product images below are missing. Logo files are in `public/assets/logos/partners/`.

### Microsoft (`microsoft`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/microsoft/platforms/microsoft-entra-id.webp` | 1:1 | Official product image of Microsoft Entra ID (confirm the name on the vendor site) |
| `public/vendors/microsoft/platforms/microsoft-intune.webp` | 1:1 | Official product image of Microsoft Intune (confirm the name on the vendor site) |
| `public/vendors/microsoft/platforms/windows-server-2025.webp` | 1:1 | Official product image of Windows Server 2025 (confirm the name on the vendor site) |

### VMware (`vmware`)
Done: overview, VMware Cloud Foundation and vSphere Foundation area images (`public/vendors/vmware/*.png`). Remaining files:

| File | Ratio | Should show |
|---|---|---|
| `public/vendors/vmware/families/licensing-review.webp` | 4:3 | Licensing review: Core-based subscription licensing explained, with renewals planned ahead of time |
| `public/vendors/vmware/families/upgrades-and-migrations.webp` | 4:3 | Upgrades and migrations: Planned upgrades, and moves to other platforms where that is the better fit, with testing before cut-over |
| `public/vendors/vmware/platforms/vmware-cloud-foundation.webp` | 1:1 | Official product image of VMware Cloud Foundation (confirm the name on the vendor site) |
| `public/vendors/vmware/platforms/vmware-vsphere-foundation.webp` | 1:1 | Official product image of VMware vSphere Foundation (confirm the name on the vendor site) |
| `public/vendors/vmware/platforms/vmware-vsan.webp` | 1:1 | Official product image of VMware vSAN (confirm the name on the vendor site) |

### Veeam (`veeam`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/veeam/overview.webp` | 3:2 | Illustration of Veeam's main platform areas (no logos of other brands) |
| `public/vendors/veeam/families/veeam-data-platform.webp` | 4:3 | Veeam Data Platform: Backup and recovery for virtual, physical and cloud servers, built around the recovery targets you set |
| `public/vendors/veeam/families/microsoft-365-backup.webp` | 4:3 | Microsoft 365 backup: Veeam Backup for Microsoft 365 protects Exchange, SharePoint, OneDrive and Teams data |
| `public/vendors/veeam/families/ransomware-resilience.webp` | 4:3 | Ransomware resilience: Immutable copies and regular restore tests, so recovery is a rehearsed process and not a first attempt |
| `public/vendors/veeam/families/cloud-workloads.webp` | 4:3 | Cloud workloads: Protection for workloads running in public cloud, through Veeam Data Cloud and related products |
| `public/vendors/veeam/platforms/veeam-data-platform.webp` | 1:1 | Official product image of Veeam Data Platform (confirm the name on the vendor site) |
| `public/vendors/veeam/platforms/veeam-backup-for-microsoft-365.webp` | 1:1 | Official product image of Veeam Backup for Microsoft 365 (confirm the name on the vendor site) |
| `public/vendors/veeam/platforms/veeam-data-cloud.webp` | 1:1 | Official product image of Veeam Data Cloud (confirm the name on the vendor site) |

### Red Hat (`red-hat`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/red-hat/overview.webp` | 3:2 | Illustration of Red Hat's main platform areas (no logos of other brands) |
| `public/vendors/red-hat/families/red-hat-enterprise-linux.webp` | 4:3 | Red Hat Enterprise Linux: A supported Linux platform for servers and applications, with patching and lifecycle planned |
| `public/vendors/red-hat/families/red-hat-openshift.webp` | 4:3 | Red Hat OpenShift: A container platform for building, running and managing modern applications |
| `public/vendors/red-hat/families/ansible-automation-platform.webp` | 4:3 | Ansible Automation Platform: Automation for configuration, provisioning and repetitive operations |
| `public/vendors/red-hat/families/subscriptions-and-support.webp` | 4:3 | Subscriptions and support: Subscription management, support access and renewals, kept clear and in one place |
| `public/vendors/red-hat/platforms/red-hat-enterprise-linux.webp` | 1:1 | Official product image of Red Hat Enterprise Linux (confirm the name on the vendor site) |
| `public/vendors/red-hat/platforms/red-hat-openshift.webp` | 1:1 | Official product image of Red Hat OpenShift (confirm the name on the vendor site) |
| `public/vendors/red-hat/platforms/red-hat-ansible-automation-platform.webp` | 1:1 | Official product image of Red Hat Ansible Automation Platform (confirm the name on the vendor site) |

### Adobe (`adobe`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/adobe/overview.webp` | 3:2 | Illustration of Adobe's main platform areas (no logos of other brands) |
| `public/vendors/adobe/families/creative-cloud.webp` | 4:3 | Creative Cloud: Photoshop, Illustrator, InDesign and more for design and marketing teams, with plans matched to each role |
| `public/vendors/adobe/families/acrobat.webp` | 4:3 | Acrobat: PDF creation, editing and collaboration for every department |
| `public/vendors/adobe/families/adobe-acrobat-sign.webp` | 4:3 | Adobe Acrobat Sign: Electronic signing for faster, trackable approval workflows |
| `public/vendors/adobe/families/licensing-and-admin-console.webp` | 4:3 | Licensing and Admin Console: Plans, users and renewals managed in one place with the Adobe Admin Console |
| `public/vendors/adobe/platforms/creative-cloud-pro.webp` | 1:1 | Official product image of Creative Cloud Pro (confirm the name on the vendor site) |
| `public/vendors/adobe/platforms/adobe-acrobat-pro.webp` | 1:1 | Official product image of Adobe Acrobat Pro (confirm the name on the vendor site) |
| `public/vendors/adobe/platforms/adobe-acrobat-sign.webp` | 1:1 | Official product image of Adobe Acrobat Sign (confirm the name on the vendor site) |

### Acronis (`acronis`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/acronis/overview.webp` | 3:2 | Illustration of Acronis's main platform areas (no logos of other brands) |
| `public/vendors/acronis/families/backup-and-recovery.webp` | 4:3 | Backup and recovery: Backup for workstations, servers, virtual machines and Microsoft 365, with recovery planned in advance |
| `public/vendors/acronis/families/anti-malware-and-ransomware-protection.webp` | 4:3 | Anti-malware and ransomware protection: Protection against malware and ransomware, delivered by the same agent as backup |
| `public/vendors/acronis/families/disaster-recovery.webp` | 4:3 | Disaster recovery: Failover to cloud or a secondary site, with runbooks agreed and tested ahead of time |
| `public/vendors/acronis/families/central-management.webp` | 4:3 | Central management: One console for protection status, policies and reporting across your devices |
| `public/vendors/acronis/platforms/acronis-cyber-protect.webp` | 1:1 | Official product image of Acronis Cyber Protect (confirm the name on the vendor site) |
| `public/vendors/acronis/platforms/acronis-cyber-protect-cloud.webp` | 1:1 | Official product image of Acronis Cyber Protect Cloud (confirm the name on the vendor site) |
| `public/vendors/acronis/platforms/acronis-cyber-infrastructure.webp` | 1:1 | Official product image of Acronis Cyber Infrastructure (confirm the name on the vendor site) |

### Avaya (`avaya`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/avaya/overview.webp` | 3:2 | Illustration of Avaya's main platform areas (no logos of other brands) |
| `public/vendors/avaya/families/unified-communications.webp` | 4:3 | Unified communications: Telephony and collaboration on Avaya Aura and IP Office, reviewed and supported for your sites |
| `public/vendors/avaya/families/contact-centre.webp` | 4:3 | Contact centre: Routing, agent tools and reporting for teams that handle customer calls and messages |
| `public/vendors/avaya/families/integration.webp` | 4:3 | Integration: Connecting communications to your directories, CRM and other business systems |
| `public/vendors/avaya/families/support-and-upgrades.webp` | 4:3 | Support and upgrades: Maintenance, upgrades and migration planning, so changes are scheduled and not forced |
| `public/vendors/avaya/platforms/avaya-infinity.webp` | 1:1 | Official product image of Avaya Infinity (confirm the name on the vendor site) |
| `public/vendors/avaya/platforms/avaya-aura.webp` | 1:1 | Official product image of Avaya Aura (confirm the name on the vendor site) |
| `public/vendors/avaya/platforms/avaya-ip-office.webp` | 1:1 | Official product image of Avaya IP Office (confirm the name on the vendor site) |

### Ribbon (`ribbon`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/ribbon/overview.webp` | 3:2 | Illustration of Ribbon's main platform areas (no logos of other brands) |
| `public/vendors/ribbon/families/session-border-controllers.webp` | 4:3 | Session border controllers: Secure interconnection between your voice platforms and carriers, in hardware or software form |
| `public/vendors/ribbon/families/microsoft-teams-calling.webp` | 4:3 | Microsoft Teams calling: Direct Routing to bring telephone calling into Microsoft Teams, designed and tested with you |
| `public/vendors/ribbon/families/voice-networking.webp` | 4:3 | Voice networking: Routing and interworking across older and IP voice systems during gradual change |
| `public/vendors/ribbon/families/design-and-deployment.webp` | 4:3 | Design and deployment: Design, configuration and testing of voice connectivity, with documentation handed over |
| `public/vendors/ribbon/platforms/ribbon-sbc-swe.webp` | 1:1 | Official product image of Ribbon SBC SWe (confirm the name on the vendor site) |
| `public/vendors/ribbon/platforms/ribbon-sbc-swe-edge.webp` | 1:1 | Official product image of Ribbon SBC SWe Edge (confirm the name on the vendor site) |
| `public/vendors/ribbon/platforms/ribbon-sbc-5400.webp` | 1:1 | Official product image of Ribbon SBC 5400 (confirm the name on the vendor site) |

### Veritas (`veritas`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/veritas/overview.webp` | 3:2 | Illustration of Veritas's main platform areas (no logos of other brands) |
| `public/vendors/veritas/families/netbackup.webp` | 4:3 | NetBackup: Enterprise backup and recovery, now part of Cohesity, reviewed against your current environment |
| `public/vendors/veritas/families/backup-exec.webp` | 4:3 | Backup Exec: Backup and recovery for smaller environments, now part of Arctera |
| `public/vendors/veritas/families/infoscale.webp` | 4:3 | InfoScale: Availability and resilience software, now part of Arctera, reviewed for where it still fits |
| `public/vendors/veritas/families/health-checks-and-upgrades.webp` | 4:3 | Health checks and upgrades: Reviews, upgrades and support for your backup estate, with change planned and documented |
| `public/vendors/veritas/platforms/netbackup.webp` | 1:1 | Official product image of NetBackup (confirm the name on the vendor site) |
| `public/vendors/veritas/platforms/backup-exec.webp` | 1:1 | Official product image of Backup Exec (confirm the name on the vendor site) |
| `public/vendors/veritas/platforms/infoscale.webp` | 1:1 | Official product image of InfoScale (confirm the name on the vendor site) |

### Logitech (`logitech`)
| File | Ratio | Should show |
|---|---|---|
| `public/vendors/logitech/overview.webp` | 3:2 | Illustration of Logitech's main platform areas (no logos of other brands) |
| `public/vendors/logitech/families/video-conferencing-rooms.webp` | 4:3 | Video conferencing rooms: Room systems such as Rally Bar and MeetUp for spaces from huddle rooms to boardrooms |
| `public/vendors/logitech/families/microsoft-teams-and-zoom-rooms.webp` | 4:3 | Microsoft Teams and Zoom rooms: Room setups built around Microsoft Teams Rooms and Zoom Rooms, with controllers such as Logitech Tap |
| `public/vendors/logitech/families/personal-devices.webp` | 4:3 | Personal devices: Webcams and headsets, such as Brio and Zone, for people who work from home or desks |
| `public/vendors/logitech/families/room-design-and-installation.webp` | 4:3 | Room design and installation: Room assessment, installation and device management, so every room starts meetings the same way |
| `public/vendors/logitech/platforms/logitech-rally-bar.webp` | 1:1 | Official product image of Logitech Rally Bar (confirm the name on the vendor site) |
| `public/vendors/logitech/platforms/logitech-tap-ip.webp` | 1:1 | Official product image of Logitech Tap IP (confirm the name on the vendor site) |
| `public/vendors/logitech/platforms/logitech-brio.webp` | 1:1 | Official product image of Logitech Brio (confirm the name on the vendor site) |
