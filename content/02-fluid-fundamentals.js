
registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Fluid properties", String.raw`

<h2>Chapter 1 — Fluid Properties</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical difference between solids and fluids.</li>
<li>Calculate density, specific weight and specific gravity.</li>
<li>Understand dynamic and kinematic viscosity.</li>
<li>Distinguish Newtonian and non-Newtonian fluids.</li>
<li>Understand compressibility, surface tension and vapour pressure.</li>
<li>Identify the appropriate fluid properties for engineering calculations.</li>
</ul>
</div>

<h2>1.1 What is a fluid?</h2>

<p>A fluid is a substance that continuously deforms under an applied shear stress, however small that stress may be.</p>

<p>A solid can resist a sustained shear stress by deforming to a new equilibrium configuration. A fluid cannot maintain such a static equilibrium under shear stress.</p>

<table>
<tr><th>Property</th><th>Solid</th><th>Liquid</th><th>Gas</th></tr>
<tr><td>Shape</td><td>Usually fixed</td><td>Container dependent</td><td>Container dependent</td></tr>
<tr><td>Volume</td><td>Approximately fixed</td><td>Approximately fixed</td><td>Variable</td></tr>
<tr><td>Static shear resistance</td><td>Yes</td><td>No</td><td>No</td></tr>
<tr><td>Compressibility</td><td>Generally low</td><td>Generally low</td><td>Relatively high</td></tr>
</table>

<h2>1.2 Continuum hypothesis</h2>

<p>Although fluids consist of individual molecules, engineering fluid mechanics usually treats them as continuous substances.</p>

<p>Density, pressure and velocity are therefore defined as continuous fields:</p>

\[
\rho=\rho(x,y,z,t)
\]

\[
p=p(x,y,z,t)
\]

\[
\mathbf{u}=\mathbf{u}(x,y,z,t)
\]

<p>The validity of this assumption can be assessed using the Knudsen number:</p>

\[
Kn=\frac{\lambda_m}{L}
\]

<p>where the molecular mean free path is represented by \(\lambda_m\), and L is a characteristic macroscopic length.</p>

<p>The continuum approximation is generally appropriate when the Knudsen number is much smaller than one.</p>

<h2>1.3 Density</h2>

<div class="definition">
<p>Density is mass per unit volume.</p>

\[
\boxed{\rho=\frac{m}{V}}
\]

<p>SI unit: kilograms per cubic metre.</p>
</div>

<table>
<tr><th>Fluid</th><th>Representative density</th></tr>
<tr><td>Fresh water</td><td>1000 kg/m³</td></tr>
<tr><td>Seawater</td><td>1025 kg/m³</td></tr>
<tr><td>Air near sea level at 20°C</td><td>1.20 kg/m³</td></tr>
<tr><td>Mercury</td><td>13534 kg/m³</td></tr>
</table>

<p>These values are approximate. Actual density depends on temperature, pressure and composition.</p>

<div class="worked-example">
<h3>Example 1 — Mass of seawater</h3>

<p>Determine the mass of 15 cubic metres of seawater.</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
V=15\ \mathrm{m^3}
\]

<p>Rearrange the density equation:</p>

\[
m=\rho V
\]

\[
m=1025(15)
\]

\[
\boxed{m=15375\ \mathrm{kg}}
\]

</div>

<h2>1.4 Specific weight</h2>

<p>Specific weight is the gravitational weight per unit volume.</p>

\[
\boxed{\gamma=\rho g}
\]

<p>Its SI unit is newtons per cubic metre.</p>

<p>For seawater:</p>

\[
\gamma=1025(9.81)
\]

\[
\gamma=10055.25\ \mathrm{N/m^3}
\]

<p>Density measures mass per volume, whereas specific weight measures gravitational force per volume.</p>

<h2>1.5 Specific gravity</h2>

<p>Specific gravity is the ratio of a substance's density to a reference density.</p>

\[
SG=\frac{\rho}{\rho_{\mathrm{ref}}}
\]

<p>For liquids, water is commonly used as the reference.</p>

<p>Using a reference water density of 1000 kg/m³:</p>

\[
SG_{\mathrm{mercury}}
=\frac{13534}{1000}
=13.534
\]

<p>Specific gravity is dimensionless.</p>

<h2>1.6 Viscosity</h2>

<p>Viscosity describes a fluid's resistance to deformation through relative motion between neighbouring fluid layers.</p>

<p>Consider fluid between two parallel plates. The lower plate is stationary, while the upper plate moves horizontally with velocity U.</p>

<svg viewBox="0 0 600 260" width="100%" role="img" aria-label="Linear Couette flow velocity profile">
<defs>
<marker id="viscArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0 L7 3.5 L0 7 Z" fill="#2563eb"/>
</marker>
</defs>
<rect x="70" y="55" width="460" height="150" fill="#60a5fa" opacity="0.15"/>
<rect x="70" y="40" width="460" height="15" fill="#64748b"/>
<rect x="70" y="205" width="460" height="15" fill="#64748b"/>
<g stroke="#2563eb" stroke-width="3" marker-end="url(#viscArrow)">
<line x1="110" y1="180" x2="165" y2="180"/>
<line x1="110" y1="150" x2="230" y2="150"/>
<line x1="110" y1="120" x2="295" y2="120"/>
<line x1="110" y1="90" x2="360" y2="90"/>
<line x1="110" y1="60" x2="425" y2="60"/>
<line x1="320" y1="25" x2="470" y2="25"/>
</g>
<line x1="110" y1="205" x2="435" y2="55" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
<g fill="currentColor" font-size="15">
<text x="80" y="25">Moving plate</text>
<text x="480" y="25">U</text>
<text x="80" y="242">Stationary plate</text>
<text x="420" y="145">Fluid</text>
<text x="10" y="135">h</text>
</g>
<line x1="45" y1="55" x2="45" y2="205" stroke="currentColor"/>
</svg>

<p>Assume steady, fully developed flow of a Newtonian fluid, no pressure gradient and no slip at either plate.</p>

<p>The resulting velocity distribution is linear:</p>

\[
u(y)=\frac{U}{h}y
\]

<p>The velocity gradient is:</p>

\[
\frac{du}{dy}=\frac{U}{h}
\]

<h2>1.7 Newton's law of viscosity</h2>

<p>For simple shear of a Newtonian fluid:</p>

