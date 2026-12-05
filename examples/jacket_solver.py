from dataclasses import dataclass

import numpy as np
import matplotlib.pyplot as plt

from scipy.optimize import brentq


@dataclass
class Member:

    name: str
    group: str
    start: tuple
    end: tuple
    diameter: float


@dataclass
class Environment:

    depth: float = 40.0
    height: float = 12.0
    period: float = 10.0

    current: float = 1.6

    wave_heading: float = 0.0
    current_heading: float = 0.0

    rho: float = 1025.0
    gravity: float = 9.81

    CD: float = 1.2
    CM: float = 0.8


def build_jacket(
    width=30.0,
    height=52.0,
    lower=5.0,
    upper=47.0
):

    if not 0 <= lower < upper <= height:
        raise ValueError("Invalid member elevations")

    if width <= 0:
        raise ValueError("Invalid jacket width")

    b = width/2

    corners = [
        (-b, -b),
        ( b, -b),
        ( b,  b),
        (-b,  b)
    ]

    members = []

    # Four vertical columns.

    for i, (x, y) in enumerate(corners):

        members.append(
            Member(
                name="Column_"+str(i+1),
                group="columns",
                start=(x, y, 0.0),
                end=(x, y, height),
                diameter=4.0
            )
        )

    # Eight horizontal members:
    # four at each selected elevation.

    for level, z in [
        ("Lower", lower),
        ("Upper", upper)
    ]:

        for i in range(4):

            x1, y1 = corners[i]
            x2, y2 = corners[(i+1) % 4]

            members.append(
                Member(
                    name=level+"_"+str(i+1),
                    group="horizontal",
                    start=(x1, y1, z),
                    end=(x2, y2, z),
                    diameter=2.0
                )
            )

    # One diagonal brace on each face.

    for i in range(4):

        x1, y1 = corners[i]
        x2, y2 = corners[(i+1) % 4]

        members.append(
            Member(
                name="Brace_"+str(i+1),
                group="diagonal",
                start=(x1, y1, lower),
                end=(x2, y2, upper),
                diameter=1.0
            )
        )

    return members


def wave_number(env):

    omega = 2*np.pi/env.period

    def residual(k):

        return (
            env.gravity*k*np.tanh(k*env.depth)
            - omega**2
        )

    upper = omega**2/env.gravity

    for _ in range(100):
        value = residual(upper)

        if not np.isfinite(value):
            raise ArithmeticError(
                "Non-finite dispersion residual"
            )

        if value >= 0:
            break

        upper *= 2
    else:
        raise RuntimeError(
            "Unable to bracket dispersion root"
        )

    return brentq(residual, 0, upper)


def clip_member(member, depth):

    p = np.asarray(member.start, dtype=float)
    q = np.asarray(member.end, dtype=float)

    v = q-p

    if np.linalg.norm(v) == 0:

        raise ValueError("Zero-length member")

    if abs(v[2]) < 1e-12:

        if 0 <= p[2] <= depth:

            return p, q

        return None

    a = -p[2]/v[2]
    b = (depth-p[2])/v[2]

    lo = max(0.0, min(a, b))
    hi = min(1.0, max(a, b))

    if hi <= lo:

        return None

    return p+lo*v, p+hi*v


def incident_kinematics(
    r, t, env, k, mode
):

    x, y, Z = r.T

    omega = 2*np.pi/env.period
    a = env.height/2

    alpha = np.radians(env.wave_heading)
    beta = np.radians(env.current_heading)

    ew = np.array([
        np.cos(alpha),
        np.sin(alpha),
        0.0
    ])

    ec = np.array([
        np.cos(beta),
        np.sin(beta),
        0.0
    ])

    phase = (
        omega*t[None, :]
        - k*(x*np.cos(alpha)+y*np.sin(alpha))[:, None]
    )

    # Stable hyperbolic ratios.

    q = k*env.depth

    denominator = -np.expm1(-2*q)

    common = np.exp(k*(Z-env.depth))

    C = (
        common*(1+np.exp(-2*k*Z))
        /denominator
    )

    S = (
        common*(-np.expm1(-2*k*Z))
        /denominator
    )

    velocity = np.zeros((len(r), len(t), 3))
    acceleration = np.zeros_like(velocity)

    if mode in ("wave", "combined"):

        uh = a*omega*C[:, None]*np.sin(phase)

        w = a*omega*S[:, None]*np.cos(phase)

        ah = (
            a*omega**2*C[:, None]*np.cos(phase)
        )

        az = (
            -a*omega**2*S[:, None]*np.sin(phase)
        )

        velocity += uh[:, :, None]*ew

        velocity[:, :, 2] += w

        acceleration += ah[:, :, None]*ew

        acceleration[:, :, 2] += az

    if mode in ("current", "combined"):

        velocity += env.current*ec

    return velocity, acceleration


