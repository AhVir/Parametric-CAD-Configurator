# CAD Configurator

A full-stack parametric CAD configurator for generating and previewing industrial ladder models.

The backend uses FastAPI and CadQuery to validate ladder dimensions and export CAD files. The frontend uses React, Vite, Three.js, and React Three Fiber to provide a browser-based configuration panel and STL preview.

## Features

- Parametric ladder configuration for height, width, rail diameter, rung diameter, and rung spacing
- Backend business-rule validation before model generation
- CadQuery generation with STEP export for CAD workflows
- STL export served to the frontend for interactive 3D preview
- React configurator UI with generate, retry, reload, fit camera, and reset camera controls
- Three.js viewer with orbit controls, lighting, grid, and backend-generated model loading

## Project Structure

```text
backend/
  app/
    api/          FastAPI routes
    core/         Business validation and derived feature logic
    generator/    CadQuery model generation
    models/       Pydantic request and response models
  output/         Generated STEP and STL files

frontend/
  src/
    api/          Axios client and backend calls
    components/   Shared UI components
    hooks/        Configurator state management
    pages/        Main configurator page
    scene/        Three.js viewer and STL model loading
```

## Requirements

- Python 3.12
- Node.js and npm
- CadQuery-compatible system environment

## Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend runs at:

```text
http://127.0.0.1:8000
```

Useful endpoints:

- `POST /generate` generates `ladder.step` and `ladder.stl`
- `GET /output/ladder.step` downloads the latest STEP file
- `GET /output/ladder.stl` serves the latest STL preview file

## Frontend Setup

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend usually runs at:

```text
http://127.0.0.1:5173
```

If Vite reports that port `5173` is in use, use the alternate URL shown in the terminal.

## Configuration

The frontend defaults to this backend URL:

```text
http://localhost:8000
```

To override it, create a frontend environment file such as `frontend/.env.local`:

```bash
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## Verification

Backend syntax check:

```bash
cd backend
.venv/bin/python -m py_compile app/main.py app/api/routes.py app/core/business.py app/generator/ladder.py app/models/config.py
```

Frontend checks:

```bash
cd frontend
npm run lint
npm run build
```

## Notes

- Generated CAD files are written to `backend/output/`.
- The STL is generated in millimeters by CadQuery and scaled to meters in the Three.js viewer.
- The viewer rotates the CadQuery Z-up model into Three.js Y-up orientation so the ladder stands upright in the scene.