\[
\boxed{\tau=\mu\frac{du}{dy}}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>SI unit</th></tr>
<tr><td>\(\tau\)</td><td>Shear stress</td><td>Pa</td></tr>
<tr><td>\(\mu\)</td><td>Dynamic viscosity</td><td>Pa s</td></tr>
<tr><td>\(du/dy\)</td><td>Velocity gradient</td><td>1/s</td></tr>
</table>

<div class="derivation">
<h3>Dimensional consistency</h3>

\[
[\tau]=[\mu]\left[\frac{du}{dy}\right]
\]

\[
=(\mathrm{Pa\,s})(\mathrm{s^{-1}})
\]

\[
=\mathrm{Pa}
\]

<p>The equation is dimensionally consistent.</p>
</div>

<h2>1.8 Dynamic and kinematic viscosity</h2>

<p>Dynamic viscosity describes resistance to shear deformation.</p>

<p>Kinematic viscosity describes the diffusivity of momentum.</p>

\[
\boxed{\nu=\frac{\mu}{\rho}}
\]

<p>SI unit of kinematic viscosity:</p>

\[
[\nu]=\mathrm{m^2/s}
\]

<table>
<tr><th>Fluid near 20°C</th><th>Dynamic viscosity (Pa s)</th><th>Kinematic viscosity (m²/s)</th></tr>
<tr><td>Fresh water</td><td>0.0010</td><td>1.0 × 10⁻⁶</td></tr>
<tr><td>Air</td><td>1.81 × 10⁻⁵</td><td>1.5 × 10⁻⁵</td></tr>
</table>

<p>Air has lower dynamic viscosity than water, but higher kinematic viscosity because its density is much lower.</p>

<div class="worked-example">
<h3>Example 2 — Shear stress between parallel plates</h3>

<p>A water layer is 5 mm thick. The upper plate moves at 2 m/s. Assume a linear velocity profile and dynamic viscosity of 0.001 Pa s.</p>

<p>Convert thickness into metres:</p>

\[
h=5\times10^{-3}\ \mathrm{m}
\]

<p>Calculate the velocity gradient:</p>

\[
\frac{du}{dy}=\frac{2}{0.005}
=400\ \mathrm{s^{-1}}
\]

<p>Apply Newton's law of viscosity:</p>

\[
\tau=0.001(400)
\]

\[
\boxed{\tau=0.4\ \mathrm{Pa}}
\]

<p>If the plate area is 2 square metres, the required tangential force magnitude is:</p>

\[
F=\tau A=0.4(2)
\]

\[
\boxed{F=0.8\ \mathrm{N}}
\]

</div>

<h2>1.9 Newtonian and non-Newtonian fluids</h2>

<p>For a Newtonian fluid, shear stress is proportional to shear rate at fixed temperature and pressure.</p>

\[
\tau=\mu\dot{\gamma}
\]

<p>For a power-law fluid:</p>

\[
\tau=K|\dot{\gamma}|^{n-1}\dot{\gamma}
\]

<table>
<tr><th>Fluid behaviour</th><th>Flow index</th><th>Example</th></tr>
<tr><td>Shear thinning</td><td>n &lt; 1</td><td>Many polymer solutions</td></tr>
<tr><td>Newtonian</td><td>n = 1</td><td>Water and air</td></tr>
<tr><td>Shear thickening</td><td>n &gt; 1</td><td>Concentrated starch suspensions</td></tr>
</table>

<p>Some materials also exhibit a yield stress, below which sustained flow does not occur in an idealised constitutive model.</p>

<p>This distinction becomes important when modelling concentrated sediment suspensions, mudflows and industrial fluids.</p>

<h2>1.10 Compressibility</h2>

<p>Compressibility describes how a fluid's volume changes under pressure.</p>

<p>The bulk modulus is:</p>

\[
\boxed{
K=-V\frac{dp}{dV}
}
\]

<p>For a fixed mass:</p>

\[
K=\rho\frac{dp}{d\rho}
\]

<p>The negative sign in the volume expression ensures a positive bulk modulus for ordinary compression.</p>

<p>For small pressure changes:</p>

\[
\frac{\Delta V}{V}\approx-\frac{\Delta p}{K}
\]

<p>Water has a representative bulk modulus of approximately 2.2 GPa near ordinary ambient conditions.</p>

<div class="worked-example">
<h3>Example 3 — Compression of water</h3>

<p>Estimate the fractional volume change under a pressure increase of 1 MPa.</p>

\[
\frac{\Delta V}{V}
=-\frac{10^6}{2.2\times10^9}
\]

\[
=-4.545\times10^{-4}
\]

<p>Percentage volume reduction:</p>

\[
\boxed{0.0455\%}
\]

<p>This relatively small change explains why water is often modelled as incompressible.</p>
</div>

<h2>1.11 Speed of sound</h2>

<p>For small, isentropic pressure disturbances:</p>

\[
c_s^2=
\left(\frac{\partial p}{\partial\rho}\right)_s
\]

<p>Using the isentropic bulk modulus:</p>

\[
c_s=\sqrt{\frac{K_s}{\rho}}
\]

<p>The Mach number compares fluid velocity with the speed of sound:</p>

\[
Ma=\frac{U}{c_s}
\]

<p>For many low-speed gas flows, compressibility effects are small when the Mach number is below approximately 0.3, provided other density variations are also negligible.</p>

<h2>1.12 Surface tension</h2>

<p>Surface tension arises from molecular interactions at a fluid interface.</p>

\[
\sigma=\frac{F}{L}
\]

<p>Here F is the surface-tension force associated with a single interface of length L.</p>

<p>SI unit:</p>

\[
[\sigma]=\mathrm{N/m}
\]

<p>The Young-Laplace equation relates the pressure jump across a curved interface to its curvature:</p>

\[
\Delta p=
\sigma\left(\frac{1}{R_1}+\frac{1}{R_2}\right)
\]

<p>For a spherical liquid droplet:</p>

\[
\boxed{\Delta p=\frac{2\sigma}{R}}
\]

<p>For a thin spherical soap bubble with two interfaces:</p>

\[
\Delta p=\frac{4\sigma}{R}
\]

<h2>1.13 Capillary rise</h2>

<p>For a narrow circular tube of radius r, the vertical surface-tension force is:</p>

\[
F_\sigma=2\pi r\sigma\cos\theta
\]

<p>The gravitational weight of the raised liquid column, neglecting gas density, is:</p>

\[
W=\rho g\pi r^2h
\]

<p>At equilibrium:</p>

\[
2\pi r\sigma\cos\theta
=\rho g\pi r^2h
\]

<p>Rearranging:</p>

\[
\boxed{
h=\frac{2\sigma\cos\theta}{\rho gr}
}
\]

<p>Here the contact angle is measured through the liquid. A negative cosine corresponds to capillary depression.</p>

<h2>1.14 Vapour pressure and cavitation</h2>

<p>Vapour pressure is the equilibrium pressure of a vapour in contact with its liquid at a specified temperature.</p>

<p>Cavitation can occur when the local absolute pressure falls sufficiently close to or below the liquid's vapour pressure.</p>

<p>Vapour cavities may subsequently collapse in higher-pressure regions, causing noise, vibration and material damage.</p>

<p>The cavitation number is commonly defined as:</p>

\[
\sigma_c=
\frac{p_{\mathrm{ref}}-p_v}
{\frac{1}{2}\rho U^2}
\]

<p>Cavitation is important in pumps, propellers, turbines and underwater vehicles.</p>

<div class="warning">
<p>Use absolute pressure when assessing cavitation. Gauge pressure alone is insufficient.</p>
</div>

<h2>1.15 Reynolds number</h2>

<p>The Reynolds number compares inertial and viscous effects:</p>

\[
\boxed{
Re=\frac{\rho UL}{\mu}
=\frac{UL}{\nu}
}
\]

<p>Low Reynolds number indicates relatively strong viscous effects. High Reynolds number indicates relatively strong inertial effects.</p>

<p>The transition between laminar and turbulent flow depends on geometry, disturbances and flow conditions.</p>

<h2>1.16 Python implementation</h2>

<pre><code>def fluid_properties(rho, mu, velocity, length, g=9.81):

    if min(rho, mu, length, g) &lt;= 0:
        raise ValueError("Properties must be positive")

    nu = mu / rho
    gamma = rho * g
    reynolds = rho * abs(velocity) * length / mu

    return {
        "density": rho,
        "dynamic_viscosity": mu,
        "kinematic_viscosity": nu,
        "specific_weight": gamma,
        "reynolds_number": reynolds
    }


water = fluid_properties(
    rho=1000,
    mu=0.001,
    velocity=2,
    length=0.5
)

for name, value in water.items():
    print(name, value)
</code></pre>

<p>Expected Reynolds number: 1,000,000.</p>

<h2>1.17 Practice questions</h2>

<details>
<summary>Question 1 — Calculate the mass of 3 m³ of seawater.</summary>
\[
m=1025(3)=3075\ \mathrm{kg}
\]
</details>

<details>
<summary>Question 2 — Calculate kinematic viscosity for density 800 kg/m³ and dynamic viscosity 0.004 Pa s.</summary>
\[
\nu=\frac{0.004}{800}
=5\times10^{-6}\ \mathrm{m^2/s}
\]
</details>

<details>
<summary>Question 3 — Calculate shear stress for a velocity gradient of 500 inverse seconds in water.</summary>
\[
\tau=0.001(500)=0.5\ \mathrm{Pa}
\]
</details>

<details>
<summary>Question 4 — Calculate Reynolds number for water flowing at 3 m/s around a 2 m diameter cylinder.</summary>
\[
Re=\frac{3(2)}{10^{-6}}
=6\times10^6
\]
</details>

<details>
<summary>Question 5 — Explain why water can often be treated as incompressible.</summary>
<p>Water has a relatively high bulk modulus, so ordinary engineering pressure changes produce relatively small fractional changes in density.</p>
</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
\rho=\frac{m}{V}
\]

\[
\gamma=\rho g
\]

\[
\nu=\frac{\mu}{\rho}
\]

\[
\tau=\mu\frac{du}{dy}
\]

\[
Re=\frac{UL}{\nu}
\]

