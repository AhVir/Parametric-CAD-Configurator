from dataclasses import dataclass

from fastapi import HTTPException

from app.models.config import LadderConfig


@dataclass(frozen=True)
class LadderFeatures:
    support_brackets: bool = False
    reinforcement: bool = False


def _raise(detail: str) -> None:
    raise HTTPException(status_code=400, detail=detail)


def validate(config: LadderConfig) -> LadderConfig:
    if config.height < 1000:
        _raise("Height below minimum allowed value")

    if config.height > 9000:
        _raise("Height above maximum allowed value")

    if config.width < 300:
        _raise("Width below minimum allowed value")

    if config.width > 1200:
        _raise("Width above maximum allowed value")

    if config.rung_spacing < 180:
        _raise("Rung spacing below minimum allowed value")

    if config.rung_spacing > 350:
        _raise("Rung spacing exceeds maximum allowed value")

    if config.rail_diameter < 25:
        _raise("Rail diameter below minimum allowed value")

    if config.rail_diameter > 90:
        _raise("Rail diameter above maximum allowed value")

    if config.rung_diameter < 20:
        _raise("Rung diameter below minimum allowed value")

    if config.rung_diameter > 60:
        _raise("Rung diameter above maximum allowed value")

    if config.width <= config.rail_diameter * 2:
        _raise("Width must be larger than the rail diameter envelope")

    if config.rung_diameter >= config.rail_diameter:
        _raise("Rung diameter must remain smaller than rail diameter")

    return config


def derive_features(config: LadderConfig) -> LadderFeatures:
    return LadderFeatures(
        support_brackets=config.height > 3500,
        reinforcement=config.height > 5000,
    )
