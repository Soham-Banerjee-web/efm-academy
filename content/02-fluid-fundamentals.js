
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

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Momentum conservation", String.raw`

<h2>Chapter 5 — Conservation of Momentum</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand linear momentum and Newton's second law.</li>
<li>Distinguish local and convective acceleration.</li>
<li>Understand the Reynolds transport theorem.</li>
<li>Derive the integral momentum equation.</li>
<li>Calculate forces on pipe bends, nozzles and submerged structures.</li>
<li>Understand momentum conservation in open-channel flow.</li>
<li>Connect momentum conservation to CFD.</li>
</ul>
</div>

<h2>5.1 Physical meaning of momentum</h2>

<p>Momentum measures the quantity of motion possessed by a body or fluid particle.</p>

\[
\mathbf{P}=m\mathbf{u}
\]

<p>Momentum is a vector quantity because velocity has both magnitude and direction.</p>

<p>Its SI unit is:</p>

\[
[\mathbf{P}]=\mathrm{kg\,m/s}
\]

<p>Newton's second law states that the net external force acting on a material system equals its rate of change of momentum.</p>

\[
\boxed{
\sum\mathbf{F}
=\frac{d\mathbf{P}}{dt}
}
\]

<p>For a particle of constant mass:</p>

\[
\sum\mathbf{F}
=m\frac{d\mathbf{u}}{dt}
\]

<p>Fluid mechanics extends this principle to continuously moving and deforming fluid systems.</p>

<h2>5.2 Fluid acceleration</h2>

<p>A fluid particle can accelerate even when the velocity field does not change with time at a fixed location.</p>

<p>For example, water flowing steadily through a contracting pipe accelerates because it moves into a region of higher velocity.</p>

<p>Consider the velocity component:</p>

\[
u=u(x,y,z,t)
\]

<p>Apply the multivariable chain rule along a moving particle trajectory:</p>

\[
\frac{Du}{Dt}
=
\frac{\partial u}{\partial t}
+
\frac{\partial u}{\partial x}\frac{dx}{dt}
+
\frac{\partial u}{\partial y}\frac{dy}{dt}
+
\frac{\partial u}{\partial z}\frac{dz}{dt}
\]

<p>The particle's coordinate velocities are:</p>

\[
\frac{dx}{dt}=u
\]

\[
\frac{dy}{dt}=v
\]

\[
\frac{dz}{dt}=w
\]

<p>Substitution gives:</p>

\[
\boxed{
\frac{Du}{Dt}
=
\frac{\partial u}{\partial t}
+
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
+
w\frac{\partial u}{\partial z}
}
\]

<p>In vector notation:</p>

\[
\boxed{
\mathbf{a}
=
\frac{D\mathbf{u}}{Dt}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
}
\]

<table>
<tr><th>Term</th><th>Physical meaning</th></tr>
<tr>
<td>\(\partial\mathbf{u}/\partial t\)</td>
<td>Local acceleration caused by temporal changes.</td>
</tr>
<tr>
<td>\((\mathbf{u}\cdot\nabla)\mathbf{u}\)</td>
<td>Convective acceleration caused by movement through spatial velocity gradients.</td>
</tr>
</table>

<div class="worked-example">
<h3>Example 1 — Acceleration in steady flow</h3>

<p>Consider the one-dimensional velocity field:</p>

\[
u(x)=2+3x
\]

<p>where the coefficients have consistent SI units.</p>

<p>Find the acceleration at x = 2 m.</p>

<p>Step 1: Calculate the local velocity.</p>

\[
u(2)=2+3(2)=8\ \mathrm{m/s}
\]

<p>Step 2: Calculate the spatial velocity gradient.</p>

\[
\frac{du}{dx}=3\ \mathrm{s^{-1}}
\]

<p>Step 3: The flow is steady, so local acceleration is zero.</p>

\[
\frac{\partial u}{\partial t}=0
\]

<p>Step 4: Calculate convective acceleration.</p>

\[
a_x=u\frac{du}{dx}
\]

\[
a_x=8(3)
\]

\[
\boxed{a_x=24\ \mathrm{m/s^2}}
\]

<p>This is a kinematic example of acceleration along a streamline, not a complete incompressible one-dimensional flow solution in a constant-area duct.</p>

</div>

<h2>5.3 Streamline acceleration</h2>

<p>A fluid particle moving along a curved streamline can accelerate because its speed changes or because its direction changes.</p>

<p>For steady flow, the tangential acceleration is:</p>

\[
a_s=U\frac{dU}{ds}
\]

<p>The normal acceleration towards the centre of curvature is:</p>

\[
a_n=\frac{U^2}{R}
\]

<p>Here R is the local radius of curvature.</p>

<svg viewBox="0 0 600 290" width="100%" role="img" aria-label="Tangential and normal acceleration along a curved streamline">
<defs>
<marker id="momArrow1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#2563eb"/>
</marker>
<marker id="momArrow2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#dc2626"/>
</marker>
</defs>
<path d="M50 230 Q300 -50 550 230" fill="none" stroke="#64748b" stroke-width="4"/>
<circle cx="300" cy="90" r="9" fill="#2563eb"/>
<line x1="300" y1="90" x2="450" y2="90" stroke="#2563eb" stroke-width="3" marker-end="url(#momArrow1)"/>
<line x1="300" y1="90" x2="300" y2="230" stroke="#dc2626" stroke-width="3" marker-end="url(#momArrow2)"/>
<circle cx="300" cy="230" r="5" fill="#dc2626"/>
<g fill="currentColor" font-size="16">
<text x="365" y="75">Velocity U</text>
<text x="315" y="165">Normal acceleration</text>
<text x="315" y="190">U²/R</text>
<text x="315" y="255">Centre of curvature</text>
<text x="45" y="260">Streamline</text>
</g>
</svg>

<p>Even a fluid particle moving at constant speed experiences acceleration when following a curved path.</p>

<p>This explains why forces arise in pipe bends even when inlet and outlet speeds are identical.</p>

<h2>5.4 Reynolds transport theorem</h2>

<p>Newton's laws apply directly to a material system, meaning a fixed collection of fluid particles.</p>

<p>Engineering problems are often easier to analyse using a fixed control volume through which fluid enters and leaves.</p>

<p>The Reynolds transport theorem connects these descriptions.</p>

<p>Let B be an extensive property of a material system and b its corresponding property per unit mass.</p>

\[
b=\frac{dB}{dm}
\]

<p>For a fixed control volume:</p>

\[
\boxed{
\frac{dB_{\mathrm{sys}}}{dt}
=
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho b\,dV
+
\int_{\mathrm{CS}}
\rho b(\mathbf{u}\cdot\mathbf{n})\,dA
}
\]

<table>
<tr><th>Extensive property B</th><th>Property per unit mass b</th></tr>
<tr><td>Mass</td><td>1</td></tr>
<tr><td>Linear momentum</td><td>\(\mathbf{u}\)</td></tr>
<tr><td>Kinetic energy</td><td>\(|\mathbf{u}|^2/2\)</td></tr>
<tr><td>Total energy</td><td>\(e\)</td></tr>
</table>

<p>The first term describes accumulation inside the control volume.</p>

<p>The second describes net outward transport across its boundary.</p>

<h2>5.5 Derivation of the integral momentum equation</h2>

<p>For linear momentum:</p>

\[
B_{\mathrm{sys}}=\mathbf{P}_{\mathrm{sys}}
\]

\[
b=\mathbf{u}
\]

<p>Substitute into the Reynolds transport theorem:</p>

\[
\frac{d\mathbf{P}_{\mathrm{sys}}}{dt}
=
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho\mathbf{u}\,dV
+
\int_{\mathrm{CS}}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
\]

<p>Newton's second law gives:</p>

\[
\frac{d\mathbf{P}_{\mathrm{sys}}}{dt}
=
\sum\mathbf{F}
\]

<p>Therefore:</p>

\[
\boxed{
\sum\mathbf{F}
=
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho\mathbf{u}\,dV
+
\int_{\mathrm{CS}}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
}
\]

<p>This equation is the integral conservation of linear momentum for a fixed control volume.</p>

<h2>5.6 External forces acting on a fluid</h2>

<p>The total external force consists of body forces and surface forces.</p>

\[
\sum\mathbf{F}
=
\mathbf{F}_{\mathrm{body}}
+
\mathbf{F}_{\mathrm{surface}}
\]

<h3>Body forces</h3>

<p>Gravity acts throughout the fluid volume.</p>

\[
\mathbf{F}_g
=
\int_{\mathrm{CV}}\rho\mathbf{g}\,dV
\]

<h3>Pressure forces</h3>

<p>Pressure acts inward relative to the outward control-surface normal.</p>

\[
\mathbf{F}_p
=
-\int_{\mathrm{CS}}p\mathbf{n}\,dA
\]

<h3>Viscous forces</h3>

\[
\mathbf{F}_{\mathrm{viscous}}
=
\int_{\mathrm{CS}}
\boldsymbol{\tau}\cdot\mathbf{n}\,dA
\]

<p>The complete momentum equation is:</p>

\[
\boxed{
\begin{aligned}
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho\mathbf{u}\,dV
&+
\int_{\mathrm{CS}}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA\\
&=
-\int_{\mathrm{CS}}p\mathbf{n}\,dA\\
&+
\int_{\mathrm{CS}}
\boldsymbol{\tau}\cdot\mathbf{n}\,dA\\
&+
\int_{\mathrm{CV}}\rho\mathbf{g}\,dV
\end{aligned}
}
\]

<h2>5.7 Steady-flow momentum equation</h2>

<p>For steady flow, momentum accumulation inside a fixed control volume is zero.</p>

\[
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho\mathbf{u}\,dV=0
\]

<p>For approximately uniform velocity at each inlet and outlet:</p>

\[
\boxed{
\sum\mathbf{F}
=
\sum_{\mathrm{out}}\dot{m}\mathbf{u}
-
\sum_{\mathrm{in}}\dot{m}\mathbf{u}
}
\]

<p>For one inlet and one outlet:</p>

\[
\boxed{
\sum\mathbf{F}
=
\dot{m}(\mathbf{u}_2-\mathbf{u}_1)
}
\]

<p>For constant-density flow:</p>

\[
\dot{m}=\rho Q
\]

\[
\sum\mathbf{F}
=
\rho Q(\mathbf{u}_2-\mathbf{u}_1)
\]

<div class="exam-tip">
<h3>Important distinction</h3>
<p>The momentum equation calculates the net force acting on the fluid. The force exerted by the fluid on a solid boundary is the opposite of the force exerted by that boundary on the fluid.</p>
</div>

<h2>5.8 Momentum correction factor</h2>

<p>Real velocity profiles are not always uniform across a pipe or channel.</p>

<p>For unidirectional constant-density flow, the momentum flux is:</p>

\[
\int_A\rho u^2\,dA
\]

<p>Define the momentum correction factor:</p>

\[
\boxed{
\beta=
\frac{\int_Au^2\,dA}
{A\bar{U}^2}
}
\]

<p>Therefore:</p>

\[
\text{Momentum flux}
=\beta\rho A\bar{U}^2
\]

<table>
<tr><th>Velocity profile</th><th>Momentum correction factor</th></tr>
<tr><td>Uniform</td><td>1</td></tr>
<tr><td>Fully developed laminar circular pipe flow</td><td>4/3</td></tr>
<tr><td>Typical turbulent pipe flow</td><td>Often close to 1</td></tr>
</table>

<h2>5.9 Force exerted by a water jet</h2>

<p>Consider a steady water jet striking a stationary flat plate normally.</p>

<svg viewBox="0 0 600 280" width="100%" role="img" aria-label="Water jet striking a stationary vertical plate">
<defs>
<marker id="jetArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#2563eb"/>
</marker>
</defs>
<rect x="40" y="110" width="130" height="60" fill="#64748b"/>
<rect x="170" y="122" width="265" height="36" fill="#60a5fa" opacity=".3"/>
<rect x="435" y="20" width="18" height="240" fill="#64748b"/>
<g stroke="#2563eb" stroke-width="3" marker-end="url(#jetArrow)" fill="none">
<line x1="185" y1="140" x2="400" y2="140"/>
<path d="M395 130 Q430 130 430 40"/>
<path d="M395 150 Q430 150 430 240"/>
</g>
<line x1="455" y1="140" x2="555" y2="140" stroke="#dc2626" stroke-width="4"/>
<g fill="currentColor" font-size="16">
<text x="40" y="95">Nozzle</text>
<text x="245" y="115">Jet velocity U</text>
<text x="470" y="130">Force F</text>
<text x="465" y="30">Plate</text>
<text x="265" y="270">Deflected flow</text>
</g>
</svg>

<p>Assume the jet is at atmospheric pressure, gravity is negligible in the horizontal direction, and the deflected flow has zero horizontal velocity.</p>

<p>Inlet horizontal momentum flux:</p>

\[
\dot{m}U
\]

<p>Outlet horizontal momentum flux:</p>

\[
0
\]

<p>Force exerted by the plate on the fluid:</p>

\[
F_{x,\mathrm{plate\to fluid}}
=
-\dot{m}U
\]

<p>By Newton's third law:</p>

\[
F_{x,\mathrm{fluid\to plate}}
=
\dot{m}U
\]

<p>Using continuity:</p>

\[
\dot{m}=\rho AU
\]

<p>Therefore:</p>

\[
\boxed{F=\rho AU^2}
\]

<div class="worked-example">
<h3>Example 2 — Jet impact force</h3>

<p>A water jet of diameter 0.1 m strikes a stationary plate at 12 m/s.</p>

<p>Jet area:</p>

\[
A=\frac{\pi(0.1)^2}{4}
=0.007854\ \mathrm{m^2}
\]

<p>Mass flow rate:</p>

\[
\dot{m}=1000(0.007854)(12)
\]

\[
\dot{m}=94.248\ \mathrm{kg/s}
\]

<p>Impact force:</p>

\[
F=94.248(12)
\]

\[
\boxed{F=1130.97\ \mathrm{N}}
\]

</div>

<h2>5.10 Momentum conservation in a pipe bend</h2>

<p>Consider a horizontal 90-degree pipe bend with the inlet directed along positive x and the outlet along positive y.</p>

<svg viewBox="0 0 600 330" width="100%" role="img" aria-label="Momentum change in a ninety-degree pipe bend">
<defs>
<marker id="bendArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#2563eb"/>
</marker>
</defs>
<path d="M60 245 H320 Q430 245 430 135 V35" fill="none" stroke="#64748b" stroke-width="90"/>
<path d="M60 245 H320 Q430 245 430 135 V35" fill="none" stroke="#93c5fd" stroke-width="76"/>
<g stroke="#2563eb" stroke-width="4" marker-end="url(#bendArrow)">
<line x1="85" y1="245" x2="260" y2="245"/>
<line x1="430" y1="145" x2="430" y2="45"/>
<line x1="70" y1="100" x2="150" y2="100"/>
<line x1="70" y1="100" x2="70" y2="25"/>
</g>
<g fill="currentColor" font-size="16">
<text x="160" y="105">x</text>
<text x="55" y="20">y</text>
<text x="80" y="310">Inlet: p₁, U₁</text>
<text x="480" y="60">Outlet</text>
<text x="480" y="85">p₂, U₂</text>
</g>
</svg>

<p>The inlet velocity vector is:</p>

\[
\mathbf{u}_1=U_1\mathbf{i}
\]

<p>The outlet velocity vector is:</p>

\[
\mathbf{u}_2=U_2\mathbf{j}
\]

<p>The momentum equation becomes:</p>

\[
\sum\mathbf{F}
=
\dot{m}
(U_2\mathbf{j}-U_1\mathbf{i})
\]

<p>Resolve the forces into Cartesian components.</p>

<p>Let R be the force exerted by the pipe walls on the fluid, using gauge pressures consistently.</p>

<p>Horizontal momentum balance:</p>

\[
R_x+p_1A_1=-\dot{m}U_1
\]

<p>Vertical-in-plan momentum balance:</p>

\[
R_y-p_2A_2=\dot{m}U_2
\]

<p>Therefore:</p>

\[
\boxed{
R_x=-\dot{m}U_1-p_1A_1
}
\]

\[
\boxed{
R_y=\dot{m}U_2+p_2A_2
}
\]

<p>The corresponding fluid force on the bend is:</p>

\[
\mathbf{F}_{\mathrm{fluid\to bend}}
=-\mathbf{R}
\]

<div class="worked-example">
<h3>Example 3 — Force on a 90-degree pipe bend</h3>

<p>Given:</p>

<table>
<tr><th>Parameter</th><th>Value</th></tr>
<tr><td>Water density</td><td>1000 kg/m³</td></tr>
<tr><td>Pipe diameter</td><td>0.2 m</td></tr>
<tr><td>Inlet and outlet speed</td><td>4 m/s</td></tr>
<tr><td>Inlet gauge pressure</td><td>150 kPa</td></tr>
<tr><td>Outlet gauge pressure</td><td>130 kPa</td></tr>
</table>

<p>Assume steady flow, uniform section velocities and a horizontal bend.</p>

<p>Step 1: Calculate area.</p>

\[
A=\frac{\pi(0.2)^2}{4}
=0.031416\ \mathrm{m^2}
\]

<p>Step 2: Calculate mass flow rate.</p>

\[
\dot{m}=1000(0.031416)(4)
\]

\[
\dot{m}=125.664\ \mathrm{kg/s}
\]

<p>Step 3: Calculate horizontal wall force on the fluid.</p>

\[
R_x=-125.664(4)-150000(0.031416)
\]

\[
R_x=-5215.04\ \mathrm{N}
\]

<p>Step 4: Calculate the other horizontal component.</p>

\[
R_y=125.664(4)+130000(0.031416)
\]

\[
R_y=4586.73\ \mathrm{N}
\]

<p>Step 5: Reverse the signs to obtain the fluid force on the bend.</p>

\[
F_x=5215.04\ \mathrm{N}
\]

\[
F_y=-4586.73\ \mathrm{N}
\]

<p>Step 6: Calculate resultant magnitude.</p>

\[
F_R=\sqrt{F_x^2+F_y^2}
\]

\[
\boxed{F_R\approx6.945\ \mathrm{kN}}
\]

<p>Step 7: Calculate the direction.</p>

\[
\theta=\operatorname{atan2}(F_y,F_x)
\]

\[
\boxed{\theta\approx-41.33^\circ}
\]

<p>The force acts approximately 41.33 degrees below the positive x-axis in plan view.</p>

<p>A complete support-load calculation may also require pipe weight, contained fluid weight, external loads and structural constraints.</p>

</div>

<h2>5.11 Momentum conservation in open-channel flow</h2>

<p>Consider a short horizontal rectangular channel reach with constant width b.</p>

<p>Assume steady incompressible flow, hydrostatic pressure distributions, uniform section velocities and negligible bed friction over the reach.</p>

<p>The pressure force at the upstream section is:</p>

\[
F_1=\frac{1}{2}\rho gbh_1^2
\]

<p>The downstream pressure force acts in the opposite direction:</p>

\[
F_2=\frac{1}{2}\rho gbh_2^2
\]

<p>Apply momentum conservation:</p>

\[
F_1-F_2
=
\rho Q(U_2-U_1)
\]

<p>Using continuity:</p>

\[
U_1=\frac{Q}{bh_1}
\]

\[
U_2=\frac{Q}{bh_2}
\]

<p>Substitute and rearrange:</p>

\[
\frac{bh_1^2}{2}
+
\frac{Q^2}{gbh_1}
=
\frac{bh_2^2}{2}
+
\frac{Q^2}{gbh_2}
\]

<p>Define the momentum function:</p>

\[
\boxed{
M=\frac{bh^2}{2}
+
\frac{Q^2}{gbh}
}
\]

<p>For the stated assumptions:</p>

\[
M_1=M_2
\]

<p>The momentum function is also called specific force and has units of cubic metres. It is not a mechanical moment.</p>

<h2>5.12 Hydraulic jumps</h2>

<p>A hydraulic jump is a rapid transition from shallow, fast supercritical flow to deeper, slower subcritical flow.</p>

<p>The upstream Froude number for a rectangular channel is:</p>

\[
Fr_1=\frac{U_1}{\sqrt{gh_1}}
\]

<p>Combining continuity and momentum conservation gives the conjugate-depth relationship:</p>

\[
\boxed{
\frac{h_2}{h_1}
=
\frac{1}{2}
\left(
\sqrt{1+8Fr_1^2}-1
\right)
}
\]

<p>This equation assumes a horizontal rectangular channel, hydrostatic pressure at the selected sections, and negligible external streamwise forces other than pressure.</p>

<div class="worked-example">
<h3>Example 4 — Hydraulic jump depth</h3>

<p>Upstream depth:</p>

\[
h_1=0.5\ \mathrm{m}
\]

<p>Upstream velocity:</p>

\[
U_1=5\ \mathrm{m/s}
\]

<p>Calculate Froude number:</p>

\[
Fr_1=\frac{5}{\sqrt{9.81(0.5)}}
\]

\[
Fr_1=2.258
\]

<p>Calculate downstream depth:</p>

\[
h_2=
\frac{0.5}{2}
\left(
\sqrt{1+8(2.258)^2}-1
\right)
\]

\[
\boxed{h_2\approx1.366\ \mathrm{m}}
\]

<p>The downstream velocity follows from continuity:</p>

\[
U_2=\frac{U_1h_1}{h_2}
\]

\[
\boxed{U_2\approx1.83\ \mathrm{m/s}}
\]

<p>Momentum is conserved under the stated force balance, but mechanical energy is dissipated through turbulence within the jump.</p>

</div>

<h2>5.13 Momentum deficit and drag</h2>

<p>A stationary body in a fluid stream produces a wake containing a velocity deficit.</p>

<p>For a suitable steady incompressible wake-survey control volume, with recovered pressure and negligible remaining boundary-force corrections, the drag can be estimated using:</p>

\[
\boxed{
F_D=
\rho\int_Au(U_\infty-u)\,dA
}
\]

<p>Here U infinity is the undisturbed upstream velocity and u is the local streamwise wake velocity.</p>

<p>This equation illustrates the connection between drag and the loss of streamwise momentum in a wake.</p>

<p>It is not universally applicable without checking the pressure, boundary flux and turbulence assumptions.</p>

<h2>5.14 Momentum conservation in CFD</h2>

<p>Finite-volume CFD solvers apply momentum conservation to each computational cell.</p>

<p>The momentum balance includes:</p>

<ul>
<li>Transient momentum accumulation.</li>
<li>Convective momentum fluxes through cell faces.</li>
<li>Pressure forces.</li>
<li>Viscous stresses.</li>
<li>Body forces and other momentum sources.</li>
</ul>

<p>For a fixed cell:</p>

\[
\begin{aligned}
\frac{d(\rho V\mathbf{u})}{dt}
+
\sum_f\dot{m}_f\mathbf{u}_f
&=
-\sum_fp_f\mathbf{n}_fA_f\\
&+
\sum_f\boldsymbol{\tau}_f\cdot
\mathbf{n}_fA_f\\
&+
\rho V\mathbf{g}
\end{aligned}
\]

<p>This is the finite-volume interpretation of the integral momentum equation, with cell-averaged storage and approximated face quantities.</p>

<h2>5.15 Python implementation</h2>

<pre><code>import math

def pipe_bend_force(
    rho,
    diameter,
    velocity,
    inlet_pressure,
    outlet_pressure,
    angle_deg=90
):
    if not all(math.isfinite(x) for x in (
        rho, diameter, velocity,
        inlet_pressure, outlet_pressure,
        angle_deg
    )):
        raise ValueError("Inputs must be finite")

    if min(rho, diameter) &lt;= 0:
        raise ValueError("Invalid fluid or pipe properties")

    if velocity &lt; 0:
        raise ValueError("Speed must be nonnegative")

    area = math.pi * diameter**2 / 4
    mass_flow = rho * area * velocity
    theta = math.radians(angle_deg)

    # Fluid force on the bend
    fx = (
        mass_flow * velocity
        * (1 - math.cos(theta))
        + inlet_pressure * area
        - outlet_pressure * area * math.cos(theta)
    )

    fy = (
        -mass_flow * velocity * math.sin(theta)
        - outlet_pressure * area * math.sin(theta)
    )

    return {
        "mass_flow_kg_s": mass_flow,
        "force_x_N": fx,
        "force_y_N": fy,
        "resultant_N": math.hypot(fx, fy),
        "direction_deg": math.degrees(
            math.atan2(fy, fx)
        )
    }


result = pipe_bend_force(
    rho=1000,
    diameter=0.2,
    velocity=4,
    inlet_pressure=150000,
    outlet_pressure=130000,
    angle_deg=90
)

for name, value in result.items():
    print(name, round(value, 3))
</code></pre>

<p>The function assumes equal inlet and outlet diameters, constant density, uniform section velocities and a horizontal bend.</p>

<h2>5.16 Practice questions</h2>

<details>
<summary>Question 1 — Calculate the momentum flux of water flowing at 3 m/s through a section of area 0.2 m².</summary>

\[
\rho AU^2=1000(0.2)(3^2)
\]

\[
\boxed{1800\ \mathrm{N}}
\]

</details>

<details>
<summary>Question 2 — A water jet with area 0.01 m² strikes a flat plate at 8 m/s. Calculate the force.</summary>

\[
F=\rho AU^2
\]

\[
F=1000(0.01)(8^2)
\]

\[
\boxed{F=640\ \mathrm{N}}
\]

</details>

<details>
<summary>Question 3 — Calculate normal acceleration for a streamline radius of 5 m and speed of 10 m/s.</summary>

\[
a_n=\frac{U^2}{R}
\]

\[
a_n=\frac{100}{5}
\]

\[
\boxed{a_n=20\ \mathrm{m/s^2}}
\]

</details>

<details>
<summary>Question 4 — Can a steady flow have nonzero acceleration?</summary>

<p>Yes. Local acceleration is zero in steady flow, but convective acceleration can be nonzero if velocity varies spatially.</p>

</details>

<details>
<summary>Question 5 — A hydraulic jump has an upstream Froude number of 3 and depth of 0.4 m. Calculate downstream depth.</summary>

\[
h_2=
\frac{0.4}{2}
(\sqrt{1+8(3)^2}-1)
\]

\[
\boxed{h_2\approx1.509\ \mathrm{m}}
\]

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
\frac{D\mathbf{u}}{Dt}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

\[
\sum\mathbf{F}
=
\frac{\partial}{\partial t}
\int_{\mathrm{CV}}\rho\mathbf{u}\,dV
+
\int_{\mathrm{CS}}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
\]

\[
\sum\mathbf{F}
=
\dot{m}(\mathbf{u}_2-\mathbf{u}_1)
\]

\[
F_{\mathrm{jet}}=\rho AU^2
\]