\[
K=-V\frac{dp}{dV}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Hydrostatics", String.raw`

<h2>Chapter 2 — Hydrostatics</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand pressure in a stationary fluid.</li>
<li>Derive the hydrostatic pressure equation.</li>
<li>Distinguish absolute, gauge and differential pressure.</li>
<li>Calculate pressure in single-layer and multilayer fluids.</li>
<li>Understand manometers and buoyancy.</li>
<li>Apply hydrostatic principles to offshore engineering.</li>
</ul>
</div>

<h2>2.1 Pressure</h2>

<p>Pressure is the compressive normal force per unit area.</p>

<p>For uniform pressure acting over a flat surface:</p>

\[
\boxed{p=\frac{F_n}{A}}
\]

<p>For a local pressure:</p>

\[
p=\lim_{\Delta A\to0}
\frac{\Delta F_n}{\Delta A}
\]

<p>Pressure is a scalar quantity. However, the pressure force on a surface acts normal to that surface.</p>

<p>The SI unit is the pascal:</p>

\[
1\ \mathrm{Pa}=1\ \mathrm{N/m^2}
\]

<h2>2.2 Pressure in a stationary fluid</h2>

<p>A stationary fluid cannot sustain shear stress. Its stress tensor is therefore isotropic:</p>

\[
\boldsymbol{\sigma}=-p\mathbf{I}
\]

<p>Pressure at a point has the same value in all directions.</p>

<p>Pressure can nevertheless vary from one position to another.</p>

<h2>2.3 Derivation of the hydrostatic equation</h2>

<p>Consider a small vertical fluid element with cross-sectional area A and height dz. Let z increase vertically upwards.</p>

<svg viewBox="0 0 600 320" width="100%" role="img" aria-label="Hydrostatic force balance on a fluid element">
<defs>
<marker id="hydroArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#2563eb"/>
</marker>
<marker id="weightArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#dc2626"/>
</marker>
</defs>
<rect x="190" y="100" width="220" height="100" fill="#60a5fa" opacity="0.25" stroke="#2563eb"/>
<line x1="300" y1="35" x2="300" y2="95" stroke="#2563eb" stroke-width="4" marker-end="url(#hydroArrow)"/>
<line x1="300" y1="285" x2="300" y2="205" stroke="#2563eb" stroke-width="4" marker-end="url(#hydroArrow)"/>
<line x1="300" y1="130" x2="300" y2="180" stroke="#dc2626" stroke-width="4" marker-end="url(#weightArrow)"/>
<line x1="440" y1="100" x2="440" y2="200" stroke="currentColor"/>
<line x1="75" y1="230" x2="75" y2="65" stroke="#2563eb" stroke-width="2" marker-end="url(#hydroArrow)"/>
<g fill="currentColor" font-size="16">
<text x="320" y="55">[p + dp]A</text>
<text x="320" y="270">pA</text>
<text x="320" y="160">ρgA dz</text>
<text x="450" y="155">dz</text>
<text x="55" y="50">z</text>
<text x="200" y="225">Area A</text>
</g>
</svg>

<div class="derivation">

<h3>Step 1 — Identify the forces</h3>

<p>Upward pressure force on the lower surface:</p>

\[
F_{\mathrm{bottom}}=pA
\]

<p>Downward pressure force on the upper surface:</p>

\[
F_{\mathrm{top}}=(p+dp)A
\]

<p>Downward gravitational force:</p>

\[
W=\rho gA\,dz
\]

<h3>Step 2 — Apply vertical equilibrium</h3>

\[
\sum F_z=0
\]

\[
pA-(p+dp)A-\rho gA\,dz=0
\]

<h3>Step 3 — Simplify</h3>

\[
pA-pA-A\,dp-\rho gA\,dz=0
\]

\[
-dp-\rho g\,dz=0
\]

<h3>Step 4 — Obtain the differential equation</h3>

\[
\boxed{\frac{dp}{dz}=-\rho g}
\]

</div>

<p>Pressure decreases with increasing elevation.</p>

<h2>2.4 Integrating the hydrostatic equation</h2>

<p>Assume constant fluid density and constant gravitational acceleration.</p>

\[
dp=-\rho g\,dz
\]

<p>Integrate between a reference elevation and an arbitrary elevation:</p>

\[
\int_{p_0}^{p}dp
=-\rho g\int_{z_0}^{z}dz
\]

\[
p-p_0=-\rho g(z-z_0)
\]

\[
\boxed{
p=p_0+\rho g(z_0-z)
}
\]

<p>Define depth h as positive downwards from the reference surface:</p>

\[
h=z_0-z
\]

<p>Therefore:</p>

\[
\boxed{p=p_0+\rho gh}
\]

<h2>2.5 Absolute and gauge pressure</h2>

\[
\boxed{
p_{\mathrm{abs}}=p_{\mathrm{atm}}+p_{\mathrm{gauge}}
}
\]

<p>For a liquid exposed to atmospheric pressure:</p>

\[
p_{\mathrm{gauge}}=\rho gh
\]

\[
p_{\mathrm{abs}}=p_{\mathrm{atm}}+\rho gh
\]

<p>Standard atmospheric pressure is:</p>

\[
p_{\mathrm{atm}}=101325\ \mathrm{Pa}
\]

<div class="worked-example">
<h3>Example 1 — Pressure at the seabed</h3>

<p>An offshore structure is installed in 40 m of seawater.</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
g=9.81\ \mathrm{m/s^2}
\]

<p>Calculate gauge pressure:</p>

\[
p_g=1025(9.81)(40)
\]

\[
\boxed{p_g=402210\ \mathrm{Pa}}
\]

\[
p_g=402.21\ \mathrm{kPa}
\]

<p>Calculate absolute pressure:</p>

\[
p_{\mathrm{abs}}=101325+402210
\]

\[
\boxed{p_{\mathrm{abs}}=503.535\ \mathrm{kPa}}
\]

<p>This is approximately 5.04 bar absolute.</p>

</div>

<h2>2.6 Hydrostatic pressure distribution</h2>

<svg viewBox="0 0 600 330" width="100%" role="img" aria-label="Triangular hydrostatic gauge pressure distribution">
<defs>
<marker id="pressureArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0 L7 3.5 L0 7 Z" fill="#2563eb"/>
</marker>
</defs>
<rect x="40" y="45" width="240" height="240" fill="#60a5fa" opacity="0.18"/>
<line x1="40" y1="45" x2="280" y2="45" stroke="#0284c7" stroke-width="3"/>
<rect x="280" y="40" width="15" height="250" fill="#64748b"/>
<path d="M295 45 L535 285 L295 285 Z" fill="#60a5fa" opacity="0.22" stroke="#2563eb" stroke-width="2"/>
<g stroke="#2563eb" stroke-width="2" marker-end="url(#pressureArrow)">
<line x1="295" y1="85" x2="335" y2="85"/>
<line x1="295" y1="125" x2="375" y2="125"/>
<line x1="295" y1="165" x2="415" y2="165"/>
<line x1="295" y1="205" x2="455" y2="205"/>
<line x1="295" y1="245" x2="495" y2="245"/>
<line x1="295" y1="285" x2="535" y2="285"/>
</g>
<g fill="currentColor" font-size="15">
<text x="45" y="30">Free surface</text>
<text x="310" y="35">p = 0 gauge</text>
<text x="100" y="165">Water</text>
<text x="45" y="310">Seabed</text>
<text x="385" y="310">p = ρgH</text>
</g>
</svg>

<p>For a constant-density fluid, gauge pressure increases linearly with depth.</p>

<p>The area under a pressure-depth diagram can be used to calculate the resultant force per unit width on a vertical surface.</p>

<h2>2.7 Pascal's principle</h2>

<p>An externally applied pressure change in a confined stationary fluid is transmitted throughout the fluid, assuming negligible density changes.</p>

<p>For an ideal hydraulic system with pistons at the same elevation:</p>

\[
p_1=p_2
\]

\[
\frac{F_1}{A_1}
=\frac{F_2}{A_2}
\]

\[
\boxed{
F_2=F_1\frac{A_2}{A_1}
}
\]

<p>A hydraulic system multiplies force through differences in piston area. It does not create energy.</p>

<p>For incompressible displacement:</p>

\[
A_1s_1=A_2s_2
\]

<p>The larger piston moves through a smaller distance.</p>

<h2>2.8 Hydrostatics with variable density</h2>

<p>When density varies with elevation, it cannot be removed from the pressure integral.</p>

\[
\frac{dp}{dz}=-\rho(z)g
\]

\[
\boxed{
p(z)=p(z_0)+g\int_z^{z_0}\rho(\zeta)\,d\zeta
}
\]

<p>This expression is important in stratified oceans, estuaries and buoyancy-driven flows.</p>

