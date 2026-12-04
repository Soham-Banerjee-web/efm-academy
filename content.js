
/*
 * EFM Academy
 * Central academic content registry
 */

const content = {
    "Mathematical Foundations": [
        ["Trigonometry"],
        ["Hyperbolic functions"],
        ["Differentiation"],
        ["Integration"],
        ["Vectors"],
        ["Partial derivatives"],
        ["Gradient and divergence"],
        ["Curl"],
        ["Ordinary differential equations"],
        ["Partial differential equations"],
        ["Fourier analysis"],
        ["Numerical root finding"]
    ],

    "Fluid Mechanics Fundamentals · CIVE70073": [
        ["Fluid properties"],
        ["Hydrostatics"],
        ["Hydrostatic forces"],
        ["Continuity"],
        ["Momentum conservation"],
        ["Bernoulli equation"],
        ["Navier–Stokes equations"],
        ["Dimensional analysis"],
        ["Boundary layers"],
        ["Turbulence"]
    ],

    "Computational Fluid Dynamics · CIVE70074": [
        ["Governing equations"],
        ["Finite differences"],
        ["Finite volumes"],
        ["Mesh generation"],
        ["Boundary conditions"],
        ["Pressure–velocity coupling"],
        ["Time stepping"],
        ["Numerical stability"],
        ["Turbulence models"],
        ["OpenFOAM"],
        ["Grid convergence"],
        ["Verification and validation"]
    ],

    "Wave Mechanics · CIVE70076": [
        ["Wave description"],
        ["Potential flow"],
        ["Boundary conditions"],
        ["Airy wave theory"],
        ["Dispersion relation"],
        ["Particle kinematics"],
        ["Wave pressure"],
        ["Energy and group velocity"],
        ["Shoaling"],
        ["Stokes waves"],
        ["Random waves"],
        ["Spectra and directionality"]
    ],

    "Buoyancy-Driven Flows · CIVE70077": [
        ["Buoyancy"],
        ["Boussinesq approximation"],
        ["Emptying boxes"],
        ["Jets"],
        ["Plumes"],
        ["Thermals"],
        ["Filling boxes"],
        ["Instability"],
        ["Convection"],
        ["Internal waves"],
        ["Gravity currents"],
        ["Stratified turbulence and mixing"]
    ],

    "Hydrodynamic Loading · CIVE70080": [
        ["Load regimes"],
        ["Drag"],
        ["Lift"],
        ["Vortex shedding"],
        ["Added mass"],
        ["Morison equation"],
        ["Diffraction"],
        ["Base shear"],
        ["Overturning moment"],
        ["Jacket structures"],
        ["Slamming"],
        ["Reliability"]
    ],

    "Sediment Transport · CIVE70075": [
        ["Advection"],
        ["Diffusion"],
        ["Advection–diffusion"],
        ["Particle forces"],
        ["Settling velocity"],
        ["River hydrodynamics"],
        ["Shields parameter"],
        ["Bedload"],
        ["Suspended load and Rouse profile"],
        ["Morphodynamics"]
    ],

    "Examinations and Revision": [
        ["Mathematical formula sheet"],
        ["Fluid mechanics formula sheet"],
        ["CFD formula sheet"],
        ["Wave mechanics formula sheet"],
        ["Buoyancy-driven flows formula sheet"],
        ["Hydrodynamic loading formula sheet"],
        ["Sediment transport formula sheet"],
        ["Mock examinations"],
        ["Worked examination solutions"]
    ]
};

/*
 * Register a complete academic module.
 */
function registerModule(moduleName, lessons) {
    if (!Object.prototype.hasOwnProperty.call(content, moduleName)) {
        throw new Error("Unknown module: " + moduleName);
    }

    content[moduleName] = lessons;
}

/*
 * Register or replace an individual chapter.
 */
function registerLesson(moduleName, title, body) {
    if (!Object.prototype.hasOwnProperty.call(content, moduleName)) {
        throw new Error("Unknown module: " + moduleName);
    }

    const lessons = content[moduleName];
    const index = lessons.findIndex(lesson => lesson[0] === title);

    if (index >= 0) {
        lessons[index] = [title, body];
    } else {
        lessons.push([title, body]);
    }
}