\[
\frac{h_2}{h_1}
=
\frac{\sqrt{1+8Fr_1^2}-1}{2}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Bernoulli equation", String.raw`

<h2>Chapter 6 — Bernoulli Equation and Mechanical Energy</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand pressure, kinetic and gravitational energy.</li>
<li>Derive Bernoulli's equation from Euler's equation.</li>
<li>Identify the assumptions and limitations of Bernoulli's equation.</li>
<li>Understand hydraulic and energy grade lines.</li>
<li>Calculate flow through Venturi meters and orifices.</li>
<li>Understand pipe friction, minor losses and pump head.</li>
<li>Analyse open-channel specific energy and critical flow.</li>
</ul>
</div>

<h2>6.1 Physical interpretation of mechanical energy</h2>

<p>A moving fluid possesses kinetic energy because of its velocity and gravitational potential energy because of its elevation.</p>

<p>Pressure also contributes mechanical work as fluid moves through a system.</p>

<p>The three corresponding mechanical energy terms per unit mass are:</p>

\[
\frac{p}{\rho}
\]

\[
\frac{U^2}{2}
\]

\[
gz
\]

<p>Each term has units of joules per kilogram.</p>

<h2>6.2 Euler's equation along a streamline</h2>

<p>Consider steady, inviscid flow of a constant-density fluid under gravity.</p>

<p>Newton's second law along a streamline gives:</p>

\[
\rho U\frac{dU}{ds}
=
-\frac{dp}{ds}
-\rho g\frac{dz}{ds}
\]

<p>Divide by density:</p>

\[
U\frac{dU}{ds}
+
\frac{1}{\rho}\frac{dp}{ds}
+
g\frac{dz}{ds}=0
\]

<p>Multiply by ds:</p>

\[
U\,dU+\frac{dp}{\rho}+g\,dz=0
\]

<h2>6.3 Derivation of Bernoulli's equation</h2>

<div class="derivation">

<p>Integrate the streamline equation:</p>

\[
\int U\,dU
+
\int\frac{dp}{\rho}
+
\int g\,dz=0
\]

<p>Evaluate each integral, assuming constant density and gravity.</p>

\[
\int U\,dU=\frac{U^2}{2}
\]

\[
\int\frac{dp}{\rho}=\frac{p}{\rho}
\]

\[
\int g\,dz=gz
\]

<p>Combining these expressions:</p>

\[
\boxed{
\frac{p}{\rho}
+
\frac{U^2}{2}
+
gz=C
}
\]

<p>Between two points on the same streamline:</p>

\[
\boxed{
\frac{p_1}{\rho}
+
\frac{U_1^2}{2}
+
gz_1
=
\frac{p_2}{\rho}
+
\frac{U_2^2}{2}
+
gz_2
}
\]

</div>

<h2>6.4 Three equivalent forms</h2>

<table>
<tr><th>Form</th><th>Equation</th><th>Units</th></tr>
<tr>
<td>Energy per unit mass</td>
<td>\(p/\rho+U^2/2+gz=C\)</td>
<td>J/kg</td>
</tr>
<tr>
<td>Energy per unit volume</td>
<td>\(p+\rho U^2/2+\rho gz=C\)</td>
<td>Pa</td>
</tr>
<tr>
<td>Energy per unit weight</td>
<td>\(p/(\rho g)+U^2/(2g)+z=H\)</td>
<td>m</td>
</tr>
</table>

<p>The head form is particularly useful in hydraulic engineering:</p>

\[
\boxed{
H=
\frac{p}{\rho g}
+
\frac{U^2}{2g}
+
z
}
\]

<h2>6.5 Assumptions of classical Bernoulli theory</h2>

<ul>
<li>Steady flow.</li>
<li>Constant density.</li>
<li>Negligible viscous effects along the streamline.</li>
<li>Gravity is the relevant conservative body force.</li>
<li>No mechanical energy addition or extraction between the selected points.</li>
<li>The selected points lie on the same streamline.</li>
</ul>

<p>For steady irrotational flow in a connected domain, the Bernoulli constant can be common to different streamlines.</p>

<div class="warning">
<h3>Common misconception</h3>
<p>Higher velocity does not universally imply lower pressure. That conclusion requires appropriate Bernoulli assumptions and comparison of elevation and energy conditions.</p>
</div>

<h2>6.6 Static, dynamic and stagnation pressure</h2>

<p>Static pressure is the local thermodynamic pressure of the fluid.</p>

\[
p_s=p
\]

<p>Dynamic pressure is defined as:</p>

\[
\boxed{q=\frac{1}{2}\rho U^2}
\]

<p>Dynamic pressure is a useful inertial pressure scale, rather than an additional isotropic stress acting everywhere in the fluid.</p>

<p>If the fluid is brought to rest without mechanical energy loss and with negligible elevation change:</p>

\[
p_0=p+\frac{1}{2}\rho U^2
\]

<p>Here p zero is the stagnation pressure.</p>

<div class="worked-example">
<h3>Example 1 — Dynamic pressure on a bridge deck</h3>

<p>Air density is 1.225 kg/m³ and the reference wind speed is 25 m/s.</p>

\[
q=\frac{1}{2}(1.225)(25^2)
\]

\[
\boxed{q=382.8125\ \mathrm{Pa}}
\]

<p>If a reference area of 2 m² and drag coefficient of 1.2 are specified:</p>

\[
F_D=C_DqA_{\mathrm{ref}}
\]

\[
F_D=1.2(382.8125)(2)
\]

\[
\boxed{F_D=918.75\ \mathrm{N}}
\]

<p>The drag coefficient accounts for the actual aerodynamic force relative to the chosen reference quantities. Bernoulli's equation alone does not determine this coefficient.</p>

</div>

<h2>6.7 Hydraulic grade line and energy grade line</h2>

<p>The hydraulic grade line represents elevation head plus pressure head.</p>

\[
\boxed{
HGL=z+\frac{p}{\rho g}
}
\]

<p>The energy grade line also includes velocity head.</p>

\[
\boxed{
EGL=z+\frac{p}{\rho g}
+\frac{U^2}{2g}
}
\]

<p>The vertical separation between these lines is:</p>

\[
EGL-HGL=\frac{U^2}{2g}
\]

<svg viewBox="0 0 600 300" width="100%" role="img" aria-label="Hydraulic grade line and energy grade line in a constant-diameter pipe">
<path d="M50 215 H550" stroke="#64748b" stroke-width="46"/>
<path d="M50 215 H550" stroke="#93c5fd" stroke-width="34"/>
<path d="M50 65 L550 110" fill="none" stroke="#dc2626" stroke-width="3"/>
<path d="M50 110 L550 155" fill="none" stroke="#2563eb" stroke-width="3"/>
<line x1="300" y1="87.5" x2="300" y2="132.5" stroke="currentColor" stroke-dasharray="4 3"/>
<line x1="50" y1="270" x2="550" y2="270" stroke="currentColor" stroke-dasharray="5 5"/>
<g fill="currentColor" font-size="15">
<text x="60" y="50">Energy grade line</text>
<text x="60" y="140">Hydraulic grade line</text>
<text x="315" y="115">Velocity head</text>
<text x="210" y="220">Pipe centreline</text>
<text x="60" y="290">Elevation datum</text>
</g>
</svg>

<p>For a constant-diameter pipe with steady incompressible flow, the velocity head remains constant.</p>

<p>Friction causes the energy grade line to decrease in the direction of flow.</p>

<h2>6.8 Bernoulli equation and continuity</h2>

<p>Consider steady flow through a horizontal pipe contraction.</p>

<p>Continuity gives:</p>

\[
A_1U_1=A_2U_2
\]

<p>For negligible losses and equal elevation:</p>

\[
p_1+\frac{1}{2}\rho U_1^2
=
p_2+\frac{1}{2}\rho U_2^2
\]

<p>Rearrange:</p>

\[
\boxed{
p_1-p_2=
\frac{1}{2}\rho(U_2^2-U_1^2)
}
\]

<div class="worked-example">
<h3>Example 2 — Pressure change in a pipe contraction</h3>

<p>Water enters a horizontal pipe contraction at 2 m/s. The inlet diameter is 0.4 m and the outlet diameter is 0.2 m.</p>

<p>Inlet gauge pressure is 200 kPa.</p>

<p>Step 1: Calculate outlet velocity using continuity.</p>

\[
U_2=U_1
\left(\frac{D_1}{D_2}\right)^2
\]

\[
U_2=2(2)^2=8\ \mathrm{m/s}
\]

<p>Step 2: Calculate the ideal pressure reduction.</p>

\[
p_1-p_2=
\frac{1000}{2}(8^2-2^2)
\]

\[
p_1-p_2=30000\ \mathrm{Pa}
\]

<p>Step 3: Determine outlet pressure.</p>

\[
p_2=200000-30000
\]

\[
\boxed{p_2=170\ \mathrm{kPa\ gauge}}
\]

<p>Actual pressure may be lower because of irreversible contraction losses.</p>

</div>

<h2>6.9 Venturi meter</h2>

<p>A Venturi meter measures flow rate using the pressure difference between a wider section and a narrower throat.</p>

<svg viewBox="0 0 600 300" width="100%" role="img" aria-label="Venturi meter with upstream and throat pressure taps">
<path d="M40 100 H170 L260 145 H340 L430 100 H560 V240 H430 L340 195 H260 L170 240 H40Z" fill="#60a5fa" opacity=".2"/>
<path d="M40 100 H170 L260 145 H340 L430 100 H560 M40 240 H170 L260 195 H340 L430 240 H560" fill="none" stroke="#64748b" stroke-width="4"/>
<path d="M110 100 V25 H125 V100 M300 145 V25 H315 V145" fill="none" stroke="#64748b" stroke-width="2"/>
<rect x="111" y="42" width="13" height="58" fill="#2563eb" opacity=".5"/>
<rect x="301" y="85" width="13" height="60" fill="#2563eb" opacity=".5"/>
<g fill="currentColor" font-size="15">
<text x="40" y="270">Section 1</text>
<text x="260" y="225">Throat 2</text>
<text x="40" y="75">Higher pressure</text>
<text x="330" y="90">Lower pressure</text>
<text x="465" y="270">Diffuser</text>
</g>
</svg>

<p>For a horizontal ideal Venturi:</p>

\[
p_1-p_2=
\frac{\rho}{2}(U_2^2-U_1^2)
\]

<p>Using continuity:</p>

\[
U_1=\frac{A_2}{A_1}U_2
\]

<p>Substitute:</p>

\[
\Delta p=
\frac{\rho U_2^2}{2}
\left[
1-\left(\frac{A_2}{A_1}\right)^2
\right]
\]

<p>Rearrange:</p>

\[
U_2=
\sqrt{
\frac{2\Delta p}
{\rho[1-(A_2/A_1)^2]}
}
\]

<p>Since Q = A2 U2:</p>

\[
\boxed{
Q_{\mathrm{ideal}}
=
A_2
\sqrt{
\frac{2\Delta p}
{\rho[1-(A_2/A_1)^2]}
}
}
\]

<p>For a real calibrated Venturi meter:</p>

\[
\boxed{
Q=C_dQ_{\mathrm{ideal}}
}
\]

<p>The discharge coefficient accounts for departures from the ideal model.</p>

<h2>6.10 Torricelli's law</h2>

<p>Consider a large tank discharging through a small opening located a vertical distance h below the free surface.</p>

<p>Apply Bernoulli's equation between the free surface and the outlet.</p>

<p>Both points are exposed to atmospheric pressure:</p>

\[
p_1=p_2
\]

<p>The tank area is much larger than the outlet area, so:</p>

\[
U_1\approx0
\]

<p>The elevation difference is:</p>

\[
z_1-z_2=h
\]

<p>Therefore:</p>

\[
gh=\frac{U_2^2}{2}
\]

\[
\boxed{U_2=\sqrt{2gh}}
\]

<p>For a real orifice:</p>

\[
\boxed{
Q=C_dA_o\sqrt{2gh}
}
\]

<div class="worked-example">
<h3>Example 3 — Tank discharge</h3>

<p>A tank has a 0.05 m diameter opening located 3 m below the water surface. Assume a discharge coefficient of 0.62.</p>

\[
A_o=\frac{\pi(0.05)^2}{4}
\]

\[
A_o=0.0019635\ \mathrm{m^2}
\]

<p>Ideal outlet speed:</p>

\[
U=\sqrt{2(9.81)(3)}
\]

\[
U=7.672\ \mathrm{m/s}
\]

<p>Actual discharge:</p>

\[
Q=0.62(0.0019635)(7.672)
\]

\[
\boxed{Q\approx0.00934\ \mathrm{m^3/s}}
\]

<p>This corresponds to approximately 9.34 litres per second.</p>

</div>

<h2>6.11 Unsteady draining tank</h2>

<p>For a tank with constant horizontal area A and outlet area a:</p>

\[
A\frac{dh}{dt}=-Q
\]

<p>Using the quasi-steady orifice approximation:</p>

\[
Q=C_da\sqrt{2gh}
\]

<p>Therefore:</p>

\[
A\frac{dh}{dt}
=-C_da\sqrt{2gh}
\]

<p>Separate variables:</p>

\[
\frac{dh}{\sqrt{h}}
=
-\frac{C_da\sqrt{2g}}{A}dt
\]

<p>Integrate from initial depth h zero to depth h:</p>

\[
2(\sqrt{h}-\sqrt{h_0})
=
-\frac{C_da\sqrt{2g}}{A}t
\]

<p>Rearrange:</p>

\[
\boxed{
h(t)=
\left(
\sqrt{h_0}
-
\frac{C_da\sqrt{2g}}{2A}t
\right)^2
}
\]

<p>This expression applies until the modelled water depth reaches zero.</p>

<p>The idealised emptying time is:</p>

\[
\boxed{
t_e=
\frac{A}{C_da}
\sqrt{\frac{2h_0}{g}}
}
\]

<p>The derivation combines continuity, Bernoulli theory and ordinary differential equations.</p>

<h2>6.12 Extended mechanical energy equation</h2>

<p>Real systems may contain pumps, turbines and irreversible mechanical energy losses.</p>

\[
\boxed{
\begin{aligned}
\frac{p_1}{\rho g}
+\alpha_1\frac{U_1^2}{2g}
+z_1+h_p
={}&
\frac{p_2}{\rho g}\\
&+\alpha_2\frac{U_2^2}{2g}\\
&+z_2+h_t+h_L
\end{aligned}
}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(h_p\)</td><td>Pump head added</td><td>m</td></tr>
<tr><td>\(h_t\)</td><td>Turbine head extracted</td><td>m</td></tr>
<tr><td>\(h_L\)</td><td>Irreversible mechanical head loss</td><td>m</td></tr>
<tr><td>\(\alpha\)</td><td>Kinetic energy correction factor</td><td>Dimensionless</td></tr>
</table>

<p>The kinetic energy correction factor is:</p>

\[
\boxed{
\alpha=
\frac{\int_Au^3\,dA}
{A\bar{U}^3}
}
\]

<p>For uniform velocity, alpha equals one.</p>

<p>For fully developed laminar flow in a circular pipe, alpha equals two.</p>

<h2>6.13 Darcy-Weisbach equation</h2>

<p>Major head loss in a straight circular pipe is commonly calculated using:</p>

\[
\boxed{
h_f=f_D\frac{L}{D}\frac{U^2}{2g}
}
\]

<p>Here fD is the Darcy friction factor.</p>

<p>The corresponding pressure loss is:</p>

\[
\boxed{
\Delta p_f=
f_D\frac{L}{D}\frac{\rho U^2}{2}
}
\]

<p>For fully developed laminar circular pipe flow:</p>

\[
\boxed{f_D=\frac{64}{Re}}
\]

<p>For turbulent flow, the friction factor depends on Reynolds number and relative roughness.</p>

<p>The Colebrook-White equation is:</p>

\[
\frac{1}{\sqrt{f_D}}
=
-2\log_{10}
\left(
\frac{\varepsilon}{3.7D}
+
\frac{2.51}{Re\sqrt{f_D}}
\right)
\]

<p>This implicit equation generally requires a numerical solution.</p>

<div class="warning">
<p>The Darcy friction factor is four times the Fanning friction factor. Using the wrong convention introduces a factor-of-four error in head loss.</p>
</div>

<h2>6.14 Minor losses</h2>

<p>Fittings, bends, valves, entrances and contractions produce additional mechanical energy losses.</p>

\[
\boxed{
h_m=K_L\frac{U^2}{2g}
}
\]

<p>The appropriate reference velocity must match the definition of the loss coefficient.</p>

<p>Total head loss is:</p>

\[
h_L=
\sum h_f+\sum h_m
\]

<p>For a single-diameter system:</p>

\[
h_L=
\left(
f_D\frac{L}{D}+\sum K_L
\right)
\frac{U^2}{2g}
\]

<div class="worked-example">
<h3>Example 4 — Pipe friction and fitting losses</h3>

<p>Given:</p>

<table>
<tr><th>Parameter</th><th>Value</th></tr>
<tr><td>Pipe length</td><td>100 m</td></tr>
<tr><td>Diameter</td><td>0.2 m</td></tr>
<tr><td>Mean velocity</td><td>2 m/s</td></tr>
<tr><td>Darcy friction factor</td><td>0.02</td></tr>
<tr><td>Total minor loss coefficient</td><td>3</td></tr>
</table>

<p>Calculate velocity head:</p>

\[
\frac{U^2}{2g}
=
\frac{4}{19.62}
=0.20387\ \mathrm{m}
\]

<p>Major loss:</p>

\[
h_f=0.02\frac{100}{0.2}(0.20387)
\]

\[
h_f=2.0387\ \mathrm{m}
\]

<p>Minor loss:</p>

\[
h_m=3(0.20387)
\]

\[
h_m=0.6116\ \mathrm{m}
\]

<p>Total head loss:</p>

\[
\boxed{h_L=2.6504\ \mathrm{m}}
\]

<p>Equivalent pressure loss in water:</p>

\[
\Delta p=\rho gh_L
\]

\[
\boxed{\Delta p=26.0\ \mathrm{kPa}}
\]

</div>

<h2>6.15 Pump power</h2>

<p>The hydraulic power delivered to the fluid by a pump is:</p>

\[
\boxed{
P_{\mathrm{hyd}}=\rho gQh_p
}
\]

<p>For pump efficiency eta:</p>

\[
\boxed{
P_{\mathrm{shaft}}=
\frac{\rho gQh_p}{\eta}
}
\]

<div class="worked-example">
<h3>Example 5 — Pump sizing</h3>

<p>A pump transfers water between two large open reservoirs with an elevation difference of 15 m.</p>

<p>The flow rate is 0.05 m³/s, total head loss is 5 m and pump efficiency is 75%.</p>

<p>Neglect velocities at the reservoir free surfaces.</p>

<p>Required pump head:</p>

\[
h_p=15+5=20\ \mathrm{m}
\]

<p>Hydraulic power:</p>

\[
P_{\mathrm{hyd}}
=1000(9.81)(0.05)(20)
\]

\[
P_{\mathrm{hyd}}=9810\ \mathrm{W}
\]

<p>Required shaft power:</p>

\[
P_{\mathrm{shaft}}=\frac{9810}{0.75}
\]

\[
\boxed{P_{\mathrm{shaft}}=13.08\ \mathrm{kW}}
\]

</div>

<h2>6.16 Specific energy in open-channel flow</h2>

<p>Specific energy is the mechanical energy head measured relative to the local channel bed.</p>

<p>For hydrostatic pressure, a rectangular channel and a uniform velocity approximation:</p>

\[
\boxed{
E=h+\frac{U^2}{2g}
}
\]

<p>Define discharge per unit width:</p>

\[
q=\frac{Q}{b}=Uh
\]

<p>Therefore:</p>

\[
U=\frac{q}{h}
\]

<p>Substitute:</p>

\[
\boxed{
E=h+\frac{q^2}{2gh^2}
}
\]

<p>For a fixed discharge per unit width, specific energy reaches a minimum at the critical depth.</p>

<h2>6.17 Derivation of critical depth</h2>

<p>Differentiate specific energy with respect to depth:</p>

\[
\frac{dE}{dh}
=
1-\frac{q^2}{gh^3}
\]

<p>At minimum specific energy:</p>

\[
\frac{dE}{dh}=0
\]

\[
1-\frac{q^2}{gh_c^3}=0
\]

\[
gh_c^3=q^2
\]

<p>Therefore:</p>

\[
\boxed{
h_c=
\left(\frac{q^2}{g}\right)^{1/3}
}
\]

<p>At critical depth:</p>

\[
Fr=\frac{U}{\sqrt{gh}}=1
\]

<p>Substitute the critical-depth condition into the specific energy equation:</p>

\[
E_c=h_c+\frac{h_c}{2}
\]

\[
\boxed{E_c=\frac{3}{2}h_c}
\]

<svg viewBox="0 0 600 340" width="100%" role="img" aria-label="Schematic specific energy curve showing critical depth">
<g stroke="currentColor" stroke-width="1.5">
<line x1="65" y1="285" x2="555" y2="285"/>
<line x1="65" y1="285" x2="65" y2="25"/>
</g>
<path d="M540 45 C380 45 260 70 205 120 C170 150 160 185 170 210 C185 240 240 255 540 275" fill="none" stroke="#2563eb" stroke-width="3"/>
<circle cx="165" cy="185" r="6" fill="#dc2626"/>
<line x1="165" y1="185" x2="165" y2="285" stroke="#dc2626" stroke-dasharray="5 4"/>
<line x1="65" y1="185" x2="165" y2="185" stroke="#dc2626" stroke-dasharray="5 4"/>
<g fill="currentColor" font-size="15">
<text x="15" y="20">Depth h</text>
<text x="405" y="315">Specific energy E</text>
<text x="260" y="65">Subcritical branch</text>
<text x="270" y="260">Supercritical branch</text>
<text x="180" y="175">Critical flow</text>
<text x="180" y="195">Fr = 1</text>
<text x="140" y="305">E minimum</text>
<text x="30" y="190">hₒ</text>
</g>
</svg>

<p>The diagram is schematic. For specific energy above the minimum, two alternative depths may exist for the same discharge: a deeper subcritical state and a shallower supercritical state.</p>

<h2>6.18 Energy loss in a hydraulic jump</h2>

<p>Although momentum conservation determines the conjugate depths, mechanical energy is dissipated within the hydraulic jump.</p>

<p>For a horizontal rectangular channel under the standard hydraulic-jump assumptions:</p>

\[
\boxed{
\Delta E=
\frac{(h_2-h_1)^3}{4h_1h_2}
}
\]

<p>This loss is associated with turbulence, mixing and eventual viscous dissipation.</p>

<h2>6.19 Unsteady Bernoulli equation</h2>

<p>Classical steady Bernoulli theory is insufficient for general time-dependent wave motion.</p>

<p>For inviscid, incompressible, irrotational flow:</p>

\[
\mathbf{u}=\nabla\phi
\]

<p>Euler's equation becomes:</p>

\[
\nabla
\left(
\frac{\partial\phi}{\partial t}
+
\frac{1}{2}|\nabla\phi|^2
+
\frac{p}{\rho}
+
gz
\right)=0
\]

<p>Consequently, in a connected fluid domain:</p>

\[
\boxed{
\frac{\partial\phi}{\partial t}
+
\frac{1}{2}|\nabla\phi|^2
+
\frac{p}{\rho}
+
gz=C(t)
}
\]

<p>The time-dependent constant can be absorbed into the definition of the velocity potential.</p>

<p>After choosing the corresponding potential gauge:</p>

\[
\boxed{
\frac{\partial\phi}{\partial t}
+
\frac{1}{2}|\nabla\phi|^2
+
\frac{p}{\rho}
+
gz=0
}
\]

<p>This equation is fundamental to the dynamic free-surface boundary condition in wave mechanics.</p>

<h2>6.20 Python implementation</h2>

<pre><code>import math

def pipe_energy_loss(
    length,
    diameter,
    velocity,
    friction_factor,
    minor_loss_coefficient=0,
    rho=1000,
    g=9.81
):
    if min(diameter, rho, g) &lt;= 0:
        raise ValueError("Invalid physical properties")

    if min(length, friction_factor,
           minor_loss_coefficient) &lt; 0:
        raise ValueError("Loss inputs must be nonnegative")

    velocity_head = velocity**2 / (2*g)

    major_loss = (
        friction_factor * length / diameter
        * velocity_head
    )

    minor_loss = (
        minor_loss_coefficient * velocity_head
    )

    total_loss = major_loss + minor_loss

    return {
        "velocity_head_m": velocity_head,
        "major_loss_m": major_loss,
        "minor_loss_m": minor_loss,
        "total_head_loss_m": total_loss,
        "pressure_loss_Pa": rho*g*total_loss
    }


def critical_depth(discharge, width, g=9.81):

    if min(width, g) &lt;= 0:
        raise ValueError("Width and gravity must be positive")

    q = discharge / width

    return (q**2 / g)**(1/3)


print(pipe_energy_loss(
    length=100,
    diameter=0.2,
    velocity=2,
    friction_factor=0.02,
    minor_loss_coefficient=3
))

print(critical_depth(
    discharge=20,
    width=5
))
</code></pre>

<h2>6.21 Practice questions</h2>

<details>
<summary>Question 1 — Calculate the dynamic pressure of seawater moving at 3 m/s.</summary>

\[
q=\frac{1}{2}(1025)(3^2)
\]

\[
\boxed{q=4612.5\ \mathrm{Pa}}
\]

</details>

<details>
<summary>Question 2 — Calculate ideal outlet velocity for a tank with a water head of 5 m.</summary>

\[
U=\sqrt{2(9.81)(5)}
\]

\[
\boxed{U=9.905\ \mathrm{m/s}}
\]

</details>

<details>
<summary>Question 3 — Calculate Darcy friction factor for fully developed laminar pipe flow at Re = 800.</summary>

\[
f_D=\frac{64}{800}
\]

\[
\boxed{f_D=0.08}
\]

</details>

<details>
<summary>Question 4 — Find critical depth for a rectangular channel carrying 20 m³/s with a width of 5 m.</summary>

\[
q=\frac{20}{5}=4\ \mathrm{m^2/s}
\]

\[
h_c=\left(\frac{16}{9.81}\right)^{1/3}
\]

\[
\boxed{h_c\approx1.177\ \mathrm{m}}
\]

</details>

<details>
<summary>Question 5 — Explain why classical Bernoulli theory cannot be applied directly across a hydraulic jump.</summary>

<p>A hydraulic jump involves significant irreversible mechanical energy dissipation. The lossless Bernoulli equation is therefore inappropriate across the jump.</p>

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
\frac{p}{\rho g}
+\frac{U^2}{2g}+z=H
\]

\[
q=\frac{1}{2}\rho U^2
\]

\[
U=\sqrt{2gh}
\]

\[
h_f=f_D\frac{L}{D}\frac{U^2}{2g}
\]

\[
P_{\mathrm{shaft}}=
\frac{\rho gQh_p}{\eta}
\]

\[
h_c=\left(\frac{q^2}{g}\right)^{1/3}
\]

\[
\frac{\partial\phi}{\partial t}
+\frac{1}{2}|\nabla\phi|^2
+\frac{p}{\rho}+gz=C(t)
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Navier–Stokes equations", String.raw`

<h2>Chapter 7 — Navier-Stokes Equations</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of the Navier-Stokes equations.</li>
<li>Derive the differential momentum equation.</li>
<li>Understand pressure and viscous stress tensors.</li>
<li>Expand the governing equations into Cartesian components.</li>
<li>Identify assumptions used to simplify governing equations.</li>
<li>Derive Couette and Poiseuille flow solutions.</li>
<li>Understand boundary conditions and nondimensionalisation.</li>
<li>Connect the governing equations to OpenFOAM and CFD.</li>
</ul>
</div>

<h2>7.1 Why the Navier-Stokes equations matter</h2>

<p>The Navier-Stokes equations describe momentum conservation in a viscous fluid.</p>

<p>They combine Newton's second law with a constitutive relationship describing the fluid's stresses.</p>

<p>For an incompressible Newtonian fluid with constant density and viscosity:</p>

\[
\boxed{
\rho
\left[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\right]
=
-\nabla p
+
\mu\nabla^2\mathbf{u}
+
\rho\mathbf{g}
}
\]

<p>They must be solved together with conservation of mass:</p>

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

<p>The unknown fields in three dimensions are:</p>

\[
u,\quad v,\quad w,\quad p
\]

<p>Three momentum equations and one continuity equation provide four governing equations for these four unknowns, together with appropriate initial and boundary conditions.</p>

<h2>7.2 Physical interpretation of each term</h2>

<table>
<tr><th>Term</th><th>Physical meaning</th></tr>
<tr>
<td>\(\rho\partial\mathbf{u}/\partial t\)</td>
<td>Local momentum acceleration.</td>
</tr>
<tr>
<td>\(\rho(\mathbf{u}\cdot\nabla)\mathbf{u}\)</td>
<td>Convective momentum acceleration.</td>
</tr>
<tr>
<td>\(-\nabla p\)</td>
<td>Force per unit volume due to pressure gradients.</td>
</tr>
<tr>
<td>\(\mu\nabla^2\mathbf{u}\)</td>
<td>Viscous diffusion of momentum for constant viscosity.</td>
</tr>
<tr>
<td>\(\rho\mathbf{g}\)</td>
<td>Gravitational force per unit volume.</td>
</tr>
</table>

<p>Every term has units of force per unit volume:</p>

\[
\mathrm{N/m^3}
\]

<p>The equation states that fluid acceleration is produced by the combined effects of pressure gradients, viscous stresses and body forces.</p>

<h2>7.3 Stress in a fluid</h2>

<p>The force acting on a fluid surface depends on the orientation of that surface.</p>

<p>The Cauchy stress tensor represents these directional stresses.</p>

\[
\boldsymbol{\sigma}
=
\begin{bmatrix}
\sigma_{xx}&amp;\sigma_{xy}&amp;\sigma_{xz}\\
\sigma_{yx}&amp;\sigma_{yy}&amp;\sigma_{yz}\\
\sigma_{zx}&amp;\sigma_{zy}&amp;\sigma_{zz}
\end{bmatrix}
\]

<p>The stress tensor can be decomposed into pressure and viscous stress:</p>

\[
\boxed{
\boldsymbol{\sigma}
=
-p\mathbf{I}+\boldsymbol{\tau}
}
\]

<p>The traction acting on a surface with unit normal n is:</p>

\[
\boxed{
\mathbf{t}=
\boldsymbol{\sigma}\cdot\mathbf{n}
}
\]

<p>Pressure contributes isotropic compression, while viscous stresses arise from fluid deformation.</p>

<h2>7.4 Rate-of-strain tensor</h2>

<p>The velocity gradient tensor is:</p>

\[
\nabla\mathbf{u}
=
\begin{bmatrix}
\partial u/\partial x&amp;\partial u/\partial y&amp;\partial u/\partial z\\
\partial v/\partial x&amp;\partial v/\partial y&amp;\partial v/\partial z\\
\partial w/\partial x&amp;\partial w/\partial y&amp;\partial w/\partial z
\end{bmatrix}
\]

<p>Its symmetric part is the rate-of-strain tensor:</p>

\[
\boxed{
\mathbf{S}
=
\frac{1}{2}
\left[
\nabla\mathbf{u}
+
(\nabla\mathbf{u})^T
\right]
}
\]

<p>The antisymmetric part describes local rigid-body rotation.</p>

<p>For an incompressible isotropic Newtonian fluid:</p>

\[
\boxed{
\boldsymbol{\tau}=2\mu\mathbf{S}
}
\]

<p>Equivalently:</p>

\[
\boldsymbol{\tau}
=
\mu
\left[
\nabla\mathbf{u}
+
(\nabla\mathbf{u})^T
\right]
\]

<p>For simple shear where u varies only with y:</p>

\[
\tau_{xy}=\mu\frac{du}{dy}
\]

<p>This recovers Newton's law of viscosity from Chapter 1.</p>

<h2>7.5 Derivation of differential momentum conservation</h2>

<div class="derivation">

<h3>Step 1 — Begin with integral momentum conservation</h3>

\[
\begin{aligned}
\frac{\partial}{\partial t}
\int_V\rho\mathbf{u}\,dV
+
\int_A\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
={}&
\int_A
\boldsymbol{\sigma}\cdot\mathbf{n}\,dA\\
&amp;+
\int_V\rho\mathbf{g}\,dV
\end{aligned}
\]

<h3>Step 2 — Apply the divergence theorem</h3>

<p>Convert the surface momentum flux into a volume integral:</p>

\[
\int_A
\rho\mathbf{u}(\mathbf{u}\cdot\mathbf{n})\,dA
=
\int_V
\nabla\cdot
(\rho\mathbf{u}\otimes\mathbf{u})\,dV
\]

<p>Similarly, convert the stress traction integral:</p>

\[
\int_A
\boldsymbol{\sigma}\cdot\mathbf{n}\,dA
=
\int_V\nabla\cdot\boldsymbol{\sigma}\,dV
\]

<h3>Step 3 — Obtain the conservative differential form</h3>

<p>Because the control volume is arbitrary, the local integrands must balance:</p>

\[
\boxed{
\frac{\partial(\rho\mathbf{u})}{\partial t}
+
\nabla\cdot
(\rho\mathbf{u}\otimes\mathbf{u})
=
\nabla\cdot\boldsymbol{\sigma}
+
\rho\mathbf{g}
}
\]

<h3>Step 4 — Expand the momentum flux</h3>

\[
\begin{aligned}
\frac{\partial(\rho\mathbf{u})}{\partial t}
+
\nabla\cdot
(\rho\mathbf{u}\otimes\mathbf{u})
={}&
\rho\frac{D\mathbf{u}}{Dt}\\
&amp;+
\mathbf{u}
\left[
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})
\right]
\end{aligned}
\]

<p>The bracketed term is zero by continuity.</p>

<p>Therefore:</p>

\[
\rho\frac{D\mathbf{u}}{Dt}
=
\nabla\cdot\boldsymbol{\sigma}
+
\rho\mathbf{g}
\]

<h3>Step 5 — Substitute the stress decomposition</h3>

\[
\boldsymbol{\sigma}
=-p\mathbf{I}+\boldsymbol{\tau}
\]

\[
\rho\frac{D\mathbf{u}}{Dt}
=
-\nabla p
+
\nabla\cdot\boldsymbol{\tau}
+
\rho\mathbf{g}
\]

<h3>Step 6 — Substitute Newtonian viscous stress</h3>

<p>For an incompressible Newtonian fluid with constant dynamic viscosity:</p>

\[
\nabla\cdot\boldsymbol{\tau}
=
\mu\nabla^2\mathbf{u}
+
\mu\nabla(\nabla\cdot\mathbf{u})
\]

<p>Using incompressible continuity:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Hence:</p>

\[
\nabla\cdot\boldsymbol{\tau}
=
\mu\nabla^2\mathbf{u}
\]

<h3>Step 7 — Expand the material derivative</h3>

\[
\boxed{
\rho
\left[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\right]
=
-\nabla p
+
\mu\nabla^2\mathbf{u}
+
\rho\mathbf{g}
}
\]

</div>

<h2>7.6 Cartesian component equations</h2>

<p>The vector equation contains three scalar momentum equations.</p>

<h3>x-momentum equation</h3>

\[
\begin{aligned}
\rho\left(
\frac{\partial u}{\partial t}
+u\frac{\partial u}{\partial x}
+v\frac{\partial u}{\partial y}
+w\frac{\partial u}{\partial z}
\right)
={}&
-\frac{\partial p}{\partial x}\\
&amp;+\mu\left(
\frac{\partial^2u}{\partial x^2}
+\frac{\partial^2u}{\partial y^2}
+\frac{\partial^2u}{\partial z^2}
\right)
+\rho g_x
\end{aligned}
\]

<h3>y-momentum equation</h3>

\[
\begin{aligned}
\rho\left(
\frac{\partial v}{\partial t}
+u\frac{\partial v}{\partial x}
+v\frac{\partial v}{\partial y}
+w\frac{\partial v}{\partial z}
\right)
={}&
-\frac{\partial p}{\partial y}\\
&amp;+\mu\left(
\frac{\partial^2v}{\partial x^2}
+\frac{\partial^2v}{\partial y^2}
+\frac{\partial^2v}{\partial z^2}
\right)
+\rho g_y
\end{aligned}
\]

<h3>z-momentum equation</h3>

\[
\begin{aligned}
\rho\left(
\frac{\partial w}{\partial t}
+u\frac{\partial w}{\partial x}
+v\frac{\partial w}{\partial y}
+w\frac{\partial w}{\partial z}
\right)
={}&
-\frac{\partial p}{\partial z}\\
&amp;+\mu\left(
\frac{\partial^2w}{\partial x^2}
+\frac{\partial^2w}{\partial y^2}
+\frac{\partial^2w}{\partial z^2}
\right)
+\rho g_z
\end{aligned}
\]

<p>For z directed vertically upwards:</p>

\[
g_x=0,\qquad g_y=0,\qquad g_z=-g
\]

<h2>7.7 Kinematic form</h2>

<p>Divide the momentum equation by constant density:</p>

\[
\boxed{
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
-\frac{1}{\rho}\nabla p
+
\nu\nabla^2\mathbf{u}
+
\mathbf{g}
}
\]

<p>where:</p>

\[
\nu=\frac{\mu}{\rho}
\]

<p>All terms now have acceleration units:</p>

\[
\mathrm{m/s^2}
\]

<h2>7.8 Why the equations are nonlinear</h2>

<p>The convective acceleration term contains products of velocity and velocity gradients.</p>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

<p>For example:</p>

\[
u\frac{\partial u}{\partial x}
\]

<p>The unknown velocity appears in both factors.</p>

<p>This nonlinearity means that the sum of two general Navier-Stokes solutions is not necessarily another solution.</p>

<p>Nonlinear interactions are central to flow instability, vortex dynamics and turbulence.</p>

<h2>7.9 Important simplifications</h2>

<table>
<tr><th>Flow assumption</th><th>Consequence</th></tr>
<tr><td>Steady</td><td>Local time derivatives vanish.</td></tr>
<tr><td>Inviscid</td><td>Viscous stress is neglected.</td></tr>
<tr><td>Incompressible</td><td>Velocity divergence is zero.</td></tr>
<tr><td>Fully developed unidirectional flow</td><td>Streamwise velocity gradients vanish.</td></tr>
<tr><td>Creeping flow</td><td>Convective inertia is negligible.</td></tr>
<tr><td>Hydrostatic</td><td>Velocity and acceleration vanish.</td></tr>
<tr><td>Irrotational</td><td>Velocity curl is zero.</td></tr>
</table>

<p>Each simplification must be justified using the physical conditions of the problem.</p>

<h2>7.10 Recovery of hydrostatics</h2>

<p>For a stationary fluid:</p>

\[
\mathbf{u}=0
\]

<p>All acceleration and viscous velocity-gradient terms vanish.</p>

\[
0=-\nabla p+\rho\mathbf{g}
\]

<p>Therefore:</p>

\[
\nabla p=\rho\mathbf{g}
\]

<p>For z directed upwards:</p>

\[
\boxed{
\frac{dp}{dz}=-\rho g
}
\]

<p>The hydrostatic equation is a special case of momentum conservation.</p>

<h2>7.11 Euler equations</h2>

<p>If viscous forces are negligible:</p>

\[
\mu\nabla^2\mathbf{u}\approx0
\]

<p>The governing momentum equation becomes:</p>

\[
\boxed{
\rho\frac{D\mathbf{u}}{Dt}
=
-\nabla p+\rho\mathbf{g}
}
\]