<h2>2.9 Multilayer fluids</h2>

<p>For stationary layers of immiscible fluids with flat interfaces and negligible capillary pressure jumps:</p>

\[
\boxed{
p=p_0+g\sum_{i=1}^{N}\rho_i h_i
}
\]

<div class="worked-example">
<h3>Example 2 — Oil above water</h3>

<p>A tank contains 2 m of oil with density 800 kg/m³ above 5 m of water with density 1000 kg/m³.</p>

<p>The gauge pressure at the oil-water interface is:</p>

\[
p_1=800(9.81)(2)
\]

\[
p_1=15696\ \mathrm{Pa}
\]

<p>The pressure increase through the water layer is:</p>

\[
\Delta p_2=1000(9.81)(5)
\]

\[
\Delta p_2=49050\ \mathrm{Pa}
\]

<p>The bottom gauge pressure is:</p>

\[
p_b=15696+49050
\]

\[
\boxed{p_b=64.746\ \mathrm{kPa}}
\]

</div>

<h2>2.10 Manometers</h2>

<p>A manometer measures pressure differences using hydrostatic equilibrium.</p>

<p>The fundamental rules for traversing a stationary fluid column are:</p>

<ul>
<li>Moving downwards increases pressure by rho times g times vertical distance.</li>
<li>Moving upwards decreases pressure by the same quantity.</li>
<li>Pressure is continuous across a flat interface when surface-tension effects are negligible.</li>
</ul>

<p>For a differential U-tube manometer connecting two points at equal elevation in the same fluid:</p>

\[
\boxed{
|\Delta p|=(\rho_m-\rho_f)g\Delta h
}
\]

<p>This form assumes the manometer liquid is denser than the connected fluid.</p>

<div class="worked-example">
<h3>Example 3 — Mercury differential manometer</h3>

<p>Water flows through a pipe. A mercury manometer shows a vertical level difference of 0.15 m between its interfaces. The pressure taps are at the same elevation.</p>

\[
|\Delta p|
=(13534-1000)(9.81)(0.15)
\]

\[
\boxed{
|\Delta p|=18443.78\ \mathrm{Pa}
}
\]

<p>The higher-pressure tap is on the side with the lower mercury interface.</p>
</div>

<h2>2.11 Archimedes' principle</h2>

<p>Consider an object fully submerged in a stationary fluid. Pressure increases with depth, so the upward pressure forces on its lower surfaces exceed the downward pressure forces on its upper surfaces.</p>

<p>The resulting net hydrostatic force is called buoyancy.</p>

\[
\boxed{
F_B=\rho_f gV_{\mathrm{displaced}}
}
\]

<p>For a constant-density fluid, the buoyant force equals the weight of displaced fluid.</p>

<div class="derivation">
<h3>Derivation for a submerged rectangular block</h3>

<p>Let the block have horizontal cross-sectional area A and height H. Its upper face is at depth h.</p>

\[
F_{\mathrm{top}}=\rho ghA
\]

\[
F_{\mathrm{bottom}}=\rho g(h+H)A
\]

<p>The net upward force is:</p>

\[
F_B=F_{\mathrm{bottom}}-F_{\mathrm{top}}
\]

\[
F_B=\rho g(h+H)A-\rho ghA
\]

\[
F_B=\rho gHA
\]

<p>Since V = HA:</p>

\[
\boxed{F_B=\rho gV}
\]

</div>

<h2>2.12 Floating and submerged equilibrium</h2>

<p>For an object with no other vertical forces:</p>

\[
F_{\mathrm{net},z}=F_B-W
\]

\[
F_{\mathrm{net},z}
=\rho_f gV_{\mathrm{displaced}}-mg
\]

<ul>
<li>Positive net force: upward acceleration.</li>
<li>Negative net force: downward acceleration.</li>
<li>Zero net force: vertical force equilibrium.</li>
</ul>

<p>Force equilibrium alone does not guarantee rotational stability.</p>

<div class="worked-example">
<h3>Example 4 — AUV neutral buoyancy</h3>

<p>An autonomous underwater vehicle displaces 0.25 cubic metres of seawater.</p>

<p>For neutral buoyancy:</p>

\[
mg=\rho_f gV
\]

\[
m=\rho_f V
\]

\[
m=1025(0.25)
\]

\[
\boxed{m=256.25\ \mathrm{kg}}
\]

<p>This is the total mass required for ideal neutral buoyancy at the specified water density and displaced volume.</p>

<p>In practice, payload changes, water-density variations and hull compression may affect buoyancy.</p>
</div>

<h2>2.13 Floating fraction</h2>

<p>For a homogeneous floating body in equilibrium:</p>

\[
\rho_b gV_b=\rho_f gV_{\mathrm{sub}}
\]

\[
\boxed{
\frac{V_{\mathrm{sub}}}{V_b}
=\frac{\rho_b}{\rho_f}
}
\]

<p>A body with average density 800 kg/m³ floating in freshwater has 80% of its volume submerged, neglecting air buoyancy and surface tension.</p>

<h2>2.14 Practice questions</h2>

<details>
<summary>Question 1 — Calculate gauge pressure at 20 m depth in seawater.</summary>
\[
p=1025(9.81)(20)
\]
\[
p=201.105\ \mathrm{kPa}
\]
</details>

<details>
<summary>Question 2 — Calculate the buoyancy of a fully submerged 0.5 m³ object in seawater.</summary>
\[
F_B=1025(9.81)(0.5)
\]
\[
F_B=5027.625\ \mathrm{N}
\]
</details>

<details>
<summary>Question 3 — Find the neutral-buoyancy mass for an object displacing 2 m³ of freshwater.</summary>
\[
m=1000(2)=2000\ \mathrm{kg}
\]
</details>

<details>
<summary>Question 4 — Why does hydrostatic pressure not depend on the shape of a container?</summary>
<p>For a stationary constant-density fluid under gravity, the vertical pressure gradient depends only on density and gravitational acceleration. With the same surface pressure, equal depths therefore have equal pressures.</p>
</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
\frac{dp}{dz}=-\rho g
\]

\[
p_g=\rho gh
\]

\[
p_{\mathrm{abs}}=p_{\mathrm{atm}}+p_g
\]

