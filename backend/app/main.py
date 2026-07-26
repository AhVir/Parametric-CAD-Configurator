from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.business import derive_features, validate
from app.api.routes import router
from app.generator.ladder import generate_ladder
from app.models.config import LadderConfig
import cadquery as cq

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)

BACKEND_ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = BACKEND_ROOT / "output"

app.mount("/output", StaticFiles(directory=OUTPUT_DIR), name="output")


def _generate_default_files() -> None:
    config = validate(LadderConfig())
    features = derive_features(config)
    ladder = generate_ladder(config, features)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    cq.exporters.export(ladder, str(OUTPUT_DIR / "ladder.step"))
    cq.exporters.export(ladder, str(OUTPUT_DIR / "ladder.stl"))


@app.on_event("startup")
def startup_export_default_model() -> None:
    _generate_default_files()