<p>This is Euler's equation for inviscid fluid motion.</p>

<p>For steady constant-density flow, projecting Euler's equation along a streamline and integrating gives Bernoulli's equation.</p>

<p>Thus:</p>

<ul>
<li>Navier-Stokes describes viscous momentum conservation.</li>
<li>Euler describes inviscid momentum conservation.</li>
<li>Bernoulli provides an integrated energy relationship under additional assumptions.</li>
</ul>

<h2>7.12 Exact solution: plane Couette flow</h2>

<p>Consider a Newtonian fluid between two infinite parallel plates separated by distance H.</p>

<p>The lower plate is stationary and the upper plate moves at speed U.</p>

<p>Assumptions:</p>

<ul>
<li>Steady flow.</li>
<li>Incompressible fluid.</li>
<li>Constant viscosity.</li>
<li>Fully developed unidirectional motion.</li>
<li>No streamwise pressure gradient.</li>
<li>No streamwise body force.</li>
<li>No slip at both plates.</li>
</ul>

<p>The velocity field is:</p>

\[
\mathbf{u}=(u(y),0,0)
\]

<p>The x-momentum equation reduces to:</p>

\[
0=\mu\frac{d^2u}{dy^2}
\]

<p>Divide by viscosity:</p>

\[
\frac{d^2u}{dy^2}=0
\]

<p>Integrate once:</p>

\[
\frac{du}{dy}=C_1
\]

<p>Integrate again:</p>

\[
u=C_1y+C_2
\]

<p>Apply the lower-wall boundary condition:</p>

\[
u(0)=0
\]

\[
C_2=0
\]

<p>Apply the upper-wall boundary condition:</p>

\[
u(H)=U
\]

\[
C_1=\frac{U}{H}
\]

<p>Therefore:</p>

\[
\boxed{u(y)=U\frac{y}{H}}
\]

<p>The shear stress is constant:</p>

\[
\boxed{\tau=\mu\frac{U}{H}}
\]

<h2>7.13 Exact solution: plane Poiseuille flow</h2>

<p>Consider pressure-driven flow between two stationary parallel plates separated by H.</p>

<p>Assume steady, incompressible, fully developed, laminar flow with constant viscosity and no streamwise body force.</p>

<p>The velocity field is:</p>

\[
\mathbf{u}=(u(y),0,0)
\]

<p>The x-momentum equation becomes:</p>

\[
0=-\frac{dp}{dx}
+\mu\frac{d^2u}{dy^2}
\]

<p>Rearrange:</p>

\[
\frac{d^2u}{dy^2}
=
\frac{1}{\mu}\frac{dp}{dx}
\]

<p>For a constant pressure gradient, integrate twice:</p>

\[
\frac{du}{dy}
=
\frac{1}{\mu}\frac{dp}{dx}y+C_1
\]

\[
u=
\frac{1}{2\mu}\frac{dp}{dx}y^2
+C_1y+C_2
\]

<p>Apply no slip at the lower wall:</p>

\[
u(0)=0
\]

\[
C_2=0
\]

<p>Apply no slip at the upper wall:</p>

\[
u(H)=0
\]

\[
C_1=-\frac{H}{2\mu}\frac{dp}{dx}
\]

<p>Substitute the integration constants:</p>

\[
\boxed{
u(y)=
-\frac{1}{2\mu}\frac{dp}{dx}
y(H-y)
}
\]

<p>Because pressure decreases in the direction of flow, dp/dx is negative for positive x-directed flow.</p>

<svg viewBox="0 0 600 290" width="100%" role="img" aria-label="Comparison of linear Couette and parabolic Poiseuille velocity profiles">
<defs>
<marker id="profileArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0L7 3.5L0 7Z" fill="#2563eb"/>
</marker>
</defs>
<g fill="#64748b">
<rect x="25" y="55" width="250" height="12"/>
<rect x="25" y="230" width="250" height="12"/>
<rect x="325" y="55" width="250" height="12"/>
<rect x="325" y="230" width="250" height="12"/>
</g>
<g fill="#60a5fa" opacity=".12">
<rect x="25" y="67" width="250" height="163"/>
<rect x="325" y="67" width="250" height="163"/>
</g>
<g stroke="#2563eb" stroke-width="2.5" marker-end="url(#profileArrow)">
<line x1="50" y1="200" x2="85" y2="200"/>
<line x1="50" y1="170" x2="120" y2="170"/>
<line x1="50" y1="140" x2="155" y2="140"/>
<line x1="50" y1="110" x2="190" y2="110"/>
<line x1="50" y1="80" x2="225" y2="80"/>
<line x1="350" y1="200" x2="450" y2="200"/>
<line x1="350" y1="170" x2="520" y2="170"/>
<line x1="350" y1="148.5" x2="535" y2="148.5"/>
<line x1="350" y1="110" x2="488" y2="110"/>
<line x1="350" y1="80" x2="405" y2="80"/>
</g>
<line x1="50" y1="230" x2="240" y2="67" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
<path d="M350 67 Q720 148.5 350 230" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
<g fill="currentColor" font-size="15">
<text x="75" y="25">Couette flow</text>
<text x="365" y="25">Poiseuille flow</text>
<text x="50" y="270">Moving upper wall</text>
<text x="345" y="270">Pressure-driven flow</text>
</g>
</svg>

<h2>7.14 Maximum and average velocity</h2>

<p>The plane Poiseuille velocity profile is symmetric about the channel centreline.</p>

<p>The maximum velocity occurs at:</p>

\[
y=\frac{H}{2}
\]

<p>Substitute into the velocity profile:</p>

\[
\boxed{
u_{\max}
=
-\frac{H^2}{8\mu}\frac{dp}{dx}
}
\]

<p>The mean velocity is:</p>

\[
\bar{U}=\frac{1}{H}\int_0^H u(y)\,dy
\]

<p>Substitute the velocity profile:</p>

\[
\bar{U}
=
-\frac{1}{2\mu H}
\frac{dp}{dx}
\int_0^H y(H-y)\,dy
\]

<p>Evaluate the integral:</p>

\[
\int_0^H(Hy-y^2)\,dy
=
\frac{H^3}{2}-\frac{H^3}{3}
\]

\[
=\frac{H^3}{6}
\]

<p>Therefore:</p>

\[
\boxed{
\bar{U}
=
-\frac{H^2}{12\mu}\frac{dp}{dx}
}
\]

<p>The maximum-to-mean velocity ratio is:</p>

\[
\boxed{
\frac{u_{\max}}{\bar{U}}=\frac{3}{2}
}
\]

<h2>7.15 Combined Couette-Poiseuille flow</h2>

<p>If the upper plate moves while a pressure gradient is also present, the two exact solutions can be combined because the reduced governing ODE is linear.</p>

\[
\boxed{
u(y)
=
U\frac{y}{H}
-
\frac{1}{2\mu}
\frac{dp}{dx}
y(H-y)
}
\]

<p>The mean velocity is:</p>

\[
\boxed{
\bar{U}
=
\frac{U}{2}
-
\frac{H^2}{12\mu}\frac{dp}{dx}
}
\]

<p>An adverse pressure gradient can oppose the wall-driven flow and may produce local flow reversal.</p>

<h2>7.16 Exact solution: Hagen-Poiseuille pipe flow</h2>

<p>Consider steady, fully developed, axisymmetric laminar flow through a straight circular pipe of radius R.</p>

<p>Let x be the streamwise coordinate and r the radial coordinate.</p>

<p>The axial momentum equation reduces to:</p>

\[
0=
-\frac{dp}{dx}
+
\mu\frac{1}{r}
\frac{d}{dr}
\left(
r\frac{du}{dr}
\right)
\]

<p>Multiply by r and divide by viscosity:</p>

\[
\frac{d}{dr}
\left(
r\frac{du}{dr}
\right)
=
\frac{r}{\mu}\frac{dp}{dx}
\]

<p>Integrate once:</p>

\[
r\frac{du}{dr}
=
\frac{r^2}{2\mu}\frac{dp}{dx}+C_1
\]

<p>The velocity gradient must remain finite at the pipe centreline.</p>

\[
C_1=0
\]

<p>Divide by r:</p>

\[
\frac{du}{dr}
=
\frac{r}{2\mu}\frac{dp}{dx}
\]

<p>Integrate again:</p>

\[
u(r)=
\frac{r^2}{4\mu}\frac{dp}{dx}+C_2
\]

<p>Apply no slip at the pipe wall:</p>

\[
u(R)=0
\]

\[
C_2=-\frac{R^2}{4\mu}\frac{dp}{dx}
\]

<p>Therefore:</p>

\[
\boxed{
u(r)=
-\frac{1}{4\mu}\frac{dp}{dx}
(R^2-r^2)
}
\]

<p>The maximum velocity occurs at the centreline:</p>

\[
\boxed{
u_{\max}
=
-\frac{R^2}{4\mu}\frac{dp}{dx}
}
\]

<p>The volumetric flow rate is obtained by integrating over concentric annular elements:</p>

\[
Q=\int_0^R u(r)\,2\pi r\,dr
\]

<p>Substitute the velocity profile:</p>

\[
Q=
-\frac{\pi}{2\mu}
\frac{dp}{dx}
\int_0^R(R^2r-r^3)\,dr
\]

<p>Evaluate the integral:</p>

\[
\int_0^R(R^2r-r^3)\,dr
=
\frac{R^4}{2}-\frac{R^4}{4}
=
\frac{R^4}{4}
\]

<p>Therefore:</p>

\[
\boxed{
Q=
-\frac{\pi R^4}{8\mu}
\frac{dp}{dx}
}
\]

<p>For a pressure drop delta p over length L:</p>

\[
-\frac{dp}{dx}=\frac{\Delta p}{L}
\]

<p>The Hagen-Poiseuille equation becomes:</p>

\[
\boxed{
Q=\frac{\pi R^4\Delta p}{8\mu L}
}
\]

<p>Using diameter D = 2R:</p>

\[
\boxed{
Q=\frac{\pi D^4\Delta p}{128\mu L}
}
\]

<p>The average velocity is:</p>

\[
\boxed{
\bar{U}=\frac{u_{\max}}{2}
}
\]

<div class="worked-example">
<h3>Example 1 — Laminar flow through a small pipe</h3>

<p>Water flows through a pipe with:</p>

<table>
<tr><th>Parameter</th><th>Value</th></tr>
<tr><td>Diameter</td><td>0.01 m</td></tr>
<tr><td>Length</td><td>2 m</td></tr>
<tr><td>Pressure drop</td><td>100 Pa</td></tr>
<tr><td>Dynamic viscosity</td><td>0.001 Pa s</td></tr>
<tr><td>Density</td><td>1000 kg/m³</td></tr>
</table>

<p>Calculate discharge:</p>

\[
Q=
\frac{\pi(0.01)^4(100)}
{128(0.001)(2)}
\]

\[
\boxed{
Q=1.2272\times10^{-5}\ \mathrm{m^3/s}
}
\]

<p>Calculate average velocity:</p>

\[
\bar{U}
=
\frac{Q}{\pi D^2/4}
\]

\[
\boxed{\bar{U}=0.15625\ \mathrm{m/s}}
\]

<p>Calculate centreline velocity:</p>

\[
u_{\max}=2\bar{U}
\]

\[
\boxed{u_{\max}=0.3125\ \mathrm{m/s}}
\]

<p>Check Reynolds number:</p>

\[
Re=\frac{\rho\bar{U}D}{\mu}
\]

\[
Re=
\frac{1000(0.15625)(0.01)}
{0.001}
\]

\[
\boxed{Re=1562.5}
\]

<p>This is consistent with the usual laminar pipe-flow regime, although fully developed flow must also be established by the inlet conditions and available development length.</p>

</div>

<h2>7.17 Deriving the laminar friction factor</h2>

<p>From Hagen-Poiseuille flow:</p>

\[
\bar{U}=
\frac{D^2\Delta p}{32\mu L}
\]

<p>Rearrange:</p>

\[
\Delta p=
\frac{32\mu L\bar{U}}{D^2}
\]

<p>The Darcy-Weisbach equation gives:</p>

\[
\Delta p=
f_D\frac{L}{D}
\frac{\rho\bar{U}^2}{2}
\]

<p>Equate the two pressure-drop expressions:</p>

\[
\frac{32\mu L\bar{U}}{D^2}
=
f_D\frac{L}{D}
\frac{\rho\bar{U}^2}{2}
\]

<p>Simplify:</p>

\[
f_D=
\frac{64\mu}{\rho\bar{U}D}
\]

<p>Since:</p>

\[
Re=\frac{\rho\bar{U}D}{\mu}
\]

<p>We obtain:</p>

\[
\boxed{f_D=\frac{64}{Re}}
\]

<p>This demonstrates how an empirical-looking engineering formula follows directly from the exact Navier-Stokes solution.</p>

<h2>7.18 Creeping flow and Stokes equations</h2>

<p>When convective inertia is negligible relative to viscous forces, the steady incompressible momentum equation becomes:</p>

\[
\boxed{
0=-\nabla p+\mu\nabla^2\mathbf{u}
+\rho\mathbf{g}
}
\]

<p>Together with:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>These are the steady Stokes equations.</p>

<p>For a rigid sphere translating slowly through an unbounded Newtonian fluid:</p>

\[
\boxed{F_D=3\pi\mu DU}
\]

<p>This is Stokes drag.</p>

<p>It requires a particle Reynolds number much smaller than one.</p>

<p>The result is particularly important for small sediment particles and other dispersed phases.</p>

<h2>7.19 Nondimensionalisation</h2>

<p>Nondimensionalisation identifies the relative importance of physical processes.</p>

<p>Choose characteristic scales:</p>

\[
x=Lx^*
\]

\[
\mathbf{u}=U\mathbf{u}^*
\]

\[
t=\frac{L}{U}t^*
\]

\[
p=\rho U^2p^*
\]

<p>Spatial derivatives scale as:</p>

\[
\nabla=\frac{1}{L}\nabla^*
\]

<p>Time derivatives scale as:</p>

\[
\frac{\partial}{\partial t}
=
\frac{U}{L}
\frac{\partial}{\partial t^*}
\]

<p>Substitute into the kinematic Navier-Stokes equation:</p>

\[
\begin{aligned}
\frac{U^2}{L}
\left[
\frac{\partial\mathbf{u}^*}{\partial t^*}
+
(\mathbf{u}^*\cdot\nabla^*)\mathbf{u}^*
\right]
={}&
-\frac{U^2}{L}\nabla^*p^*\\
&amp;+
\frac{\nu U}{L^2}\nabla^{*2}\mathbf{u}^*
+
\mathbf{g}
\end{aligned}
\]

<p>Divide by the inertial acceleration scale:</p>

\[
\frac{U^2}{L}
\]

<p>The resulting dimensionless equation is:</p>

\[
\boxed{
\begin{aligned}
\frac{\partial\mathbf{u}^*}{\partial t^*}
+
(\mathbf{u}^*\cdot\nabla^*)\mathbf{u}^*
={}&
-\nabla^*p^*\\
&amp;+
\frac{1}{Re}\nabla^{*2}\mathbf{u}^*\\
&amp;+
\frac{1}{Fr^2}\hat{\mathbf{g}}
\end{aligned}
}
\]

<p>where:</p>

\[
\boxed{Re=\frac{UL}{\nu}}
\]

\[
\boxed{Fr=\frac{U}{\sqrt{gL}}}
\]

<p>The vector with a hat denotes the unit vector in the direction of gravity.</p>

<p>The Reynolds number measures the relative importance of inertia and viscosity.</p>

<p>The Froude number measures the relative importance of inertia and gravity using the chosen length scale.</p>

<h2>7.20 Pressure-velocity coupling</h2>

<p>For incompressible flow, pressure is not determined by an independent density-pressure equation of state in the usual constant-density formulation.</p>

<p>Instead, pressure adjusts so that the velocity field satisfies incompressible continuity.</p>

<p>Take the divergence of the kinematic momentum equation:</p>

\[
\begin{aligned}
\nabla\cdot
\frac{\partial\mathbf{u}}{\partial t}
+
\nabla\cdot
[(\mathbf{u}\cdot\nabla)\mathbf{u}]
={}&
-\frac{1}{\rho}\nabla^2p\\
&amp;+\nu\nabla^2(\nabla\cdot\mathbf{u})
+\nabla\cdot\mathbf{g}
\end{aligned}
\]

<p>For constant properties, uniform gravity and a sufficiently smooth divergence-free velocity field:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Therefore:</p>

\[
\boxed{
\nabla^2p
=
-\rho
\nabla\cdot
[(\mathbf{u}\cdot\nabla)\mathbf{u}]
}
\]

<p>This is a pressure Poisson equation.</p>

<p>Appropriate pressure boundary conditions and a pressure reference are also required where applicable.</p>

<p>Pressure-correction methods in incompressible CFD exploit this relationship between momentum and continuity.</p>

<h2>7.21 Boundary conditions</h2>

<table>
<tr><th>Boundary</th><th>Typical condition</th></tr>
<tr>
<td>Stationary solid wall</td>
<td>\(\mathbf{u}=0\)</td>
</tr>
<tr>
<td>Moving solid wall</td>
<td>\(\mathbf{u}=\mathbf{U}_{wall}\)</td>
</tr>
<tr>
<td>Impermeable slip wall</td>
<td>Zero normal velocity and appropriate tangential stress condition.</td>
</tr>
<tr>
<td>Velocity inlet</td>
<td>Specified velocity or flow-rate profile.</td>
</tr>
<tr>
<td>Pressure outlet</td>
<td>Specified pressure with compatible velocity conditions.</td>
</tr>
<tr>
<td>Symmetry plane</td>
<td>Zero normal velocity and symmetry-compatible gradients.</td>
</tr>
<tr>
<td>Periodic boundary</td>
<td>Matching fields across paired boundaries, subject to the formulation.</td>
</tr>
</table>

<p>A mathematically valid governing equation can produce an incorrect engineering solution if the boundary conditions are physically inappropriate.</p>

<h2>7.22 Connection to OpenFOAM</h2>

<p>In an incompressible OpenFOAM case, the velocity field is commonly stored in the file:</p>

<pre><code>0/U</code></pre>

<p>The pressure field is commonly stored in:</p>

<pre><code>0/p</code></pre>

<p>Numerical schemes are configured in:</p>

<pre><code>system/fvSchemes</code></pre>

<p>Linear solvers and pressure-velocity coupling controls are configured in:</p>

<pre><code>system/fvSolution</code></pre>

<p>For many constant-density incompressible OpenFOAM formulations, the pressure variable represents kinematic pressure:</p>

\[
p_k=\frac{p}{\rho}
\]

<p>Its dimensions are:</p>

\[
[p_k]=\mathrm{m^2/s^2}
\]

<p>Consequently, conversion to pressure in pascals requires multiplication by density when the stored variable is kinematic pressure.</p>

<div class="warning">
<p>Always inspect the field dimensions and solver formulation. Some OpenFOAM solvers use physical pressure or modified pressure variables such as p_rgh. They cannot all be interpreted identically.</p>
</div>

<p>Common finite-volume operators used in OpenFOAM formulations include:</p>

<pre><code>fvm::ddt(U)
fvm::div(phi, U)
fvm::laplacian(nu, U)
fvc::grad(p)</code></pre>

<p>These represent discretised transient, convective, diffusive and pressure-gradient terms.</p>

<p>Actual equation assembly depends on the solver, turbulence model, viscosity formulation and OpenFOAM distribution.</p>

<h2>7.23 Computing forces from CFD</h2>

<p>Once velocity and pressure fields have been calculated, the fluid force on a solid body can be obtained by integrating surface traction.</p>

<p>Let n_b point outward from the solid body into the surrounding fluid.</p>

\[
\boxed{
\mathbf{F}
=
\int_{A_b}
(-p\mathbf{I}+\boldsymbol{\tau})
\cdot\mathbf{n}_b\,dA
}
\]

<p>Resolve the force into drag and lift directions:</p>

\[
F_D=\mathbf{F}\cdot\hat{\mathbf{e}}_D
\]

\[
F_L=\mathbf{F}\cdot\hat{\mathbf{e}}_L
\]

<p>The corresponding dimensionless coefficients are:</p>

