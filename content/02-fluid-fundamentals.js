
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