def member_load(
    member, t, env, k,
    mode="combined",
    n=201,
    reference=(0, 0, 0)
):

    if mode not in ("wave", "current", "combined"):

        raise ValueError("Unknown loading mode")

    if n < 2:

        raise ValueError("At least two points required")

    clipped = clip_member(member, env.depth)

    if clipped is None:

        zeros = np.zeros((len(t), 3))

        return zeros.copy(), zeros.copy()

    p, q = clipped

    length = np.linalg.norm(q-p)

    axis = (q-p)/length

    s = np.linspace(0, length, n)

    r = p+s[:, None]*axis

    P = np.eye(3)-np.outer(axis, axis)

    u, acceleration = incident_kinematics(
        r, t, env, k, mode
    )

    un = u @ P
    an = acceleration @ P

    speed = np.linalg.norm(
        un,
        axis=-1,
        keepdims=True
    )

    D = member.diameter

    area = np.pi*D**2/4

    drag = (
        0.5*env.rho*env.CD*D
        *speed*un
    )

    inertia = (
        env.rho*env.CM*area*an
    )

    force_density = drag+inertia

    lever = (
        r-np.asarray(reference)
    )[:, None, :]

    moment_density = np.cross(
        lever,
        force_density
    )

    F = np.trapezoid(
        force_density,
        s,
        axis=0
    )

    M = np.trapezoid(
        moment_density,
        s,
        axis=0
    )

    return F, M


def solve_jacket(
    members,
    env,
    mode="combined",
    n_space=201,
    n_time=721
):

    if min(
        env.depth,
        env.period,
        env.rho,
        env.gravity
    ) <= 0:

        raise ValueError("Invalid environment")

    if min(env.height, env.CD, env.CM) < 0:

        raise ValueError("Invalid coefficients")

    if min(n_space, n_time) < 2:

        raise ValueError("Insufficient resolution")

    t = np.linspace(
        0, env.period, n_time
    )

    k = wave_number(env)

    groups = {}

    for group in [
        "columns",
        "horizontal",
        "diagonal"
    ]:

        groups[group] = {
            "F": np.zeros((n_time, 3)),
            "M": np.zeros((n_time, 3))
        }

    individual = {}

    for member in members:

        F, M = member_load(
            member,
            t,
            env,
            k,
            mode,
            n_space
        )

        groups[member.group]["F"] += F
        groups[member.group]["M"] += M

        individual[member.name] = {
            "F": F,
            "M": M
        }

    total_F = sum(
        group["F"]
        for group in groups.values()
    )

    total_M = sum(
        group["M"]
        for group in groups.values()
    )

    horizontal_force = np.linalg.norm(
        total_F[:, :2],
        axis=1
    )

    overturning = np.linalg.norm(
        total_M[:, :2],
        axis=1
    )

    peak_index = np.argmax(overturning)

    peak_vector = total_M[peak_index, :2]

    peak_magnitude = overturning[peak_index]

    contributions = {}

    if peak_magnitude > 0:

        direction = peak_vector/peak_magnitude

        for name, group in groups.items():

            projected = (
                group["M"][peak_index, :2]
                @ direction
            )

            contributions[name] = (
                100*projected/peak_magnitude
            )

    return {
        "time": t,
        "k": k,
        "wavelength": 2*np.pi/k,
        "F": total_F,
        "M": total_M,
        "groups": groups,
        "individual": individual,
        "peak_base_shear": np.max(horizontal_force),
        "peak_overturning": peak_magnitude,
        "peak_time": t[peak_index],
        "contributions": contributions
    }


if __name__ == "__main__":

    members = build_jacket()

    env = Environment()

    assert len(members) == 16

    for mode in ["wave", "current", "combined"]:

        result = solve_jacket(
            members,
            env,
            mode
        )

        print()
        print("Loading case:", mode)

        print(
            "Wavelength:",
            result["wavelength"]
        )

        print(
            "Peak base shear (MN):",
            result["peak_base_shear"]/1e6
        )

        print(
            "Peak overturning (MN m):",
            result["peak_overturning"]/1e6
        )

        print(
            "Peak time:",
            result["peak_time"]
        )

        print(
            "Member contributions:",
            result["contributions"]
        )

        if result["contributions"]:

            assert np.isclose(
                sum(result["contributions"].values()),
                100.0
            )

        plt.plot(
            result["time"],
            result["M"][:, 1]/1e6,
            label=mode
        )

    plt.xlabel("Time (s)")
    plt.ylabel("Signed y-axis moment (MN m)")
    plt.grid(alpha=0.3)
    plt.legend()
    plt.show()
