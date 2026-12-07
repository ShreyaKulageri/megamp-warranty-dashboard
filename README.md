# Megamp Warranty Claims Dashboard

A frontend-only battery warranty claims dashboard built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a modern web browser. No installation, build step, backend, or database is required.

## Features

- 15 fictional sample warranty claims with live summary counts.
- Search by claim number or battery serial number.
- Filter by claim status and clear active filters.
- Claim workflow: New -> Inspection -> Approved or Rejected. Approved and Rejected are final.
- Responsive claims table, status badges, and CSV export.

Claims are held in a JavaScript array and reset to the sample data when the page is reloaded.

## Backend architecture proposal

`backend_architecture.pdf` is a one-page proposal for a possible future Spring Boot and MySQL backend. It is documentation only; this project does not implement a backend or persist claim data.