\[
\boxed{
C_D=
\frac{F_D}
{\frac{1}{2}\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
}
\]

\[
\boxed{
C_L=
\frac{F_L}
{\frac{1}{2}\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
}
\]

<p>These relationships connect the governing equations directly to hydrodynamic and aerodynamic loading calculations.</p>

<h2>7.24 Python visualisation</h2>

<p>The following program compares three exact laminar velocity profiles and demonstrates how pressure gradients modify the flow.</p>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

H = 0.01
U = 0.05
mu = 0.001
dpdx = -5.0

y = np.linspace(0, H, 300)

couette = U * y / H

poiseuille = (
    -dpdx / (2 * mu)
    * y * (H - y)
)

combined = couette + poiseuille

plt.figure(figsize=(8, 6))

plt.plot(
    couette,
    y / H,
    label="Couette flow",
    linewidth=2
)

plt.plot(
    poiseuille,
    y / H,
    label="Poiseuille flow",
    linewidth=2
)

plt.plot(
    combined,
    y / H,
    label="Combined flow",
    linewidth=2
)

plt.xlabel("Velocity (m/s)")
plt.ylabel("Normalised height y/H")
plt.title("Exact Navier-Stokes velocity profiles")
plt.legend()
plt.grid(alpha=0.3)
plt.tight_layout()
plt.show()
</code></pre>

<p>The analytical profiles can be used as reference solutions for CFD verification under matching assumptions and boundary conditions.</p>

<h2>7.25 Python implementation: laminar pipe solver</h2>

<pre><code>import math

def laminar_pipe_flow(
    diameter,
    length,
    pressure_drop,
    rho=1000,
    mu=0.001
):
    values = (
        diameter, length,
        pressure_drop, rho, mu
    )

    if not all(math.isfinite(x) for x in values):
        raise ValueError("Inputs must be finite")

    if min(diameter, length, rho, mu) &lt;= 0:
        raise ValueError("Physical properties must be positive")

    if pressure_drop &lt; 0:
        raise ValueError("Pressure drop must be nonnegative")

    area = math.pi * diameter**2 / 4

    discharge = (
        math.pi * diameter**4 * pressure_drop
        / (128 * mu * length)
    )

    mean_velocity = discharge / area

    reynolds = (
        rho * mean_velocity * diameter / mu
    )

    friction_factor = (
        64 / reynolds if reynolds > 0 else None
    )

    wall_shear = (
        pressure_drop * diameter
        / (4 * length)
    )

    return {
        "discharge_m3_s": discharge,
        "mean_velocity_m_s": mean_velocity,
        "maximum_velocity_m_s": 2 * mean_velocity,
        "reynolds_number": reynolds,
        "darcy_friction_factor": friction_factor,
        "wall_shear_Pa": wall_shear,
        "laminar_regime_consistent": reynolds &lt; 2300
    }


result = laminar_pipe_flow(
    diameter=0.01,
    length=2,
    pressure_drop=100
)

for name, value in result.items():
    print(name, value)
</code></pre>

<p>The Reynolds-number check is a screening criterion, not proof that the actual flow is laminar and fully developed.</p>

<h2>7.26 Verification and validation</h2>

<p>Verification asks whether the numerical equations have been solved correctly.</p>

<p>Validation asks whether the mathematical model adequately represents the physical system.</p>

<p>For a laminar pipe-flow simulation, a verification procedure could include:</p>

<ol>
<li>Specify fluid properties and pressure gradient.</li>
<li>Calculate the analytical Hagen-Poiseuille velocity profile.</li>
<li>Run the CFD simulation on a sequence of refined meshes.</li>
<li>Compare numerical and analytical velocity profiles.</li>
<li>Compare discharge and pressure loss.</li>
<li>Check continuity and iterative convergence.</li>
<li>Quantify the remaining discretisation error.</li>
</ol>

<p>One possible relative velocity-profile error is:</p>

\[
\boxed{
\epsilon_{L_2}
=
\sqrt{
\frac{
\sum_i
(u_{i,\mathrm{CFD}}-u_{i,\mathrm{exact}})^2
}{
\sum_i u_{i,\mathrm{exact}}^2
}
}
}
\]

<p>For nonuniform sampling or cell sizes, appropriate spatial weighting may be needed.</p>

<h2>7.27 Practice questions</h2>

<details>
<summary>Question 1 — Identify the terms that disappear for steady flow.</summary>

<p>The local time derivative vanishes:</p>

\[
\frac{\partial\mathbf{u}}{\partial t}=0
\]

<p>Convective acceleration does not necessarily vanish.</p>

</details>

<details>
<summary>Question 2 — Derive the governing equation for fully developed plane pressure-driven flow.</summary>

<p>For steady unidirectional flow:</p>

\[
u=u(y),\qquad v=w=0
\]

<p>Local and convective acceleration vanish.</p>

<p>Assuming no streamwise body force:</p>

\[
\boxed{
\mu\frac{d^2u}{dy^2}=\frac{dp}{dx}
}
\]

</details>

<details>
<summary>Question 3 — A Couette flow has a plate separation of 0.02 m and upper-wall velocity of 3 m/s. Calculate velocity at y = 0.005 m.</summary>

\[
u=U\frac{y}{H}
\]

\[
u=3\frac{0.005}{0.02}
\]

\[
\boxed{u=0.75\ \mathrm{m/s}}
\]

</details>

<details>
<summary>Question 4 — The maximum velocity in fully developed laminar circular pipe flow is 0.4 m/s. Determine mean velocity.</summary>

\[
\bar{U}=\frac{u_{\max}}{2}
\]

\[
\boxed{\bar{U}=0.2\ \mathrm{m/s}}
\]

</details>

<details>
<summary>Question 5 — What happens to laminar pipe discharge if diameter doubles while pressure drop, viscosity and length remain fixed?</summary>

\[
Q\propto D^4
\]

\[
\frac{Q_2}{Q_1}=2^4=16
\]

<p>The theoretical discharge increases sixteenfold, provided the laminar fully developed assumptions remain valid.</p>

</details>

<details>
<summary>Question 6 — Why is pressure-velocity coupling necessary in incompressible CFD?</summary>

<p>Pressure must adjust the momentum solution so that the resulting velocity field also satisfies zero divergence and conservation of mass.</p>

</details>

<details>
<summary>Question 7 — Explain why neglecting viscosity at high Reynolds number does not automatically justify ignoring viscous effects near a solid wall.</summary>

<p>Velocity gradients near no-slip walls can become sufficiently large for viscous stresses to remain important even when viscosity is relatively weak in the outer flow.</p>

<p>This leads to boundary-layer theory.</p>

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\rho\frac{D\mathbf{u}}{Dt}
=
-\nabla p+\nabla\cdot\boldsymbol{\tau}
+\rho\mathbf{g}
\]

\[
\boldsymbol{\tau}
=
\mu[\nabla\mathbf{u}+(\nabla\mathbf{u})^T]
\]

\[
\frac{D\mathbf{u}}{Dt}
=
-\frac{\nabla p}{\rho}
+\nu\nabla^2\mathbf{u}
+\mathbf{g}
\]

\[
u_{\mathrm{Couette}}=U\frac{y}{H}
\]

\[
u_{\mathrm{Poiseuille}}
=
-\frac{1}{2\mu}\frac{dp}{dx}y(H-y)
\]

\[
Q_{\mathrm{pipe}}
=
\frac{\pi D^4\Delta p}{128\mu L}
\]

\[
f_D=\frac{64}{Re}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Dimensional analysis", String.raw`

<h2>Chapter 8 — Dimensional Analysis and Physical Similarity</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish physical dimensions from measurement units.</li>
<li>Check dimensional consistency of engineering equations.</li>
<li>Apply the Buckingham Pi theorem.</li>
<li>Derive important dimensionless parameters.</li>
<li>Understand geometric, kinematic and dynamic similarity.</li>
<li>Calculate model-to-prototype scaling relationships.</li>
<li>Understand limitations of hydraulic and offshore physical models.</li>
</ul>
</div>

<h2>8.1 Why dimensional analysis is important</h2>

<p>Fluid mechanics problems frequently involve many physical variables, including velocity, density, viscosity, pressure, gravity and characteristic length.</p>

<p>Dimensional analysis reduces the number of independent parameters required to describe a physical system.</p>

<p>For example, consider the drag force on a submerged body:</p>

\[
F_D=f(\rho,U,L,\mu)
\]

<p>Rather than conducting separate experiments for every possible combination of these variables, dimensional analysis allows the problem to be expressed using dimensionless groups.</p>

\[
C_D=f(Re)
\]

<p>This relationship assumes fixed body geometry and other relevant conditions, with negligible free-surface and compressibility effects.</p>

<h2>8.2 Fundamental physical dimensions</h2>

<table>
<tr><th>Quantity</th><th>Dimension</th><th>SI unit</th></tr>
<tr><td>Mass</td><td>M</td><td>kg</td></tr>
<tr><td>Length</td><td>L</td><td>m</td></tr>
<tr><td>Time</td><td>T</td><td>s</td></tr>
<tr><td>Temperature</td><td>\(\Theta\)</td><td>K</td></tr>
</table>

<p>Most isothermal mechanical fluid problems can be expressed using mass, length and time.</p>

<h2>8.3 Derived physical dimensions</h2>

<table>
<tr><th>Quantity</th><th>Symbol</th><th>Dimensions</th><th>SI unit</th></tr>
<tr><td>Velocity</td><td>U</td><td>\(LT^{-1}\)</td><td>m/s</td></tr>
<tr><td>Acceleration</td><td>a</td><td>\(LT^{-2}\)</td><td>m/s²</td></tr>
<tr><td>Density</td><td>\(\rho\)</td><td>\(ML^{-3}\)</td><td>kg/m³</td></tr>
<tr><td>Force</td><td>F</td><td>\(MLT^{-2}\)</td><td>N</td></tr>
<tr><td>Pressure</td><td>p</td><td>\(ML^{-1}T^{-2}\)</td><td>Pa</td></tr>
<tr><td>Dynamic viscosity</td><td>\(\mu\)</td><td>\(ML^{-1}T^{-1}\)</td><td>Pa s</td></tr>
<tr><td>Kinematic viscosity</td><td>\(\nu\)</td><td>\(L^2T^{-1}\)</td><td>m²/s</td></tr>
<tr><td>Discharge</td><td>Q</td><td>\(L^3T^{-1}\)</td><td>m³/s</td></tr>
<tr><td>Energy</td><td>E</td><td>\(ML^2T^{-2}\)</td><td>J</td></tr>
<tr><td>Power</td><td>P</td><td>\(ML^2T^{-3}\)</td><td>W</td></tr>
<tr><td>Surface tension</td><td>\(\sigma\)</td><td>\(MT^{-2}\)</td><td>N/m</td></tr>
<tr><td>Frequency</td><td>f</td><td>\(T^{-1}\)</td><td>Hz</td></tr>
<tr><td>Wavenumber</td><td>k</td><td>\(L^{-1}\)</td><td>1/m</td></tr>
</table>

<h2>8.4 Principle of dimensional homogeneity</h2>

<p>Every additive term in a physically meaningful equation must have identical dimensions.</p>

<div class="worked-example">
<h3>Example 1 — Verify the drag equation</h3>

\[
F_D=\frac{1}{2}\rho C_DAU^2
\]

<p>The drag coefficient is dimensionless.</p>

\[
[C_D]=1
\]

<p>Substitute the dimensions of the remaining variables:</p>

\[
[F_D]
=
(ML^{-3})(L^2)(L^2T^{-2})
\]

<p>Combine the powers of length:</p>

\[
L^{-3+2+2}=L
\]

<p>Therefore:</p>

\[
[F_D]=MLT^{-2}
\]

<p>This is the correct dimension of force.</p>

</div>

<div class="warning">
<p>Dimensional consistency is necessary but not sufficient for mathematical correctness. An equation may have correct dimensions while containing an incorrect numerical coefficient or physical relationship.</p>
</div>

<h2>8.5 Rayleigh's method</h2>

<p>Suppose the speed of a shallow-water gravity wave depends only on gravitational acceleration and water depth.</p>

\[
c=f(g,h)
\]

<p>Assume a power-law relationship:</p>

\[
c=Cg^ah^b
\]

<p>Here C is dimensionless.</p>

<p>Substitute the dimensions:</p>

\[
LT^{-1}
=
(LT^{-2})^aL^b
\]

<p>Collect powers:</p>

\[
LT^{-1}
=
L^{a+b}T^{-2a}
\]

<p>Equate the time exponents:</p>

\[
-2a=-1
\]

\[
a=\frac{1}{2}
\]

<p>Equate the length exponents:</p>

\[
a+b=1
\]

\[
b=\frac{1}{2}
\]

<p>Therefore:</p>

\[
c=C\sqrt{gh}
\]

<p>Dimensional analysis determines the functional scaling, but it cannot determine C.</p>

<p>Linear shallow-water wave theory gives C = 1.</p>

\[
\boxed{c=\sqrt{gh}}
\]

<h2>8.6 Buckingham Pi theorem</h2>

<p>If a physical problem contains n dimensional variables and the dimensional matrix has rank r, the problem can be represented using n-r independent dimensionless groups.</p>

\[
\boxed{N_{\Pi}=n-r}
\]

<p>For many mechanical fluid problems, r = 3 because mass, length and time are independent fundamental dimensions.</p>

<h3>Procedure</h3>

<ol>
<li>Identify all physically relevant variables.</li>
<li>Write the dimensions of each variable.</li>
<li>Determine the rank of the dimensional matrix.</li>
<li>Select dimensionally independent repeating variables.</li>
<li>Combine each non-repeating variable with the repeating variables.</li>
<li>Solve for the exponents that make each group dimensionless.</li>
<li>Express the original physical relationship using the resulting groups.</li>
</ol>

<h2>8.7 Buckingham Pi derivation for drag</h2>

<div class="derivation">

<p>Consider the drag force on a rigid body of fixed shape in steady incompressible flow, without significant free-surface effects.</p>

\[
F_D=f(\rho,U,L,\mu)
\]

<p>Number of variables:</p>

\[
n=5
\]

<p>Number of independent fundamental dimensions:</p>

\[
r=3
\]

<p>Number of dimensionless groups:</p>

\[
N_{\Pi}=5-3=2
\]

<p>Select repeating variables:</p>

\[
\rho,\quad U,\quad L
\]

<h3>First dimensionless group</h3>

\[
\Pi_1=F_D\rho^aU^bL^c
\]

<p>Substitute dimensions:</p>

\[
[\Pi_1]
=
(MLT^{-2})
(ML^{-3})^a
(LT^{-1})^b
L^c
\]

<p>Collect powers:</p>

\[
[\Pi_1]
=
M^{1+a}
L^{1-3a+b+c}
T^{-2-b}
\]

<p>For a dimensionless group, every exponent must equal zero.</p>

\[
1+a=0
\]

\[
-2-b=0
\]

\[
1-3a+b+c=0
\]

<p>Solving:</p>

\[
a=-1,\qquad b=-2,\qquad c=-2
\]

<p>Therefore:</p>

\[
\boxed{
\Pi_1=\frac{F_D}{\rho U^2L^2}
}
\]

<h3>Second dimensionless group</h3>

\[
\Pi_2=\mu\rho^aU^bL^c
\]

<p>Substitute dimensions:</p>

\[
[\Pi_2]
=
(ML^{-1}T^{-1})
(ML^{-3})^a
(LT^{-1})^b
L^c
\]

<p>Collect powers:</p>

\[
[\Pi_2]
=
M^{1+a}
L^{-1-3a+b+c}
T^{-1-b}
\]

<p>Set each exponent equal to zero:</p>

\[
1+a=0
\]

\[
-1-b=0
\]

\[
-1-3a+b+c=0
\]

<p>Solving:</p>

\[
a=-1,\qquad b=-1,\qquad c=-1
\]

<p>Therefore:</p>

\[
\Pi_2=\frac{\mu}{\rho UL}
\]

<p>This is the inverse Reynolds number.</p>

\[
\boxed{
Re=\frac{\rho UL}{\mu}
}
\]

<p>The physical relationship can therefore be written:</p>

\[
\frac{F_D}{\rho U^2L^2}
=
f(Re)
\]

<p>For fixed geometry, reference area is proportional to the square of characteristic length.</p>

<p>Using the conventional dynamic-pressure normalisation:</p>

\[
\boxed{
C_D=
\frac{F_D}{\frac{1}{2}\rho U^2A}
}
\]

\[
\boxed{C_D=f(Re)}
\]

</div>

<h2>8.8 Reynolds number</h2>

\[
\boxed{
Re=\frac{\rho UL}{\mu}
=\frac{UL}{\nu}
}
\]

<p>Reynolds number compares inertial effects with viscous effects.</p>

<p>The characteristic inertial force per unit volume scales as:</p>

\[
F_{\mathrm{inertia}}/V
\sim
\frac{\rho U^2}{L}
\]

<p>The characteristic viscous force per unit volume scales as:</p>

\[
F_{\mathrm{viscous}}/V
\sim
\frac{\mu U}{L^2}
\]

<p>Taking the ratio:</p>

\[
\frac{\rho U^2/L}{\mu U/L^2}
=
\frac{\rho UL}{\mu}
\]

\[
\boxed{
Re\sim
\frac{\text{inertial effects}}
{\text{viscous effects}}
}
\]

<table>
<tr><th>Condition</th><th>Physical interpretation</th></tr>
<tr><td>Re much smaller than 1</td><td>Viscous effects dominate convective inertia.</td></tr>
<tr><td>Re comparable to 1</td><td>Both effects may be important.</td></tr>
<tr><td>Re much larger than 1</td><td>Inertia dominates the characteristic outer-flow scaling.</td></tr>
</table>

<p>Large Reynolds number does not mean viscosity can be ignored everywhere, particularly near solid boundaries.</p>

<div class="worked-example">
<h3>Example 2 — Offshore cylindrical member</h3>

<p>A cylindrical offshore member has diameter 4 m and experiences a current of 2 m/s.</p>

<p>Assume seawater kinematic viscosity:</p>

\[
\nu=1.05\times10^{-6}\ \mathrm{m^2/s}
\]

<p>Use the member diameter as the characteristic length:</p>

\[
Re=\frac{UD}{\nu}
\]

\[
Re=
\frac{2(4)}
{1.05\times10^{-6}}
\]

\[
\boxed{Re=7.62\times10^6}
\]

<p>This is a high-Reynolds-number external-flow problem. Drag and separation behaviour also depend on surface roughness, turbulence and flow conditions.</p>

</div>

<h2>8.9 Froude number</h2>

\[
\boxed{
Fr=\frac{U}{\sqrt{gL}}
}
\]

<p>The square of the Froude number compares characteristic inertial and gravitational effects.</p>

\[
Fr^2=
\frac{U^2}{gL}
\]

<p>For rectangular open-channel flow, the characteristic length is the water depth h.</p>

\[
Fr=\frac{U}{\sqrt{gh}}
\]

<p>The denominator is the shallow-water gravity-wave speed.</p>

<table>
<tr><th>Regime</th><th>Condition</th><th>Meaning</th></tr>
<tr><td>Subcritical</td><td>Fr below 1</td><td>Long gravity waves can propagate upstream against the current.</td></tr>
<tr><td>Critical</td><td>Fr = 1</td><td>Current speed equals the long-wave speed.</td></tr>
<tr><td>Supercritical</td><td>Fr above 1</td><td>Both long-wave characteristics propagate downstream.</td></tr>
</table>

<svg viewBox="0 0 600 300" width="100%" role="img" aria-label="Comparison of subcritical and supercritical open-channel flow">
<defs>
<marker id="frBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#2563eb"/>
</marker>
<marker id="frRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#dc2626"/>
</marker>
</defs>
<rect x="25" y="80" width="550" height="65" fill="#60a5fa" opacity=".2"/>
<rect x="25" y="230" width="550" height="35" fill="#60a5fa" opacity=".2"/>
<g stroke="#64748b" stroke-width="4">
<line x1="25" y1="145" x2="575" y2="145"/>
<line x1="25" y1="265" x2="575" y2="265"/>
</g>
<g stroke="#2563eb" stroke-width="3" marker-end="url(#frBlue)">
<line x1="280" y1="100" x2="400" y2="100"/>
<line x1="280" y1="245" x2="490" y2="245"/>
</g>
<g stroke="#dc2626" stroke-width="3" marker-end="url(#frRed)">
<line x1="280" y1="60" x2="150" y2="60"/>
<line x1="280" y1="60" x2="460" y2="60"/>
<line x1="280" y1="210" x2="350" y2="210"/>
<line x1="280" y1="190" x2="530" y2="190"/>
</g>
<g fill="currentColor" font-size="15">
<text x="25" y="25">Subcritical flow: Fr below 1</text>
<text x="140" y="48">U − c</text>
<text x="440" y="48">U + c</text>
<text x="25" y="175">Supercritical flow: Fr above 1</text>
<text x="355" y="210">U − c</text>
<text x="470" y="180">U + c</text>
</g>
</svg>

<h2>8.10 Other important dimensionless parameters</h2>

<h3>Euler number</h3>

\[
\boxed{
Eu=\frac{\Delta p}{\rho U^2}
}
\]

<p>Compares pressure effects with inertial effects. Alternative definitions may include a factor of one-half in the denominator.</p>

<h3>Weber number</h3>

\[
\boxed{
We=\frac{\rho U^2L}{\sigma}
}
\]

<p>Compares inertia with surface tension. Important in droplet breakup, bubbles and small-scale free-surface flows.</p>

<h3>Mach number</h3>

\[
\boxed{Ma=\frac{U}{c_s}}
\]

<p>Compares flow speed with the local speed of sound. Important when assessing compressibility effects.</p>

<h3>Strouhal number</h3>

\[
\boxed{St=\frac{fL}{U}}
\]

<p>Relates an oscillation frequency to the characteristic advective timescale.</p>

<p>For vortex shedding from a circular cylinder:</p>

\[
f_s=St\frac{U}{D}
\]

<p>A Strouhal number near 0.2 is a common approximation over certain cylinder-flow regimes, but it is not universal.</p>

<h3>Keulegan-Carpenter number</h3>

\[
\boxed{
KC=\frac{U_mT}{D}
}
\]

<p>Relates oscillatory fluid excursion to body diameter.</p>

<p>Here U_m is the maximum oscillatory velocity and T is the oscillation period.</p>

<p>This parameter is particularly important in wave-induced loading and the selection of Morison equation coefficients.</p>

<h3>Oscillatory frequency parameter</h3>

\[
\boxed{
\beta=\frac{D^2}{\nu T}
}
\]

<p>Using a Reynolds number based on the maximum oscillatory velocity:</p>

\[
Re=\frac{U_mD}{\nu}
\]

<p>Then:</p>

\[
\frac{Re}{KC}
=
\frac{U_mD/\nu}{U_mT/D}
\]

\[
\boxed{\beta=\frac{Re}{KC}}
\]

<h3>Richardson number</h3>

<p>A common bulk Richardson number for stratified flow is:</p>

\[
\boxed{
Ri_b=\frac{g'L}{U^2}
}
\]

<p>where reduced gravity is:</p>

\[
g'=g\frac{\Delta\rho}{\rho_0}
\]

<p>Richardson number measures the importance of buoyancy relative to inertial or shear-related effects, depending on its definition.</p>

<p>The gradient Richardson number is:</p>

\[
\boxed{
Ri_g=
\frac{N^2}
{(dU/dz)^2}
}
\]

<p>For stable density stratification with z positive upwards:</p>

\[
N^2=
-\frac{g}{\rho_0}
\frac{d\rho}{dz}
\]

<h3>Peclet number</h3>

\[
\boxed{
Pe=\frac{UL}{\kappa}
}
\]

<p>Compares advective transport with molecular diffusion of a scalar.</p>

<p>Here kappa is the scalar diffusivity.</p>

<h3>Schmidt number</h3>

\[
\boxed{
Sc=\frac{\nu}{\kappa}
}
\]

<p>Compares momentum diffusivity with mass diffusivity.</p>

\[
\boxed{Pe=Re\,Sc}
\]

<h3>Shields parameter</h3>

\[
\boxed{
\theta=
\frac{\tau_b}
{(\rho_s-\rho)gd}
}
\]

<p>Compares bed shear stress with the submerged-weight stress scale of sediment particles.</p>

<p>It is fundamental to the assessment of sediment incipient motion.</p>

<h2>8.11 Summary of dimensionless numbers</h2>

<table>
<tr><th>Number</th><th>Definition</th><th>Principal application</th></tr>
<tr><td>Reynolds</td><td>\(UL/\nu\)</td><td>Viscous and inertial effects</td></tr>
<tr><td>Froude</td><td>\(U/\sqrt{gL}\)</td><td>Gravity waves and open channels</td></tr>
<tr><td>Euler</td><td>\(\Delta p/(\rho U^2)\)</td><td>Pressure-driven flow</td></tr>
<tr><td>Weber</td><td>\(\rho U^2L/\sigma\)</td><td>Surface tension and droplets</td></tr>
<tr><td>Mach</td><td>\(U/c_s\)</td><td>Compressibility</td></tr>
<tr><td>Strouhal</td><td>\(fL/U\)</td><td>Vortex shedding</td></tr>
<tr><td>KC</td><td>\(U_mT/D\)</td><td>Oscillatory loading</td></tr>
<tr><td>Richardson</td><td>\(g'L/U^2\)</td><td>Buoyancy-driven flows</td></tr>
<tr><td>Peclet</td><td>\(UL/\kappa\)</td><td>Pollutant transport</td></tr>
<tr><td>Shields</td><td>\(\tau_b/[(\rho_s-\rho)gd]\)</td><td>Sediment motion</td></tr>
</table>

<h2>8.12 Physical modelling and similarity</h2>

<p>A physical model is a scaled representation of a full-size engineering system, called the prototype.</p>

<p>Examples include wave tanks, hydraulic flumes, towing tanks and wind tunnels.</p>

<h3>Geometric similarity</h3>

<p>All corresponding lengths have the same scale ratio.</p>

\[
\lambda_L=\frac{L_p}{L_m}
\]

<p>Subscripts p and m denote prototype and model.</p>

<p>For geometrically similar systems:</p>

\[
\lambda_A=\lambda_L^2
\]

\[
\lambda_V=\lambda_L^3
\]

<h3>Kinematic similarity</h3>

<p>Corresponding velocity fields and particle trajectories are geometrically similar after applying appropriate velocity and time scales.</p>

\[
\lambda_U=\frac{\lambda_L}{\lambda_T}
\]

<h3>Dynamic similarity</h3>

<p>The ratios of corresponding relevant physical forces must be equal between model and prototype.</p>

<p>This generally requires equality of the dimensionless parameters governing the problem.</p>

<h2>8.13 Froude similarity</h2>

<p>For gravity-dominated free-surface flows:</p>

\[
Fr_p=Fr_m
\]

\[
\frac{U_p}{\sqrt{g_pL_p}}
=
\frac{U_m}{\sqrt{g_mL_m}}
\]

<p>For equal gravitational acceleration:</p>

\[
\frac{U_p}{U_m}
=
\sqrt{\frac{L_p}{L_m}}
\]

<p>Therefore:</p>

\[
\boxed{\lambda_U=\lambda_L^{1/2}}
\]

<p>Time scale:</p>

\[
\lambda_T=
\frac{\lambda_L}{\lambda_U}
\]

\[
\boxed{\lambda_T=\lambda_L^{1/2}}
\]

<p>Discharge scale:</p>

\[
Q=AU
\]

\[
\lambda_Q=\lambda_A\lambda_U
\]

\[
\boxed{\lambda_Q=\lambda_L^{5/2}}
\]

<p>Inertial or gravitational force scale:</p>

\[
F\sim\rho U^2L^2
\]

\[
\boxed{
\lambda_F=\lambda_\rho\lambda_L^3
}
\]

<p>Moment scale:</p>

\[
M\sim FL
\]

\[
\boxed{
\lambda_M=\lambda_\rho\lambda_L^4
}
\]

<p>Power scale:</p>

\[
P\sim FU
\]

\[
\boxed{
\lambda_P=\lambda_\rho\lambda_L^{7/2}
}
\]

<p>These force and moment scales assume the relevant dimensionless force coefficients are preserved.</p>

<h2>8.14 Froude scaling table</h2>

<table>
<tr><th>Quantity</th><th>Prototype/model scale</th></tr>
<tr><td>Length</td><td>\(\lambda_L\)</td></tr>
<tr><td>Area</td><td>\(\lambda_L^2\)</td></tr>
<tr><td>Volume</td><td>\(\lambda_L^3\)</td></tr>
<tr><td>Velocity</td><td>\(\lambda_L^{1/2}\)</td></tr>
<tr><td>Time</td><td>\(\lambda_L^{1/2}\)</td></tr>
<tr><td>Frequency</td><td>\(\lambda_L^{-1/2}\)</td></tr>
<tr><td>Discharge</td><td>\(\lambda_L^{5/2}\)</td></tr>
<tr><td>Acceleration</td><td>1</td></tr>
<tr><td>Pressure difference</td><td>\(\lambda_\rho\lambda_L\)</td></tr>
<tr><td>Force</td><td>\(\lambda_\rho\lambda_L^3\)</td></tr>
<tr><td>Moment</td><td>\(\lambda_\rho\lambda_L^4\)</td></tr>
<tr><td>Power</td><td>\(\lambda_\rho\lambda_L^{7/2}\)</td></tr>
</table>

<div class="worked-example">
<h3>Example 3 — Offshore jacket wave-tank model</h3>

<p>Consider a prototype offshore jacket with a water depth of 40 m, member diameter of 4 m, wave period of 10 s and characteristic fluid velocity of 2 m/s.</p>

<p>A geometrically similar model is constructed at 1:40 scale.</p>

\[
\lambda_L=40
\]

<p>Assume equal fluid density and gravitational acceleration.</p>

<p>Model water depth:</p>

\[
h_m=\frac{40}{40}=1\ \mathrm{m}
\]

<p>Model member diameter:</p>

\[
D_m=\frac{4}{40}=0.1\ \mathrm{m}
\]

<p>Model wave period:</p>

\[
T_m=\frac{10}{\sqrt{40}}
\]

\[
\boxed{T_m=1.581\ \mathrm{s}}
\]

<p>Model fluid velocity:</p>

\[
U_m=\frac{2}{\sqrt{40}}
\]

\[
\boxed{U_m=0.3162\ \mathrm{m/s}}
\]

<p>Suppose the model produces a measured overturning moment of 50 N m.</p>

<p>Under ideal Froude moment scaling:</p>

\[
M_p=M_m\lambda_L^4
\]

\[
M_p=50(40)^4
\]

\[
\boxed{M_p=128\ \mathrm{MN\,m}}
\]

<p>This extrapolation requires appropriate similarity of hydrodynamic force coefficients. Reynolds-number scale effects may introduce significant deviations.</p>

</div>

<h2>8.15 Reynolds similarity</h2>

<p>For viscosity-sensitive flow problems:</p>

\[
Re_p=Re_m
\]

\[
\frac{U_pL_p}{\nu_p}
=
\frac{U_mL_m}{\nu_m}
\]

<p>Define the viscosity scale:</p>

\[
\lambda_\nu=\frac{\nu_p}{\nu_m}
\]

<p>Then:</p>

\[
\frac{\lambda_U\lambda_L}{\lambda_\nu}=1
\]

\[
\boxed{
\lambda_U=\frac{\lambda_\nu}{\lambda_L}
}
\]

<p>For the same fluid:</p>

\[
\lambda_\nu=1
\]

\[
\boxed{\lambda_U=\lambda_L^{-1}}
\]

<p>A smaller model would therefore require a higher velocity to preserve Reynolds number when the same fluid is used.</p>

<h2>8.16 Why Reynolds and Froude similarity conflict</h2>

<p>Froude similarity requires:</p>

\[
\lambda_U=\lambda_L^{1/2}
\]

<p>Reynolds similarity with equal viscosity requires:</p>

\[
\lambda_U=\lambda_L^{-1}
\]

<p>For both conditions to hold:</p>

\[
\lambda_L^{1/2}
=
\lambda_L^{-1}
\]

\[
\lambda_L^{3/2}=1
\]

\[
\lambda_L=1
\]

<p>Therefore, exact simultaneous Reynolds and Froude similarity is generally impossible for a reduced-scale model using the same fluid under the same gravity.</p>

<p>If different fluid viscosities are available, simultaneous similarity would require:</p>

\[
\boxed{
\lambda_\nu=\lambda_L^{3/2}
}
\]

<div class="engineering-application">
<h3>Practical consequences</h3>
<p>Coastal and offshore physical models often prioritise Froude similarity because free-surface gravity effects are central to the problem.</p>
<p>However, viscous drag, boundary layers, separation and sediment transport may experience scale effects. These must be assessed rather than assumed negligible.</p>
</div>

<h2>8.17 Oscillatory-flow similarity</h2>

<p>Consider the Keulegan-Carpenter number:</p>

\[
KC=\frac{U_mT}{D}
\]

<p>Under geometric and Froude similarity:</p>

\[
\lambda_U=\lambda_L^{1/2}
\]

\[
\lambda_T=\lambda_L^{1/2}
\]

\[
\lambda_D=\lambda_L
\]

<p>Therefore:</p>

\[
\lambda_{KC}
=
\frac{\lambda_U\lambda_T}{\lambda_D}
\]

\[
\lambda_{KC}
=
\frac{\lambda_L^{1/2}
\lambda_L^{1/2}}{\lambda_L}
\]

\[
\boxed{\lambda_{KC}=1}
\]

<p>Froude scaling preserves KC for geometrically similar oscillatory flows, but it does not automatically preserve Reynolds number or the oscillatory frequency parameter.</p>

<h2>8.18 Python implementation</h2>

<pre><code>import math

def dimensionless_numbers(
    velocity,
    length,
    nu=1e-6,
    gravity=9.81,
    period=None,
    frequency=None,
    diffusivity=None
):
    if min(length, nu, gravity) &lt;= 0:
        raise ValueError("Physical scales must be positive")

    if velocity &lt; 0:
        raise ValueError("Velocity must be a speed")

    results = {
        "Reynolds": velocity * length / nu,
        "Froude": velocity / math.sqrt(gravity * length)
    }

    if period is not None:
        if period &lt;= 0:
            raise ValueError("Period must be positive")

        results["KC"] = velocity * period / length
        results["Beta"] = length**2 / (nu * period)

    if frequency is not None:
        if frequency &lt; 0 or velocity == 0:
            raise ValueError("Invalid Strouhal inputs")

        results["Strouhal"] = frequency * length / velocity

    if diffusivity is not None:
        if diffusivity &lt;= 0:
            raise ValueError("Diffusivity must be positive")

        results["Peclet"] = velocity * length / diffusivity
        results["Schmidt"] = nu / diffusivity

    return results


def froude_scaling(length_scale, density_scale=1.0):

    if min(length_scale, density_scale) &lt;= 0:
        raise ValueError("Scale ratios must be positive")

    L = length_scale

    return {
        "length": L,
        "area": L**2,
        "volume": L**3,
        "velocity": L**0.5,
        "time": L**0.5,
        "frequency": L**-0.5,
        "discharge": L**2.5,
        "force": density_scale * L**3,
        "moment": density_scale * L**4,
        "power": density_scale * L**3.5
    }


print(dimensionless_numbers(
    velocity=2,
    length=4,
    period=10
))

print(froude_scaling(40))
</code></pre>

<h2>8.19 Practice questions</h2>

<details>
<summary>Question 1 — Determine the dimensions of kinematic viscosity.</summary>

\[
\nu=\frac{\mu}{\rho}
\]

\[
[\nu]
=
\frac{ML^{-1}T^{-1}}
{ML^{-3}}
\]

\[
\boxed{[\nu]=L^2T^{-1}}
\]

</details>

<details>
<summary>Question 2 — Calculate Reynolds number for water flowing at 3 m/s past a cylinder of diameter 0.5 m.</summary>

<p>Assume kinematic viscosity of 0.000001 m²/s.</p>

\[
Re=\frac{3(0.5)}{10^{-6}}
\]

\[
\boxed{Re=1.5\times10^6}
\]

</details>

<details>
<summary>Question 3 — Calculate Froude number for a rectangular channel of depth 2 m and velocity 3 m/s.</summary>

\[
Fr=\frac{3}{\sqrt{9.81(2)}}
\]

\[
\boxed{Fr=0.677}
\]

<p>The flow is subcritical.</p>

</details>

<details>
<summary>Question 4 — A 1:25 Froude-scaled model experiences a wave period of 2 s. Find the prototype period.</summary>

\[
T_p=T_m\sqrt{\lambda_L}
\]

\[
T_p=2\sqrt{25}
\]

\[
\boxed{T_p=10\ \mathrm{s}}
\]

</details>

<details>
<summary>Question 5 — Calculate KC for a member diameter of 2 m, maximum oscillatory velocity of 1.5 m/s and wave period of 8 s.</summary>

\[
KC=\frac{1.5(8)}{2}
\]

\[
\boxed{KC=6}
\]

</details>

<details>
<summary>Question 6 — Why cannot a reduced-scale water model normally preserve both Reynolds and Froude numbers?</summary>

<p>The two similarity conditions require different velocity scales when the fluid viscosity and gravitational acceleration remain unchanged.</p>

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
N_{\Pi}=n-r
\]

\[
Re=\frac{UL}{\nu}
\]

\[
Fr=\frac{U}{\sqrt{gL}}
\]

\[
KC=\frac{U_mT}{D}
\]

\[
St=\frac{fL}{U}
\]

\[
\lambda_U=\lambda_L^{1/2}
\]

\[
\lambda_F=\lambda_\rho\lambda_L^3
\]

\[
\lambda_M=\lambda_\rho\lambda_L^4
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Boundary layers", String.raw`

<h2>Chapter 9 — Boundary Layer Theory</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical origin of boundary layers.</li>
<li>Explain the no-slip condition.</li>
<li>Derive the boundary-layer equations from Navier-Stokes.</li>
<li>Calculate boundary-layer thickness and wall shear stress.</li>
<li>Understand displacement and momentum thickness.</li>
<li>Understand the Blasius similarity solution.</li>
<li>Explain pressure gradients and flow separation.</li>
<li>Understand oscillatory boundary layers.</li>
<li>Apply wall-unit concepts to CFD mesh design.</li>
</ul>
</div>

<h2>9.1 Physical origin of boundary layers</h2>

<p>When a viscous fluid flows past a stationary solid surface, the fluid velocity at the surface is zero under the no-slip condition.</p>

\[
u(x,0)=0
\]

<p>Far from the surface, the velocity approaches the external-flow velocity.</p>

\[
u(x,y)\rightarrow U_e(x)
\]

<p>A thin region forms in which velocity changes from the wall velocity to the external-flow velocity.</p>

<p>This region is called the boundary layer.</p>

<svg viewBox="0 0 650 310" width="100%" role="img" aria-label="Boundary layer growing over a flat plate">
<defs>
<marker id="blArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0L7 3.5L0 7Z" fill="#2563eb"/>
</marker>
</defs>
<path d="M70 260 Q210 145 600 75 L600 260Z" fill="#60a5fa" opacity=".15"/>
<path d="M70 260 Q210 145 600 75" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/>
<line x1="70" y1="260" x2="620" y2="260" stroke="#64748b" stroke-width="8"/>
<g stroke="#2563eb" stroke-width="2.5" marker-end="url(#blArrow)">
<line x1="10" y1="50" x2="110" y2="50"/>
<line x1="10" y1="100" x2="110" y2="100"/>
<line x1="10" y1="150" x2="110" y2="150"/>
<line x1="200" y1="245" x2="218" y2="245"/>
<line x1="200" y1="220" x2="245" y2="220"/>
<line x1="200" y1="195" x2="275" y2="195"/>
<line x1="200" y1="170" x2="295" y2="170"/>
<line x1="420" y1="245" x2="432" y2="245"/>
<line x1="420" y1="210" x2="458" y2="210"/>
<line x1="420" y1="175" x2="485" y2="175"/>
<line x1="420" y1="140" x2="510" y2="140"/>
<line x1="420" y1="105" x2="520" y2="105"/>
</g>
<g fill="currentColor" font-size="15">
<text x="15" y="30">External flow U</text>
<text x="335" y="55">Boundary-layer edge</text>
<text x="220" y="295">Stationary solid surface</text>
<text x="70" y="280">x = 0</text>
<text x="540" y="245">u = 0</text>
</g>
</svg>

<p>The boundary layer generally grows downstream because viscous momentum diffusion influences progressively more fluid.</p>

<h2>9.2 Why viscosity matters at high Reynolds number</h2>

<p>Consider the viscous acceleration term:</p>

\[
\nu\nabla^2u
\]

<p>Far from a wall, velocity may vary over a large characteristic length L.</p>

\[
\nu\nabla^2u
\sim
\frac{\nu U}{L^2}
\]

<p>Inside a thin boundary layer of thickness delta:</p>

\[
\nu\frac{\partial^2u}{\partial y^2}
\sim
\frac{\nu U}{\delta^2}
\]

<p>Because delta is much smaller than L, wall-normal velocity gradients can be large.</p>

<p>Consequently, viscosity remains important inside the boundary layer even when it is relatively unimportant in the external flow.</p>

<h2>9.3 Boundary-layer thickness</h2>

<p>The conventional 99-percent boundary-layer thickness is the distance from the wall at which the velocity reaches 99 percent of the external velocity.</p>

\[
\boxed{
u(x,\delta_{99})=0.99U_e(x)
}
\]

<p>This is a conventional definition rather than a sharp physical boundary.</p>

<h2>9.4 Boundary-layer scaling</h2>

<p>Consider steady two-dimensional incompressible flow.</p>

<p>The continuity equation is:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}=0
\]

<p>Use the characteristic scales:</p>

\[
x\sim L,\qquad y\sim\delta
\]

\[
u\sim U,\qquad v\sim V
\]

<p>From continuity:</p>

\[
\frac{U}{L}
\sim
\frac{V}{\delta}
\]

<p>Therefore:</p>

\[
\boxed{
V\sim U\frac{\delta}{L}
}
\]

<p>The wall-normal velocity is much smaller than the streamwise velocity when the boundary layer is thin.</p>

<p>Compare streamwise convective inertia with wall-normal viscous diffusion:</p>

\[
\frac{U^2}{L}
\sim
\frac{\nu U}{\delta^2}
\]

<p>Rearrange:</p>

\[
\delta^2\sim\frac{\nu L}{U}
\]

\[
\frac{\delta}{L}
\sim
\sqrt{\frac{\nu}{UL}}
\]

<p>Since:</p>

\[
Re_L=\frac{UL}{\nu}
\]

<p>We obtain:</p>

\[
\boxed{
\frac{\delta}{L}
\sim Re_L^{-1/2}
}
\]

<p>This is the characteristic laminar boundary-layer scaling.</p>

<h2>9.5 Derivation of Prandtl's boundary-layer equations</h2>

<div class="derivation">

<p>Start with the steady two-dimensional incompressible Navier-Stokes equations.</p>

<h3>Continuity</h3>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}=0
\]

<h3>Streamwise momentum</h3>

\[
\begin{aligned}
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
={}&
-\frac{1}{\rho}\frac{\partial p}{\partial x}\\
&amp;+
\nu
\left(
\frac{\partial^2u}{\partial x^2}
+
\frac{\partial^2u}{\partial y^2}
\right)
\end{aligned}
\]

<h3>Wall-normal momentum</h3>

\[
\begin{aligned}
u\frac{\partial v}{\partial x}
+
v\frac{\partial v}{\partial y}
={}&
-\frac{1}{\rho}\frac{\partial p}{\partial y}\\
&amp;+
\nu
\left(
\frac{\partial^2v}{\partial x^2}
+
\frac{\partial^2v}{\partial y^2}
\right)
\end{aligned}
\]

<p>Assume body forces are absent or incorporated into a modified pressure.</p>

<p>For a thin boundary layer:</p>

\[
\delta/L\ll1
\]

<p>Streamwise viscous diffusion is small relative to wall-normal viscous diffusion:</p>

\[
\frac{\partial^2u}{\partial x^2}
\ll
\frac{\partial^2u}{\partial y^2}
\]

<p>The leading-order wall-normal momentum balance gives:</p>

\[
\boxed{
\frac{\partial p}{\partial y}\approx0
}
\]

<p>Therefore, pressure within the boundary layer is approximately imposed by the external flow.</p>

\[
p(x,y)\approx p_e(x)
\]

<p>The streamwise momentum equation reduces to:</p>

\[
\boxed{
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
=
-\frac{1}{\rho}\frac{dp_e}{dx}
+
\nu\frac{\partial^2u}{\partial y^2}
}
\]

<p>For steady inviscid external flow:</p>

\[
-\frac{1}{\rho}\frac{dp_e}{dx}
=
U_e\frac{dU_e}{dx}
\]

<p>Therefore:</p>

\[
\boxed{
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
=
U_e\frac{dU_e}{dx}
+
\nu\frac{\partial^2u}{\partial y^2}
}
\]

</div>

<h2>9.6 Boundary conditions</h2>

<p>At a stationary impermeable wall:</p>

\[
u(x,0)=0
\]

\[
v(x,0)=0
\]

<p>At the outer edge of the boundary layer:</p>

\[
u(x,y)\rightarrow U_e(x)
\]

<p>The solution must also satisfy appropriate upstream conditions.</p>

<h2>9.7 Zero-pressure-gradient flat-plate boundary layer</h2>

<p>Consider a smooth flat plate aligned with a uniform external flow.</p>

\[
U_e=U_\infty=\text{constant}
\]

<p>Therefore:</p>

\[
\frac{dp_e}{dx}=0
\]

<p>The boundary-layer equations become:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}=0
\]

\[
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
=
\nu\frac{\partial^2u}{\partial y^2}
\]

<h2>9.8 Blasius similarity transformation</h2>

<p>Blasius showed that the laminar flat-plate boundary-layer equations can be reduced to an ordinary differential equation.</p>

<p>Define the similarity variable:</p>

\[
\boxed{
\eta=y\sqrt{\frac{U_\infty}{\nu x}}
}
\]

<p>Introduce a streamfunction:</p>