\[
F_B=\rho_f gV_{\mathrm{displaced}}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Hydrostatic forces", String.raw`

<h2>Chapter 3 — Hydrostatic Forces</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Calculate hydrostatic forces on submerged surfaces.</li>
<li>Distinguish the centroid from the centre of pressure.</li>
<li>Derive resultant forces and moments through integration.</li>
<li>Analyse vertical, inclined and curved surfaces.</li>
<li>Apply hydrostatic loading to gates, seawalls and offshore structures.</li>
</ul>
</div>

<h2>3.1 Distributed pressure loading</h2>

<p>Pressure acting on a submerged surface generally varies with position.</p>

<p>The differential force magnitude on a small surface element is:</p>

\[
dF=p\,dA
\]

<p>For a plane surface under gauge pressure with the opposite side exposed to the reference atmospheric pressure:</p>

\[
F=\int_A p\,dA
\]

<p>Using the hydrostatic pressure equation:</p>

\[
F=\rho g\int_A h\,dA
\]

<h2>3.2 Centroid of a surface</h2>

<p>The centroid is the geometric centre of an area.</p>

\[
h_c=\frac{1}{A}\int_A h\,dA
\]

<p>Therefore:</p>

\[
\int_A h\,dA=Ah_c
\]

<p>Substituting into the force integral:</p>

\[
\boxed{
F=\rho gAh_c
}
\]

<p>The resultant hydrostatic force on a plane surface equals the pressure at its centroid multiplied by its area, under the stated constant-density and pressure-reference assumptions.</p>

<h2>3.3 Centre of pressure</h2>

<p>The centre of pressure is the location through which the resultant hydrostatic force acts.</p>

<p>Because pressure increases with depth, the centre of pressure is generally deeper than the centroid for a non-horizontal submerged plane surface.</p>

<svg viewBox="0 0 600 330" width="100%" role="img" aria-label="Centroid and centre of pressure of a vertical rectangular gate">
<defs>
<marker id="gateArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#dc2626"/>
</marker>
</defs>
<rect x="35" y="40" width="240" height="250" fill="#60a5fa" opacity="0.18"/>
<line x1="35" y1="40" x2="275" y2="40" stroke="#0284c7" stroke-width="3"/>
<rect x="275" y="40" width="18" height="250" fill="#64748b"/>
<path d="M293 40 L540 290 L293 290 Z" fill="#60a5fa" opacity="0.16" stroke="#2563eb"/>
<line x1="140" y1="165" x2="293" y2="165" stroke="#64748b" stroke-dasharray="5 4"/>
<line x1="140" y1="206.67" x2="470" y2="206.67" stroke="#dc2626" stroke-width="3" marker-end="url(#gateArrow)"/>
<circle cx="284" cy="165" r="5" fill="#64748b"/>
<circle cx="284" cy="206.67" r="5" fill="#dc2626"/>
<g fill="currentColor" font-size="15">
<text x="40" y="25">Free surface</text>
<text x="45" y="158">Centroid: H/2</text>
<text x="45" y="200">Centre of pressure: 2H/3</text>
<text x="475" y="210">F</text>
<text x="320" y="315">Pressure distribution</text>
</g>
</svg>

<h2>3.4 Derivation for a vertical plane surface</h2>

<p>Take moments about the horizontal axis at the free surface.</p>

<p>The moment of an elemental pressure force is:</p>

\[
dM=h\,dF
\]

<p>Substitute the pressure force:</p>

\[
dM=h(\rho gh\,dA)
\]

\[
dM=\rho gh^2\,dA
\]

<p>Integrate over the surface:</p>

\[
M=\rho g\int_A h^2\,dA
\]

<p>Define the second moment of area about the free-surface axis:</p>

\[
I_O=\int_A h^2\,dA
\]

<p>Therefore:</p>

\[
M=\rho gI_O
\]

<p>The resultant force produces the same moment:</p>

\[
Fh_p=\rho gI_O
\]

<p>Substitute the resultant force:</p>

\[
\rho gAh_ch_p=\rho gI_O
\]

\[
h_p=\frac{I_O}{Ah_c}
\]

<p>Apply the parallel-axis theorem:</p>

\[
I_O=I_G+Ah_c^2
\]

<p>Finally:</p>

\[
\boxed{
h_p=h_c+\frac{I_G}{Ah_c}
}
\]

<p>Here \(I_G\) is the second moment of area about the horizontal centroidal axis.</p>

<h2>3.5 Second moment of area</h2>

<p>The second moment of area describes how an area is distributed relative to an axis.</p>

<table>
<tr><th>Shape</th><th>Area</th><th>Centroidal second moment</th></tr>
<tr><td>Rectangle</td><td>\(bH\)</td><td>\(bH^3/12\)</td></tr>
<tr><td>Circle</td><td>\(\pi D^2/4\)</td><td>\(\pi D^4/64\)</td></tr>
<tr><td>Triangle</td><td>\(bH/2\)</td><td>\(bH^3/36\)</td></tr>
</table>

<p>The axes in the table are horizontal centroidal axes, with the triangle base horizontal.</p>

<p>The SI unit of second moment of area is metres to the fourth power.</p>

<h2>3.6 Vertical rectangular gate</h2>

<p>Consider a vertical gate of width b and height H, with its upper edge at the free surface.</p>

<p>The elemental area is:</p>

\[
dA=b\,dh
\]

<p>The elemental force is:</p>

\[
dF=\rho ghb\,dh
\]

<p>Integrate from the free surface to the bottom:</p>

\[
F=\rho gb\int_0^H h\,dh
\]

\[
F=\rho gb
\left[\frac{h^2}{2}\right]_0^H
\]

\[
\boxed{
F=\frac{1}{2}\rho gbH^2
}
\]

<p>The moment about the free surface is:</p>

\[
M_O=\rho gb\int_0^H h^2\,dh
\]

\[
M_O=\frac{\rho gbH^3}{3}
\]

<p>The centre of pressure is:</p>

\[
h_p=\frac{M_O}{F}
\]

\[
h_p=
\frac{\rho gbH^3/3}
{\rho gbH^2/2}
\]

\[
\boxed{h_p=\frac{2H}{3}}
\]

<p>The distance of the resultant force above the bottom is:</p>

\[
H-h_p=\frac{H}{3}
\]

<div class="worked-example">
<h3>Example 1 — Seawater loading on a vertical gate</h3>

<p>A vertical gate is 3 m wide and 5 m high. Its upper edge coincides with the seawater surface, and its other side is exposed to atmospheric pressure.</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

<p>Step 1: Calculate the area.</p>

\[
A=3(5)=15\ \mathrm{m^2}
\]

<p>Step 2: Determine the centroid depth.</p>

\[
h_c=\frac{5}{2}=2.5\ \mathrm{m}
\]

<p>Step 3: Calculate the resultant force.</p>

\[
F=1025(9.81)(15)(2.5)
\]

\[
\boxed{F=377.072\ \mathrm{kN}}
\]

<p>Step 4: Determine the centre of pressure.</p>

\[
h_p=\frac{2(5)}{3}
\]

\[
\boxed{h_p=3.333\ \mathrm{m}}
\]

<p>Step 5: Calculate the overturning moment about the bottom.</p>

\[
M_b=F(H-h_p)
\]

\[
M_b=377.071875
\left(\frac{5}{3}\right)
\]

\[
\boxed{M_b=628.453\ \mathrm{kN\,m}}
\]

</div>

<h2>3.7 Fully submerged vertical gate</h2>

<p>If the upper edge is at depth \(h_1\) and the lower edge is at depth \(h_2\):</p>

\[
F=\rho gb\int_{h_1}^{h_2}h\,dh
\]

\[
\boxed{
F=\frac{\rho gb}{2}(h_2^2-h_1^2)
}
\]

<p>The moment about the free surface is:</p>

\[
M_O=\frac{\rho gb}{3}(h_2^3-h_1^3)
\]

<p>The centre of pressure is:</p>

\[
\boxed{
h_p=
\frac{2(h_2^3-h_1^3)}
{3(h_2^2-h_1^2)}
}
\]

<p>The pressure distribution is trapezoidal rather than triangular.</p>

<h2>3.8 Inclined plane surfaces</h2>

<p>Consider a plane inclined at angle theta to the horizontal.</p>

<p>Let s denote distance measured along the plane from its intersection with the free-surface plane.</p>

\[
h=s\sin\theta
\]

<p>The resultant force is:</p>

\[
F=\rho g\sin\theta\int_A s\,dA
\]

\[
F=\rho gA s_c\sin\theta
\]

<p>Since the vertical centroid depth is:</p>

\[
h_c=s_c\sin\theta
\]

<p>The resultant force remains:</p>

\[
\boxed{F=\rho gAh_c}
\]

<p>The vertical depth of the centre of pressure is:</p>

\[
\boxed{
h_p=h_c+
\frac{I_G\sin^2\theta}{Ah_c}
}
\]

<p>The resultant force acts normal to the inclined surface.</p>

<div class="worked-example">
<h3>Example 2 — Inclined sluice gate</h3>

<p>A rectangular gate is 2 m wide and 4 m long along its inclined surface. It is inclined at 30 degrees to the horizontal, with its upper edge at the freshwater surface.</p>

<p>Area:</p>

\[
A=2(4)=8\ \mathrm{m^2}
\]

<p>Vertical centroid depth:</p>

\[
h_c=\frac{4}{2}\sin30^\circ
\]

\[
h_c=1\ \mathrm{m}
\]

<p>Resultant force:</p>

\[
F=1000(9.81)(8)(1)
\]

\[
\boxed{F=78.48\ \mathrm{kN}}
\]

<p>Second moment of area:</p>

\[
I_G=\frac{2(4^3)}{12}
=10.667\ \mathrm{m^4}
\]

<p>Centre of pressure:</p>

\[
h_p=1+
\frac{10.667(0.5)^2}{8(1)}
\]

\[
\boxed{h_p=1.333\ \mathrm{m}}
\]

<p>Distance along the gate from its upper edge:</p>

\[
s_p=\frac{h_p}{\sin30^\circ}
\]

\[
\boxed{s_p=2.667\ \mathrm{m}}
\]

</div>

<h2>3.9 Water on both sides of a gate</h2>

<p>When a gate has water on both sides, calculate the forces and moments separately before subtracting them.</p>

<p>For a vertical gate extending from a common bottom elevation to above both water surfaces:</p>

\[
F_1=\frac{1}{2}\rho_1gbH_1^2
\]

\[
F_2=\frac{1}{2}\rho_2gbH_2^2
\]

<p>The signed net force is:</p>

\[
\boxed{F_{\mathrm{net}}=F_1-F_2}
\]

<p>The signed net moment about the bottom is:</p>

\[
\boxed{
M_{\mathrm{net}}=
\frac{gb}{6}
(\rho_1H_1^3-\rho_2H_2^3)
}
\]

<p>These expressions assume hydrostatic conditions and equal atmospheric pressure above both surfaces.</p>

<div class="worked-example">
<h3>Example 3 — Differential hydrostatic loading</h3>

<p>A gate of width 2 m separates freshwater depths of 6 m and 4 m.</p>

\[
F_{\mathrm{net}}
=\frac{1000(9.81)(2)}{2}
(6^2-4^2)
\]

\[
\boxed{F_{\mathrm{net}}=196.2\ \mathrm{kN}}
\]

<p>Net moment about the bottom:</p>

\[
M_{\mathrm{net}}
=\frac{1000(9.81)(2)}{6}
(6^3-4^3)
\]

\[
\boxed{M_{\mathrm{net}}=497.04\ \mathrm{kN\,m}}
\]

<p>Resultant height above the bottom:</p>

\[
z_R=\frac{497.04}{196.2}
\]

\[
\boxed{z_R=2.533\ \mathrm{m}}
\]

</div>

<h2>3.10 Hydrostatic forces on curved surfaces</h2>

<p>Pressure acts normal to a curved surface, so the elemental force direction varies over the surface.</p>

<p>The resultant force is conveniently resolved into horizontal and vertical components.</p>

<p>The horizontal component equals the hydrostatic force on the corresponding vertical projection:</p>

\[
F_H=\rho gA_vh_{c,v}
\]

<p>For a suitable curved surface under gauge pressure, the vertical component magnitude can be obtained from the weight of the real or imaginary fluid volume extending vertically between the surface and the free surface:</p>

\[
|F_V|=\rho gV_{\mathrm{imaginary}}
\]

<p>The direction must be determined from the actual side of the surface on which the fluid acts.</p>

<p>The resultant magnitude is:</p>

\[
\boxed{
F_R=\sqrt{F_H^2+F_V^2}
}
\]

<p>The direction can be determined using the signed components:</p>

\[
\theta=\operatorname{atan2}(F_V,F_H)
\]

<h2>3.11 Application to offshore structures</h2>

<p>Hydrostatic loading is important for:</p>

<ul>
<li>Submerged pressure vessels.</li>
<li>Seawalls and flood barriers.</li>
<li>Sluice gates and hydraulic structures.</li>
<li>Floating structures and buoyancy calculations.</li>
<li>Subsea pipelines and underwater vehicles.</li>
</ul>

<div class="warning">
<p>Hydrostatic pressure should not be confused with wave-induced dynamic pressure or hydrodynamic drag.</p>

<p>A symmetric, fully submerged closed body in stationary water experiences no net horizontal hydrostatic force when density varies only vertically. Its net hydrostatic force is buoyancy.</p>
</div>

<h2>3.12 Python implementation</h2>

<pre><code>def vertical_gate(rho, width, top_depth,
                  bottom_depth, g=9.81):

    if min(rho, width, g) &lt;= 0:
        raise ValueError("Invalid fluid or gate properties")

    if not 0 &lt;= top_depth &lt; bottom_depth:
        raise ValueError("Invalid gate depths")

    h1 = top_depth
    h2 = bottom_depth

    force = (
        rho * g * width / 2
        * (h2**2 - h1**2)
    )

    moment_surface = (
        rho * g * width / 3
        * (h2**3 - h1**3)
    )

    centre_pressure = moment_surface / force

    moment_bottom = (
        force * (h2 - centre_pressure)
    )

    return {
        "force_N": force,
        "centre_pressure_m": centre_pressure,
        "bottom_moment_Nm": moment_bottom
    }


result = vertical_gate(
    rho=1025,
    width=3,
    top_depth=0,
    bottom_depth=5
)

print(result)
</code></pre>

<h2>3.13 Practice questions</h2>

<details>
<summary>Question 1 — Calculate the force on a 2 m wide, 4 m high vertical freshwater gate with its top at the free surface.</summary>
\[
F=\frac{1}{2}(1000)(9.81)(2)(4^2)
\]
\[
F=156.96\ \mathrm{kN}
\]
</details>

<details>
<summary>Question 2 — Determine its centre of pressure.</summary>
\[
h_p=\frac{2(4)}{3}=2.667\ \mathrm{m}
\]
</details>

<details>
<summary>Question 3 — Determine its overturning moment about the bottom.</summary>
\[
M=156.96\left(\frac{4}{3}\right)
\]
\[
M=209.28\ \mathrm{kN\,m}
\]
</details>

<details>
<summary>Question 4 — A horizontal plate of area 3 m² is submerged at 10 m in freshwater. Calculate the resultant gauge-pressure force.</summary>
\[
F=1000(9.81)(10)(3)
\]
\[
F=294.3\ \mathrm{kN}
\]
<p>Pressure is uniform across the horizontal plate, so the resultant passes through its centroid.</p>
</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
F=\rho gAh_c
\]

