# LOSTPROJECT — Image Asset Register v1.0

Status: researched shortlist; not yet downloaded into production assets  
Research date: 2026-12-23  
Preferred library: Unsplash  
Use: temporary source shortlist for the visual build; download approved files into `public/assets/images/` before production release.

## Licensing rules

Unsplash states that photos are free to use for commercial and non-commercial purposes under the Unsplash License. Attribution is not required by that license, but LOSTPROJECT will retain photographer/source credit in this register.

The license does not automatically clear trademarks, recognizable people, artwork or other third-party rights depicted in a photograph. Do not use an image in a way that implies endorsement, sponsorship or partnership. Avoid hero crops where a car manufacturer's logo is prominent. Review each final image before production.

References:
- [Unsplash License](https://unsplash.com/license)
- [Unsplash Terms — image license and third-party rights](https://unsplash.com/terms)
- [Unsplash Help — releases and trademarks](https://help.unsplash.com/en/articles/2612329-releases-and-trademarks)

## Shortlisted photographs

| Asset key | Intended use | Photographer / profile | Unsplash source | Review notes |
|---|---|---|---|---|
| `hero-workshop` | Home hero / workshop | Mustafa Sheikhmouss (page credit also references Xalo Mustafa) | [Black car with open hood in workshop](https://unsplash.com/photos/car-with-open-hood-in-workshop-KZXWlMNuLXU) | Strong industrial workshop image. Inspect crop for visible manufacturer badges before commercial hero use. |
| `tires-tread` | Tires landing / tire knowledge | Marvin Sagisi | [Close-up tire tread pattern](https://unsplash.com/photos/close-up-of-a-car-tire-tread-pattern-HOe10r8DfHs) | Macro tire texture; good for tire section card. |
| `tires-shop` | Tire shop / tires directory | Zoshua Colah | [Person stacking tires in auto shop](https://unsplash.com/photos/person-stacking-tires-in-auto-shop-zabS4vKbCuM) | Real tire-and-wheel shop scene; review any visible logos or identifiable persons. |
| `autocare-foam` | Exterior wash / Autocare | Avenir Visuals | [Man washing car covered in foam](https://unsplash.com/photos/man-washing-a-car-covered-in-foam-8s9GAPUMimY) | Good wash process imagery. Do not imply the person is LOSTPROJECT staff. |
| `autocare-polish` | Paint correction service | RN Studiox Official | [Person polishing black car paint](https://unsplash.com/photos/person-polishing-black-car-paint-QBUZNh6KxUI) | Directly relevant to machine polishing. Verify visible products/logos in crop. |
| `autocare-interior` | Interior care | Luay Barani | [Cleaning a car dashboard with a brush](https://unsplash.com/photos/man-cleaning-car-dashboard-with-brush-pdMgepnEapo) | Vintage/Jaguar-related imagery; use only if brand marks are not prominent and it is not presented as a LOSTPROJECT case study. |
| `maintenance-oil` | Oil service | Dextar Studio | [Mechanic pouring oil into car engine](https://unsplash.com/photos/mechanic-pouring-oil-into-car-engine-gW34cv-Ojjs) | Relevant oil-change process. Do not imply the pictured mechanic is part of the business. |
| `maintenance-workshop` | Maintenance / inspection section | Mustafa Sheikhmouss (page credit also references Xalo Mustafa) | [Mechanic working on a black car in a repair shop](https://unsplash.com/photos/mechanic-repairing-car-in-workshop-e-szzgHNNCs) | Relevant workshop scene. Inspect logos and crop before release. |

## Direct image CDN references for local acquisition

These are source delivery URLs discovered from the Unsplash image pages. They are listed for acquisition and review; production should use locally stored, optimized files rather than remote hotlinks.

- hero-workshop: https://images.unsplash.com/photo-1792792732161-dd85fbb5fd4e?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- tires-tread: https://images.unsplash.com/photo-1763584357116-31a7d0bf389d?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- autocare-foam: https://images.unsplash.com/photo-1769641156620-48f014424c4f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000
- maintenance-workshop: https://images.unsplash.com/photo-1792793178803-455e5a544867?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- autocare-polish: https://images.unsplash.com/photo-1795165315793-854d5acb90c7?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- autocare-interior: https://images.unsplash.com/photo-1771491237209-b89bc7290588?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- maintenance-oil: https://images.unsplash.com/photo-1771340742493-52fbd5476ccb?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000
- tires-shop: https://images.unsplash.com/photo-1786489623872-2ebdfe51297c?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000

## Local file plan

After image review and acquisition:

```text
public/assets/images/
├── hero/
│   └── hero-workshop.webp
├── tires/
│   ├── tires-tread.webp
│   └── tires-shop.webp
├── autocare/
│   ├── autocare-foam.webp
│   ├── autocare-polish.webp
│   └── autocare-interior.webp
└── maintenance/
    ├── maintenance-oil.webp
    └── maintenance-workshop.webp
```

## Production checklist

- [ ] Download the approved original file from the photographer source.
- [ ] Confirm the photo is marked free under the Unsplash License at acquisition time.
- [ ] Inspect the complete photo for trademarks, logos, artwork and recognizable people.
- [ ] Confirm the intended commercial/editorial context does not imply endorsement.
- [ ] Crop and optimize to required display sizes.
- [ ] Save locally in WebP/AVIF where supported, retaining a source original if needed.
- [ ] Add alt text describing only what is visible.
- [ ] Keep photographer, source page, license and retrieval date in this register.