\[
\boxed{
\psi=
\sqrt{\nu U_\infty x}\,f(\eta)
}
\]

<p>Define velocity components using:</p>

\[
u=\frac{\partial\psi}{\partial y}
\]

\[
v=-\frac{\partial\psi}{\partial x}
\]

<p>This automatically satisfies continuity because mixed partial derivatives cancel.</p>

<h3>Step 1 — Streamwise velocity</h3>

\[
u=
\sqrt{\nu U_\infty x}
f'(\eta)
\frac{\partial\eta}{\partial y}
\]

\[
\frac{\partial\eta}{\partial y}
=
\sqrt{\frac{U_\infty}{\nu x}}
\]

<p>Therefore:</p>

\[
\boxed{
u=U_\infty f'(\eta)
}
\]

<h3>Step 2 — Wall-normal velocity</h3>

\[
\frac{\partial\eta}{\partial x}
=
-\frac{\eta}{2x}
\]

<p>Differentiate the streamfunction:</p>

\[
\frac{\partial\psi}{\partial x}
=
\frac{1}{2}
\sqrt{\frac{\nu U_\infty}{x}}
(f-\eta f')
\]

<p>Therefore:</p>

\[
\boxed{
v=
\frac{1}{2}
\sqrt{\frac{\nu U_\infty}{x}}
(\eta f'-f)
}
\]

<h3>Step 3 — Required velocity derivatives</h3>

\[
\frac{\partial u}{\partial x}
=
-\frac{U_\infty\eta}{2x}f''
\]

\[
\frac{\partial u}{\partial y}
=
U_\infty
\sqrt{\frac{U_\infty}{\nu x}}f''
\]

\[
\frac{\partial^2u}{\partial y^2}
=
\frac{U_\infty^2}{\nu x}f'''
\]

<h3>Step 4 — Substitute into momentum conservation</h3>

\[
-\frac{U_\infty^2}{2x}
\eta f'f''
+
\frac{U_\infty^2}{2x}
(\eta f'-f)f''
=
\frac{U_\infty^2}{x}f'''
\]

<p>Cancel the equal and opposite terms containing eta.</p>

\[
-\frac{1}{2}ff''=f'''
\]

<p>Therefore:</p>

\[
\boxed{
f'''+\frac{1}{2}ff''=0
}
\]

<p>The boundary conditions are:</p>

\[
f(0)=0
\]

\[
f'(0)=0
\]

\[
f'(\infty)=1
\]

<p>The numerical solution gives:</p>

\[
f''(0)\approx0.332057
\]

<p>This constant determines the wall shear stress and skin-friction coefficient.</p>

<h2>9.9 Laminar boundary-layer thickness</h2>

<p>The Blasius solution gives the approximate 99-percent thickness:</p>

\[
\boxed{
\delta_{99}
\approx
\frac{5x}{\sqrt{Re_x}}
}
\]

<p>where:</p>

\[
Re_x=\frac{U_\infty x}{\nu}
\]

<p>An equivalent expression is:</p>

\[
\boxed{
\delta_{99}
\approx
5\sqrt{\frac{\nu x}{U_\infty}}
}
\]

<div class="worked-example">
<h3>Example 1 — Boundary-layer growth</h3>

<p>Water flows over a smooth flat plate at 1 m/s.</p>

<p>Calculate the laminar boundary-layer thickness at x = 0.1 m.</p>

\[
\nu=10^{-6}\ \mathrm{m^2/s}
\]

<p>Calculate local Reynolds number:</p>

\[
Re_x=
\frac{1(0.1)}{10^{-6}}
\]

\[
Re_x=10^5
\]

<p>Calculate thickness:</p>

\[
\delta_{99}
=
\frac{5(0.1)}{\sqrt{10^5}}
\]

\[
\boxed{
\delta_{99}=0.001581\ \mathrm{m}
}
\]

\[
\boxed{\delta_{99}=1.581\ \mathrm{mm}}
\]

</div>

<h2>9.10 Wall shear stress</h2>

<p>For a Newtonian fluid at a stationary flat wall:</p>

\[
\boxed{
\tau_w=
\mu
\left.
\frac{\partial u}{\partial y}
\right|_{y=0}
}
\]

<p>Using the Blasius velocity derivative:</p>

\[
\tau_w
=
\mu U_\infty
\sqrt{\frac{U_\infty}{\nu x}}
f''(0)
\]

<p>Substitute the numerical constant:</p>

\[
\tau_w
=
0.332057\mu U_\infty
\sqrt{\frac{U_\infty}{\nu x}}
\]

<p>Using dynamic viscosity equal to density multiplied by kinematic viscosity:</p>

\[
\boxed{
\tau_w=
\frac{0.332057\rho U_\infty^2}
{\sqrt{Re_x}}
}
\]

<h2>9.11 Local skin-friction coefficient</h2>

\[
C_{f,x}
=
\frac{\tau_w}
{\frac{1}{2}\rho U_\infty^2}
\]

<p>Substitute the Blasius wall shear stress:</p>

\[
\boxed{
C_{f,x}
=
\frac{0.664}{\sqrt{Re_x}}
}
\]

<h2>9.12 Average skin-friction coefficient</h2>

<p>The average coefficient over a flat plate of length L is:</p>

\[
\overline{C_f}
=
\frac{1}{L}
\int_0^L C_{f,x}\,dx
\]

<p>Substitute the local coefficient:</p>

\[
\overline{C_f}
=
\frac{0.664}{L}
\sqrt{\frac{\nu}{U_\infty}}
\int_0^Lx^{-1/2}\,dx
\]

<p>Evaluate the integral:</p>

\[
\int_0^Lx^{-1/2}\,dx=2\sqrt{L}
\]

<p>Therefore:</p>

\[
\boxed{
\overline{C_f}
=
\frac{1.328}{\sqrt{Re_L}}
}
\]

<p>The skin-friction drag on one wetted side of a plate is:</p>

\[
\boxed{
F_f=
\frac{1}{2}
\rho U_\infty^2A_w
\overline{C_f}
}
\]

<div class="worked-example">
<h3>Example 2 — Skin-friction drag</h3>

<p>A smooth plate of length 0.4 m and width 0.5 m is aligned with a water flow of 0.5 m/s.</p>

<p>Assume laminar flow over the entire plate.</p>

\[
Re_L=
\frac{0.5(0.4)}{10^{-6}}
=2\times10^5
\]

<p>Average friction coefficient:</p>

\[
\overline{C_f}
=
\frac{1.328}{\sqrt{200000}}
\]

\[
\overline{C_f}=0.002969
\]

<p>Wetted area on one side:</p>

\[
A_w=0.4(0.5)=0.2\ \mathrm{m^2}
\]

<p>Calculate drag:</p>

\[
F_f=
\frac{1}{2}(1000)(0.5)^2
(0.2)(0.002969)
\]

\[
\boxed{F_f=0.0742\ \mathrm{N}}
\]

</div>

<h2>9.13 Displacement thickness</h2>

<p>The boundary layer reduces the mass flow near the wall relative to an ideal uniform external flow.</p>

<p>Displacement thickness represents the equivalent outward displacement of the external flow required to account for this mass-flow deficit.</p>

\[
\boxed{
\delta^*
=
\int_0^\infty
\left(
1-\frac{u}{U_e}
\right)dy
}
\]

<p>For the Blasius solution:</p>

\[
\boxed{
\delta^*
=
\frac{1.7208x}{\sqrt{Re_x}}
}
\]

<h2>9.14 Momentum thickness</h2>

<p>Momentum thickness measures the momentum-flux deficit associated with the boundary layer.</p>

\[
\boxed{
\theta=
\int_0^\infty
\frac{u}{U_e}
\left(
1-\frac{u}{U_e}
\right)dy
}
\]

<p>For the Blasius solution:</p>

\[
\boxed{
\theta=
\frac{0.664x}{\sqrt{Re_x}}
}
\]

<h2>9.15 Shape factor</h2>

\[
\boxed{
H_s=\frac{\delta^*}{\theta}
}
\]

<p>For the laminar Blasius boundary layer:</p>

\[
H_s=
\frac{1.7208}{0.664}
\]

\[
\boxed{H_s\approx2.59}
\]

<p>Shape factor provides information about the fullness of the velocity profile and its development under pressure gradients.</p>

<div class="worked-example">
<h3>Example 3 — Thicknesses from an assumed profile</h3>

<p>Assume a linear velocity profile within a boundary layer:</p>

\[
\frac{u}{U_e}=\frac{y}{\delta}
\]

<p>For y greater than delta, assume u equals the external velocity.</p>

<p>Displacement thickness:</p>

\[
\delta^*=
\int_0^\delta
\left(1-\frac{y}{\delta}\right)dy
\]

\[
\delta^*
=
\left[
y-\frac{y^2}{2\delta}
\right]_0^\delta
\]

\[
\boxed{\delta^*=\frac{\delta}{2}}
\]

<p>Momentum thickness:</p>

\[
\theta=
\int_0^\delta
\frac{y}{\delta}
\left(1-\frac{y}{\delta}\right)dy
\]

\[
\theta=
\int_0^\delta
\left(
\frac{y}{\delta}
-
\frac{y^2}{\delta^2}
\right)dy
\]

\[
\theta=
\frac{\delta}{2}
-
\frac{\delta}{3}
\]

\[
\boxed{\theta=\frac{\delta}{6}}
\]

<p>Shape factor:</p>

\[
\boxed{H_s=3}
\]

<p>This is an assumed mathematical profile, not the exact Blasius solution.</p>

</div>

<h2>9.16 Von Karman momentum integral equation</h2>

<p>Instead of solving the complete boundary-layer differential equations, an integral momentum balance can be used.</p>

<p>For a steady two-dimensional incompressible boundary layer over an impermeable wall:</p>

\[
\boxed{
\frac{d\theta}{dx}
+
\frac{(2+H_s)\theta}{U_e}
\frac{dU_e}{dx}
=
\frac{C_{f,x}}{2}
}
\]

<p>For zero external pressure gradient:</p>

\[
\frac{dU_e}{dx}=0
\]

<p>Therefore:</p>

\[
\boxed{
\frac{d\theta}{dx}
=
\frac{C_{f,x}}{2}
}
\]

<p>This connects boundary-layer momentum growth directly to wall shear stress.</p>

<h2>9.17 Favourable and adverse pressure gradients</h2>

<p>From the external-flow momentum equation:</p>

\[
\frac{dp_e}{dx}
=
-\rho U_e\frac{dU_e}{dx}
\]

<h3>Favourable pressure gradient</h3>

\[
\frac{dp_e}{dx}<0
\]

<p>Pressure decreases downstream and the external flow accelerates.</p>

<p>This generally helps the boundary layer remain attached.</p>

<h3>Adverse pressure gradient</h3>

\[
\frac{dp_e}{dx}>0
\]

<p>Pressure increases downstream and the external flow decelerates.</p>

<p>Fluid near the wall has relatively low momentum and may be unable to overcome the adverse pressure gradient.</p>

<h2>9.18 Boundary-layer separation</h2>

<p>In steady two-dimensional flow, incipient separation is associated with zero wall shear stress:</p>

\[
\boxed{
\tau_w=0
}
\]

\[
\boxed{
\left.
\frac{\partial u}{\partial y}
\right|_{y=0}=0
}
\]

<p>Downstream of separation, local reverse flow may develop.</p>

<svg viewBox="0 0 650 310" width="100%" role="img" aria-label="Boundary-layer velocity profiles approaching flow separation">
<defs>
<marker id="sepArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0L7 3.5L0 7Z" fill="#2563eb"/>
</marker>
</defs>
<line x1="20" y1="255" x2="630" y2="255" stroke="#64748b" stroke-width="6"/>
<g stroke="#64748b" stroke-dasharray="4 4" opacity=".6">
<line x1="75" y1="60" x2="75" y2="255"/>
<line x1="220" y1="60" x2="220" y2="255"/>
<line x1="365" y1="60" x2="365" y2="255"/>
<line x1="520" y1="60" x2="520" y2="255"/>
</g>
<g fill="none" stroke="#2563eb" stroke-width="3">
<path d="M75 255 C130 220 165 120 175 60"/>
<path d="M220 255 C240 220 300 120 320 60"/>
<path d="M365 255 C365 205 440 120 465 60"/>
<path d="M520 255 C480 205 580 120 620 60"/>
</g>
<line x1="30" y1="30" x2="610" y2="30" stroke="#dc2626" stroke-width="3" marker-end="url(#sepArrow)"/>
<circle cx="365" cy="255" r="6" fill="#dc2626"/>
<g fill="currentColor" font-size="14">
<text x="210" y="20">Increasing adverse pressure</text>
<text x="30" y="285">Attached</text>
<text x="180" y="285">Decelerating</text>
<text x="330" y="285">Separation</text>
<text x="490" y="285">Reverse flow</text>
</g>
</svg>

<p>Separation strongly influences pressure drag, wake formation and vortex shedding.</p>

<p>Examples include flow around bridge decks, offshore cylinders, turbine blades and underwater vehicles.</p>

<h2>9.19 Laminar-to-turbulent transition</h2>

<p>A laminar boundary layer may become unstable and transition into a turbulent boundary layer.</p>

<p>For a smooth flat plate with relatively low external turbulence and zero pressure gradient, a commonly used engineering estimate is:</p>

\[
Re_{x,\mathrm{transition}}
\sim5\times10^5
\]

<p>This is not a universal transition criterion.</p>

<p>Transition depends on:</p>

<ul>
<li>Free-stream turbulence.</li>
<li>Surface roughness.</li>
<li>Pressure gradients.</li>
<li>External disturbances.</li>
<li>Flow history and geometry.</li>
</ul>

<h2>9.20 Turbulent flat-plate boundary layer</h2>

<p>For an idealised smooth flat plate with a turbulent boundary layer developing approximately from the leading edge, common engineering correlations are:</p>

\[
\boxed{
\delta_{99}\approx
\frac{0.37x}{Re_x^{1/5}}
}
\]

\[
\boxed{
C_{f,x}\approx
\frac{0.0592}{Re_x^{1/5}}
}
\]

\[
\boxed{
\overline{C_f}\approx
\frac{0.074}{Re_L^{1/5}}
}
\]

<p>These are empirical correlations for appropriate Reynolds-number ranges, smooth surfaces and approximately zero pressure gradient.</p>

<p>They are not universal turbulent-flow solutions.</p>

<p>A turbulent boundary layer generally has a fuller velocity profile and higher wall shear than a laminar boundary layer under comparable conditions.</p>

<p>Turbulent momentum mixing can also help the boundary layer resist an adverse pressure gradient.</p>

<h2>9.21 Oscillatory boundary layers</h2>

<p>In wave mechanics, fluid velocity oscillates periodically.</p>

<p>The seabed imposes a no-slip condition, creating an oscillatory boundary layer.</p>

<p>For a simple laminar oscillatory flow with angular frequency omega, the Stokes penetration depth is:</p>

\[
\boxed{
\delta_s=
\sqrt{\frac{2\nu}{\omega}}
}
\]

<p>Since:</p>

\[
\omega=\frac{2\pi}{T}
\]

<p>Substitution gives:</p>

\[
\boxed{
\delta_s=
\sqrt{\frac{\nu T}{\pi}}
}
\]

<p>This is an exponential decay length, not a 99-percent boundary-layer thickness.</p>

<h2>9.22 Stokes' second problem</h2>

<p>Consider an infinite flat plate oscillating tangentially beneath a semi-infinite initially quiescent viscous fluid.</p>

<p>The plate velocity is:</p>

\[
u(0,t)=U_0\cos(\omega t)
\]

<p>Assume unidirectional motion with no streamwise pressure gradient.</p>

<p>The momentum equation reduces to:</p>

\[
\frac{\partial u}{\partial t}
=
\nu\frac{\partial^2u}{\partial y^2}
\]

<p>Seek a periodic complex solution:</p>

\[
u(y,t)=
\operatorname{Re}
\left[
F(y)e^{i\omega t}
\right]
\]

<p>Substitution gives:</p>

\[
i\omega F=\nu F''
\]

\[
F''-\frac{i\omega}{\nu}F=0
\]

<p>The decaying solution satisfying the wall condition is:</p>

\[
F(y)=U_0
\exp
\left[
-\frac{(1+i)y}{\delta_s}
\right]
\]

<p>Taking the real part:</p>

\[
\boxed{
u(y,t)
=
U_0e^{-y/\delta_s}
\cos
\left(
\omega t-\frac{y}{\delta_s}
\right)
}
\]

<p>The oscillation amplitude decreases exponentially with distance from the wall, and the phase changes with distance.</p>

<p>This is the established periodic solution after initial transients have decayed.</p>

<h2>9.23 Oscillatory flow above a stationary seabed</h2>

<p>Suppose the external oscillatory velocity is:</p>

\[
U_e(t)=U_0\cos(\omega t)
\]

<p>For a laminar flat-bed oscillatory boundary layer driven by the corresponding external pressure gradient:</p>

\[
\boxed{
u(y,t)=
U_0
\left[
\cos(\omega t)
-
e^{-y/\delta_s}
\cos
\left(
\omega t-\frac{y}{\delta_s}
\right)
\right]
}
\]

<p>At the seabed:</p>

\[
u(0,t)=0
\]

<p>Far from the seabed:</p>

\[
u(y,t)\rightarrow U_e(t)
\]

<p>This idealised solution is useful for understanding wave-induced bed shear before introducing turbulence, roughness and sediment motion.</p>

<div class="worked-example">
<h3>Example 4 — Wave boundary-layer penetration depth</h3>

<p>Consider water with kinematic viscosity of 0.000001 m²/s and wave period of 10 s.</p>

\[
\delta_s=
\sqrt{\frac{10^{-6}(10)}{\pi}}
\]

\[
\boxed{
\delta_s=0.001784\ \mathrm{m}
}
\]

\[
\boxed{\delta_s=1.784\ \mathrm{mm}}
\]

<p>The result is the laminar Stokes penetration depth. Real offshore wave boundary layers can be substantially thicker because of turbulence and bed roughness.</p>

</div>

<h2>9.24 Friction velocity</h2>

<p>Friction velocity is a velocity scale derived from the magnitude of wall shear stress.</p>

\[
\boxed{
u_\tau=
\sqrt{\frac{|\tau_w|}{\rho}}
}
\]

<p>Despite its name, friction velocity is not generally the actual fluid velocity at a particular location.</p>

<h2>9.25 Wall units and y-plus</h2>

<p>The dimensionless wall distance is:</p>

\[
\boxed{
y^+=\frac{yu_\tau}{\nu}
}
\]

<p>The dimensionless mean velocity is:</p>

\[
\boxed{
u^+=\frac{\overline{u}}{u_\tau}
}
\]

<p>For an attached turbulent boundary layer, approximate near-wall regions are:</p>

<table>
<tr><th>Region</th><th>Approximate y+</th><th>Behaviour</th></tr>
<tr><td>Viscous sublayer</td><td>Below 5</td><td>Viscous stresses dominate.</td></tr>
<tr><td>Buffer layer</td><td>5–30</td><td>Viscous and turbulent stresses are important.</td></tr>
<tr><td>Logarithmic region</td><td>Above approximately 30</td><td>Turbulent momentum transport dominates over molecular transport.</td></tr>
</table>

<p>The precise extent of these regions depends on Reynolds number and flow conditions.</p>

<h3>Viscous sublayer</h3>

\[
\boxed{u^+=y^+}
\]

<h3>Logarithmic law</h3>

\[
\boxed{
u^+=
\frac{1}{\kappa_v}\ln(y^+)+B
}
\]

<p>Typical smooth-wall constants are:</p>

\[
\kappa_v\approx0.41
\]

\[
B\approx5.0
\]

<p>The logarithmic law is an approximate equilibrium-wall-flow relationship.</p>

<h2>9.26 CFD first-cell height</h2>

<p>Rearrange the definition of y-plus:</p>

\[
\boxed{
y=
\frac{y^+\nu}{u_\tau}
}
\]

<p>Estimate friction velocity using a skin-friction coefficient:</p>

\[
\tau_w=
\frac{1}{2}\rho U^2C_f
\]

\[
u_\tau=
U\sqrt{\frac{C_f}{2}}
\]

<p>Therefore:</p>

\[
\boxed{
y=
\frac{y^+\nu}
{U\sqrt{C_f/2}}
}
\]

<div class="worked-example">
<h3>Example 5 — Near-wall mesh sizing</h3>

<p>Consider an external airflow with:</p>

\[
U=25\ \mathrm{m/s}
\]

\[
\nu=1.5\times10^{-5}\ \mathrm{m^2/s}
\]

\[
C_f=0.004
\]

<p>Estimate friction velocity:</p>

\[
u_\tau=
25\sqrt{\frac{0.004}{2}}
\]

\[
u_\tau=1.118\ \mathrm{m/s}
\]

<p>For a target y-plus of 1:</p>

\[
y=
\frac{1(1.5\times10^{-5})}{1.118}
\]

\[
\boxed{y=0.01342\ \mathrm{mm}}
\]

<p>For a target y-plus of 30:</p>

\[
y=
\frac{30(1.5\times10^{-5})}{1.118}
\]

\[
\boxed{y=0.4025\ \mathrm{mm}}
\]

<p>These values represent the distance from the wall to the first cell centre.</p>

<p>For an approximately orthogonal first cell whose centre lies halfway through its thickness, the first-layer thickness is approximately twice this distance.</p>

</div>

<div class="warning">
<h3>CFD modelling warning</h3>
<p>The appropriate target y-plus depends on the turbulence model and wall treatment. Wall-resolved approaches commonly target y-plus near 1, while traditional wall functions generally require the first cell centre to lie within the appropriate logarithmic region.</p>
<p>Always inspect the actual y-plus distribution after solving the flow.</p>
</div>

<h2>9.27 Python implementation</h2>

<pre><code>import math

def laminar_flat_plate(
    velocity,
    distance,
    nu=1e-6,
    rho=1000
):
    if min(velocity, distance, nu, rho) &lt;= 0:
        raise ValueError("Inputs must be positive")

    re_x = velocity * distance / nu
    root_re = math.sqrt(re_x)

    cf_local = 0.664 / root_re
    cf_average = 1.328 / root_re

    wall_shear = (
        0.5 * rho * velocity**2 * cf_local
    )

    return {
        "Re_x": re_x,
        "delta_99_m": 5 * distance / root_re,
        "displacement_thickness_m":
            1.7208 * distance / root_re,
        "momentum_thickness_m":
            0.664 * distance / root_re,
        "shape_factor": 1.7208 / 0.664,
        "local_skin_friction": cf_local,
        "average_skin_friction": cf_average,
        "wall_shear_Pa": wall_shear,
        "friction_velocity_m_s":
            math.sqrt(wall_shear / rho)
    }


def first_cell_distance(
    velocity,
    skin_friction,
    nu,
    target_y_plus=1
):
    if min(
        velocity,
        skin_friction,
        nu,
        target_y_plus
    ) &lt;= 0:
        raise ValueError("Inputs must be positive")

    u_tau = velocity * math.sqrt(
        skin_friction / 2
    )

    return target_y_plus * nu / u_tau


def stokes_penetration_depth(period, nu=1e-6):

    if min(period, nu) &lt;= 0:
        raise ValueError("Inputs must be positive")

    return math.sqrt(nu * period / math.pi)


print(laminar_flat_plate(
    velocity=1,
    distance=0.1
))

print(first_cell_distance(
    velocity=25,
    skin_friction=0.004,
    nu=1.5e-5
))
</code></pre>

<h2>9.28 Numerical Blasius solver</h2>

<p>The following Python program solves the Blasius boundary-value problem using SciPy.</p>

<pre><code>import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import solve_bvp

# State vector:
# Y[0] = f
# Y[1] = f'
# Y[2] = f''

def equations(eta, Y):
    return np.vstack((
        Y[1],
        Y[2],
        -0.5 * Y[0] * Y[2]
    ))


def boundary_conditions(left, right):
    return np.array([
        left[0],
        left[1],
        right[1] - 1
    ])


eta = np.linspace(0, 12, 300)

guess = np.zeros((3, eta.size))

guess[0] = eta - 1 + np.exp(-eta)
guess[1] = 1 - np.exp(-eta)
guess[2] = np.exp(-eta)

solution = solve_bvp(
    equations,
    boundary_conditions,
    eta,
    guess,
    tol=1e-8,
    max_nodes=10000
)

if not solution.success:
    raise RuntimeError(solution.message)

eta_plot = np.linspace(0, 12, 500)

f, fp, fpp = solution.sol(eta_plot)

print("f''(0):", solution.sol(0)[2])

eta_99 = np.interp(0.99, fp, eta_plot)

print("99% similarity thickness:", eta_99)

plt.figure(figsize=(7, 6))

plt.plot(fp, eta_plot, linewidth=2)

plt.axvline(
    0.99,
    linestyle="--",
    label="99% external velocity"
)

plt.xlabel("Normalised velocity u/U")
plt.ylabel("Similarity variable eta")
plt.title("Blasius boundary-layer solution")
plt.grid(alpha=0.3)
plt.legend()
plt.tight_layout()
plt.show()
</code></pre>

<p>Expected results are approximately:</p>

\[
f''(0)=0.332057
\]

\[
\eta_{99}\approx4.91
\]

<p>The numerical solution can serve as a reference for CFD verification.</p>

<h2>9.29 Practice questions</h2>

<details>
<summary>Question 1 — Why does viscosity remain important near walls at high Reynolds number?</summary>

<p>The boundary layer is thin, producing large wall-normal velocity gradients. These amplify the viscous diffusion term.</p>

</details>

<details>
<summary>Question 2 — Calculate laminar boundary-layer thickness at x = 0.2 m for water flowing at 1 m/s.</summary>

\[
\delta_{99}
=
5\sqrt{\frac{10^{-6}(0.2)}{1}}
\]

\[
\boxed{\delta_{99}=2.236\ \mathrm{mm}}
\]

</details>

<details>
<summary>Question 3 — Calculate local skin-friction coefficient at Reynolds number 100000.</summary>

\[
C_{f,x}=\frac{0.664}{\sqrt{100000}}
\]

\[
\boxed{C_{f,x}=0.00210}
\]

</details>

<details>
<summary>Question 4 — What is the physical condition for incipient steady two-dimensional separation?</summary>

\[
\boxed{
\left.
\frac{\partial u}{\partial y}
\right|_{wall}=0
}
\]

<p>The wall shear stress becomes zero.</p>

</details>

<details>
<summary>Question 5 — Calculate friction velocity for water with wall shear stress of 4 Pa.</summary>

\[
u_\tau=\sqrt{\frac{4}{1000}}
\]

\[
\boxed{u_\tau=0.06325\ \mathrm{m/s}}
\]

</details>

<details>
<summary>Question 6 — Calculate the wall distance corresponding to y-plus = 1 for the previous example.</summary>

\[
y=
\frac{10^{-6}}{0.06325}
\]

\[
\boxed{y=0.01581\ \mathrm{mm}}
\]

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
=
-\frac{1}{\rho}\frac{dp_e}{dx}
+
\nu\frac{\partial^2u}{\partial y^2}
\]

\[
\delta_{99}\approx
\frac{5x}{\sqrt{Re_x}}
\]

\[
C_{f,x}=
\frac{0.664}{\sqrt{Re_x}}
\]

\[
\overline{C_f}=
\frac{1.328}{\sqrt{Re_L}}
\]

\[
\delta_s=
\sqrt{\frac{2\nu}{\omega}}
\]

\[
u_\tau=
\sqrt{\frac{|\tau_w|}{\rho}}
\]

\[
y^+=\frac{yu_\tau}{\nu}
\]

</div>

`);

registerLesson("Fluid Mechanics Fundamentals · CIVE70073", "Turbulence", String.raw`

<h2>Chapter 10 — Turbulence and Turbulent Flow Modelling</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical characteristics of turbulence.</li>
<li>Distinguish instantaneous, mean and fluctuating velocities.</li>
<li>Derive the Reynolds-averaged Navier-Stokes equations.</li>
<li>Understand Reynolds stresses and the closure problem.</li>
<li>Understand turbulent kinetic energy and dissipation.</li>
<li>Explain the turbulent energy cascade.</li>
<li>Calculate Kolmogorov microscales.</li>
<li>Compare RANS, LES and DNS.</li>
<li>Understand common engineering turbulence models.</li>
<li>Connect turbulence to offshore engineering and pollutant dispersion.</li>
</ul>
</div>

<h2>10.1 What is turbulence?</h2>

<p>Turbulence is a state of fluid motion characterised by irregular, three-dimensional and time-dependent velocity fluctuations across a wide range of spatial and temporal scales.</p>

<p>Turbulent flows are governed by the same Navier-Stokes equations as laminar flows.</p>

<p>The difference lies in the complexity of their solutions.</p>

<table>
<tr><th>Characteristic</th><th>Laminar flow</th><th>Turbulent flow</th></tr>
<tr><td>Motion</td><td>Relatively orderly</td><td>Irregular and fluctuating</td></tr>
<tr><td>Mixing</td><td>Primarily molecular</td><td>Strong turbulent transport</td></tr>
<tr><td>Velocity field</td><td>Often comparatively smooth</td><td>Wide range of interacting scales</td></tr>
<tr><td>Momentum transfer</td><td>Molecular viscosity</td><td>Molecular and turbulent transport</td></tr>
<tr><td>Prediction</td><td>Often simpler</td><td>Usually requires statistical or numerical modelling</td></tr>
</table>

<p>Turbulence is not simply high-speed flow. Its development depends on Reynolds number, instability mechanisms, geometry and disturbances.</p>

<h2>10.2 Instantaneous and mean velocity</h2>

<p>Consider a velocity measurement at a fixed point in a turbulent flow.</p>

<p>The instantaneous velocity varies with time:</p>

\[
u=u(t)
\]

<p>Define a finite-time average:</p>

\[
\boxed{
\overline{u}
=
\frac{1}{T_a}
\int_{t_0}^{t_0+T_a}u(t)\,dt
}
\]

<p>For statistically stationary turbulence, the averaging duration should be sufficiently long to obtain representative statistics.</p>

<p>The fluctuation is:</p>

\[
u'=u-\overline{u}
\]

<p>Therefore:</p>

\[
\boxed{
u=\overline{u}+u'
}
\]

<p>This is Reynolds decomposition.</p>

<svg viewBox="0 0 650 280" width="100%" role="img" aria-label="Instantaneous turbulent velocity fluctuating around its mean">
<g stroke="currentColor" stroke-width="1.5">
<line x1="45" y1="235" x2="620" y2="235"/>
<line x1="45" y1="235" x2="45" y2="20"/>
</g>
<line x1="45" y1="120" x2="620" y2="120" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/>
<path d="M45 130 L58 112 L70 140 L82 90 L94 105 L106 145 L118 125 L130 150 L142 75 L154 95 L166 130 L178 105 L190 160 L202 125 L214 80 L226 115 L238 100 L250 155 L262 135 L274 90 L286 110 L298 145 L310 125 L322 65 L334 100 L346 145 L358 110 L370 135 L382 165 L394 110 L406 85 L418 120 L430 150 L442 100 L454 80 L466 140 L478 115 L490 150 L502 95 L514 115 L526 135 L538 90 L550 150 L562 110 L574 85 L586 130 L598 100 L610 135" fill="none" stroke="#2563eb" stroke-width="2.5"/>
<g fill="currentColor" font-size="15">
<text x="10" y="20">u(t)</text>
<text x="570" y="260">Time</text>
<text x="370" y="45">Instantaneous velocity</text>
<text x="400" y="112">Mean velocity</text>
</g>
</svg>

<h2>10.3 Reynolds averaging rules</h2>

<p>For an ideal Reynolds averaging operator, the mean fluctuation is zero:</p>