\[
h_p=h_c+\frac{I_G}{Ah_c}
\]

\[
h_p=h_c+\frac{I_G\sin^2\theta}{Ah_c}
\]

\[
F_{\mathrm{vertical\ gate}}
=\frac{1}{2}\rho gbH^2
\]

\[
M_{\mathrm{bottom}}
=\frac{\rho gbH^3}{6}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Continuity", String.raw`

<h2>Chapter 4 — Continuity and Conservation of Mass</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the conservation of mass.</li>
<li>Distinguish Eulerian and Lagrangian descriptions.</li>
<li>Calculate volumetric and mass flow rates.</li>
<li>Understand control volumes and control surfaces.</li>
<li>Derive integral and differential continuity equations.</li>
<li>Apply continuity to pipes, channels and CFD.</li>
</ul>
</div>

<h2>4.1 Describing fluid motion</h2>

<p>Fluid motion can be described using two principal approaches.</p>

<h3>Lagrangian description</h3>

<p>Follow an individual fluid particle and observe how its position, velocity and other properties change with time.</p>

\[
\mathbf{x}=\mathbf{x}(t)
\]

<h3>Eulerian description</h3>

<p>Observe fluid properties at specified spatial locations as fluid moves through them.</p>

\[
\mathbf{u}=\mathbf{u}(x,y,z,t)
\]

<p>Most conventional CFD solvers use an Eulerian description of the fluid domain.</p>

<h2>4.2 Flow rate</h2>

<p>Volumetric flow rate is the volume of fluid passing through a surface per unit time.</p>

\[
Q=\frac{dV}{dt}
\]

<p>For uniform normal velocity across an area:</p>

\[
\boxed{Q=UA}
\]

<p>For a nonuniform velocity field:</p>

\[
\boxed{
Q=\int_A\mathbf{u}\cdot\mathbf{n}\,dA
}
\]

<p>The area-averaged normal velocity is:</p>

\[
\bar{U}=\frac{Q}{A}
\]

<p>SI unit of volumetric flow rate:</p>

\[
[Q]=\mathrm{m^3/s}
\]

<h2>4.3 Mass flow rate</h2>

<p>Mass flow rate measures the mass crossing a surface per unit time.</p>

\[
\boxed{
\dot{m}=
\int_A\rho\mathbf{u}\cdot\mathbf{n}\,dA
}
\]

<p>For constant density over the section:</p>

\[
\dot{m}=\rho Q
\]

<p>For uniform normal velocity:</p>

\[
\boxed{\dot{m}=\rho UA}
\]

<p>SI unit:</p>

\[
[\dot{m}]=\mathrm{kg/s}
\]

<h2>4.4 Physical meaning of continuity</h2>

<p>Mass cannot be created or destroyed by ordinary fluid motion.</p>

<p>For a fixed region:</p>

\[
\text{Mass accumulation}
=
\text{Mass inflow}
-
\text{Mass outflow}
\]

<p>This principle is independent of the forces causing the fluid motion.</p>

<h2>4.5 Control volume</h2>

<p>A control volume is a selected region of space used for engineering analysis.</p>

<p>Its boundary is called the control surface.</p>

<svg viewBox="0 0 600 280" width="100%" role="img" aria-label="Flow through a contracting control volume">
<defs>
<marker id="continuityArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#2563eb"/>
</marker>
</defs>
<path d="M45 55 L220 55 L380 100 L555 100 L555 180 L380 180 L220 225 L45 225 Z" fill="#60a5fa" opacity="0.18"/>
<path d="M45 55 L220 55 L380 100 L555 100 M45 225 L220 225 L380 180 L555 180" fill="none" stroke="#64748b" stroke-width="4"/>
<rect x="120" y="35" width="360" height="210" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="7 5"/>
<g stroke="#2563eb" stroke-width="3" marker-end="url(#continuityArrow)">
<line x1="55" y1="90" x2="130" y2="90"/>
<line x1="55" y1="140" x2="130" y2="140"/>
<line x1="55" y1="190" x2="130" y2="190"/>
<line x1="410" y1="120" x2="550" y2="120"/>
<line x1="410" y1="140" x2="550" y2="140"/>
<line x1="410" y1="160" x2="550" y2="160"/>
</g>
<g fill="currentColor" font-size="15">
<text x="195" y="25">Fixed control volume</text>
<text x="55" y="260">A₁, U₁</text>
<text x="460" y="205">A₂, U₂</text>
<text x="225" y="140">Contraction</text>
</g>
</svg>

<p>For steady incompressible flow through a single-inlet, single-outlet contraction:</p>

\[
A_1U_1=A_2U_2
\]

<p>As cross-sectional area decreases, the average velocity increases.</p>

<h2>4.6 Integral continuity equation</h2>

<p>For a fixed control volume, the total mass inside is:</p>

\[
m_{\mathrm{CV}}=
\int_{\mathrm{CV}}\rho\,dV
\]

<p>The rate of mass accumulation is:</p>

\[
\frac{d}{dt}
\int_{\mathrm{CV}}\rho\,dV
\]

<p>The net outward mass flux is:</p>

\[
\int_{\mathrm{CS}}
\rho\mathbf{u}\cdot\mathbf{n}\,dA
\]

<p>Here the normal vector points outwards from the control volume.</p>

<p>Conservation of mass requires:</p>

\[
\boxed{
\frac{d}{dt}
\int_{\mathrm{CV}}\rho\,dV
+
\int_{\mathrm{CS}}
\rho\mathbf{u}\cdot\mathbf{n}\,dA
=0
}
\]

<p>This is the integral continuity equation for a fixed control volume.</p>

<h2>4.7 Steady-flow continuity</h2>

<p>For steady flow, the mass stored within a fixed control volume does not change with time.</p>

\[
\frac{d}{dt}
\int_{\mathrm{CV}}\rho\,dV=0
\]

<p>Therefore:</p>

\[
\sum\dot{m}_{\mathrm{in}}
=
\sum\dot{m}_{\mathrm{out}}
\]

<p>For one inlet and one outlet with uniform section densities:</p>

\[
\boxed{
\rho_1A_1U_1=\rho_2A_2U_2
}
\]

<p>For constant-density flow:</p>

\[
\boxed{A_1U_1=A_2U_2}
\]

<div class="worked-example">
<h3>Example 1 — Pipe contraction</h3>

<p>Water flows through a pipe of diameter 0.4 m at an average velocity of 2 m/s. The pipe contracts to a diameter of 0.2 m.</p>

<p>Step 1: Calculate the inlet area.</p>

\[
A_1=\frac{\pi(0.4)^2}{4}
\]

\[
A_1=0.125664\ \mathrm{m^2}
\]

<p>Step 2: Calculate the flow rate.</p>

\[
Q=A_1U_1
\]

\[
Q=0.125664(2)
\]

\[
Q=0.251327\ \mathrm{m^3/s}
\]

<p>Step 3: Calculate the outlet area.</p>

\[
A_2=\frac{\pi(0.2)^2}{4}
\]

\[
A_2=0.031416\ \mathrm{m^2}
\]

<p>Step 4: Apply continuity.</p>

\[
U_2=\frac{Q}{A_2}
\]

\[
\boxed{U_2=8\ \mathrm{m/s}}
\]

<p>Halving the diameter reduces the area by a factor of four, increasing average velocity by a factor of four.</p>
</div>

<h2>4.8 Compressible flow</h2>

<p>For compressible flow, density changes cannot generally be neglected.</p>

\[
\rho_1A_1U_1=\rho_2A_2U_2
\]

<div class="worked-example">
<h3>Example 2 — Variable-density flow</h3>

<p>At the inlet:</p>

\[
\rho_1=1.2\ \mathrm{kg/m^3}
\]

\[
A_1=0.1\ \mathrm{m^2}
\]

\[
U_1=20\ \mathrm{m/s}
\]

<p>At the outlet:</p>

\[
\rho_2=0.8\ \mathrm{kg/m^3}
\]

\[
A_2=0.08\ \mathrm{m^2}
\]

<p>Calculate mass flow rate:</p>

\[
\dot{m}=1.2(0.1)(20)
=2.4\ \mathrm{kg/s}
\]

<p>Calculate outlet velocity:</p>

\[
U_2=\frac{2.4}{0.8(0.08)}
\]

\[
\boxed{U_2=37.5\ \mathrm{m/s}}
\]

</div>

<h2>4.9 Differential continuity equation</h2>

<p>Consider a small rectangular control volume with dimensions dx, dy and dz.</p>

<p>The mass flux entering the left face is:</p>

\[
(\rho u)\,dy\,dz
\]

<p>Using a first-order Taylor expansion, the mass flux leaving the right face is:</p>

\[
\left[
\rho u+
\frac{\partial(\rho u)}{\partial x}dx
\right]dy\,dz
\]

<p>The net outward mass flux in the x-direction is:</p>

\[
\frac{\partial(\rho u)}{\partial x}
dx\,dy\,dz
\]

<p>Similarly, the net outward fluxes in the other directions are:</p>

\[
\frac{\partial(\rho v)}{\partial y}
dx\,dy\,dz
\]

\[
\frac{\partial(\rho w)}{\partial z}
dx\,dy\,dz
\]

<p>The mass accumulation rate is:</p>

\[
\frac{\partial\rho}{\partial t}
dx\,dy\,dz
\]

<p>Conservation of mass requires:</p>

\[
\left[
\frac{\partial\rho}{\partial t}
+
\frac{\partial(\rho u)}{\partial x}
+
\frac{\partial(\rho v)}{\partial y}
+
\frac{\partial(\rho w)}{\partial z}
\right]dx\,dy\,dz=0
\]

<p>Divide by the differential volume:</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+
\frac{\partial(\rho u)}{\partial x}
+
\frac{\partial(\rho v)}{\partial y}
+
\frac{\partial(\rho w)}{\partial z}
=0
}
\]

