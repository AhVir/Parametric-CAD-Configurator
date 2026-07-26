import cadquery as cq

from app.core.business import LadderFeatures
from app.models.config import LadderConfig


def _build_rails(config: LadderConfig) -> cq.Workplane:
    rail_radius = config.rail_diameter / 2
    half_width = config.width / 2

    left_rail = (
        cq.Workplane("XY")
        .center(-half_width + rail_radius, 0)
        .circle(rail_radius)
        .extrude(config.height)
    )

    right_rail = (
        cq.Workplane("XY")
        .center(half_width - rail_radius, 0)
        .circle(rail_radius)
        .extrude(config.height)
    )

    return left_rail.union(right_rail)


def _build_rungs(config: LadderConfig) -> cq.Workplane:
    rail_radius = config.rail_diameter / 2
    rung_radius = config.rung_diameter / 2
    clear_width = config.width - config.rail_diameter
    rung_count = max(2, int(config.height // config.rung_spacing))

    ladder_rungs = None

    for index in range(rung_count):
        z_position = (index * config.rung_spacing) + (config.rung_spacing * 0.5)
        rung = (
            cq.Workplane("YZ")
            .workplane(offset=-clear_width / 2)
            .center(0, z_position)
            .circle(rung_radius)
            .extrude(clear_width)
            .translate((rail_radius, 0, 0))
        )

        ladder_rungs = rung if ladder_rungs is None else ladder_rungs.union(rung)

    return ladder_rungs


def _build_support_brackets(config: LadderConfig) -> cq.Workplane:
    bracket_thickness = max(8.0, config.rail_diameter * 0.18)
    bracket_height = max(40.0, config.rail_diameter * 1.2)
    bracket_width = max(80.0, config.width * 0.35)
    half_width = config.width / 2
    offset_z = min(config.height * 0.25, 1200)

    left = (
        cq.Workplane("XY")
        .center(-half_width, 0)
        .rect(bracket_thickness, bracket_width)
        .extrude(bracket_height)
        .translate((0, 0, offset_z))
    )

    right = (
        cq.Workplane("XY")
        .center(half_width, 0)
        .rect(bracket_thickness, bracket_width)
        .extrude(bracket_height)
        .translate((0, 0, offset_z))
    )

    return left.union(right)


def _build_reinforcement(config: LadderConfig) -> cq.Workplane:
    rail_radius = config.rail_diameter / 2
    brace_radius = max(6.0, config.rung_diameter * 0.22)
    brace_length = config.width - (config.rail_diameter * 0.4)
    midpoint = config.height * 0.5

    brace = (
        cq.Workplane("YZ")
        .workplane(offset=-(brace_length / 2))
        .center(0, midpoint)
        .circle(brace_radius)
        .extrude(brace_length)
        .translate((rail_radius * 0.2, 0, 0))
    )

    return brace


def generate_ladder(config: LadderConfig, features: LadderFeatures) -> cq.Workplane:
    ladder = _build_rails(config).union(_build_rungs(config))

    if features.support_brackets:
        ladder = ladder.union(_build_support_brackets(config))

    if features.reinforcement:
        ladder = ladder.union(_build_reinforcement(config))

    return ladder