\[
\boxed{\overline{u'}=0}
\]

<p>However, the mean square of the fluctuation is generally nonzero:</p>

\[
\boxed{\overline{u'^2}>0}
\]

<p>For two fluctuating quantities:</p>

\[
u=\overline{u}+u'
\]

\[
v=\overline{v}+v'
\]

<p>Multiply:</p>

\[
uv=
\overline{u}\,\overline{v}
+
\overline{u}v'
+
\overline{v}u'
+
u'v'
\]

<p>Average the expression:</p>

\[
\overline{uv}
=
\overline{u}\,\overline{v}
+
\overline{u}\,\overline{v'}
+
\overline{v}\,\overline{u'}
+
\overline{u'v'}
\]

<p>Because the mean fluctuations vanish:</p>

\[
\boxed{
\overline{uv}
=
\overline{u}\,\overline{v}
+
\overline{u'v'}
}
\]

<p>This additional correlation term is central to turbulence modelling.</p>

<h2>10.4 Root-mean-square velocity fluctuation</h2>

\[
\boxed{
u_{\mathrm{rms}}=
\sqrt{\overline{u'^2}}
}
\]

<p>For a discrete sample of N measurements, the population-form estimate is:</p>

\[
u_{\mathrm{rms}}
=
\sqrt{
\frac{1}{N}
\sum_{i=1}^N
(u_i-\overline{u})^2
}
\]

<p>RMS fluctuation measures the magnitude of velocity variations around the mean.</p>

<h2>10.5 Turbulence intensity</h2>

<p>For a single measured velocity component:</p>

\[
\boxed{
I_u=
\frac{u_{\mathrm{rms}}}
{|\overline{u}|}
}
\]

<p>Percentage turbulence intensity is:</p>

\[
I_u(\%)=100I_u
\]

<div class="worked-example">
<h3>Example 1 — Turbulence intensity from measurements</h3>

<p>Five instantaneous velocity measurements are:</p>

\[
u_i=
[4.8,\ 5.2,\ 4.9,\ 5.1,\ 5.0]
\]

<p>All velocities are in m/s.</p>

<p>Mean velocity:</p>

\[
\overline{u}
=
\frac{4.8+5.2+4.9+5.1+5.0}{5}
\]

\[
\overline{u}=5.0\ \mathrm{m/s}
\]

<p>Fluctuations:</p>

\[
u_i'=
[-0.2,\ 0.2,\ -0.1,\ 0.1,\ 0]
\]

<p>Mean-square fluctuation:</p>

\[
\overline{u'^2}
=
\frac{0.04+0.04+0.01+0.01+0}{5}
\]

\[
\overline{u'^2}=0.02\ \mathrm{m^2/s^2}
\]

<p>RMS fluctuation:</p>

\[
u_{\mathrm{rms}}=\sqrt{0.02}
\]

\[
u_{\mathrm{rms}}=0.1414\ \mathrm{m/s}
\]

<p>Turbulence intensity:</p>

\[
I_u=\frac{0.1414}{5}
\]

\[
\boxed{I_u=2.83\%}
\]

<p>Five measurements are sufficient to illustrate the calculation but not to establish statistically converged turbulence intensity.</p>

</div>

<h2>10.6 Reynolds-averaged continuity equation</h2>

<p>Start with incompressible continuity:</p>

\[
\frac{\partial u_i}{\partial x_i}=0
\]

<p>Repeated indices imply summation.</p>

<p>Apply Reynolds decomposition:</p>

\[
u_i=\overline{u_i}+u_i'
\]

<p>Substitute:</p>

\[
\frac{\partial\overline{u_i}}{\partial x_i}
+
\frac{\partial u_i'}{\partial x_i}
=0
\]

<p>Average, assuming the averaging operator commutes with differentiation:</p>

\[
\frac{\partial\overline{u_i}}{\partial x_i}
+
\frac{\partial\overline{u_i'}}{\partial x_i}
=0
\]

<p>Since the mean fluctuation is zero:</p>

\[
\boxed{
\frac{\partial\overline{u_i}}{\partial x_i}=0
}
\]

<p>The fluctuating velocity field also satisfies zero divergence.</p>

<h2>10.7 Derivation of the RANS equations</h2>

<div class="derivation">

<p>Begin with incompressible Navier-Stokes in conservative index notation:</p>

\[
\begin{aligned}
\frac{\partial u_i}{\partial t}
+
\frac{\partial(u_i u_j)}{\partial x_j}
={}&
-\frac{1}{\rho}
\frac{\partial p}{\partial x_i}\\
&amp;+
\nu
\frac{\partial^2u_i}
{\partial x_j\partial x_j}
+g_i
\end{aligned}
\]

<p>Apply Reynolds decomposition:</p>

\[
u_i=\overline{u_i}+u_i'
\]

\[
p=\overline{p}+p'
\]

<p>The averaged nonlinear velocity product becomes:</p>

\[
\overline{u_i u_j}
=
\overline{u_i}\,\overline{u_j}
+
\overline{u_i'u_j'}
\]

<p>Substitute into the averaged momentum equation:</p>

\[
\begin{aligned}
\frac{\partial\overline{u_i}}{\partial t}
+
\frac{\partial
(\overline{u_i}\,\overline{u_j})}
{\partial x_j}
+
\frac{\partial\overline{u_i'u_j'}}
{\partial x_j}
={}&
-\frac{1}{\rho}
\frac{\partial\overline{p}}{\partial x_i}\\
&amp;+
\nu
\frac{\partial^2\overline{u_i}}
{\partial x_j\partial x_j}
+g_i
\end{aligned}
\]

<p>Using mean continuity:</p>

\[
\frac{\partial
(\overline{u_i}\,\overline{u_j})}
{\partial x_j}
=
\overline{u_j}
\frac{\partial\overline{u_i}}{\partial x_j}
\]

<p>Rearrange:</p>

\[
\boxed{
\begin{aligned}
\frac{\partial\overline{u_i}}{\partial t}
+
\overline{u_j}
\frac{\partial\overline{u_i}}{\partial x_j}
={}&
-\frac{1}{\rho}
\frac{\partial\overline{p}}{\partial x_i}\\
&amp;+
\nu
\frac{\partial^2\overline{u_i}}
{\partial x_j\partial x_j}\\
&amp;-
\frac{\partial\overline{u_i'u_j'}}
{\partial x_j}
+g_i
\end{aligned}
}
\]

<p>These are the Reynolds-averaged Navier-Stokes equations for constant-density incompressible flow.</p>

</div>

<h2>10.8 Reynolds stresses</h2>

<p>The Reynolds stress tensor represents the contribution of velocity fluctuations to mean momentum transport.</p>

\[
\boxed{
\tau_{ij}^{R}
=
-\rho\overline{u_i'u_j'}
}
\]

<p>In matrix form:</p>

\[
\boldsymbol{\tau}^{R}
=
-\rho
\begin{bmatrix}
\overline{u'^2}&amp;\overline{u'v'}&amp;\overline{u'w'}\\
\overline{v'u'}&amp;\overline{v'^2}&amp;\overline{v'w'}\\
\overline{w'u'}&amp;\overline{w'v'}&amp;\overline{w'^2}
\end{bmatrix}
\]

<p>The tensor is symmetric, so it has six independent components.</p>

<p>Reynolds stresses are statistical momentum fluxes rather than additional molecular stresses.</p>

<h2>10.9 Physical meaning of turbulent shear stress</h2>

<p>Consider a boundary layer in which the mean streamwise velocity increases with distance from the wall.</p>

\[
\frac{d\overline{u}}{dy}>0
\]

<p>A fluid parcel moving away from the wall may carry relatively low streamwise momentum:</p>

\[
v'>0,\qquad u'<0
\]

<p>A parcel moving towards the wall may carry relatively high streamwise momentum:</p>

\[
v'<0,\qquad u'>0
\]

<p>Both events contribute negatively to the velocity correlation:</p>

\[
\overline{u'v'}<0
\]

<p>Therefore, the turbulent shear stress is positive under this convention:</p>

\[
\boxed{
\tau_{xy}^{R}
=
-\rho\overline{u'v'}>0
}
\]

<p>Turbulence transports streamwise momentum across the mean velocity gradient.</p>

<h2>10.10 The turbulence closure problem</h2>

<p>The original incompressible governing equations contain four unknown fields: three velocity components and pressure.</p>

<p>Reynolds averaging introduces six additional independent Reynolds-stress components.</p>

<p>The mean continuity and momentum equations do not provide enough independent relationships to determine all these unknowns.</p>

<p>This is the turbulence closure problem.</p>

<p>Additional models are required to relate the Reynolds stresses to the mean flow or to solve additional transport equations.</p>

<h2>10.11 Turbulent kinetic energy</h2>

<p>Turbulent kinetic energy per unit mass is:</p>

\[
\boxed{
k_t=
\frac{1}{2}
\left(
\overline{u'^2}
+
\overline{v'^2}
+
\overline{w'^2}
\right)
}
\]

<p>Its units are:</p>

\[
[k_t]=\mathrm{m^2/s^2}
\]

<p>The subscript t is used here to distinguish turbulent kinetic energy from wave wavenumber. Turbulence-model documentation commonly uses the symbol k without a subscript.</p>

<p>For isotropic turbulence:</p>

\[
\overline{u'^2}
=
\overline{v'^2}
=
\overline{w'^2}
\]

<p>Therefore:</p>

\[
k_t=\frac{3}{2}u_{\mathrm{rms}}^2
\]

<p>Using turbulence intensity:</p>

\[
u_{\mathrm{rms}}=IU
\]

\[
\boxed{
k_t=\frac{3}{2}(IU)^2
}
\]

<div class="worked-example">
<h3>Example 2 — CFD inlet turbulent kinetic energy</h3>

<p>A bridge-deck CFD simulation has inlet velocity 25 m/s and turbulence intensity 5 percent.</p>

\[
I=0.05
\]

\[
k_t=
\frac{3}{2}(0.05\times25)^2
\]

\[
k_t=\frac{3}{2}(1.25)^2
\]

\[
\boxed{
k_t=2.34375\ \mathrm{m^2/s^2}
}
\]

<p>This inlet estimate assumes isotropic turbulence.</p>

</div>

<h2>10.12 Turbulent kinetic energy budget</h2>

<p>The exact turbulent kinetic energy equation can be expressed schematically as:</p>

\[
\boxed{
\frac{Dk_t}{Dt}
=
P_k-\varepsilon
+\text{transport terms}
}
\]

<p>Here the material derivative is based on the mean velocity.</p>

<h3>Production</h3>

\[
\boxed{
P_k=
-\overline{u_i'u_j'}
\frac{\partial\overline{u_i}}{\partial x_j}
}
\]

<p>Production describes transfer of kinetic energy between the mean flow and turbulence.</p>

<p>For simple mean shear:</p>

\[
P_k=
-\overline{u'v'}
\frac{d\overline{u}}{dy}
\]

<h3>Dissipation</h3>

<p>Define the fluctuating rate-of-strain tensor:</p>

\[
s'_{ij}
=
\frac{1}{2}
\left(
\frac{\partial u_i'}{\partial x_j}
+
\frac{\partial u_j'}{\partial x_i}
\right)
\]

<p>The turbulent kinetic energy dissipation rate is:</p>

\[
\boxed{
\varepsilon=
2\nu\overline{s'_{ij}s'_{ij}}
}
\]

<p>Its units are:</p>

\[
[\varepsilon]=\mathrm{m^2/s^3}
\]

<p>Dissipation converts turbulent kinetic energy into internal energy through molecular viscosity.</p>

<h3>Transport</h3>

<p>Turbulent kinetic energy can be redistributed through turbulent transport, pressure transport and molecular diffusion.</p>

<p>In stratified flows, buoyancy can additionally produce or suppress turbulent kinetic energy.</p>

<h2>10.13 The turbulent energy cascade</h2>

<p>Turbulent flows contain motions over a broad range of length scales.</p>

<p>Large-scale motions receive energy from mean-flow instabilities, shear, boundary forcing or buoyancy.</p>

<p>Nonlinear interactions transfer energy across scales.</p>

<p>In classical three-dimensional high-Reynolds-number turbulence, the average transfer is predominantly towards smaller scales.</p>

<p>At sufficiently small scales, molecular viscosity dissipates kinetic energy.</p>

<svg viewBox="0 0 650 260" width="100%" role="img" aria-label="Turbulent energy cascade from large eddies to dissipative scales">
<defs>
<marker id="cascadeArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="#64748b"/>
</marker>
</defs>
<g fill="none" stroke="#2563eb" stroke-width="3">
<path d="M90 130 C10 40 180 10 180 120 C180 220 20 220 35 125 C50 60 135 70 130 130 C125 170 70 170 70 125"/>
<path d="M260 75 C220 25 320 20 320 75 C320 130 230 130 235 75 C240 45 285 45 285 75"/>
<path d="M260 180 C220 130 320 125 320 180 C320 235 230 235 235 180 C240 150 285 150 285 180"/>
</g>
<g fill="none" stroke="#0d9488" stroke-width="2.5">
<circle cx="405" cy="60" r="23"/>
<circle cx="450" cy="105" r="18"/>
<circle cx="395" cy="155" r="20"/>
<circle cx="450" cy="195" r="15"/>
<circle cx="400" cy="215" r="12"/>
</g>
<g fill="#dc2626" opacity=".8">
<circle cx="540" cy="55" r="5"/>
<circle cx="570" cy="85" r="4"/>
<circle cx="530" cy="110" r="6"/>
<circle cx="590" cy="125" r="5"/>
<circle cx="550" cy="155" r="4"/>
<circle cx="600" cy="180" r="5"/>
<circle cx="535" cy="205" r="4"/>
<circle cx="575" cy="220" r="6"/>
</g>
<g stroke="#64748b" stroke-width="2.5" marker-end="url(#cascadeArrow)">
<line x1="180" y1="130" x2="220" y2="130"/>
<line x1="320" y1="130" x2="370" y2="130"/>
<line x1="470" y1="130" x2="515" y2="130"/>
</g>
<g fill="currentColor" font-size="14">
<text x="30" y="250">Energy input</text>
<text x="230" y="250">Scale transfer</text>
<text x="380" y="250">Small eddies</text>
<text x="525" y="250">Dissipation</text>
</g>
</svg>

<h2>10.14 Kolmogorov microscales</h2>

<p>At sufficiently small scales in classical high-Reynolds-number turbulence, the characteristic scales are determined by kinematic viscosity and energy dissipation rate.</p>

<h3>Length scale</h3>

\[
\boxed{
\eta_K=
\left(
\frac{\nu^3}{\varepsilon}
\right)^{1/4}
}
\]

<h3>Time scale</h3>

\[
\boxed{
\tau_K=
\left(
\frac{\nu}{\varepsilon}
\right)^{1/2}
}
\]

<h3>Velocity scale</h3>

\[
\boxed{
u_K=
(\nu\varepsilon)^{1/4}
}
\]

<p>The Reynolds number based on these scales is:</p>

\[
Re_K=
\frac{u_K\eta_K}{\nu}
\]

<p>Substitute the definitions:</p>

\[
Re_K=
\frac{
(\nu\varepsilon)^{1/4}
(\nu^3/\varepsilon)^{1/4}
}{\nu}
\]

\[
\boxed{Re_K=1}
\]

<p>Viscous and inertial effects are comparable at the Kolmogorov scale.</p>

<div class="worked-example">
<h3>Example 3 — Smallest turbulent scales in water</h3>

<p>Given:</p>

\[
\nu=10^{-6}\ \mathrm{m^2/s}
\]

\[
\varepsilon=0.01\ \mathrm{m^2/s^3}
\]

<p>Kolmogorov length:</p>

\[
\eta_K=
\left(
\frac{10^{-18}}{10^{-2}}
\right)^{1/4}
\]

\[
\boxed{\eta_K=10^{-4}\ \mathrm{m}}
\]

\[
\boxed{\eta_K=0.1\ \mathrm{mm}}
\]

<p>Kolmogorov time:</p>

\[
\tau_K=
\sqrt{\frac{10^{-6}}{10^{-2}}}
\]

\[
\boxed{\tau_K=0.01\ \mathrm{s}}
\]

<p>Kolmogorov velocity:</p>

\[
u_K=(10^{-6}\times10^{-2})^{1/4}
\]

\[
\boxed{u_K=0.01\ \mathrm{m/s}}
\]

</div>

<h2>10.15 Turbulent energy spectrum</h2>

<p>The energy spectrum describes how turbulent kinetic energy is distributed across spatial wavenumbers.</p>

<p>For the three-dimensional isotropic energy spectrum:</p>

\[
k_t=
\int_0^\infty E(\kappa)\,d\kappa
\]

<p>Here kappa denotes spatial wavenumber, not the von Karman constant.</p>

<p>In the inertial subrange of sufficiently high-Reynolds-number turbulence:</p>

\[
\boxed{
E(\kappa)=
C_K\varepsilon^{2/3}
\kappa^{-5/3}
}
\]

<p>This is the Kolmogorov minus-five-thirds spectral law.</p>

<svg viewBox="0 0 650 330" width="100%" role="img" aria-label="Schematic turbulent energy spectrum on logarithmic axes">
<g stroke="currentColor" stroke-width="1.5">
<line x1="60" y1="275" x2="620" y2="275"/>
<line x1="60" y1="275" x2="60" y2="25"/>
</g>
<rect x="70" y="35" width="140" height="240" fill="#60a5fa" opacity=".07"/>
<rect x="210" y="35" width="245" height="240" fill="#0d9488" opacity=".07"/>
<rect x="455" y="35" width="155" height="240" fill="#dc2626" opacity=".07"/>
<path d="M75 220 Q120 45 180 65 L440 190 Q510 230 580 270" fill="none" stroke="#2563eb" stroke-width="4"/>
<line x1="230" y1="80" x2="410" y2="167" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
<g fill="currentColor" font-size="14">
<text x="10" y="20">log E</text>
<text x="550" y="305">log κ</text>
<text x="85" y="255">Energy input</text>
<text x="260" y="255">Inertial subrange</text>
<text x="470" y="255">Dissipation</text>
<text x="310" y="90">Slope −5/3</text>
</g>
</svg>

<p>The spectrum shown is schematic. Real spectra depend on anisotropy, Reynolds number, forcing and flow geometry.</p>

<h2>10.16 Eddy viscosity hypothesis</h2>

<p>A common turbulence closure assumes that turbulent momentum transport can be related to the mean rate of strain using an effective turbulent viscosity.</p>

<p>The Boussinesq eddy viscosity hypothesis is:</p>

\[
\boxed{
-\overline{u_i'u_j'}
=
2\nu_t\overline{S}_{ij}
-
\frac{2}{3}k_t\delta_{ij}
}
\]

<p>where:</p>

\[
\overline{S}_{ij}
=
\frac{1}{2}
\left(
\frac{\partial\overline{u_i}}{\partial x_j}
+
\frac{\partial\overline{u_j}}{\partial x_i}
\right)
\]

<p>Nu_t is the turbulent kinematic viscosity.</p>

<p>Unlike molecular viscosity, turbulent viscosity is a modelled flow-dependent quantity rather than a fixed material property.</p>

<p>For simple shear flow:</p>

\[
\boxed{
-\overline{u'v'}
=
\nu_t
\frac{d\overline{u}}{dy}
}
\]

<p>The total shear stress becomes:</p>

\[
\boxed{
\tau_{\mathrm{total}}
=
\rho(\nu+\nu_t)
\frac{d\overline{u}}{dy}
}
\]

<div class="warning">
<p>The Boussinesq eddy viscosity hypothesis is different from the Boussinesq density approximation used in buoyancy-driven flows. The two concepts share a name but represent different modelling assumptions.</p>
</div>

<h2>10.17 Prandtl mixing-length model</h2>

<p>A simple algebraic turbulence model estimates turbulent viscosity from a mixing length and the mean velocity gradient.</p>

\[
\boxed{
\nu_t=
l_m^2
\left|
\frac{d\overline{u}}{dy}
\right|
}
\]

<p>Near an equilibrium wall-flow logarithmic region:</p>

\[
l_m\approx\kappa_v y
\]

<p>Assume turbulent shear dominates molecular shear and the total shear stress is approximately constant:</p>

\[
u_\tau^2
\approx
\nu_t
\frac{d\overline{u}}{dy}
\]

<p>For a positive mean velocity gradient:</p>

\[
u_\tau^2
=
\kappa_v^2y^2
\left(
\frac{d\overline{u}}{dy}
\right)^2
\]

<p>Taking the positive square root:</p>

\[
\frac{d\overline{u}}{dy}
=
\frac{u_\tau}{\kappa_v y}
\]

<p>Integrate:</p>

\[
\frac{\overline{u}}{u_\tau}
=
\frac{1}{\kappa_v}\ln y+C
\]

<p>Express using dimensionless wall distance:</p>

\[
\boxed{
u^+=
\frac{1}{\kappa_v}\ln y^++B
}
\]

<p>This provides a physical interpretation of the logarithmic wall law introduced in Chapter 9.</p>

<h2>10.18 Standard k-epsilon turbulence model</h2>

<p>The standard k-epsilon model solves two additional transport equations: one for turbulent kinetic energy and one for its dissipation rate.</p>

<p>For constant-density incompressible flow without additional buoyancy or source corrections:</p>

\[
\begin{aligned}
\frac{Dk_t}{Dt}
={}&
\nabla\cdot
\left[
\left(
\nu+\frac{\nu_t}{\sigma_k}
\right)\nabla k_t
\right]\\
&amp;+P_k-\varepsilon
\end{aligned}
\]

\[
\begin{aligned}
\frac{D\varepsilon}{Dt}
={}&
\nabla\cdot
\left[
\left(
\nu+\frac{\nu_t}{\sigma_\varepsilon}
\right)
\nabla\varepsilon
\right]\\
&amp;+
C_{\varepsilon1}
\frac{\varepsilon}{k_t}P_k\\
&amp;-
C_{\varepsilon2}
\frac{\varepsilon^2}{k_t}
\end{aligned}
\]

<p>The turbulent viscosity is calculated using:</p>

\[
\boxed{
\nu_t=
C_\mu\frac{k_t^2}{\varepsilon}
}
\]

<table>
<tr><th>Model constant</th><th>Standard value</th></tr>
<tr><td>\(C_\mu\)</td><td>0.09</td></tr>
<tr><td>\(C_{\varepsilon1}\)</td><td>1.44</td></tr>
<tr><td>\(C_{\varepsilon2}\)</td><td>1.92</td></tr>
<tr><td>\(\sigma_k\)</td><td>1.0</td></tr>
<tr><td>\(\sigma_\varepsilon\)</td><td>1.3</td></tr>
</table>

<p>The standard model is widely used for engineering free-shear flows and many fully turbulent internal flows.</p>

<p>It can have limitations in strongly separated flows, adverse pressure gradients, strong streamline curvature and anisotropic turbulence.</p>

<h2>10.19 k-omega turbulence model</h2>

<p>The k-omega model solves transport equations for turbulent kinetic energy and specific dissipation rate.</p>

\[
[\omega_t]=\mathrm{s^{-1}}
\]

<p>For a basic k-omega eddy viscosity formulation:</p>

\[
\boxed{
\nu_t=\frac{k_t}{\omega_t}
}
\]

<p>A commonly used relationship between epsilon and omega is:</p>

\[
\varepsilon=
\beta^*k_t\omega_t
\]

<p>The exact constants and limiters depend on the model formulation.</p>

<p>The symbol omega_t distinguishes turbulent specific dissipation rate from wave angular frequency.</p>

<p>The k-omega approach is often effective near solid walls, but some formulations are sensitive to free-stream omega values.</p>

<h2>10.20 k-omega SST model</h2>

<p>The Shear Stress Transport model combines near-wall k-omega behaviour with a transformed k-epsilon formulation away from walls.</p>

<p>It also incorporates a turbulent shear-stress limiter.</p>

<p>It is commonly considered for:</p>

<ul>
<li>External aerodynamic flows.</li>
<li>Adverse pressure gradients.</li>
<li>Boundary-layer separation.</li>
<li>Hydrodynamic loading on submerged bodies.</li>
<li>Bridge decks and bluff bodies.</li>
</ul>

<p>Its eddy viscosity is not universally equal to the unrestricted ratio k divided by omega because the SST formulation includes limiting functions.</p>

<p>The model remains an approximation and must be validated for the intended application.</p>

<h2>10.21 Reynolds stress models</h2>

<p>Reynolds stress models solve additional transport equations for the independent Reynolds-stress components.</p>

<p>They can represent stress anisotropy more directly than linear eddy viscosity models.</p>

<p>However, pressure-strain correlations, dissipation and transport still require closure assumptions.</p>

<p>These models are generally more computationally demanding and can be harder to converge than conventional two-equation models.</p>

<h2>10.22 Direct numerical simulation</h2>

<p>DNS resolves all dynamically relevant turbulent scales down to the dissipative scales without a turbulence closure model.</p>

<p>The grid and time step must be sufficiently fine to resolve the smallest relevant motions.</p>

<p>For classical three-dimensional turbulence, an approximate scale relationship is:</p>

\[
\frac{L}{\eta_K}\sim Re_L^{3/4}
\]

<p>The number of spatial grid points in a three-dimensional domain then scales approximately as:</p>

\[
N_{\mathrm{grid}}
\sim
\left(
\frac{L}{\eta_K}
\right)^3
\]

\[
\boxed{
N_{\mathrm{grid}}\sim Re_L^{9/4}
}
\]

<p>This is an illustrative scaling for idealised turbulence, not a universal DNS mesh-count formula.</p>

<p>DNS is valuable for fundamental research but is usually impractical for full-scale high-Reynolds-number offshore structures.</p>

<h2>10.23 Large eddy simulation</h2>

<p>LES resolves larger turbulent motions and models the effects of motions smaller than a chosen filter scale.</p>

<p>Define a filtered velocity field:</p>

\[
\widetilde{u_i}
\]

<p>Filtering the nonlinear momentum term introduces the subgrid-scale stress:</p>

\[
\boxed{
\tau_{ij}^{SGS}
=
\widetilde{u_i u_j}
-
\widetilde{u_i}\widetilde{u_j}
}
\]

<p>A common subgrid model is the Smagorinsky model:</p>

\[
\boxed{
\nu_{SGS}
=
(C_s\Delta)^2|\widetilde{S}|
}
\]

<p>where:</p>

\[
|\widetilde{S}|
=
\sqrt{2\widetilde{S}_{ij}\widetilde{S}_{ij}}
\]

<p>Delta represents the filter length scale.</p>

<p>LES can provide detailed information about unsteady wakes, turbulent structures and fluctuating loads, but it generally requires substantially greater spatial and temporal resolution than RANS.</p>

<h2>10.24 RANS, URANS, LES and DNS</h2>

<table>
<tr><th>Method</th><th>Resolved motion</th><th>Modelled motion</th><th>Relative cost</th></tr>
<tr><td>Steady RANS</td><td>Steady mean flow</td><td>Turbulent fluctuations</td><td>Low</td></tr>
<tr><td>URANS</td><td>Time-dependent mean or coherent motion</td><td>Unresolved turbulence</td><td>Low to medium</td></tr>
<tr><td>LES</td><td>Larger turbulent motions</td><td>Subgrid motions</td><td>High</td></tr>
<tr><td>DNS</td><td>All relevant turbulent scales</td><td>No turbulence closure</td><td>Very high</td></tr>
</table>

<p>Hybrid RANS-LES methods use different modelling strategies in different flow regions to reduce computational cost while resolving important unsteady structures.</p>

<h2>10.25 Turbulence-model selection</h2>

<table>
<tr><th>Engineering problem</th><th>Potential starting approach</th></tr>
<tr><td>Fully turbulent pipe flow</td><td>RANS k-epsilon or SST</td></tr>
<tr><td>Attached external boundary layer</td><td>RANS SST or an appropriate alternative</td></tr>
<tr><td>Bridge-deck mean aerodynamic loads</td><td>RANS SST with validation</td></tr>
<tr><td>Periodic bluff-body shedding</td><td>URANS as an initial engineering approach</td></tr>
<tr><td>Detailed three-dimensional turbulent wake</td><td>LES or hybrid RANS-LES</td></tr>
<tr><td>Fundamental small-scale turbulence</td><td>DNS when computationally feasible</td></tr>
<tr><td>Stratified environmental flows</td><td>Buoyancy-aware turbulence closure</td></tr>
</table>

<p>These are starting points, not universal prescriptions. Model selection depends on the target quantities, Reynolds number, geometry, available computational resources and validation evidence.</p>

<h2>10.26 Turbulence inlet boundary conditions</h2>

<p>For a two-equation model, turbulence intensity and a characteristic turbulence length scale can be used to estimate inlet variables.</p>

<p>Assuming isotropic fluctuations:</p>

\[
\boxed{
k_t=\frac{3}{2}(IU)^2
}
\]

<p>A common engineering dissipation estimate is:</p>

\[
\boxed{
\varepsilon=
C_\mu^{3/4}
\frac{k_t^{3/2}}{l_t}
}
\]

<p>A corresponding specific dissipation estimate is:</p>

\[
\boxed{
\omega_t=
\frac{\sqrt{k_t}}
{C_\mu^{1/4}l_t}
}
\]

<p>These relationships are consistent with the conventional equilibrium turbulence length-scale definitions.</p>

<p>The turbulence length scale must represent the physical inlet flow. It should not be chosen arbitrarily.</p>

<div class="worked-example">
<h3>Example 4 — Bridge-deck CFD turbulence inputs</h3>

<p>Given:</p>

\[
U=25\ \mathrm{m/s}
\]

\[
I=0.05
\]

\[
l_t=0.2\ \mathrm{m}
\]

\[
C_\mu=0.09
\]

<p>Calculate turbulent kinetic energy:</p>

\[
k_t=\frac{3}{2}(25\times0.05)^2
\]

\[
k_t=2.34375\ \mathrm{m^2/s^2}
\]

<p>Calculate dissipation:</p>

\[
\varepsilon=
0.09^{3/4}
\frac{2.34375^{3/2}}{0.2}
\]

\[
\boxed{
\varepsilon\approx2.948\ \mathrm{m^2/s^3}
}
\]

<p>Calculate specific dissipation:</p>

\[
\omega_t=
\frac{\sqrt{2.34375}}
{0.09^{1/4}(0.2)}
\]

\[
\boxed{
\omega_t\approx13.98\ \mathrm{s^{-1}}
}
\]

<p>These are illustrative inlet values, not validated parameters for a specific bridge geometry or atmospheric boundary layer.</p>

</div>

<h2>10.27 Turbulent scalar transport</h2>

<p>Turbulence also transports heat, salt, pollutants and other scalar quantities.</p>

<p>Consider a passive scalar concentration C:</p>

\[
\frac{\partial C}{\partial t}
+
u_j\frac{\partial C}{\partial x_j}
=
\kappa
\frac{\partial^2C}
{\partial x_j\partial x_j}
\]

<p>Apply Reynolds decomposition:</p>

\[
C=\overline{C}+C'
\]

<p>The averaged transport equation becomes:</p>

\[
\begin{aligned}
\frac{\partial\overline{C}}{\partial t}
+
\overline{u_j}
\frac{\partial\overline{C}}{\partial x_j}
={}&
\kappa
\frac{\partial^2\overline{C}}
{\partial x_j\partial x_j}\\
&amp;-
\frac{\partial\overline{u_j'C'}}
{\partial x_j}
\end{aligned}
\]

<p>The turbulent scalar flux requires closure.</p>

<p>A common gradient-diffusion approximation is:</p>

\[
\boxed{
\overline{u_j'C'}
=
-\kappa_t
\frac{\partial\overline{C}}{\partial x_j}
}
\]

<p>The turbulent Schmidt number is:</p>

\[
\boxed{
Sc_t=\frac{\nu_t}{\kappa_t}
}
\]

<p>Therefore:</p>

\[
\boxed{
\kappa_t=\frac{\nu_t}{Sc_t}
}
\]

<p>This connects turbulence modelling to pollutant dispersion, salt transport and suspended sediment modelling.</p>

<p>Unlike passive scalar concentration, sediment transport may also require particle settling, entrainment, deposition and other particle-specific processes.</p>

<h2>10.28 Turbulence and stratification</h2>

<p>Stable density stratification tends to suppress vertical turbulent motion because displaced fluid parcels experience a restoring buoyancy force.</p>

<p>Unstable stratification can generate turbulent motion through buoyancy.</p>

<p>The buoyancy frequency for stable stratification is:</p>

\[
N^2=
-\frac{g}{\rho_0}
\frac{d\overline{\rho}}{dz}
\]

<p>The gradient Richardson number is:</p>

\[
Ri_g=
\frac{N^2}
{(d\overline{U}/dz)^2}
\]

<p>For idealised inviscid, parallel, continuously stratified shear flow, a gradient Richardson number greater than one-quarter everywhere is a sufficient condition for stability to infinitesimal normal-mode disturbances under the Miles-Howard theorem.</p>

<p>A value below one-quarter somewhere does not guarantee instability.</p>

<p>Real turbulent stratified flows require more detailed consideration of mixing, shear, buoyancy and flow history.</p>

<h2>10.29 Turbulence and hydrodynamic loading</h2>

<p>Turbulence affects offshore structures through:</p>

<ul>
<li>Fluctuating drag and lift forces.</li>
<li>Changes in boundary-layer separation.</li>
<li>Wake interactions between structural members.</li>
<li>Vortex-induced vibrations.</li>
<li>Fatigue loading.</li>
<li>Modification of effective hydrodynamic coefficients.</li>
</ul>

<p>For a stationary body in an idealised unidirectional fluctuating current, a quasi-steady drag model may be written:</p>

\[
F_D(t)=
\frac{1}{2}\rho C_DA
U(t)|U(t)|
\]

<p>If the velocity remains positive and C_D is assumed constant:</p>

\[
F_D(t)=
\frac{1}{2}\rho C_DA
(\overline{U}+u')^2
\]

<p>Expand:</p>

\[
F_D(t)=
\frac{1}{2}\rho C_DA
\left(
\overline{U}^2
+
2\overline{U}u'
+
u'^2
\right)
\]

<p>Take the mean:</p>

\[
\boxed{
\overline{F_D}
=
\frac{1}{2}\rho C_DA
\left(
\overline{U}^2+\overline{u'^2}
\right)
}
\]

<p>This demonstrates why averaging velocity before applying a nonlinear drag law does not necessarily produce the same result as averaging the instantaneous drag.</p>

<p>The result assumes positive velocity, constant drag coefficient and a valid quasi-steady drag approximation.</p>

<h2>10.30 Python implementation</h2>

<pre><code>import math
import numpy as np

def turbulence_statistics(velocity_samples):

    u = np.asarray(
        velocity_samples,
        dtype=float
    )

    if u.ndim != 1 or u.size &lt; 2:
        raise ValueError("Provide at least two samples")

    if not np.all(np.isfinite(u)):
        raise ValueError("Samples must be finite")

    mean_velocity = np.mean(u)

    fluctuations = u - mean_velocity

    rms = np.sqrt(
        np.mean(fluctuations**2)
    )

    intensity = (
        rms / abs(mean_velocity)
        if mean_velocity != 0
        else None
    )

    return {
        "mean_velocity": float(mean_velocity),
        "rms_fluctuation": float(rms),
        "turbulence_intensity": (
            float(intensity)
            if intensity is not None
            else None
        )
    }


def turbulence_inlet(
    velocity,
    intensity,
    length_scale,
    c_mu=0.09
):
    if min(
        velocity,
        intensity,
        length_scale,
        c_mu
    ) &lt;= 0:
        raise ValueError("Inputs must be positive")

    k = 1.5 * (velocity * intensity)**2

    epsilon = (
        c_mu**0.75
        * k**1.5
        / length_scale
    )

    omega = (
        math.sqrt(k)
        / (c_mu**0.25 * length_scale)
    )

    nu_t = c_mu * k**2 / epsilon

    return {
        "k_m2_s2": k,
        "epsilon_m2_s3": epsilon,
        "omega_s_inv": omega,
        "eddy_viscosity_m2_s": nu_t
    }


def kolmogorov_scales(nu, epsilon):

    if min(nu, epsilon) &lt;= 0:
        raise ValueError("Inputs must be positive")

    eta = (nu**3 / epsilon)**0.25
    tau = math.sqrt(nu / epsilon)
    velocity = (nu * epsilon)**0.25

    return {
        "length_m": eta,
        "time_s": tau,
        "velocity_m_s": velocity,
        "scale_reynolds_number":
            velocity * eta / nu
    }


print(turbulence_statistics(
    [4.8, 5.2, 4.9, 5.1, 5.0]
))

print(turbulence_inlet(
    velocity=25,
    intensity=0.05,
    length_scale=0.2
))

print(kolmogorov_scales(
    nu=1e-6,
    epsilon=0.01
))
</code></pre>

<h2>10.31 Python visualisation of velocity fluctuations</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)

time = np.linspace(0, 30, 3000)

mean_velocity = 5.0

fluctuation = (
    0.25 * np.sin(2*np.pi*0.7*time)
    + 0.15 * np.sin(2*np.pi*2.3*time)
    + 0.08 * rng.standard_normal(time.size)
)

velocity = mean_velocity + fluctuation

sample_mean = np.mean(velocity)

rms = np.sqrt(
    np.mean((velocity - sample_mean)**2)
)

intensity = rms / abs(sample_mean)

plt.figure(figsize=(12, 5))

plt.plot(
    time,
    velocity,
    linewidth=0.8,
    label="Instantaneous velocity"
)

plt.axhline(
    sample_mean,
    linestyle="--",
    label="Sample mean"
)

plt.xlabel("Time (s)")
plt.ylabel("Velocity (m/s)")
plt.title(
    f"Synthetic fluctuations: I = {100*intensity:.2f}%"
)

plt.legend()
plt.grid(alpha=0.3)
plt.tight_layout()
plt.show()
</code></pre>

<p>This program generates synthetic fluctuations for statistical demonstration. It does not solve the Navier-Stokes equations or generate a physically validated turbulent velocity field.</p>

<h2>10.32 Practice questions</h2>

<details>
<summary>Question 1 — Why does the mean of a velocity fluctuation equal zero while its mean square does not?</summary>

<p>Positive and negative fluctuations cancel during averaging. Squaring the fluctuations removes their sign, producing a positive measure of fluctuation energy whenever nonzero fluctuations exist.</p>

</details>

<details>
<summary>Question 2 — Calculate turbulent kinetic energy for isotropic turbulence with mean speed 10 m/s and turbulence intensity 4 percent.</summary>

\[
k_t=\frac{3}{2}(10\times0.04)^2
\]

\[
\boxed{k_t=0.24\ \mathrm{m^2/s^2}}
\]

</details>

<details>
<summary>Question 3 — Calculate turbulent viscosity for k = 0.5 m²/s² and epsilon = 0.1 m²/s³ using the standard k-epsilon model.</summary>

\[
\nu_t=0.09\frac{0.5^2}{0.1}
\]

\[
\boxed{\nu_t=0.225\ \mathrm{m^2/s}}
\]

</details>

<details>
<summary>Question 4 — Explain the turbulence closure problem.</summary>

<p>Reynolds averaging introduces unknown correlations between velocity fluctuations. The mean continuity and momentum equations alone cannot determine all the Reynolds stresses, so additional closure relationships are required.</p>

</details>

<details>
<summary>Question 5 — Calculate Kolmogorov length for nu = 0.000001 m²/s and epsilon = 0.001 m²/s³.</summary>

\[
\eta_K=
\left(
\frac{10^{-18}}{10^{-3}}
\right)^{1/4}
\]

\[
\boxed{\eta_K=0.1778\ \mathrm{mm}}
\]

</details>

<details>
<summary>Question 6 — Why is LES generally more expensive than RANS?</summary>

<p>LES resolves a substantial portion of the time-dependent turbulent velocity field. It requires sufficiently fine three-dimensional grids and small time steps to capture the resolved motions, whereas RANS models the effects of turbulent fluctuations on the mean flow.</p>

</details>

<details>
<summary>Question 7 — Why might stable stratification suppress turbulence?</summary>

<p>Vertical displacement of fluid parcels requires work against restoring buoyancy forces, which can reduce vertical turbulent motions and mixing.</p>

</details>

<details>
<summary>Question 8 — Explain why a steady RANS solution cannot directly provide a resolved turbulent velocity time history.</summary>

<p>Steady RANS solves statistically averaged flow variables. Turbulent fluctuations are represented through modelled quantities rather than resolved instantaneous velocity fields.</p>

</details>

<div class="chapter-summary">
<h3>Essential equations</h3>

\[
u_i=\overline{u_i}+u_i'
\]

\[
\tau_{ij}^{R}
=
-\rho\overline{u_i'u_j'}
\]

\[
k_t=
\frac{1}{2}
\overline{u_i'u_i'}
\]

\[
k_t=\frac{3}{2}(IU)^2
\]

\[
\nu_t=C_\mu\frac{k_t^2}{\varepsilon}
\]

\[
\eta_K=
\left(
\frac{\nu^3}{\varepsilon}
\right)^{1/4}
\]

\[
\tau_K=
\sqrt{\frac{\nu}{\varepsilon}}
\]

\[
E(\kappa)\propto\kappa^{-5/3}
\]

\[
Sc_t=\frac{\nu_t}{\kappa_t}
\]

</div>

<div class="engineering-application">
<h3>Transition to Computational Fluid Dynamics</h3>

<p>You have now studied the physical governing equations, conservation laws, dimensionless parameters, boundary layers and turbulence.</p>

<p>The next module introduces the numerical methods required to solve these equations computationally.</p>

<p>These include finite differences, finite volumes, mesh generation, discretisation, numerical stability, pressure-velocity coupling, turbulence modelling and verification.</p>

</div>

`);

registerLesson(
"Fluid Mechanics Fundamentals · CIVE70073",
"Momentum conservation",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand linear momentum and Newton's second law.</li>
<li>Distinguish between a material system and a control volume.</li>
<li>Derive the integral momentum equation.</li>
<li>Calculate forces on pipe bends, nozzles and stationary plates.</li>
<li>Understand pressure forces and momentum flux.</li>
<li>Apply momentum conservation to engineering problems.</li>
</ul>
</div>

<h2>5.1 Physical meaning of momentum</h2>

<p>Momentum describes the quantity of motion possessed by an object or fluid. A fluid moving at high velocity carries momentum and can exert significant forces when its velocity or direction changes.</p>

<div class="definition">
<h3>Linear momentum</h3>
\[
\mathbf{P}=m\mathbf{u}
\]

<p>For a continuous fluid:</p>

\[
\mathbf{P}=\int_V\rho\mathbf{u}\,dV
\]
</div>

<table>
<thead>
<tr><th>Symbol</th><th>Meaning</th><th>SI unit</th></tr>
</thead>
<tbody>
<tr><td>\(m\)</td><td>Mass</td><td>kg</td></tr>
<tr><td>\(\rho\)</td><td>Fluid density</td><td>kg/m³</td></tr>
<tr><td>\(\mathbf{u}\)</td><td>Velocity vector</td><td>m/s</td></tr>
<tr><td>\(\mathbf{P}\)</td><td>Momentum</td><td>kg m/s</td></tr>
<tr><td>\(V\)</td><td>Volume</td><td>m³</td></tr>
</tbody>
</table>

<h2>5.2 Newton's second law</h2>

<p>The resultant external force acting on a material system equals its rate of change of momentum.</p>

\[
\sum\mathbf{F}
=
\frac{d\mathbf{P}}{dt}
\]

<p>For constant mass:</p>

\[
\sum\mathbf{F}
=
m\frac{d\mathbf{u}}{dt}
=
m\mathbf{a}
\]

<p>In fluid mechanics, however, fluid continuously enters and leaves engineering devices. We therefore require a formulation that accounts for momentum crossing a boundary.</p>

<h2>5.3 System and control volume</h2>

<p>A material system follows the same collection of fluid particles. A control volume is a selected region of space through which fluid may flow.</p>

<svg viewBox="0 0 700 270" width="100%" role="img"
aria-label="Fluid flowing through a control volume">

<defs>
<marker id="momArrow" markerWidth="8" markerHeight="8"
refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<rect x="210" y="45" width="280" height="175"
rx="8" fill="#0891b2" fill-opacity=".08"
stroke="#0891b2" stroke-width="2"
stroke-dasharray="8 5"/>

<g stroke="#64748b" stroke-width="3" fill="none">
<path d="M20 95 H680"/>
<path d="M20 175 H680"/>
</g>

<g stroke="#0891b2" stroke-width="4"
marker-end="url(#momArrow)">
<path d="M40 135 H190"/>
<path d="M510 135 H660"/>
</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="350" y="30">Control volume</text>
<text x="115" y="80">Momentum entering</text>
<text x="585" y="80">Momentum leaving</text>
<text x="350" y="125">Fluid inside</text>
<text x="350" y="150">the control volume</text>
<text x="350" y="250">Dashed line: control surface</text>
</g>
</svg>

<h2>5.4 Reynolds transport theorem</h2>

<p>The Reynolds transport theorem converts a material-system conservation law into a control-volume conservation law.</p>

\[
\frac{dB_{\mathrm{sys}}}{dt}
=
\frac{\partial}{\partial t}
\int_{CV}\rho b\,dV
+
\int_{CS}\rho b
(\mathbf{u}\cdot\mathbf{n})\,dA
\]

<p>Here, \(B\) is an extensive property and \(b=B/m\) is the corresponding property per unit mass.</p>

<p>The first term represents accumulation inside a fixed control volume. The second represents net outward transport across its control surface.</p>

<h2>5.5 Derivation of the momentum equation</h2>

<div class="derivation">

<h3>Step 1: Select momentum as the transported property</h3>

\[
B=\mathbf{P},
\qquad
b=\mathbf{u}
\]

<h3>Step 2: Substitute into the transport theorem</h3>

\[
\frac{d\mathbf{P}_{\mathrm{sys}}}{dt}
=
\frac{\partial}{\partial t}
\int_{CV}\rho\mathbf{u}\,dV
+
\int_{CS}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
\]

<h3>Step 3: Apply Newton's second law</h3>

\[
\boxed{
\sum\mathbf{F}
=
\frac{\partial}{\partial t}
\int_{CV}\rho\mathbf{u}\,dV
+
\int_{CS}
\rho\mathbf{u}
(\mathbf{u}\cdot\mathbf{n})\,dA
}
\]

</div>

<h3>Interpretation of each term</h3>

<table>
<tr><th>Term</th><th>Physical meaning</th></tr>
<tr>
<td>\(\sum\mathbf{F}\)</td>
<td>Resultant external force on the fluid</td>
</tr>
<tr>
<td>\(\frac{\partial}{\partial t}\int_{CV}\rho\mathbf{u}\,dV\)</td>
<td>Rate of momentum accumulation</td>
</tr>
<tr>
<td>\(\int_{CS}\rho\mathbf{u}(\mathbf{u}\cdot\mathbf{n})\,dA\)</td>
<td>Net outward momentum flux</td>
</tr>
</table>

<h2>5.6 Steady-flow momentum equation</h2>

<p>For steady flow, the momentum stored inside a fixed control volume does not change with time.</p>

\[
\frac{\partial}{\partial t}
\int_{CV}\rho\mathbf{u}\,dV=0
\]

<p>For uniform velocity at discrete inlets and outlets:</p>

\[
\boxed{
\sum\mathbf{F}
=
\sum_{\mathrm{out}}\dot m\mathbf{u}
-
\sum_{\mathrm{in}}\dot m\mathbf{u}
}
\]

<p>For one inlet and one outlet:</p>

\[
\dot m=\rho Q
\]

\[
\boxed{
\sum\mathbf{F}
=
\rho Q(\mathbf{u}_2-\mathbf{u}_1)
}
\]

<p>Momentum is a vector. A change in direction produces a force even when the speed remains constant.</p>

<h2>5.7 External forces</h2>

<p>Forces acting on a control volume can be divided into surface forces and body forces.</p>

\[
\sum\mathbf{F}
=
\mathbf{F}_p+
\mathbf{F}_{\tau}+
\mathbf{F}_g+
\mathbf{R}
\]

<ul>
<li>Pressure forces act normal to surfaces.</li>
<li>Viscous forces arise from fluid stresses.</li>
<li>Gravity acts throughout the fluid volume.</li>
<li>Reaction forces arise from solid boundaries and supports.</li>
</ul>

<h3>Pressure force</h3>

\[
\mathbf{F}_p
=
-\int_{CS}p\mathbf{n}\,dA
\]

<p>The negative sign indicates that positive pressure acts inward, opposite to the outward surface normal.</p>

<h3>Gravitational force</h3>

\[
\mathbf{F}_g
=
\int_{CV}\rho\mathbf{g}\,dV
\]

<h2>5.8 Momentum correction coefficient</h2>

<p>Real velocity profiles are generally non-uniform. The momentum correction coefficient accounts for the difference between the actual momentum flux and the flux calculated using the mean velocity.</p>

\[
\beta=
\frac{\int_Au^2\,dA}
{A\bar u^2}
\]

\[
\text{Momentum flux}
=
\beta\rho A\bar u^2
\]

<table>
<tr><th>Velocity profile</th><th>Momentum coefficient</th></tr>
<tr><td>Uniform</td><td>1</td></tr>
<tr><td>Fully developed laminar circular pipe</td><td>4/3</td></tr>
<tr><td>Typical turbulent pipe flow</td><td>Close to 1</td></tr>
</table>

<h2>5.9 Worked example: Water jet striking a plate</h2>

<div class="worked-example">

<p>A water jet of diameter 50 mm strikes a stationary vertical plate normally at 10 m/s. The water spreads along the plate after impact. Calculate the horizontal force exerted on the plate.</p>

<h3>Given</h3>

\[
D=0.05\ \mathrm{m}
\]

\[
u_1=10\ \mathrm{m/s}
\]

\[
\rho=1000\ \mathrm{kg/m^3}
\]

<h3>Step 1: Calculate jet area</h3>

\[
A=\frac{\pi D^2}{4}
\]

\[
A=0.0019635\ \mathrm{m^2}
\]

<h3>Step 2: Calculate discharge</h3>

\[
Q=Au_1
\]

\[
Q=0.019635\ \mathrm{m^3/s}
\]

<h3>Step 3: Calculate mass flow rate</h3>

\[
\dot m=\rho Q=19.635\ \mathrm{kg/s}
\]

<h3>Step 4: Apply horizontal momentum conservation</h3>

<p>The outgoing fluid has zero horizontal velocity.</p>

\[
F_x=\dot m(0-10)
\]

\[
F_x=-196.35\ \mathrm{N}
\]

<p>This is the force exerted on the fluid by the plate.</p>

<h3>Step 5: Apply Newton's third law</h3>

\[
\boxed{
F_{\mathrm{plate}}=196.35\ \mathrm{N}
}
\]

<p>The fluid pushes the plate in the original direction of the jet.</p>

</div>

<h2>5.10 Worked example: A 90-degree pipe bend</h2>

<div class="worked-example">

<p>Water flows through a horizontal 90-degree pipe bend. Both inlet and outlet diameters are 0.2 m. The discharge is 0.1 m³/s. Inlet gauge pressure is 150 kPa and outlet gauge pressure is 100 kPa. Neglect gravity in the horizontal plane and assume uniform velocity.</p>

<p>The inlet points in the positive x-direction and the outlet points in the positive y-direction.</p>

\[
A=\frac{\pi(0.2)^2}{4}
=0.031416\ \mathrm{m^2}
\]

\[
U=\frac{Q}{A}
=3.1831\ \mathrm{m/s}
\]

\[
\dot m=1000(0.1)=100\ \mathrm{kg/s}
\]

<h3>Velocity vectors</h3>

\[
\mathbf{u}_1=3.1831\mathbf{i}
\]

\[
\mathbf{u}_2=3.1831\mathbf{j}
\]

<h3>Momentum change</h3>

\[
\dot m(\mathbf{u}_2-\mathbf{u}_1)
=
-318.31\mathbf{i}
+
318.31\mathbf{j}
\]

<h3>Pressure forces</h3>

\[
F_{p,x}=p_1A=4712.39\ \mathrm{N}
\]

\[
F_{p,y}=-p_2A=-3141.59\ \mathrm{N}
\]

<h3>Wall reaction on fluid</h3>

\[
R_x+4712.39=-318.31
\]

\[
R_x=-5030.70\ \mathrm{N}
\]

\[
R_y-3141.59=318.31
\]

\[
R_y=3459.90\ \mathrm{N}
\]

<h3>Fluid force on bend</h3>

\[
\mathbf{F}_{\mathrm{bend}}
=
5030.70\mathbf{i}
-
3459.90\mathbf{j}
\]

\[
|\mathbf{F}_{\mathrm{bend}}|
=
\sqrt{5030.70^2+3459.90^2}
\]

\[
\boxed{
|\mathbf{F}_{\mathrm{bend}}|
\approx6.11\ \mathrm{kN}
}
\]

<p>This is the fluid loading on the bend, not the complete structural support load including pipe weight and other external loads.</p>

</div>

<h2>5.11 Interactive momentum calculator</h2>

<div class="engineering-application">

<p>Change the jet velocity and diameter to investigate the force on a stationary plate.</p>

<label>Jet velocity (m/s)
<input id="mom-u" type="range" min="1" max="30"
step="0.5" value="10"
oninput="document.getElementById('mom-uv').textContent=this.value;
document.getElementById('mom-f').textContent=(1000*Math.PI/4*Math.pow(Number(document.getElementById('mom-d').value)/1000,2)*Math.pow(Number(this.value),2)).toFixed(2)">
</label>

<p>Velocity: <strong id="mom-uv">10</strong> m/s</p>

<label>Jet diameter (mm)
<input id="mom-d" type="range" min="10" max="150"
step="5" value="50"
oninput="document.getElementById('mom-dv').textContent=this.value;
document.getElementById('mom-f').textContent=(1000*Math.PI/4*Math.pow(Number(this.value)/1000,2)*Math.pow(Number(document.getElementById('mom-u').value),2)).toFixed(2)">
</label>

<p>Diameter: <strong id="mom-dv">50</strong> mm</p>

<h3>Force: <span id="mom-f">196.35</span> N</h3>

\[
F=\rho Au^2
\]

<p>Doubling the velocity produces four times the force when the jet area and density remain constant.</p>

</div>

<h2>5.12 Python implementation</h2>

<pre><code class="language-python">import numpy as np

def momentum_force(rho, Q, velocity_in, velocity_out):
    velocity_in = np.asarray(velocity_in, dtype=float)
    velocity_out = np.asarray(velocity_out, dtype=float)

    return rho * Q * (velocity_out - velocity_in)


def jet_plate_force(rho, diameter, velocity):
    area = np.pi * diameter**2 / 4
    return rho * area * velocity**2


force = jet_plate_force(1000, 0.05, 10)

print(f"Plate force: {force:.2f} N")
</code></pre>

<h2>5.13 Engineering applications</h2>

<ul>
<li>Pipe bends and pipeline anchor design.</li>
<li>Hydraulic turbines and propulsion systems.</li>
<li>Water jets and spillways.</li>
<li>Bridge deck and offshore structure loading.</li>
<li>CFD control-volume discretisation.</li>
<li>Hydraulic jumps and open-channel flow.</li>
</ul>

<div class="exam-tip">
<h3>Examination strategy</h3>
<ol>
<li>Draw the control volume.</li>
<li>Define positive coordinate directions.</li>
<li>Calculate mass flow rate.</li>
<li>Identify pressure and reaction forces.</li>
<li>Resolve the momentum equation into components.</li>
<li>Distinguish the force on the fluid from the force on the structure.</li>
</ol>
</div>

<h2>5.14 Practice questions</h2>

<h3>Question 1</h3>

<p>A 40 mm diameter water jet strikes a stationary plate normally at 15 m/s. Calculate the force.</p>

<details>
<summary>Reveal solution</summary>

\[
F=1000\frac{\pi(0.04)^2}{4}(15)^2
\]

\[
\boxed{F=282.74\ \mathrm{N}}
\]

</details>

<h3>Question 2</h3>

<p>A flow of 0.2 m³/s accelerates from 2 m/s to 8 m/s. Determine the resultant force acting on the water.</p>

<details>
<summary>Reveal solution</summary>

\[
F=\rho Q(u_2-u_1)
\]

\[
F=1000(0.2)(8-2)
\]

\[
\boxed{F=1200\ \mathrm{N}}
\]

</details>

<h3>Question 3</h3>

<p>Explain why a pipe bend experiences a force even if inlet and outlet speeds are equal.</p>

<details>
<summary>Reveal solution</summary>
<p>Momentum depends on both speed and direction. A change in the velocity vector requires a resultant force, even when its magnitude remains unchanged.</p>
</details>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\boxed{
\sum\mathbf{F}
=
\frac{\partial}{\partial t}
\int_{CV}\rho\mathbf{u}\,dV
+
\int_{CS}
\rho\mathbf{u}(\mathbf{u}\cdot\mathbf{n})\,dA
}
\]

\[
\boxed{
\sum\mathbf{F}
=
\rho Q(\mathbf{u}_2-\mathbf{u}_1)
}
\]

<p>Momentum conservation connects changes in fluid motion to the forces responsible for those changes.</p>
</div>

`);

registerLesson(
"Fluid Mechanics Fundamentals · CIVE70073",
"Bernoulli equation",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand mechanical energy in fluid flow.</li>
<li>Derive Bernoulli's equation from Euler's equation.</li>
<li>Identify the assumptions behind Bernoulli's equation.</li>
<li>Calculate pressure, velocity and elevation changes.</li>
<li>Understand energy and hydraulic grade lines.</li>
<li>Account for pumps, turbines and hydraulic losses.</li>
<li>Understand Venturi meters and cavitation.</li>
</ul>
</div>

<h2>6.1 Mechanical energy of a fluid</h2>

<p>A moving fluid possesses mechanical energy associated with pressure, motion and elevation.</p>

<table>
<tr><th>Energy component</th><th>Per unit mass</th><th>Head</th></tr>
<tr>
<td>Pressure contribution</td>
<td>\(p/\rho\)</td>
<td>\(p/(\rho g)\)</td>
</tr>
<tr>
<td>Kinetic energy</td>
<td>\(u^2/2\)</td>
<td>\(u^2/(2g)\)</td>
</tr>
<tr>
<td>Gravitational potential energy</td>
<td>\(gz\)</td>
<td>\(z\)</td>
</tr>
</table>

<p>Energy per unit mass has units of J/kg. Energy head has units of metres.</p>

<h2>6.2 Bernoulli's equation</h2>

<div class="definition">

\[
\boxed{
\frac{p}{\rho}
+
\frac{u^2}{2}
+
gz
=
C
}
\]

<p>Dividing by gravitational acceleration:</p>

\[
\boxed{
\frac{p}{\rho g}
+
\frac{u^2}{2g}
+
z
=
H
}
\]

<p>The quantity \(H\) represents total mechanical energy head.</p>

</div>

<h2>6.3 Assumptions</h2>

<ul>
<li>Steady flow.</li>
<li>Constant fluid density.</li>
<li>Negligible viscous effects along the streamline.</li>
<li>Gravity is the relevant conservative body force.</li>
<li>Application along a streamline, unless additional conditions justify a common constant throughout the flow.</li>
<li>No unaccounted mechanical energy addition or extraction.</li>
</ul>

<div class="warning">
<p>Bernoulli's equation is not universally applicable. It cannot directly describe arbitrary viscous, turbulent, compressible or unsteady flows without appropriate modifications.</p>
</div>

<h2>6.4 Derivation from Euler's equation</h2>

<div class="derivation">

<h3>Step 1: Consider inviscid flow along a streamline</h3>

<p>Let \(s\) represent distance along the streamline.</p>

\[
\rho u\frac{du}{ds}
=
-\frac{dp}{ds}
-
\rho g\frac{dz}{ds}
\]

<p>The left-hand side represents fluid acceleration. The right-hand side contains pressure and gravitational forces per unit volume.</p>

<h3>Step 2: Divide by density</h3>

\[
u\frac{du}{ds}
+
\frac{1}{\rho}\frac{dp}{ds}
+
g\frac{dz}{ds}
=
0
\]

<h3>Step 3: Multiply by the differential distance</h3>

\[
u\,du+\frac{dp}{\rho}+g\,dz=0
\]

<h3>Step 4: Integrate</h3>

\[
\int u\,du+
\int\frac{dp}{\rho}+
\int g\,dz
=
C
\]

<h3>Step 5: Assume constant density and gravity</h3>

\[
\frac{u^2}{2}
+
\frac{p}{\rho}
+
gz
=
C
\]

<h3>Step 6: Apply between two points</h3>

\[
\boxed{
\frac{p_1}{\rho g}
+
\frac{u_1^2}{2g}
+
z_1
=
\frac{p_2}{\rho g}
+
\frac{u_2^2}{2g}
+
z_2
}
\]

</div>

<h2>6.5 Pressure and velocity relationship</h2>

<p>Consider a horizontal pipe that becomes narrower.</p>

<svg viewBox="0 0 700 300" width="100%"
role="img" aria-label="Venturi contraction showing pressure and velocity">

<defs>
<marker id="bernArrow" markerWidth="8" markerHeight="8"
refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<path d="M25 65 H210 L300 115 H400 L490 65 H675
V235 H490 L400 185 H300 L210 235 H25 Z"
fill="#0891b2" fill-opacity=".12"
stroke="#64748b" stroke-width="3"/>

<g stroke="#0891b2" stroke-width="4"
marker-end="url(#bernArrow)">
<path d="M50 150 H160"/>
<path d="M275 150 H425"/>
<path d="M535 150 H645"/>
</g>

<g fill="currentColor" font-size="15" text-anchor="middle">
<text x="120" y="35">Large area</text>
<text x="350" y="90">Small area</text>
<text x="120" y="265">Higher pressure</text>
<text x="350" y="215">Lower pressure</text>
<text x="350" y="240">Higher velocity</text>
<text x="580" y="265">Pressure recovery</text>
</g>
</svg>

<p>From continuity:</p>

\[
A_1u_1=A_2u_2
\]

<p>Therefore:</p>

\[
u_2=\frac{A_1}{A_2}u_1
\]

<p>When the cross-sectional area decreases, velocity increases.</p>

<p>For horizontal, lossless flow:</p>

\[
p_1+\frac12\rho u_1^2
=
p_2+\frac12\rho u_2^2
\]

\[
\boxed{
p_1-p_2
=
\frac12\rho(u_2^2-u_1^2)
}
\]

<p>The increase in kinetic energy is accompanied by a decrease in static pressure.</p>

<h2>6.6 Static, dynamic and stagnation pressure</h2>

<h3>Static pressure</h3>

\[
p
\]

<p>The local thermodynamic pressure exerted by the fluid.</p>

<h3>Dynamic pressure</h3>

\[
q=\frac12\rho u^2
\]

<p>A measure of kinetic energy per unit volume.</p>

<h3>Stagnation pressure</h3>

<p>For incompressible, lossless deceleration to zero velocity at the same elevation:</p>

\[
\boxed{
p_0=p+\frac12\rho u^2
}
\]

<h2>6.7 Hydraulic and energy grade lines</h2>

<p>The hydraulic grade line (HGL) represents pressure head plus elevation head.</p>

\[
HGL=z+\frac{p}{\rho g}
\]

<p>The energy grade line (EGL) includes velocity head.</p>

\[
EGL=z+\frac{p}{\rho g}+\frac{u^2}{2g}
\]

\[
EGL-HGL=\frac{u^2}{2g}
\]

<svg viewBox="0 0 700 320" width="100%"
role="img" aria-label="Energy and hydraulic grade lines in a pipe">

<path d="M60 240 H640 V280 H60 Z"
fill="#0891b2" fill-opacity=".12"
stroke="#64748b" stroke-width="2"/>

<path d="M60 65 L640 115"
stroke="#dc2626" stroke-width="3" fill="none"/>

<path d="M60 120 L640 170"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path d="M60 300 H640"
stroke="#64748b" stroke-dasharray="6 5"/>

<path d="M350 90 V145"
stroke="#64748b" stroke-width="2"
stroke-dasharray="4 3"/>

<g fill="currentColor" font-size="14">
<text x="65" y="52">Energy grade line</text>
<text x="65" y="108">Hydraulic grade line</text>
<text x="365" y="120">Velocity head</text>
<text x="270" y="265">Constant diameter pipe</text>
<text x="65" y="316">Reference datum</text>
</g>

</svg>

<p>In a real pipe without a pump, mechanical energy decreases in the direction of flow because of irreversible losses.</p>

<h2>6.8 Extended Bernoulli equation</h2>

<p>Real engineering systems contain friction, pumps, turbines and fittings.</p>

\[
\boxed{
\frac{p_1}{\rho g}
+
\alpha_1\frac{u_1^2}{2g}
+
z_1+h_p
=
\frac{p_2}{\rho g}
+
\alpha_2\frac{u_2^2}{2g}
+
z_2+h_t+h_L
}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>\(h_p\)</td><td>Head supplied by a pump</td></tr>
<tr><td>\(h_t\)</td><td>Head extracted by a turbine</td></tr>
<tr><td>\(h_L\)</td><td>Irreversible mechanical energy loss</td></tr>
<tr><td>\(\alpha\)</td><td>Kinetic energy correction coefficient</td></tr>
</table>

<h3>Kinetic energy correction coefficient</h3>

\[
\alpha=
\frac{\int_Au^3\,dA}
{A\bar u^3}
\]

<p>For fully developed laminar circular pipe flow, \(\alpha=2\). For a uniform velocity profile, \(\alpha=1\).</p>

<h2>6.9 Major and minor head losses</h2>

<h3>Darcy-Weisbach equation</h3>

\[
\boxed{
h_f=f_D\frac{L}{D}\frac{u^2}{2g}
}
\]

<p>Here \(f_D\) is the Darcy friction factor.</p>

<h3>Local losses</h3>

\[
h_m=K\frac{u^2}{2g}
\]

<p>Local losses arise from bends, valves, contractions, expansions and other fittings.</p>

\[
h_L=h_f+\sum h_m
\]

<h3>Laminar pipe friction factor</h3>

\[
Re=\frac{\rho uD}{\mu}
\]

\[
f_D=\frac{64}{Re}
\]

<p>This expression applies to fully developed laminar flow in a circular pipe.</p>

<h2>6.10 Worked example: Pipe contraction</h2>

<div class="worked-example">

<p>Water flows through a horizontal pipe contracting from diameter 0.2 m to 0.1 m. The inlet velocity is 2 m/s and the inlet gauge pressure is 200 kPa. Neglect losses.</p>

<h3>Step 1: Apply continuity</h3>

\[
u_2=u_1\frac{D_1^2}{D_2^2}
\]

\[
u_2=2\left(\frac{0.2}{0.1}\right)^2
=8\ \mathrm{m/s}
\]

<h3>Step 2: Apply Bernoulli's equation</h3>

\[
p_2=p_1+\frac12\rho(u_1^2-u_2^2)
\]

\[
p_2=200000+500(4-64)
\]

\[
p_2=170000\ \mathrm{Pa}
\]

\[
\boxed{p_2=170\ \mathrm{kPa}}
\]

<p>The pressure decreases by 30 kPa as the fluid accelerates.</p>

</div>

<h2>6.11 Torricelli's theorem</h2>

<p>Consider a large reservoir with a small opening located at depth \(h\) below its free surface.</p>

<p>Assume atmospheric pressure at both the free surface and outlet, negligible reservoir surface velocity and negligible losses.</p>

\[
gz_1=\frac{u_2^2}{2}+gz_2
\]

\[
g(z_1-z_2)=\frac{u_2^2}{2}
\]

\[
\boxed{u_2=\sqrt{2gh}}
\]

<p>For a real opening, the discharge may be represented using a discharge coefficient:</p>

\[
Q=C_dA\sqrt{2gh}
\]

<h2>6.12 Venturi flow meter</h2>

<div class="derivation">

<p>For an ideal horizontal Venturi meter:</p>

\[
p_1-p_2
=
\frac{\rho}{2}(u_2^2-u_1^2)
\]

<p>Using continuity:</p>

\[
u_1=\frac{Q}{A_1},
\qquad
u_2=\frac{Q}{A_2}
\]

<p>Substitute into Bernoulli's equation:</p>

\[
\Delta p
=
\frac{\rho Q^2}{2}
\left(
\frac{1}{A_2^2}
-
\frac{1}{A_1^2}
\right)
\]

<p>Rearrange for discharge:</p>

\[
Q^2
=
\frac{2\Delta p/\rho}
{1/A_2^2-1/A_1^2}
\]

\[
\boxed{
Q=
A_2
\sqrt{
\frac{2\Delta p}
{\rho[1-(A_2/A_1)^2]}
}
}
\]

<p>A real meter introduces a calibrated discharge coefficient:</p>

\[
Q_{\mathrm{actual}}=C_dQ_{\mathrm{ideal}}
\]

</div>

<h2>6.13 Cavitation</h2>

<p>Cavitation can occur when local absolute pressure falls sufficiently close to or below the liquid vapour pressure, allowing vapour cavities to form.</p>

\[
p_{\mathrm{abs}}\lesssim p_v
\]

<p>When these cavities subsequently enter higher-pressure regions, their collapse may produce noise, vibration and material damage.</p>

<p>The cavitation number is:</p>

\[
\sigma=
\frac{p_{\infty}-p_v}
{\frac12\rho U^2}
\]

<p>Lower cavitation numbers generally indicate increased susceptibility, although the inception threshold depends on geometry and flow conditions.</p>

<div class="warning">
<h3>Important</h3>
<p>Always use absolute pressure when assessing cavitation. Gauge pressure cannot be directly compared with absolute vapour pressure.</p>
</div>

<h2>6.14 Interactive contraction calculator</h2>

<div class="engineering-application">

<p>Water enters a horizontal contraction at 2 m/s and 200 kPa gauge pressure. The inlet diameter is 200 mm.</p>

<label>Outlet diameter (mm)

<input type="range" min="60" max="200"
step="5" value="100"
oninput="
var d=Number(this.value);
var u=2*Math.pow(200/d,2);
var p=(200000+500*(4-u*u))/1000;
document.getElementById('bern-d').textContent=d;
document.getElementById('bern-u').textContent=u.toFixed(2);
document.getElementById('bern-p').textContent=p.toFixed(2);
">

</label>

<p>Outlet diameter: <strong id="bern-d">100</strong> mm</p>

<p>Outlet velocity: <strong id="bern-u">8.00</strong> m/s</p>

<p>Outlet gauge pressure: <strong id="bern-p">170.00</strong> kPa</p>

<p>This ideal calculation does not account for separation, losses or cavitation.</p>

</div>

<h2>6.15 Python implementation</h2>

<pre><code class="language-python">import numpy as np

def bernoulli_head(p, rho, u, z, g=9.81):
    return p / (rho * g) + u**2 / (2 * g) + z


def contraction_pressure(p1, rho, u1, d1, d2):
    u2 = u1 * (d1 / d2)**2
    p2 = p1 + 0.5 * rho * (u1**2 - u2**2)
    return u2, p2


def venturi_discharge(dp, rho, d1, d2, cd=1.0):
    a1 = np.pi * d1**2 / 4
    a2 = np.pi * d2**2 / 4

    return cd * a2 * np.sqrt(
        2 * dp / (rho * (1 - (a2 / a1)**2))
    )


u2, p2 = contraction_pressure(
    200000, 1000, 2, 0.2, 0.1
)

print(f"Outlet velocity: {u2:.2f} m/s")
print(f"Outlet pressure: {p2 / 1000:.2f} kPa")
</code></pre>

<h2>6.16 Practice questions</h2>

<h3>Question 1</h3>

<p>Calculate the ideal outlet velocity from a reservoir with a water depth of 5 m above the outlet.</p>

<details>
<summary>Reveal solution</summary>

\[
u=\sqrt{2(9.81)(5)}
\]

\[
\boxed{u=9.90\ \mathrm{m/s}}
\]

</details>

<h3>Question 2</h3>

<p>Water flows through a 100 m long pipe of diameter 0.1 m at 2 m/s. The Darcy friction factor is 0.025. Calculate frictional head loss.</p>

<details>
<summary>Reveal solution</summary>

\[
h_f=0.025\frac{100}{0.1}
\frac{2^2}{2(9.81)}
\]

\[
\boxed{h_f=5.10\ \mathrm{m}}
\]

</details>

<h3>Question 3</h3>

<p>A pump supplies 20 m of head to water flowing at 0.05 m³/s. Calculate hydraulic power.</p>

<details>
<summary>Reveal solution</summary>

\[
P_h=\rho gQh_p
\]

\[
P_h=1000(9.81)(0.05)(20)
\]

\[
\boxed{P_h=9.81\ \mathrm{kW}}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Mixing pressure units of Pa and kPa.</li>
<li>Using diameter ratios instead of squared diameter ratios.</li>
<li>Ignoring elevation differences.</li>
<li>Applying lossless Bernoulli to strongly dissipative flow.</li>
<li>Confusing Darcy and Fanning friction factors.</li>
<li>Using gauge pressure in cavitation calculations.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\frac{p}{\rho g}+\frac{u^2}{2g}+z=H
\]

\[
h_f=f_D\frac{L}{D}\frac{u^2}{2g}
\]

\[
u=\sqrt{2gh}
\]

\[
P_h=\rho gQh_p
\]

<p>Bernoulli's equation describes the conversion of mechanical energy between pressure, velocity and elevation under specified assumptions.</p>
</div>

`);

registerLesson(
"Fluid Mechanics Fundamentals · CIVE70073",
"Navier–Stokes equations",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand Eulerian and Lagrangian descriptions.</li>
<li>Derive the material derivative.</li>
<li>Understand pressure, viscous and body forces.</li>
<li>Derive the incompressible Navier-Stokes equations.</li>
<li>Interpret every term physically and mathematically.</li>
<li>Understand initial and boundary conditions.</li>
<li>Derive Couette and Poiseuille flow solutions.</li>
<li>Understand the relationship with Reynolds number and CFD.</li>
</ul>
</div>

<h2>7.1 Why Navier-Stokes equations are required</h2>

<p>Continuity describes conservation of mass. Bernoulli describes mechanical energy under restricted conditions. The Navier-Stokes equations describe local momentum conservation in Newtonian fluids, including viscous effects.</p>

<p>They form the governing foundation of computational fluid dynamics, atmospheric flows, ocean currents, pipe flow and fluid loading on structures.</p>

<h2>7.2 Eulerian and Lagrangian descriptions</h2>

<h3>Lagrangian description</h3>

<p>Follow an individual fluid particle as it moves through space.</p>

\[
\mathbf{x}=\mathbf{x}(t)
\]

<h3>Eulerian description</h3>

<p>Observe fluid properties at fixed spatial locations.</p>

\[
\mathbf{u}=\mathbf{u}(x,y,z,t)
\]

<p>Most conventional CFD methods employ an Eulerian or related control-volume description.</p>

<h2>7.3 Velocity field</h2>

\[
\mathbf{u}
=
u\mathbf{i}
+
v\mathbf{j}
+
w\mathbf{k}
\]

<p>The velocity components \(u\), \(v\) and \(w\) describe motion in the x, y and z directions respectively.</p>

<h2>7.4 Material derivative</h2>

<p>A fluid particle can experience a change in velocity because the flow changes with time or because the particle moves into a region with a different velocity.</p>

<div class="derivation">

<h3>Step 1: Consider a scalar field</h3>

\[
\phi=\phi(x,y,z,t)
\]

<h3>Step 2: Apply the multivariable chain rule</h3>

\[
\frac{D\phi}{Dt}
=
\frac{\partial\phi}{\partial t}
+
\frac{\partial\phi}{\partial x}\frac{dx}{dt}
+
\frac{\partial\phi}{\partial y}\frac{dy}{dt}
+
\frac{\partial\phi}{\partial z}\frac{dz}{dt}
\]

<h3>Step 3: Substitute particle velocity</h3>

\[
\frac{dx}{dt}=u,
\quad
\frac{dy}{dt}=v,
\quad
\frac{dz}{dt}=w
\]

\[
\frac{D\phi}{Dt}
=
\frac{\partial\phi}{\partial t}
+
u\frac{\partial\phi}{\partial x}
+
v\frac{\partial\phi}{\partial y}
+
w\frac{\partial\phi}{\partial z}
\]

<h3>Step 4: Express using vector notation</h3>

\[
\boxed{
\frac{D\phi}{Dt}
=
\frac{\partial\phi}{\partial t}
+
\mathbf{u}\cdot\nabla\phi
}
\]

<h3>Step 5: Apply to the velocity field</h3>

\[
\boxed{
\frac{D\mathbf{u}}{Dt}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
}
\]

</div>

<h3>Local acceleration</h3>

\[
\frac{\partial\mathbf{u}}{\partial t}
\]

<p>Velocity changes with time at a fixed location.</p>

<h3>Convective acceleration</h3>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

<p>Velocity changes because a particle moves through a spatially varying velocity field.</p>

<div class="worked-example">

<h3>Example: Steady accelerating flow</h3>

<p>Consider a one-dimensional velocity field:</p>

\[
u(x)=3x
\]

<p>Here the coefficient 3 has units of inverse seconds.</p>

\[
\frac{\partial u}{\partial t}=0
\]

\[
\frac{\partial u}{\partial x}=3
\]

\[
a_x=u\frac{\partial u}{\partial x}
\]

\[
a_x=(3x)(3)=9x
\]

<p>At \(x=2\) m:</p>

\[
\boxed{a_x=18\ \mathrm{m/s^2}}
\]

<p>The flow is steady, but a moving particle accelerates. This is a kinematic example, not a complete incompressible constant-area pipe-flow solution.</p>

</div>

<h2>7.5 Conservation of mass</h2>

<p>The general differential continuity equation is:</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})
=
0
}
\]

<p>For constant density:</p>

\[
\boxed{
\nabla\cdot\mathbf{u}=0
}
\]

<p>In Cartesian coordinates:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
=
0
\]

<h2>7.6 Forces acting on a fluid element</h2>

<svg viewBox="0 0 700 320" width="100%"
role="img" aria-label="Pressure, viscous and gravity forces on a fluid element">

<defs>
<marker id="nsArrow" markerWidth="8" markerHeight="8"
refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="context-stroke"/>
</marker>
</defs>

<rect x="260" y="80" width="180" height="150"
fill="#0891b2" fill-opacity=".12"
stroke="#0891b2" stroke-width="2"/>

<g stroke="#2563eb" stroke-width="3"
marker-end="url(#nsArrow)">
<path d="M100 150 H250"/>
<path d="M600 150 H450"/>
</g>

<g stroke="#059669" stroke-width="3"
marker-end="url(#nsArrow)">
<path d="M270 65 H430"/>
<path d="M430 245 H270"/>
</g>

<path d="M350 155 V295" stroke="#dc2626"
stroke-width="3" marker-end="url(#nsArrow)"/>

<g fill="currentColor" font-size="14"
text-anchor="middle">
<text x="165" y="130">Pressure force</text>
<text x="535" y="130">Pressure force</text>
<text x="350" y="45">Viscous shear</text>
<text x="350" y="175">Fluid element</text>
<text x="415" y="290">Gravity</text>
</g>

</svg>

<h3>Pressure force per unit volume</h3>

\[
-\nabla p
\]

<h3>Viscous force per unit volume</h3>

\[
\nabla\cdot\boldsymbol{\tau}
\]

<h3>Gravitational force per unit volume</h3>

\[
\rho\mathbf{g}
\]

<h2>7.7 Stress tensor</h2>

<p>The Cauchy stress tensor describes surface forces acting within a continuum.</p>

\[
\boldsymbol{\sigma}
=
-p\mathbf{I}
+
\boldsymbol{\tau}
\]

<p>Here \(\mathbf{I}\) is the identity tensor and \(\boldsymbol{\tau}\) is the viscous stress tensor.</p>

<p>For an incompressible Newtonian fluid:</p>

\[
\boldsymbol{\tau}
=
\mu
\left[
\nabla\mathbf{u}
+
(\nabla\mathbf{u})^T
\right]
\]

<p>The dynamic viscosity \(\mu\) relates deformation rate to viscous stress.</p>

<h2>7.8 Derivation of Navier-Stokes equations</h2>

<div class="derivation">

<h3>Step 1: Apply Newton's second law locally</h3>

\[
\rho\frac{D\mathbf{u}}{Dt}
=
\nabla\cdot\boldsymbol{\sigma}
+
\rho\mathbf{g}
\]

<h3>Step 2: Decompose the stress tensor</h3>

\[
\rho\frac{D\mathbf{u}}{Dt}
=
-\nabla p
+
\nabla\cdot\boldsymbol{\tau}
+
\rho\mathbf{g}
\]

<h3>Step 3: Introduce Newtonian viscous stress</h3>

\[
\nabla\cdot\boldsymbol{\tau}
=
\mu\nabla^2\mathbf{u}
+
\mu\nabla(\nabla\cdot\mathbf{u})
\]

<p>This step assumes spatially constant dynamic viscosity.</p>

<h3>Step 4: Apply incompressibility</h3>

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\nabla\cdot\boldsymbol{\tau}
=
\mu\nabla^2\mathbf{u}
\]

<h3>Step 5: Expand the material derivative</h3>

\[
\boxed{
\rho
\left[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\right]
=
-\nabla p
+
\mu\nabla^2\mathbf{u}
+
\rho\mathbf{g}
}
\]

<h3>Step 6: Divide by density</h3>

\[
\boxed{
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
-\frac{1}{\rho}\nabla p
+
\nu\nabla^2\mathbf{u}
+
\mathbf{g}
}
\]

\[
\nu=\frac{\mu}{\rho}
\]

</div>

<h2>7.9 Physical interpretation</h2>

<table>
<tr><th>Term</th><th>Physical interpretation</th></tr>
<tr>
<td>\(\partial\mathbf{u}/\partial t\)</td>
<td>Local acceleration</td>
</tr>
<tr>
<td>\((\mathbf{u}\cdot\nabla)\mathbf{u}\)</td>
<td>Convective acceleration and nonlinear momentum transport</td>
</tr>
<tr>
<td>\(-\nabla p/\rho\)</td>
<td>Acceleration due to pressure gradients</td>
</tr>
<tr>
<td>\(\nu\nabla^2\mathbf{u}\)</td>
<td>Viscous diffusion of momentum</td>
</tr>
<tr>
<td>\(\mathbf{g}\)</td>
<td>Gravitational acceleration</td>
</tr>
</table>

<h2>7.10 Cartesian component equations</h2>

<h3>X-momentum</h3>

\[
\begin{aligned}
\frac{\partial u}{\partial t}
+u\frac{\partial u}{\partial x}
+v\frac{\partial u}{\partial y}
+w\frac{\partial u}{\partial z}
={}&-\frac{1}{\rho}\frac{\partial p}{\partial x}\\
&+\nu\left(
\frac{\partial^2u}{\partial x^2}
+\frac{\partial^2u}{\partial y^2}
+\frac{\partial^2u}{\partial z^2}
\right)+g_x
\end{aligned}
\]

<h3>Y-momentum</h3>

\[
\begin{aligned}
\frac{\partial v}{\partial t}
+u\frac{\partial v}{\partial x}
+v\frac{\partial v}{\partial y}
+w\frac{\partial v}{\partial z}
={}&-\frac{1}{\rho}\frac{\partial p}{\partial y}\\
&+\nu\left(
\frac{\partial^2v}{\partial x^2}
+\frac{\partial^2v}{\partial y^2}
+\frac{\partial^2v}{\partial z^2}
\right)+g_y
\end{aligned}
\]

<h3>Z-momentum</h3>

\[
\begin{aligned}
\frac{\partial w}{\partial t}
+u\frac{\partial w}{\partial x}
+v\frac{\partial w}{\partial y}
+w\frac{\partial w}{\partial z}
={}&-\frac{1}{\rho}\frac{\partial p}{\partial z}\\
&+\nu\left(
\frac{\partial^2w}{\partial x^2}
+\frac{\partial^2w}{\partial y^2}
+\frac{\partial^2w}{\partial z^2}
\right)+g_z
\end{aligned}
\]

<h3>Continuity</h3>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
=0
\]

<p>For constant-density incompressible flow, these four equations govern the four unknown fields \(u,v,w,p\), subject to appropriate initial and boundary conditions.</p>

<h2>7.11 Boundary and initial conditions</h2>

<table>
<tr><th>Condition</th><th>Mathematical representation</th></tr>
<tr><td>Stationary no-slip wall</td><td>\(\mathbf{u}=0\)</td></tr>
<tr><td>Moving no-slip wall</td><td>\(\mathbf{u}=\mathbf{U}_{wall}\)</td></tr>
<tr><td>Impermeable stationary wall</td><td>\(\mathbf{u}\cdot\mathbf{n}=0\)</td></tr>
<tr><td>Prescribed velocity inlet</td><td>\(\mathbf{u}=\mathbf{u}_{in}\)</td></tr>
<tr><td>Prescribed pressure boundary</td><td>\(p=p_b\)</td></tr>
<tr><td>Initial velocity field</td><td>\(\mathbf{u}(\mathbf{x},0)=\mathbf{u}_0\)</td></tr>
</table>

<p>Boundary conditions must be selected consistently. Prescribing all velocity and pressure components independently on every boundary can overconstrain the problem.</p>

<h2>7.12 Analytical solution: Plane Couette flow</h2>

<p>Consider fluid between two infinite parallel plates separated by distance \(h\). The bottom plate is stationary and the upper plate moves at velocity \(U\).</p>

<svg viewBox="0 0 700 280" width="100%"
role="img" aria-label="Linear Couette velocity profile">

<defs>
<marker id="couetteArrow" markerWidth="7" markerHeight="7"
refX="6" refY="3" orient="auto">
<path d="M0 0 L7 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<rect x="100" y="45" width="500" height="175"
fill="#0891b2" fill-opacity=".08"/>

<g stroke="#64748b" stroke-width="6">
<path d="M100 45 H600"/>
<path d="M100 220 H600"/>
</g>

<path d="M180 220 L500 45"
stroke="#2563eb" stroke-width="2"
stroke-dasharray="5 4"/>

<g stroke="#0891b2" stroke-width="3"
marker-end="url(#couetteArrow)">
<path d="M180 195 H225"/>
<path d="M180 165 H280"/>
<path d="M180 135 H335"/>
<path d="M180 105 H390"/>
<path d="M180 75 H445"/>
</g>

<g fill="currentColor" font-size="14">
<text x="230" y="28">Moving upper plate: U</text>
<text x="230" y="250">Stationary lower plate</text>
<text x="510" y="135">Linear profile</text>
</g>

</svg>

<div class="derivation">

<h3>Step 1: Assumptions</h3>

<ul>
<li>Steady and incompressible flow.</li>
<li>Newtonian fluid with constant viscosity.</li>
<li>Fully developed unidirectional flow.</li>
<li>No streamwise pressure gradient.</li>
<li>No streamwise body force.</li>
</ul>

\[
u=u(y),
\qquad v=w=0
\]

<h3>Step 2: Simplify x-momentum</h3>

\[
0=\mu\frac{d^2u}{dy^2}
\]

\[
\frac{d^2u}{dy^2}=0
\]

<h3>Step 3: Integrate once</h3>

\[
\frac{du}{dy}=C_1
\]

<h3>Step 4: Integrate again</h3>

\[
u=C_1y+C_2
\]

<h3>Step 5: Apply bottom wall condition</h3>

\[
u(0)=0
\]

\[
C_2=0
\]

<h3>Step 6: Apply upper wall condition</h3>

\[
u(h)=U
\]

\[
C_1=\frac{U}{h}
\]

<h3>Final solution</h3>

\[
\boxed{
u(y)=U\frac{y}{h}
}
\]

<h3>Shear stress</h3>

\[
\tau=\mu\frac{du}{dy}
\]

\[
\boxed{
\tau=\frac{\mu U}{h}
}
\]

</div>

<h2>7.13 Analytical solution: Plane Poiseuille flow</h2>

<p>Consider steady pressure-driven flow between two stationary parallel plates at \(y=0\) and \(y=h\).</p>

<div class="derivation">

<h3>Step 1: Simplify the momentum equation</h3>

\[
0=-\frac{dp}{dx}
+
\mu\frac{d^2u}{dy^2}
\]

<h3>Step 2: Rearrange</h3>

\[
\frac{d^2u}{dy^2}
=
\frac{1}{\mu}\frac{dp}{dx}
\]

<h3>Step 3: Integrate twice</h3>

\[
u(y)=
\frac{1}{2\mu}\frac{dp}{dx}y^2
+C_1y+C_2
\]

<h3>Step 4: Apply no-slip conditions</h3>

\[
u(0)=0,\qquad u(h)=0
\]

\[
C_2=0
\]

\[
C_1=-\frac{h}{2\mu}\frac{dp}{dx}
\]

<h3>Final velocity profile</h3>

\[
\boxed{
u(y)=
-\frac{1}{2\mu}\frac{dp}{dx}y(h-y)
}
\]

<h3>Maximum velocity</h3>

<p>Differentiate the profile and set its derivative equal to zero.</p>

\[
\frac{du}{dy}
=
-\frac{1}{2\mu}\frac{dp}{dx}(h-2y)
\]

\[
y=\frac{h}{2}
\]

\[
\boxed{
u_{\max}
=
-\frac{h^2}{8\mu}\frac{dp}{dx}
}
\]

<h3>Mean velocity</h3>

\[
\bar u=\frac{1}{h}\int_0^hu(y)\,dy
\]

\[
\boxed{
\bar u=
-\frac{h^2}{12\mu}\frac{dp}{dx}
}
\]

\[
\boxed{
u_{\max}=\frac32\bar u
}
\]

</div>

<h2>7.14 Hagen-Poiseuille pipe flow</h2>

<p>For steady, fully developed, axisymmetric laminar flow through a circular pipe of radius \(R\):</p>

\[
0=-\frac{dp}{dx}
+
\mu\frac{1}{r}\frac{d}{dr}
\left(r\frac{du}{dr}\right)
\]

<p>Integrating and applying finite velocity at the centre and no-slip at the wall gives:</p>

\[
\boxed{
u(r)=
-\frac{1}{4\mu}\frac{dp}{dx}(R^2-r^2)
}
\]

<p>For a pressure drop \(\Delta p\) over length \(L\):</p>

\[
\boxed{
Q=\frac{\pi R^4\Delta p}{8\mu L}
}
\]

\[
\boxed{
\bar u=\frac{R^2\Delta p}{8\mu L}
}
\]

\[
u_{\max}=2\bar u
\]

<p>The fourth-power dependence on radius makes laminar pipe discharge highly sensitive to pipe diameter.</p>

<h2>7.15 Interactive velocity profile laboratory</h2>

<div class="engineering-application">

<p>Compare the velocity distributions produced by moving-wall flow and pressure-driven flow.</p>

<label>Flow type

<select onchange="
var type=this.value;
var points=[];
for(var i=0;i<=100;i++){
var y=i/100;
var u=type==='couette'?y:4*y*(1-y);
points.push((80+350*u)+','+(260-220*y));
}
document.getElementById('ns-profile').setAttribute('points',points.join(' '));
document.getElementById('ns-profile-label').textContent=type==='couette'?'Linear Couette profile':'Parabolic Poiseuille profile';
">

<option value="couette">Couette flow</option>
<option value="poiseuille">Poiseuille flow</option>

</select>
</label>

<svg viewBox="0 0 520 320" width="100%"
role="img" aria-label="Interactive normalized velocity profile">

<g stroke="#94a3b8" stroke-width="1"
stroke-dasharray="4 4">
<path d="M80 150 H430"/>
<path d="M255 40 V260"/>
</g>

<g stroke="#64748b" stroke-width="2">
<path d="M80 40 V260 H450"/>
<path d="M80 40 H450"/>
</g>

<polyline id="ns-profile"
points="80,260 430,40"
fill="none" stroke="#0891b2" stroke-width="4"/>

<g fill="currentColor" font-size="13">
<text x="45" y="45">1.0</text>
<text x="45" y="155">0.5</text>
<text x="45" y="265">0.0</text>
<text x="75" y="280">0</text>
<text x="250" y="280">0.5</text>
<text x="425" y="280">1</text>
<text x="180" y="305">Normalised velocity</text>
<text x="15" y="25">y/h</text>
</g>

</svg>

<p id="ns-profile-label">Linear Couette profile</p>

<p>Each profile is normalised by its own maximum velocity.</p>

</div>

<h2>7.16 Non-dimensional Navier-Stokes equations</h2>

<p>Choose characteristic velocity \(U\) and length \(L\).</p>

\[
\mathbf{x}^*=\frac{\mathbf{x}}{L}
\]

\[
\mathbf{u}^*=\frac{\mathbf{u}}{U}
\]

\[
t^*=\frac{tU}{L}
\]

\[
p^*=\frac{p}{\rho U^2}
\]

<p>Substitute these scales into the momentum equation and divide by the characteristic inertial acceleration \(U^2/L\).</p>

\[
\boxed{
\frac{\partial\mathbf{u}^*}{\partial t^*}
+
(\mathbf{u}^*\cdot\nabla^*)\mathbf{u}^*
=
-\nabla^*p^*
+
\frac{1}{Re}\nabla^{*2}\mathbf{u}^*
+
\frac{1}{Fr^2}\hat{\mathbf{g}}
}
\]

<p>Here \(\hat{\mathbf{g}}\) is a unit vector in the direction of gravity.</p>

\[
Re=\frac{UL}{\nu}
\]

\[
Fr=\frac{U}{\sqrt{gL}}
\]

<p>Reynolds number compares inertial and viscous effects. Froude number compares inertial and gravitational effects.</p>

<h2>7.17 Important limiting equations</h2>

<h3>Euler equations</h3>

<p>When viscous effects are neglected:</p>

\[
\frac{D\mathbf{u}}{Dt}
=
-\frac{1}{\rho}\nabla p+\mathbf{g}
\]

<p>These equations provide a starting point for potential flow and linear wave theory.</p>

<h3>Steady Stokes flow</h3>

<p>When inertia is negligible relative to viscous forces:</p>

\[
0=-\nabla p+\mu\nabla^2\mathbf{u}+\rho\mathbf{g}
\]

<p>This approximation is important for creeping flow and small-particle settling.</p>

<h3>Hydrostatic equilibrium</h3>

<p>When the fluid is stationary:</p>

\[
\mathbf{u}=0
\]

\[
\nabla p=\rho\mathbf{g}
\]

<p>For a vertically upward z-axis:</p>

\[
\boxed{\frac{dp}{dz}=-\rho g}
\]

<h2>7.18 Worked example: Couette shear stress</h2>

<div class="worked-example">

<p>Oil of dynamic viscosity 0.1 Pa s is contained between two parallel plates separated by 5 mm. The upper plate moves at 2 m/s.</p>

\[
\mu=0.1\ \mathrm{Pa\,s}
\]

\[
h=0.005\ \mathrm{m}
\]

\[
U=2\ \mathrm{m/s}
\]

<h3>Velocity gradient</h3>

\[
\frac{du}{dy}=\frac{2}{0.005}
=400\ \mathrm{s^{-1}}
\]

<h3>Shear stress</h3>

\[
\tau=0.1(400)
\]

\[
\boxed{\tau=40\ \mathrm{Pa}}
\]

<h3>Velocity at 2 mm above the stationary plate</h3>

\[
u=2\frac{0.002}{0.005}
\]

\[
\boxed{u=0.8\ \mathrm{m/s}}
\]

</div>

<h2>7.19 Python visualisation</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

h = 0.01
U = 1.0
mu = 0.1
dpdx = -1000.0

y = np.linspace(0, h, 200)

u_couette = U * y / h

u_poiseuille = (
    -dpdx / (2 * mu)
    * y * (h - y)
)

plt.figure(figsize=(8, 6))

plt.plot(
    u_couette / u_couette.max(),
    y / h,
    label="Couette flow"
)

plt.plot(
    u_poiseuille / u_poiseuille.max(),
    y / h,
    label="Poiseuille flow"
)

plt.xlabel("Normalised velocity")
plt.ylabel("Normalised vertical position")
plt.title("Analytical Navier-Stokes solutions")
plt.grid(alpha=0.3)
plt.legend()
plt.tight_layout()
plt.show()
</code></pre>

<h2>7.20 Relationship with CFD</h2>

<p>Most practical geometries do not permit simple analytical Navier-Stokes solutions. CFD approximates the governing equations numerically.</p>

<ol>
<li>Define the physical domain.</li>
<li>Generate a computational mesh.</li>
<li>Specify fluid properties.</li>
<li>Specify initial and boundary conditions.</li>
<li>Discretise conservation equations.</li>
<li>Solve the resulting algebraic equations.</li>
<li>Check convergence and conservation.</li>
<li>Validate results against analytical or experimental data.</li>
</ol>

<p>Analytical Couette and Poiseuille solutions are particularly useful for verifying CFD implementations.</p>

<h2>7.21 Connections to other modules</h2>

<table>
<tr><th>Module</th><th>Connection</th></tr>
<tr>
<td>Wave Mechanics</td>
<td>Inviscid momentum equations and velocity potential</td>
</tr>
<tr>
<td>Buoyancy-Driven Flows</td>
<td>Density variations and buoyancy forces</td>
</tr>
<tr>
<td>Hydrodynamic Loading</td>
<td>Pressure and viscous stresses acting on structures</td>
</tr>
<tr>
<td>Sediment Transport</td>
<td>Viscous drag, particle settling and turbulent transport</td>
</tr>
<tr>
<td>CFD</td>
<td>Numerical solution of governing conservation equations</td>
</tr>
</table>

<h2>7.22 Practice questions</h2>

<h3>Question 1</h3>

<p>Explain why the convective acceleration term is nonlinear.</p>

<details>
<summary>Reveal solution</summary>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

<p>The velocity field multiplies its own spatial derivatives. Consequently, the term is nonlinear in the unknown velocity field, and linear superposition generally does not apply.</p>

</details>

<h3>Question 2</h3>

<p>A fluid with viscosity 0.2 Pa s lies between plates separated by 0.01 m. The upper plate moves at 3 m/s. Determine shear stress.</p>

<details>
<summary>Reveal solution</summary>

\[
\tau=\frac{\mu U}{h}
\]

\[
\tau=\frac{0.2(3)}{0.01}
\]

\[
\boxed{\tau=60\ \mathrm{Pa}}
\]

</details>

<h3>Question 3</h3>

<p>For plane Poiseuille flow, the plate separation is 0.02 m, viscosity is 0.1 Pa s and the pressure gradient is -600 Pa/m. Determine maximum and mean velocity.</p>

<details>
<summary>Reveal solution</summary>

\[
u_{\max}=
\frac{600(0.02)^2}{8(0.1)}
\]

\[
\boxed{u_{\max}=0.30\ \mathrm{m/s}}
\]

\[
\bar u=\frac23u_{\max}
\]

\[
\boxed{\bar u=0.20\ \mathrm{m/s}}
\]

</details>

<h3>Question 4</h3>

<p>Show that the velocity field below satisfies incompressible continuity.</p>

\[
u=ax,\qquad v=-ay,\qquad w=0
\]

<details>
<summary>Reveal solution</summary>

\[
\nabla\cdot\mathbf{u}
=
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
\]

\[
=a-a+0=0
\]

<p>Therefore the velocity field satisfies incompressible continuity.</p>

</details>

<div class="exam-tip">
<h3>Examination strategy</h3>
<ol>
<li>Write the complete governing equation.</li>
<li>State the physical assumptions explicitly.</li>
<li>Identify which terms vanish and why.</li>
<li>Reduce the governing PDE to the appropriate equation.</li>
<li>Integrate carefully.</li>
<li>Apply boundary conditions to determine constants.</li>
<li>Check dimensions and physical behaviour.</li>
</ol>
</div>

<div class="chapter-summary">

<h3>Essential equations</h3>

\[
\boxed{
\nabla\cdot\mathbf{u}=0
}
\]

\[
\boxed{
\frac{D}{Dt}
=
\frac{\partial}{\partial t}
+
\mathbf{u}\cdot\nabla
}
\]

\[
\boxed{
\frac{D\mathbf{u}}{Dt}
=
-\frac{\nabla p}{\rho}
+
\nu\nabla^2\mathbf{u}
+
\mathbf{g}
}
\]

\[
\boxed{
u_{\mathrm{Couette}}=U\frac{y}{h}
}
\]

\[
\boxed{
u_{\mathrm{Poiseuille}}
=
-\frac{1}{2\mu}\frac{dp}{dx}y(h-y)
}
\]

</div>

`);
