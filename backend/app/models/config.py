from pydantic import BaseModel, Field


class LadderConfig(BaseModel):
    height: float = Field(default=3000, gt=0)
    width: float = Field(default=500, gt=0)
    rail_diameter: float = Field(default=40, gt=0)
    rung_diameter: float = Field(default=30, gt=0)
    rung_spacing: float = Field(default=280, gt=0)


class LadderGenerationResponse(BaseModel):
    status: str
    step_file: str
    viewer_file: str