<p>In vector notation:</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+\nabla\cdot(\rho\mathbf{u})=0
}
\]

<h2>4.10 Alternative material-derivative form</h2>

<p>Expand the divergence using the product rule:</p>

\[
\nabla\cdot(\rho\mathbf{u})
=
\rho\nabla\cdot\mathbf{u}
+
\mathbf{u}\cdot\nabla\rho
\]

<p>Substitute into continuity:</p>

\[
\frac{\partial\rho}{\partial t}
+
\mathbf{u}\cdot\nabla\rho
+
\rho\nabla\cdot\mathbf{u}=0
\]

<p>Recognise the material derivative:</p>

\[
\frac{D\rho}{Dt}
=
\frac{\partial\rho}{\partial t}
+
\mathbf{u}\cdot\nabla\rho
\]

<p>Therefore:</p>

\[
\boxed{
\frac{D\rho}{Dt}
+\rho\nabla\cdot\mathbf{u}=0
}
\]

<h2>4.11 Incompressible continuity</h2>

<p>In incompressible motion, a fluid particle does not undergo volumetric expansion or compression.</p>

\[
\frac{D\rho}{Dt}=0
\]

<p>For positive density:</p>

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

<p>In Cartesian coordinates:</p>

\[
\boxed{
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
=0
}
\]

<p>In two dimensions:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}=0
\]

<div class="warning">
<p>Incompressibility does not require every fluid particle to have the same density. Different particles may have different densities while each particle preserves its own density, provided there are no relevant mixing or other density-changing processes.</p>

<p>This distinction matters in stratified and buoyancy-driven flows.</p>
</div>

<div class="worked-example">
<h3>Example 3 — Verify a velocity field</h3>

<p>Consider the velocity field:</p>

\[
u=3x^2
\]

\[
v=-6xy
\]

\[
w=0
\]

<p>Assume the coefficients have consistent SI units.</p>

<p>Differentiate each velocity component:</p>

\[
\frac{\partial u}{\partial x}=6x
\]

