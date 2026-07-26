from pathlib import Path

import cadquery as cq
from fastapi import APIRouter

from app.core.business import derive_features, validate
from app.generator.ladder import generate_ladder
from app.models.config import LadderConfig, LadderGenerationResponse


BASE_DIR = Path(__file__).resolve().parents[2]
OUTPUT_DIR = BASE_DIR / "output"
STEP_FILE = OUTPUT_DIR / "ladder.step"
VIEWER_FILE = OUTPUT_DIR / "ladder.stl"


router = APIRouter()

@router.post("/generate")
def generate(config: LadderConfig) -> LadderGenerationResponse:
    validated = validate(config)
    features = derive_features(validated)
    ladder = generate_ladder(validated, features)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    cq.exporters.export(ladder, str(STEP_FILE))
    cq.exporters.export(ladder, str(VIEWER_FILE))

    return LadderGenerationResponse(
        status="success",
        step_file="/output/ladder.step",
        viewer_file="/output/ladder.stl",
    )
