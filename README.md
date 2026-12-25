# NVISCO Website

Public website for [nvisco.com](https://nvisco.com), an emerging engineering and technology venture working across electronics, robotics, industrial systems and software.

## Hosting

Static HTML, CSS and JavaScript hosted with GitHub Pages and the custom domain configured in `CNAME`. There is no application server or database in this repository.

## Main pages

| File | Purpose |
|---|---|
| `index.html` | Company introduction and main customer entry points |
| `solutions.html` / `engineering.html` | Engineering solution areas |
| `remote-support.html` | Remote troubleshooting and industrial support mission |
| `industries.html` | Customer and industry contexts |
| `work.html` | Selected engineering portfolio material |
| `process.html` | Enquiry-to-delivery customer process |
| `about.html` | Company direction and engineering divisions |
| `start-project.html` | Email-based project and support enquiry form |
| `platform.html` / `dashboard.html` | Clearly labelled future platform concept |
| `standards.html` | Selected engineering references |
| `policies.html` | Website-level working principles and policies |
| `join.html` | Collaboration introduction form |

## Customer enquiries

The project and collaboration forms prepare an email in the visitor's email application. This static site does not store submissions, create customer accounts, or provide an order-management backend. A server-side form service or CRM integration must be configured separately before automated lead storage and notifications can be offered.

## Industrial safety

The website does not provide live machine control. Any future remote industrial access requires customer authorization, suitable site-side gateway architecture, least-privilege access, logging, backups and independent machine safety systems.

## Editing

Edit the HTML, CSS and JavaScript directly. Keep image and video assets in the repository root unless paths are updated consistently. Preview locally with:

```bash
python3 -m http.server 8000
```

## Contact

nvisco.pak@gmail.com