\[
\frac{\partial v}{\partial y}=-6x
\]

\[
\frac{\partial w}{\partial z}=0
\]

<p>Calculate divergence:</p>

\[
\nabla\cdot\mathbf{u}
=6x-6x+0
\]

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

<p>The velocity field satisfies incompressible continuity. This alone does not prove that it satisfies momentum conservation or the relevant boundary conditions.</p>
</div>

<h2>4.12 Stream function</h2>

<p>For two-dimensional incompressible flow, define a stream function psi such that:</p>

\[
u=\frac{\partial\psi}{\partial y}
\]

\[
v=-\frac{\partial\psi}{\partial x}
\]

<p>Substitute into continuity:</p>

\[
\frac{\partial^2\psi}{\partial x\partial y}
-
\frac{\partial^2\psi}{\partial y\partial x}
=0
\]

<p>For sufficiently smooth functions, the mixed derivatives are equal.</p>

<p>Consequently, continuity is automatically satisfied.</p>

<p>Along a streamline:</p>

\[
d\psi=
\frac{\partial\psi}{\partial x}dx+
\frac{\partial\psi}{\partial y}dy
\]

\[
d\psi=-v\,dx+u\,dy
\]

<p>Because a streamline is tangent to the instantaneous velocity field:</p>

\[
u\,dy-v\,dx=0
\]

<p>Therefore:</p>

\[
d\psi=0
\]

<p>Lines of constant stream function represent streamlines.</p>

<h2>4.13 Velocity potential</h2>

<p>For an irrotational velocity field in a simply connected region:</p>

\[
\mathbf{u}=\nabla\phi
\]

<p>Incompressible continuity requires:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Substitute the potential:</p>

\[
\nabla\cdot(\nabla\phi)=0
\]

\[
\boxed{\nabla^2\phi=0}
\]

<p>This is Laplace's equation, which is fundamental to linear wave mechanics.</p>

<h2>4.14 Continuity in open-channel flow</h2>

<p>For a rectangular open channel of width b and flow depth h:</p>

\[
A=bh
\]

\[
\boxed{Q=bhU}
\]

<div class="worked-example">
<h3>Example 4 — River contraction</h3>

<p>A rectangular river section has width 20 m, depth 2 m and mean velocity 1.5 m/s.</p>

<p>The discharge is:</p>

\[
Q=20(2)(1.5)
\]

\[
Q=60\ \mathrm{m^3/s}
\]

<p>At a downstream section, the width is 10 m and the measured depth is 2.5 m.</p>

<p>Assuming steady flow with no lateral inflow or outflow:</p>

\[
U_2=\frac{60}{10(2.5)}
\]

\[
\boxed{U_2=2.4\ \mathrm{m/s}}
\]

<p>Continuity determines velocity when the depth is known. Determining the depth itself generally requires momentum or energy equations and boundary conditions.</p>

</div>

<h2>4.15 Unsteady tank continuity</h2>

<p>Consider an incompressible liquid in a tank with constant horizontal cross-sectional area A.</p>

\[
V=Ah
\]

<p>Volume conservation gives:</p>

\[
\frac{dV}{dt}=Q_{\mathrm{in}}-Q_{\mathrm{out}}
\]

<p>Therefore:</p>

\[
\boxed{
A\frac{dh}{dt}
=Q_{\mathrm{in}}-Q_{\mathrm{out}}
}
\]

<div class="worked-example">
<h3>Example 5 — Filling tank</h3>

<p>A tank has a horizontal area of 5 square metres. Water enters at 0.03 cubic metres per second and leaves at 0.01 cubic metres per second.</p>

\[
\frac{dh}{dt}
=\frac{0.03-0.01}{5}
\]

\[
\frac{dh}{dt}=0.004\ \mathrm{m/s}
\]

<p>After 100 seconds, assuming constant flow rates:</p>

\[
\Delta h=0.004(100)
\]

\[
\boxed{\Delta h=0.4\ \mathrm{m}}
\]

</div>

<h2>4.16 Continuity in CFD</h2>

<p>The finite-volume method divides a computational domain into small control volumes.</p>

<p>For a fixed computational cell:</p>

\[
\frac{d(\rho V)}{dt}
+
\sum_f
(\rho\mathbf{u}\cdot\mathbf{n})_fA_f
=0
\]

<p>For steady constant-density flow:</p>

\[
\boxed{
\sum_f
(\mathbf{u}\cdot\mathbf{n})_fA_f=0
}
\]

<p>Each face flux is positive when leaving the cell and negative when entering it.</p>

<p>Pressure-velocity coupling algorithms such as SIMPLE and PISO adjust the numerical flow solution to enforce mass conservation alongside momentum conservation.</p>

<p>Engineers should examine:</p>

<ul>
<li>Local continuity residuals.</li>
<li>Global inlet and outlet mass balance.</li>
<li>Transient mass accumulation where applicable.</li>
<li>Mesh quality and convergence.</li>
</ul>

<h2>4.17 Mass-balance error</h2>

<p>For a steady system with nonzero inlet mass flow, one possible normalised global mass-balance error is:</p>

\[
\epsilon_m=
\frac{
|\dot{m}_{\mathrm{in}}-\dot{m}_{\mathrm{out}}|
}{
\dot{m}_{\mathrm{in}}
}\times100\%
\]

<p>For an inlet flow of 10 kg/s and an outlet flow of 9.98 kg/s:</p>

\[
\epsilon_m=
\frac{|10-9.98|}{10}\times100
\]

\[
\boxed{\epsilon_m=0.2\%}
\]

<p>A small global imbalance is necessary for a credible steady-flow solution, but does not guarantee local conservation or overall accuracy.</p>

<h2>4.18 Python implementation</h2>

<pre><code>import math

def pipe_continuity(d1, d2, u1,
                    rho1=1000, rho2=1000):

    if min(d1, d2, rho1, rho2) &lt;= 0:
        raise ValueError("Inputs must be positive")

    area1 = math.pi * d1**2 / 4
    area2 = math.pi * d2**2 / 4

    mass_flow = rho1 * area1 * u1

    u2 = mass_flow / (rho2 * area2)

    return {
        "inlet_area_m2": area1,
        "outlet_area_m2": area2,
        "mass_flow_kg_s": mass_flow,
        "outlet_velocity_m_s": u2,
        "inlet_flow_m3_s": area1 * u1,
        "outlet_flow_m3_s": area2 * u2
    }


result = pipe_continuity(
    d1=0.4,
    d2=0.2,
    u1=2
)

for key, value in result.items():
    print(key, value)
</code></pre>

<h2>4.19 Practice questions</h2>

<details>
<summary>Question 1 — Water flows through a 0.3 m diameter pipe at 4 m/s. Calculate discharge.</summary>
\[
Q=\frac{\pi(0.3)^2}{4}(4)
\]
\[
Q=0.282743\ \mathrm{m^3/s}
\]
</details>

<details>
<summary>Question 2 — The pipe diameter increases from 0.3 m to 0.6 m. Determine the new velocity.</summary>
\[
U_2=4\left(\frac{0.3}{0.6}\right)^2
\]
\[
U_2=1\ \mathrm{m/s}
\]
</details>

<details>
<summary>Question 3 — Determine whether u = 2x and v = -2y satisfy two-dimensional incompressible continuity.</summary>
\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
=2-2=0
\]
<p>Yes.</p>
</details>

<details>
<summary>Question 4 — For u = 4x, determine v(y) such that incompressible continuity is satisfied.</summary>
\[
4+\frac{dv}{dy}=0
\]
\[
\frac{dv}{dy}=-4
\]
\[
v=-4y+C
\]
<p>The constant C is determined by a boundary condition.</p>
</details>

<details>
<summary>Question 5 — A tank of area 10 m² drains at 0.02 m³/s with no inflow. Determine the rate of water-level reduction.</summary>
\[
\frac{dh}{dt}
=-\frac{0.02}{10}
\]
\[
\frac{dh}{dt}=-0.002\ \mathrm{m/s}
\]
</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
Q=UA
\]

\[
\dot{m}=\rho UA
\]

\[
\rho_1A_1U_1=\rho_2A_2U_2
\]

\[
\frac{\partial\rho}{\partial t}
+\nabla\cdot(\rho\mathbf{u})=0
\]

\[
\nabla\cdot\mathbf{u}=0
\]

\[
A\frac{dh}{dt}
=Q_{\mathrm{in}}-Q_{\mathrm{out}}
\]

</div>

`);
