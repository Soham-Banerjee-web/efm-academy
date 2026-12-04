registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Load regimes",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical origin of hydrodynamic forces.</li>
<li>Distinguish drag, inertia and diffraction regimes.</li>
<li>Calculate Reynolds and Keulegan-Carpenter numbers.</li>
<li>Understand the oscillatory frequency parameter.</li>
<li>Select an appropriate hydrodynamic loading model.</li>
<li>Apply linear wave kinematics to offshore structures.</li>
</ul>
</div>

<h2>1.1 Introduction to hydrodynamic loading</h2>

<p>Hydrodynamic loading describes the forces and moments
exerted by moving water on structures.</p>

<p>Unlike a static hydrostatic load, hydrodynamic loading
depends on fluid motion, acceleration, viscosity,
structural geometry and sometimes structural motion.</p>

<p>Understanding these forces is essential for designing:</p>

<ul>
<li>Offshore wind turbine monopiles.</li>
<li>Fixed jacket platforms.</li>
<li>Floating offshore platforms.</li>
<li>Submarine pipelines.</li>
<li>Marine risers and mooring systems.</li>
<li>Autonomous underwater vehicles.</li>
<li>Coastal defence structures.</li>
<li>Bridge piers.</li>
</ul>

<h2>1.2 Physical origin of fluid forces</h2>

<p>The fluid exerts both normal pressure and tangential
viscous stresses on the surface of a structure.</p>

<p>The fluid stress tensor for an incompressible Newtonian
fluid is:</p>

\[
\boldsymbol{\sigma}
=-p\mathbf I
+\mu\left[
\nabla\mathbf u+(\nabla\mathbf u)^T
\right].
\]

<p>The total force on a body is obtained by integrating
the fluid traction over its wetted surface:</p>

\[
\boxed{
\mathbf F=
\int_S\boldsymbol{\sigma}\cdot\mathbf n\,dS
}
\]

<p>Here the normal vector points outward from the body
into the surrounding fluid.</p>

<p>Expanding the stress tensor:</p>

\[
\mathbf F=
-\int_Sp\mathbf n\,dS
+
\int_S\boldsymbol{\tau}\cdot\mathbf n\,dS.
\]

<p>The first term represents pressure forces.
The second represents viscous forces.</p>

<h2>1.3 Force components</h2>

<svg viewBox="0 0 720 340" width="100%">
<defs>
<marker id="hlArrow1" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="currentColor"/>
</marker>
</defs>

<g stroke="#3b82f6" stroke-width="2"
fill="none" marker-end="url(#hlArrow1)">
<path d="M30 65 H270"/>
<path d="M30 110 H260 Q300 110 320 65 H680"/>
<path d="M30 170 H250"/>
<path d="M30 230 H260 Q300 230 320 275 H680"/>
<path d="M30 275 H270"/>
</g>

<circle cx="350" cy="170" r="75"
fill="#94a3b8" stroke="#475569" stroke-width="3"/>

<g stroke="#dc2626" stroke-width="4"
marker-end="url(#hlArrow1)">
<line x1="350" y1="170" x2="540" y2="170"/>
<line x1="350" y1="170" x2="350" y2="30"/>
</g>

<g fill="currentColor" font-size="16">
<text x="40" y="40">Incident flow U</text>
<text x="490" y="150">Drag</text>
<text x="365" y="35">Lift</text>
<text x="320" y="180">Body</text>
<text x="300" y="320">Cylinder cross-section</text>
</g>
</svg>

<p>Drag acts parallel to the incident flow direction.</p>

<p>Lift acts perpendicular to the incident flow direction.</p>

<p>In oscillatory flows, inertia forces arise because the
surrounding fluid must accelerate.</p>

<p>The resulting moment about a reference point O is:</p>

\[
\boxed{
\mathbf M_O=
\int_S\mathbf r\times
(\boldsymbol{\sigma}\cdot\mathbf n)\,dS
}
\]

<h2>1.4 Important physical parameters</h2>

<table>
<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th></tr>
<tr><td>Fluid density</td><td>\(\rho\)</td><td>kg/m³</td></tr>
<tr><td>Dynamic viscosity</td><td>\(\mu\)</td><td>Pa s</td></tr>
<tr><td>Kinematic viscosity</td><td>\(\nu\)</td><td>m²/s</td></tr>
<tr><td>Characteristic diameter</td><td>\(D\)</td><td>m</td></tr>
<tr><td>Velocity amplitude</td><td>\(U_m\)</td><td>m/s</td></tr>
<tr><td>Wave period</td><td>\(T\)</td><td>s</td></tr>
<tr><td>Wavelength</td><td>\(\lambda\)</td><td>m</td></tr>
<tr><td>Wave number</td><td>\(k\)</td><td>1/m</td></tr>
<tr><td>Angular frequency</td><td>\(\omega\)</td><td>rad/s</td></tr>
</table>

<h2>1.5 Reynolds number</h2>

\[
\boxed{Re=\frac{UD}{\nu}}
\]

<p>The Reynolds number compares inertial and viscous
effects in a fluid flow.</p>

<div class="derivation">

<p>The convective acceleration scale is:</p>

\[
\mathbf u\cdot\nabla\mathbf u
\sim\frac{U^2}{D}.
\]

<p>The viscous diffusion scale is:</p>

\[
\nu\nabla^2\mathbf u
\sim\frac{\nu U}{D^2}.
\]

<p>The ratio is:</p>

\[
Re=
\frac{U^2/D}{\nu U/D^2}
=\frac{UD}{\nu}.
\]

</div>

<p>Reynolds number influences boundary-layer behaviour,
flow separation, wake development and drag coefficients.</p>

<h2>1.6 Keulegan-Carpenter number</h2>

<p>The Reynolds number alone cannot fully describe
oscillatory flow around a structure.</p>

<p>Consider sinusoidal fluid velocity:</p>

\[
u(t)=U_m\sin(\omega t).
\]

<p>The associated particle displacement is:</p>

\[
\xi(t)=-\frac{U_m}{\omega}\cos(\omega t).
\]

<p>The displacement amplitude is:</p>

\[
A=\frac{U_m}{\omega}.
\]

<p>Using:</p>

\[
\omega=\frac{2\pi}{T},
\]

<p>we obtain:</p>

\[
A=\frac{U_mT}{2\pi}.
\]

<p>The Keulegan-Carpenter number is defined as:</p>

\[
\boxed{KC=\frac{U_mT}{D}}
\]

<p>Therefore:</p>

\[
\boxed{KC=\frac{2\pi A}{D}}
\]

<p>KC measures oscillatory particle excursion relative
to structural diameter, with the factor \(2\pi\)
arising from the conventional definition.</p>

<h3>Small KC</h3>

<p>The fluid particles move through relatively short
distances compared with the body diameter.
Acceleration-related forces can dominate.</p>

<h3>Large KC</h3>

<p>Particles travel relatively long distances during
each oscillation. Flow separation and drag become
increasingly important.</p>

<h2>1.7 Oscillatory frequency parameter</h2>

<p>Define the oscillatory frequency parameter:</p>

\[
\boxed{\beta=\frac{D^2}{\nu T}}
\]

<p>For Reynolds number based on velocity amplitude:</p>

\[
Re=\frac{U_mD}{\nu}.
\]

<p>Dividing by KC:</p>

\[
\frac{Re}{KC}
=
\frac{U_mD/\nu}{U_mT/D}.
\]

\[
\boxed{\beta=\frac{Re}{KC}}
\]

<p>The parameter compares the viscous diffusion time
across the diameter with the oscillation period.</p>

<p>For the Stokes oscillatory boundary-layer thickness:</p>

\[
\delta=\sqrt{\frac{2\nu}{\omega}}
=\sqrt{\frac{\nu T}{\pi}}.
\]

<p>Consequently:</p>

\[
\boxed{
\frac{\delta}{D}=\frac{1}{\sqrt{\pi\beta}}
}
\]

<h2>1.8 Relative structural diameter</h2>

<p>Another essential parameter is the ratio of structural
diameter to incident wavelength:</p>

\[
\boxed{\frac{D}{\lambda}}
\]

<p>Since:</p>

\[
k=\frac{2\pi}{\lambda},
\]

\[
kD=2\pi\frac{D}{\lambda}.
\]

<p>When the structure is sufficiently small relative to
the wavelength, the incident wave field may be used
as an approximation to the local excitation kinematics.</p>

<p>When structural dimensions become comparable with
wavelength, the body significantly modifies the wave
field through scattering and diffraction.</p>

<h2>1.9 Hydrodynamic loading regimes</h2>

<table>
<tr><th>Regime</th><th>Physical behaviour</th>
<th>Typical modelling approach</th></tr>
<tr><td>Drag dominated</td><td>Separation and wake forces</td>
<td>Quadratic drag model</td></tr>
<tr><td>Inertia dominated</td><td>Fluid acceleration</td>
<td>Inertia or potential-flow model</td></tr>
<tr><td>Mixed drag-inertia</td><td>Both mechanisms significant</td>
<td>Morison equation</td></tr>
<tr><td>Diffraction</td><td>Structure modifies incident waves</td>
<td>Wave diffraction analysis</td></tr>
</table>

<p>The commonly used screening criterion
\(D/\lambda\approx0.2\) helps identify when diffraction
effects may become important.</p>

<p>It is an engineering guideline, not a universal
boundary between valid and invalid models.</p>

<h2>1.10 Comparing drag and inertia</h2>

<p>For a fixed circular cylinder, the characteristic
drag force per unit length is:</p>

\[
f_D=\frac12\rho C_DDU_m^2.
\]

<p>The characteristic inertia force per unit length is:</p>

\[
f_I=\rho C_M\frac{\pi D^2}{4}\omega U_m.
\]

<p>Divide the two force amplitudes:</p>

\[
\frac{f_D}{f_I}
=
\frac{\rho C_DDU_m^2/2}
{\rho C_M\pi D^2\omega U_m/4}.
\]

<p>Cancel common factors:</p>

\[
\frac{f_D}{f_I}
=
\frac{2C_DU_m}{\pi C_MD\omega}.
\]

<p>Substitute \(\omega=2\pi/T\):</p>

\[
\boxed{
\frac{f_D}{f_I}
=
\frac{C_D}{\pi^2C_M}KC
}
\]

<p>For equal characteristic force amplitudes:</p>

\[
\boxed{
KC_{\mathrm{equal}}
=\pi^2\frac{C_M}{C_D}
}
\]

<p>If \(C_D=1\) and \(C_M=2\):</p>

\[
KC_{\mathrm{equal}}\approx19.74.
\]

<p>This compares separate maximum force amplitudes.
Drag and inertia generally reach their maxima at
different wave phases.</p>

<h2>1.11 Interactive load-regime calculator</h2>

<div class="worked-example">

<label>Diameter D (m)</label>
<input id="hlD" type="number" value="4" step="0.5">

<label>Velocity amplitude U (m/s)</label>
<input id="hlU" type="number" value="2" step="0.1">

<label>Wave period T (s)</label>
<input id="hlT" type="number" value="10" step="1">

<label>Wavelength (m)</label>
<input id="hlLambda" type="number" value="150" step="10">

<label>Kinematic viscosity (m²/s)</label>
<input id="hlNu" type="number" value="0.000001"
step="0.0000001">

<label>Drag coefficient</label>
<input id="hlCD" type="number" value="1" step="0.1">

<label>Inertia coefficient</label>
<input id="hlCM" type="number" value="2" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const D=get('hlD');
const U=get('hlU');
const T=get('hlT');
const L=get('hlLambda');
const nu=get('hlNu');
const CD=get('hlCD');
const CM=get('hlCM');
const out=document.getElementById('hlResult');

if([D,U,T,L,nu,CM].some(x=>!(x&gt;0)) || !(CD&gt;=0)){
out.textContent='Enter valid positive parameters.';
return;
}

const Re=U*D/nu;
const KC=U*T/D;
const beta=D*D/(nu*T);
const ratio=CD*KC/(Math.PI**2*CM);

let regime='Mixed drag-inertia';

if(D/L&gt;=0.2){
regime='Investigate diffraction effects';
}else if(ratio&lt;0.1){
regime='Inertia strongly dominant';
}else if(ratio&gt;10){
regime='Drag strongly dominant';
}

out.innerHTML=
'Re = '+Re.toExponential(4)+'&lt;br&gt;'
+'KC = '+KC.toFixed(4)+'&lt;br&gt;'
+'Beta = '+beta.toExponential(4)+'&lt;br&gt;'
+'D/Lambda = '+(D/L).toFixed(4)+'&lt;br&gt;'
+'Drag/inertia amplitude ratio = '+ratio.toFixed(4)+'&lt;br&gt;'
+'Screening result: '+regime;
">Evaluate loading regime</button>

<pre id="hlResult">Results appear here.</pre>

</div>

<p>The calculator uses illustrative force-ratio thresholds
of 0.1 and 10 for strong dominance. These are not
formal design-code regime boundaries.</p>

<h2>1.12 Worked example: offshore jacket column</h2>

<div class="worked-example">

<p>Consider a circular column with:</p>

\[
D=4\ \mathrm m,\quad U_m=2\ \mathrm{m/s}
\]

\[
T=10\ \mathrm s,\quad
\lambda=150\ \mathrm m
\]

\[
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

<h3>Reynolds number</h3>

\[
Re=\frac{2(4)}{10^{-6}}
=\boxed{8\times10^6}.
\]

<h3>Keulegan-Carpenter number</h3>

\[
KC=\frac{2(10)}{4}
=\boxed{5}.
\]

<h3>Frequency parameter</h3>

\[
\beta=\frac{4^2}{10^{-6}(10)}
=\boxed{1.6\times10^6}.
\]

<h3>Relative diameter</h3>

\[
\frac{D}{\lambda}
=\frac4{150}
=\boxed{0.0267}.
\]

<h3>Force amplitude ratio</h3>

<p>Assuming \(C_D=1\) and \(C_M=2\):</p>

\[
\frac{f_D}{f_I}
=\frac5{2\pi^2}
=\boxed{0.253}.
\]

<p>Inertia has the larger characteristic amplitude,
but drag is not negligible. The small relative diameter
supports investigating a Morison-type model.</p>

</div>

<h2>1.13 Connection with linear wave theory</h2>

<p>Using the phase convention established in Wave Mechanics:</p>

\[
\psi=\omega t-kx.
\]

\[
\eta=a\sin\psi.
\]

<p>The horizontal fluid velocity is:</p>

\[
u(z,t)=
a\omega
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\sin\psi.
\]

<p>The velocity amplitude at elevation z is:</p>

\[
U_m(z)=
a\omega
\frac{\cosh[k(z+d)]}{\sinh(kd)}.
\]

<p>Consequently, KC and Reynolds number may vary
along the depth of a vertical structural member:</p>

\[
KC(z)=\frac{U_m(z)T}{D}.
\]

\[
Re(z)=\frac{U_m(z)D}{\nu}.
\]

<p>A single surface-based KC value does not necessarily
represent the loading regime everywhere along a column.</p>

<h2>1.14 Python: depth-dependent load regimes</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import brentq

g = 9.81
D = 4.0
d = 40.0
T = 10.0
H = 4.0
nu = 1e-6

CD = 1.0
CM = 2.0

a = H / 2
omega = 2 * np.pi / T


def dispersion(k):
    return g * k * np.tanh(k * d) - omega**2


upper = omega**2 / g

while dispersion(upper) &lt; 0:
    upper *= 2

k = brentq(dispersion, 0, upper)

z = np.linspace(-d, 0, 300)

U = a * omega * (
    np.cosh(k * (z + d)) / np.sinh(k * d)
)

Re = U * D / nu
KC = U * T / D
ratio = CD * KC / (np.pi**2 * CM)

fig, axes = plt.subplots(1, 3, figsize=(13, 5))

for ax, data, label in zip(
    axes,
    [Re, KC, ratio],
    ["Reynolds number", "KC", "Drag/inertia ratio"]
):
    ax.plot(data, z)
    ax.set_xlabel(label)
    ax.set_ylabel("Elevation (m)")
    ax.grid(alpha=0.3)

plt.tight_layout()
plt.show()
</code></pre>

<h2>1.15 Examination practice</h2>

<details>
<summary>Question 1: Derive the relationship between
Re, KC and beta.</summary>

\[
\frac{Re}{KC}
=
\frac{UD/\nu}{UT/D}
=
\frac{D^2}{\nu T}
=\beta.
\]

</details>

<details>
<summary>Question 2: What happens to KC when diameter doubles?</summary>

<p>For unchanged velocity and period:</p>

\[
KC_2=\frac12KC_1.
\]

<p>However, Reynolds number doubles.</p>

</details>

<details>
<summary>Question 3: Why is Morison loading unsuitable
for some large offshore structures?</summary>

<p>Large structures significantly modify the incident
wave field. Wave scattering and diffraction must then
be considered rather than assuming undisturbed
incident-wave kinematics.</p>

</details>

<div class="chapter-summary">

\[
Re=\frac{UD}{\nu}
\]

\[
KC=\frac{UT}{D}
\]

\[
\beta=\frac{D^2}{\nu T}=\frac{Re}{KC}
\]

\[
\frac{f_D}{f_I}=\frac{C_DKC}{\pi^2C_M}
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Drag",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand pressure drag and skin-friction drag.</li>
<li>Derive the engineering drag-force expression.</li>
<li>Understand flow separation and wake formation.</li>
<li>Calculate steady and oscillatory drag.</li>
<li>Determine drag on inclined structural members.</li>
<li>Integrate distributed drag over offshore structures.</li>
<li>Understand drag coefficient selection.</li>
</ul>
</div>

<h2>2.1 What is drag?</h2>

<p>Drag is the component of fluid force acting parallel
to the relative incident-flow direction.</p>

<p>For a stationary structure in a current, the drag force
acts in the direction of the current.</p>

<p>For a structure moving through otherwise stationary
water, drag opposes the structural motion.</p>

<h2>2.2 Pressure drag and skin-friction drag</h2>

<p>The total drag is obtained by projecting the integrated
surface traction onto the flow direction.</p>

\[
F_D=F_{D,p}+F_{D,\tau}.
\]

<p>Pressure drag:</p>

\[
F_{D,p}=-\int_Sp n_x\,dS.
\]

<p>Skin-friction drag:</p>

\[
F_{D,\tau}=
\int_S(\boldsymbol{\tau}\cdot\mathbf n)_x\,dS.
\]

<p>For bluff bodies such as offshore cylinders,
pressure drag associated with flow separation is often
the dominant contribution at engineering Reynolds numbers.</p>

<svg viewBox="0 0 720 320" width="100%">
<defs>
<marker id="dragArrow" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<path d="M335 90 Q480 80 680 140
L680 210 Q480 260 335 230 Z"
fill="#64748b" fill-opacity="0.15"/>

<circle cx="300" cy="160" r="75"
fill="#94a3b8" stroke="#475569" stroke-width="3"/>

<g fill="none" stroke="#3b82f6" stroke-width="2">
<path d="M20 40 H210 Q300 0 390 40 H700"/>
<path d="M20 90 H190 Q250 40 320 65 Q460 60 700 100"/>
<path d="M20 160 H220"/>
<path d="M20 230 H190 Q250 280 320 255 Q460 260 700 220"/>
<path d="M20 280 H210 Q300 320 390 280 H700"/>
</g>

<circle cx="225" cy="160" r="7" fill="#dc2626"/>
<circle cx="326" cy="90" r="5" fill="#f59e0b"/>
<circle cx="326" cy="230" r="5" fill="#f59e0b"/>

<g fill="currentColor" font-size="14">
<text x="30" y="145">High pressure</text>
<text x="400" y="150">Low-pressure wake</text>
<text x="345" y="80">Separation</text>
<text x="240" y="165">Cylinder</text>
</g>

<line x1="300" y1="160" x2="430" y2="160"
stroke="#dc2626" stroke-width="3"
marker-end="url(#dragArrow)"/>

</svg>

<h2>2.3 Flow separation</h2>

<p>At the upstream stagnation point, the local fluid
velocity approaches zero and pressure is relatively high.</p>

<p>As fluid moves around the body, it accelerates and
pressure decreases.</p>

<p>Further downstream, the flow encounters an adverse
pressure gradient:</p>

\[
\frac{dp}{ds}>0.
\]

<p>Near-wall fluid has relatively low momentum because
of viscosity and the no-slip condition.</p>

<p>If the adverse pressure gradient is sufficiently strong,
the boundary layer separates from the body.</p>

<p>A separated wake develops, producing a pressure
difference between upstream and downstream surfaces.</p>

<h2>2.4 D'Alembert's paradox</h2>

<p>Ideal steady, incompressible, inviscid, irrotational
flow around a closed body predicts zero drag.</p>

<p>This is known as D'Alembert's paradox.</p>

<p>Real fluids possess viscosity, boundary layers and
separated wakes. These mechanisms break the ideal
fore-aft pressure symmetry.</p>

<p>Potential flow can predict important acceleration-related
forces, but cannot independently reproduce the viscous
separation drag of a real cylinder.</p>

<h2>2.5 Engineering drag equation</h2>

<p>The characteristic dynamic pressure is:</p>

\[
q=\frac12\rho U^2.
\]

<p>Multiplying by a reference area gives a force scale:</p>

\[
F_{\mathrm{scale}}=qA.
\]

<p>Define the dimensionless drag coefficient:</p>

\[
C_D=\frac{F_D}{qA}.
\]

<p>Rearranging:</p>

\[
\boxed{
F_D=\frac12\rho C_DAU^2
}
\]

<p>This is a coefficient-based engineering model.
It is not an exact universal solution of the
Navier-Stokes equations.</p>

<h2>2.6 Reference area</h2>

<p>For a circular cylinder in normal crossflow:</p>

\[
A=DL.
\]

<p>Therefore:</p>

\[
F_D=\frac12\rho C_DDLU^2.
\]

<p>The force per unit cylinder length is:</p>

\[
\boxed{
f_D=\frac12\rho C_DDU^2
}
\]

<p>Always use the reference area associated with the
definition of the chosen drag coefficient.</p>

<table>
<tr><th>Geometry</th><th>Typical frontal reference area</th></tr>
<tr><td>Cylinder in crossflow</td><td>\(DL\)</td></tr>
<tr><td>Sphere</td><td>\(\pi D^2/4\)</td></tr>
<tr><td>Rectangular plate normal to flow</td><td>\(WH\)</td></tr>
</table>

<h2>2.7 Signed drag force</h2>

<p>In oscillatory flow, velocity changes direction.
Using only \(u^2\) would incorrectly predict a force
that always acts in the positive direction.</p>

<p>The signed drag expression is:</p>

\[
\boxed{
f_D(t)=\frac12\rho C_DD\,u(t)|u(t)|
}
\]

<p>When u is positive:</p>

\[
u|u|=u^2.
\]

<p>When u is negative:</p>

\[
u|u|=-u^2.
\]

<p>The force therefore follows the relative flow direction.</p>

<h2>2.8 Relative velocity and moving structures</h2>

<p>For a moving structural member:</p>

\[
\mathbf u_r=\mathbf u-\mathbf v_b.
\]

<p>Here \(\mathbf v_b\) is the structural velocity.</p>

<p>The vector drag model is:</p>

\[
\boxed{
\mathbf F_D=
\frac12\rho C_DA
|\mathbf u_r|\mathbf u_r
}
\]

<p>This expression assumes that the reference area and
drag coefficient are appropriate for the relative
flow direction.</p>

<h2>2.9 Drag coefficient dependence</h2>

<p>For a circular cylinder, drag coefficient may depend on:</p>

\[
C_D=f(Re,KC,\beta,k_s/D,\ldots).
\]

<p>Here \(k_s\) represents a characteristic surface
roughness height.</p>

<p>Other important effects include:</p>

<ul>
<li>Ambient turbulence.</li>
<li>Marine growth.</li>
<li>Nearby structural members.</li>
<li>Proximity to the seabed or free surface.</li>
<li>Flow inclination.</li>
<li>Structural motion.</li>
</ul>

<p>At certain Reynolds numbers, boundary-layer transition
can delay separation and cause a sharp reduction in
drag coefficient. This is known as the drag crisis.</p>

<p>Its location depends strongly on surface roughness
and incoming turbulence.</p>

<h2>2.10 Drag on an inclined cylindrical member</h2>

<p>Let the cylinder axis be represented by a unit vector:</p>

\[
\mathbf e_s.
\]

<p>The velocity component parallel to the cylinder is:</p>

\[
\mathbf u_{\parallel}
=(\mathbf u_r\cdot\mathbf e_s)\mathbf e_s.
\]

<p>The normal velocity is:</p>

\[
\boxed{
\mathbf u_n=
\mathbf u_r-
(\mathbf u_r\cdot\mathbf e_s)\mathbf e_s
}
\]

<p>Using the crossflow approximation:</p>

\[
\boxed{
\mathbf f_D=
\frac12\rho C_DD
|\mathbf u_n|\mathbf u_n
}
\]

<p>This is the drag force per unit actual member length.</p>

<p>If the angle between the flow and member axis is
\(\theta\):</p>

\[
|\mathbf u_n|=U|\sin\theta|.
\]

<p>The magnitude of normal drag is:</p>

\[
f_D=\frac12\rho C_DDU^2\sin^2\theta.
\]

<p>For a horizontal incident flow in the x-direction,
the corresponding x-component is:</p>

\[
\boxed{
f_{D,x}=
\frac12\rho C_DDU^2|\sin\theta|^3
}
\]

<p>This final projection is important. The normal drag
magnitude is not necessarily equal to the global
horizontal force.</p>

<div class="warning">

<p>When flow is exactly parallel to a cylinder axis,
the ideal crossflow drag model gives zero normal drag.
This does not imply that actual axial skin friction
and end forces are zero.</p>

</div>

<h2>2.11 Worked example: inclined jacket brace</h2>

<div class="worked-example">

<p>Consider:</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
D=1.5\ \mathrm m,\quad U=2\ \mathrm{m/s}
\]

\[
C_D=1.0,\quad\theta=45^\circ.
\]

<p>The normal velocity is:</p>

\[
U_n=2\sin45^\circ
=1.414\ \mathrm{m/s}.
\]

<p>The normal drag per unit length is:</p>

\[
f_D=\frac12(1025)(1)(1.5)(1.414)^2.
\]

\[
\boxed{f_D=1537.5\ \mathrm{N/m}}
\]

<p>The global horizontal component is:</p>

\[
f_{D,x}=1537.5\sin45^\circ.
\]

\[
\boxed{f_{D,x}\approx1087.2\ \mathrm{N/m}}
\]

</div>

<h2>2.12 Steady-current loading on a vertical column</h2>

<p>Consider a vertical column extending from the seabed
to the mean water surface.</p>

<p>Let y denote elevation above the seabed:</p>

\[
0\le y\le d.
\]

<p>For a uniform steady current:</p>

\[
f_D=\frac12\rho C_DDU^2.
\]

<p>Total horizontal force:</p>

\[
F_D=\int_0^d f_D\,dy.
\]

\[
\boxed{
F_D=\frac12\rho C_DDU^2d
}
\]

<p>Overturning moment about the seabed:</p>

\[
M_D=\int_0^d yf_D\,dy.
\]

\[
M_D=
\frac12\rho C_DDU^2
\int_0^d y\,dy.
\]

\[
\boxed{
M_D=\frac14\rho C_DDU^2d^2
}
\]

<p>The equivalent force application height is:</p>

\[
\frac{M_D}{F_D}=\frac d2.
\]

<h2>2.13 Worked example: jacket column</h2>

<div class="worked-example">

\[
D=4\ \mathrm m,\quad d=40\ \mathrm m
\]

\[
U=2\ \mathrm{m/s},\quad
\rho=1025\ \mathrm{kg/m^3},\quad C_D=1.
\]

<p>Distributed drag:</p>

\[
f_D=\frac12(1025)(1)(4)(2)^2.
\]

\[
\boxed{f_D=8200\ \mathrm{N/m}}
\]

<p>Total drag:</p>

\[
F_D=8200(40).
\]

\[
\boxed{F_D=328\ \mathrm{kN}}
\]

<p>Overturning moment:</p>

\[
M_D=328000(20).
\]

\[
\boxed{M_D=6.56\ \mathrm{MN\,m}}
\]

<p>For four identical columns with identical uniform
current exposure and no shielding, the column-only
moment would be:</p>

\[
M_{\mathrm{columns}}=4(6.56).
\]

\[
\boxed{M_{\mathrm{columns}}=26.24\ \mathrm{MN\,m}}
\]

<p>Brace forces and other loading contributions would
need to be evaluated separately.</p>

</div>

<h2>2.14 Nonuniform current profile</h2>

<p>Suppose the current follows a power-law profile:</p>

\[
U(y)=U_s\left(\frac yd\right)^n.
\]

<p>Then:</p>

\[
f_D(y)=
\frac12\rho C_DDU_s^2
\left(\frac yd\right)^{2n}.
\]

<p>Integrating over the water depth:</p>

\[
F_D=
\frac{\rho C_DDU_s^2}{2d^{2n}}
\int_0^d y^{2n}\,dy.
\]

\[
\boxed{
F_D=\frac{\rho C_DDU_s^2d}{2(2n+1)}
}
\]

<p>The overturning moment is:</p>

\[
\boxed{
M_D=
\frac{\rho C_DDU_s^2d^2}{2(2n+2)}
}
\]

<p>Therefore, the effective force height is:</p>

\[
\boxed{
y_{\mathrm{eff}}=
d\frac{2n+1}{2n+2}
}
\]

<p>For a profile increasing towards the surface,
the force centroid lies above mid-depth.</p>

<h2>2.15 Oscillatory drag and harmonics</h2>

<p>Let:</p>

\[
u=U_m\sin\psi.
\]

<p>The drag force becomes:</p>

\[
f_D=
\frac12\rho C_DDU_m^2
\sin\psi|\sin\psi|.
\]

<p>This waveform is not sinusoidal even though the
velocity is sinusoidal.</p>

<p>Its Fourier expansion begins:</p>

\[
\sin\psi|\sin\psi|
=
\frac{8}{3\pi}\sin\psi
-\frac{8}{15\pi}\sin3\psi
-\frac{8}{105\pi}\sin5\psi+\cdots.
\]

<p>For symmetric zero-mean sinusoidal flow, signed
quadratic drag contains odd harmonics.</p>

<p>Even harmonics and mean loads can arise when symmetry
is broken by a current, nonlinear wave kinematics
or other mechanisms.</p>

<h2>2.16 Interactive column drag calculator</h2>

<div class="worked-example">

<label>Density (kg/m³)</label>
<input id="dragRho" type="number" value="1025">

<label>Diameter (m)</label>
<input id="dragD" type="number" value="4">

<label>Water depth (m)</label>
<input id="dragDepth" type="number" value="40">

<label>Surface current velocity (m/s)</label>
<input id="dragU" type="number" value="2" step="0.1">

<label>Drag coefficient</label>
<input id="dragCD" type="number" value="1" step="0.1">

<label>Current profile exponent n</label>
<input id="dragN" type="number" value="0" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rho=get('dragRho');
const D=get('dragD');
const d=get('dragDepth');
const U=get('dragU');
const CD=get('dragCD');
const n=get('dragN');
const out=document.getElementById('dragResult');

if(!(rho&gt;0 &amp;&amp; D&gt;0 &amp;&amp; d&gt;0
&amp;&amp; CD&gt;=0 &amp;&amp; n&gt;=0)
|| !Number.isFinite(U)){
out.textContent='Invalid input.';
return;
}

const C=0.5*rho*CD*D*U*Math.abs(U);
const F=C*d/(2*n+1);
const M=C*d*d/(2*n+2);
const y=d*(2*n+1)/(2*n+2);

out.innerHTML=
'Surface drag: '+(C/1000).toFixed(3)+' kN/m&lt;br&gt;'
+'Total force: '+(F/1000).toFixed(3)+' kN&lt;br&gt;'
+'Base moment: '+(M/1e6).toFixed(4)+' MN m&lt;br&gt;'
+'Effective load height: '+y.toFixed(3)+' m';
">Calculate drag loading</button>

<pre id="dragResult">Results appear here.</pre>

</div>

<h2>2.17 Python: inclined-member drag</h2>

<pre><code class="language-python">
import numpy as np


def cylinder_drag(
    velocity,
    axis,
    diameter,
    rho=1025.0,
    CD=1.0,
    body_velocity=None
):
    velocity = np.asarray(velocity, dtype=float)
    axis = np.asarray(axis, dtype=float)

    if body_velocity is None:
        body_velocity = np.zeros(3)

    if diameter &lt;= 0 or rho &lt;= 0 or CD &lt; 0:
        raise ValueError("Invalid physical parameters")

    axis_norm = np.linalg.norm(axis)

    if axis_norm == 0:
        raise ValueError("Member axis cannot be zero")

    axis = axis / axis_norm

    relative = velocity - np.asarray(body_velocity)

    normal = relative - np.dot(relative, axis) * axis

    force = (
        0.5 * rho * CD * diameter
        * np.linalg.norm(normal) * normal
    )

    return force


# A 45-degree brace in the x-z plane.
axis = [1, 0, 1]

force = cylinder_drag(
    velocity=[2, 0, 0],
    axis=axis,
    diameter=1.5
)

print("Force per unit length:", force)
print("Horizontal drag:", force[0])

# Normal force must be perpendicular to the member.
assert abs(np.dot(force, axis)) &lt; 1e-8

# Parallel flow gives zero crossflow drag.
assert np.allclose(
    cylinder_drag([2, 0, 0], [1, 0, 0], 1.5),
    0
)
</code></pre>

<h2>2.18 Python: wave and current drag</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

rho = 1025
CD = 1.0
D = 4.0
Um = 2.0
T = 10.0

omega = 2 * np.pi / T
t = np.linspace(0, 3*T, 1500)

for current in [0, 0.5, 1.0, 2.0]:

    u = current + Um * np.sin(omega*t)

    drag = 0.5*rho*CD*D*u*np.abs(u)

    plt.plot(
        t,
        drag/1000,
        label="Current = %s m/s" % current
    )

plt.xlabel("Time (s)")
plt.ylabel("Drag per unit length (kN/m)")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>2.19 Examination practice</h2>

<details>
<summary>Question 1: What happens to drag if velocity doubles?</summary>

<p>For unchanged coefficient and reference area:</p>

\[
F_{D,2}=4F_{D,1}.
\]

</details>

<details>
<summary>Question 2: Why must oscillatory drag use
u times absolute u?</summary>

<p>Because the force must change sign when the
relative flow reverses direction.</p>

</details>

<details>
<summary>Question 3: Derive the seabed moment for
a uniform current acting on a vertical column.</summary>

\[
M_D=\int_0^d
\frac12\rho C_DDU^2y\,dy.
\]

\[
M_D=\frac14\rho C_DDU^2d^2.
\]

</details>

<details>
<summary>Question 4: What happens to normal drag on
a member parallel to the current?</summary>

<p>The normal velocity vanishes. The ideal crossflow
drag is zero, although axial friction and end loads
may remain.</p>

</details>

<div class="chapter-summary">

\[
F_D=\frac12\rho C_DAU^2
\]

\[
f_D=\frac12\rho C_DDu|u|
\]

\[
\mathbf u_n=
\mathbf u_r-(\mathbf u_r\cdot\mathbf e_s)\mathbf e_s
\]

\[
\mathbf f_D=
\frac12\rho C_DD|\mathbf u_n|\mathbf u_n
\]

\[
M_D=\frac14\rho C_DDU^2d^2
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Lift",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical origin of lift.</li>
<li>Distinguish mean and fluctuating lift.</li>
<li>Calculate lift coefficients and transverse forces.</li>
<li>Understand circulation and the Kutta-Joukowski theorem.</li>
<li>Understand lift on offshore cylinders.</li>
<li>Extract lift coefficients from CFD simulations.</li>
</ul>
</div>

<h2>3.1 Definition of lift</h2>

<p>Lift is the component of hydrodynamic force
perpendicular to the reference incident-flow direction.</p>

<p>For a two-dimensional body with flow in the
positive x-direction, the transverse force may
be represented in the y-direction.</p>

\[
\mathbf F=F_D\mathbf e_x+F_L\mathbf e_y.
\]

<p>Lift can be generated by:</p>

<ul>
<li>Asymmetric pressure distributions.</li>
<li>Circulation around a body.</li>
<li>Body geometry and angle of attack.</li>
<li>Rotation of the body.</li>
<li>Alternating vortex shedding.</li>
<li>Nearby boundaries and other structures.</li>
</ul>

<h2>3.2 Pressure distribution</h2>

<svg viewBox="0 0 700 320" width="100%">
<defs>
<marker id="liftArrow" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<path d="M160 170 Q310 55 510 155
Q320 220 160 170 Z"
fill="#94a3b8" stroke="#475569" stroke-width="2"/>

<g stroke="#3b82f6" fill="none" stroke-width="2">
<path d="M20 40 Q310 0 680 40"/>
<path d="M20 85 Q310 25 680 85"/>
<path d="M20 130 Q310 50 680 130"/>
<path d="M20 225 Q310 250 680 225"/>
<path d="M20 275 H680"/>
</g>

<line x1="330" y1="160" x2="330" y2="15"
stroke="#dc2626" stroke-width="4"
marker-end="url(#liftArrow)"/>

<g fill="currentColor" font-size="15">
<text x="350" y="25">Lift</text>
<text x="380" y="105">Lower pressure</text>
<text x="380" y="240">Higher pressure</text>
<text x="30" y="180">U</text>
</g>

</svg>

<p>An asymmetric pressure distribution can produce
a net transverse force.</p>

<p>For a lifting hydrofoil, geometry, angle of attack,
circulation and the boundary conditions collectively
determine the flow and pressure distribution.</p>

<p>Lift should not be explained by the incorrect
assumption that fluid particles passing above and
below a foil must arrive at the trailing edge together.</p>

<h2>3.3 Lift coefficient</h2>

<p>The lift coefficient is defined by:</p>

\[
\boxed{
C_L=\frac{F_L}{\frac12\rho U^2A_{\mathrm{ref}}}
}
\]

<p>Therefore:</p>

\[
\boxed{
F_L=\frac12\rho C_LU^2A_{\mathrm{ref}}
}
\]

<p>For a circular cylinder in crossflow:</p>

\[
A_{\mathrm{ref}}=DL.
\]

<p>Lift per unit length is:</p>

\[
\boxed{
f_L=\frac12\rho C_LDU^2
}
\]

<p>The lift coefficient can be positive or negative,
depending on the chosen transverse direction.</p>

<h2>3.4 Pressure coefficient</h2>

<p>Define the surface pressure coefficient:</p>

\[
C_p=\frac{p-p_\infty}{\frac12\rho U_\infty^2}.
\]

<p>For a two-dimensional cylinder of radius R,
the pressure force per unit span is:</p>

\[
d\mathbf f_p=-p\mathbf n R\,d\theta.
\]

<p>With theta measured from the positive x-axis:</p>

\[
\mathbf n=
\cos\theta\,\mathbf e_x+
\sin\theta\,\mathbf e_y.
\]

<p>The pressure contribution to lift is:</p>

\[
f_{L,p}
=-R\int_0^{2\pi}p(\theta)\sin\theta\,d\theta.
\]

<p>Substitute the pressure coefficient definition:</p>

\[
p=p_\infty+\frac12\rho U_\infty^2C_p.
\]

<p>The constant ambient pressure integrates to zero
around the closed circumference.</p>

<p>Thus:</p>

\[
f_{L,p}
=-\frac12\rho U_\infty^2R
\int_0^{2\pi}C_p(\theta)\sin\theta\,d\theta.
\]

<p>Since \(D=2R\):</p>

\[
\boxed{
C_{L,p}
=-\frac12
\int_0^{2\pi}C_p(\theta)\sin\theta\,d\theta
}
\]

<p>A corresponding expression for pressure drag is:</p>

\[
\boxed{
C_{D,p}
=-\frac12
\int_0^{2\pi}C_p(\theta)\cos\theta\,d\theta
}
\]

<h2>3.5 Circulation</h2>

<p>Circulation is the line integral of velocity around
a closed contour:</p>

\[
\boxed{
\Gamma=\oint_C\mathbf u\cdot d\mathbf l
}
\]

<p>Its SI units are m²/s.</p>

<p>Using Stokes' theorem:</p>

\[
\Gamma=
\int_S(\nabla\times\mathbf u)\cdot\mathbf n\,dS.
\]

<p>Circulation is related to the integrated vorticity
through a surface bounded by the contour.</p>

<h2>3.6 Potential flow around a cylinder with circulation</h2>

<p>For uniform flow past a circular cylinder,
the surface tangential velocity without circulation is:</p>

\[
u_\theta=-2U\sin\theta.
\]

<p>Introduce counterclockwise-positive circulation:</p>

\[
u_\theta=
-2U\sin\theta+\frac{\Gamma}{2\pi R}.
\]

<p>Using steady Bernoulli in the exterior potential flow:</p>

\[
p+\frac12\rho u_\theta^2
=p_\infty+\frac12\rho U^2.
\]

<p>Therefore:</p>

\[
p=p_\infty+
\frac12\rho(U^2-u_\theta^2).
\]

<p>Expand the velocity squared:</p>

\[
u_\theta^2=
4U^2\sin^2\theta
-\frac{2U\Gamma}{\pi R}\sin\theta
+\frac{\Gamma^2}{4\pi^2R^2}.
\]

<p>Substitute into the transverse pressure-force integral:</p>

\[
f_L=-R\int_0^{2\pi}p\sin\theta\,d\theta.
\]

<p>The constant terms integrate to zero.
The cubic sine term also integrates to zero.</p>

<p>The remaining circulation-dependent term gives:</p>

\[
f_L=
-\frac{\rho U\Gamma}{\pi}
\int_0^{2\pi}\sin^2\theta\,d\theta.
\]

<p>Since:</p>

\[
\int_0^{2\pi}\sin^2\theta\,d\theta=\pi,
\]

<p>we obtain:</p>

\[
\boxed{f_L=-\rho U\Gamma}
\]

<p>The negative sign follows from our choice of
counterclockwise-positive circulation and upward-positive lift.</p>

<p>The magnitude is:</p>

\[
\boxed{|f_L|=\rho U|\Gamma|}
\]

<p>This is the Kutta-Joukowski lift relationship for
the ideal two-dimensional steady-flow model.</p>

<h2>3.7 Lift coefficient from circulation</h2>

<p>Using the cylinder reference width D:</p>

\[
C_L=\frac{-\rho U\Gamma}
{\frac12\rho U^2D}.
\]

\[
\boxed{
C_L=-\frac{2\Gamma}{UD}
}
\]

<p>This relationship is not a general empirical
lift-coefficient model for separated turbulent cylinders.</p>

<h2>3.8 Mean and fluctuating lift</h2>

<p>For unsteady flow, decompose lift into mean and
fluctuating components:</p>

\[
F_L(t)=\overline{F_L}+F_L'(t).
\]

<p>The time mean over a sampling interval is:</p>

\[
\overline{F_L}
=\frac1{T_s}\int_0^{T_s}F_L(t)\,dt.
\]

<p>The RMS fluctuating force is:</p>

\[
\boxed{
F_{L,\mathrm{rms}}=
\sqrt{
\frac1{T_s}
\int_0^{T_s}
(F_L-\overline{F_L})^2\,dt
}
}
\]

<p>A stationary symmetric cylinder in symmetric
crossflow may have approximately zero mean lift,
while experiencing significant fluctuating lift.</p>

<p>Zero mean force does not imply zero fatigue loading.</p>

<h2>3.9 Sinusoidal fluctuating lift</h2>

<p>Suppose:</p>

\[
C_L(t)=\widehat C_L\sin(2\pi f_st).
\]

<p>For steady reference velocity U:</p>

\[
F_L(t)=
\frac12\rho U^2A
\widehat C_L\sin(2\pi f_st).
\]

<p>The lift amplitude is:</p>

\[
\widehat F_L=
\frac12\rho U^2A\widehat C_L.
\]

<p>Over complete cycles:</p>

\[
\overline{F_L}=0.
\]

\[
\boxed{
F_{L,\mathrm{rms}}=
\frac{\widehat F_L}{\sqrt2}
}
\]

<h2>3.10 Worked example</h2>

<div class="worked-example">

<p>A submerged cylinder has:</p>

\[
D=2\ \mathrm m,\quad L=10\ \mathrm m
\]

\[
U=1.5\ \mathrm{m/s},\quad
\rho=1025\ \mathrm{kg/m^3}.
\]

<p>Assume a sinusoidal lift coefficient amplitude:</p>

\[
\widehat C_L=0.8.
\]

<p>Reference area:</p>

\[
A=DL=20\ \mathrm{m^2}.
\]

<p>Lift amplitude:</p>

\[
\widehat F_L=
\frac12(1025)(1.5)^2(20)(0.8).
\]

\[
\boxed{\widehat F_L=18.45\ \mathrm{kN}}
\]

<p>RMS lift:</p>

\[
F_{L,\mathrm{rms}}
=\frac{18.45}{\sqrt2}.
\]

\[
\boxed{F_{L,\mathrm{rms}}\approx13.05\ \mathrm{kN}}
\]

<p>This example assumes fully coherent lift along the
entire cylinder span. Real long cylinders may have
partial spanwise coherence.</p>

</div>

<h2>3.11 Interactive lift calculator</h2>

<div class="worked-example">

<label>Fluid density (kg/m³)</label>
<input id="liftRho" type="number" value="1025">

<label>Reference velocity (m/s)</label>
<input id="liftU" type="number" value="1.5" step="0.1">

<label>Reference area (m²)</label>
<input id="liftA" type="number" value="20">

<label>Lift coefficient amplitude</label>
<input id="liftCL" type="number" value="0.8" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rho=get('liftRho');
const U=get('liftU');
const A=get('liftA');
const CL=get('liftCL');
const out=document.getElementById('liftResult');

if(!(rho&gt;0 &amp;&amp; U&gt;=0 &amp;&amp; A&gt;0 &amp;&amp; CL&gt;=0)){
out.textContent='Invalid physical parameters.';
return;
}

const F=0.5*rho*U*U*A*CL;

out.innerHTML=
'Lift amplitude: '+(F/1000).toFixed(4)+' kN&lt;br&gt;'
+'Sinusoidal RMS lift: '+(F/Math.sqrt(2)/1000).toFixed(4)
+' kN';
">Calculate lift</button>

<pre id="liftResult">Results appear here.</pre>

</div>

<h2>3.12 Lift and drag resultant</h2>

<p>When drag and lift act in perpendicular directions:</p>

\[
\boxed{
F_R=\sqrt{F_D^2+F_L^2}
}
\]

<p>The resultant force angle relative to the drag direction is:</p>

\[
\boxed{
\theta_R=\operatorname{atan2}(F_L,F_D)
}
\]

<p>For time-dependent forces, evaluate the resultant
at each instant. Combining independently occurring
maximum drag and lift values does not necessarily
give the actual maximum resultant force.</p>

<h2>3.13 Lift coefficients in CFD</h2>

<p>CFD software calculates forces by integrating
pressure and viscous stresses over selected body patches.</p>

<p>For a bridge-deck simulation with x-direction flow
and vertical z-direction lift:</p>

<pre><code>
dragDir    (1 0 0);
liftDir    (0 0 1);
</code></pre>

<p>Representative OpenFOAM forceCoeffs parameters include:</p>

<pre><code>
type        forceCoeffs;
libs        ("libforces.so");

patches     (bridge);

rho         rhoInf;
rhoInf      1.23;

dragDir     (1 0 0);
liftDir     (0 0 1);

pitchAxis   (0 1 0);
CofR        (0 0 0);

magUInf     25;

lRef        1;
Aref        1;
</code></pre>

<p>The reference area and length above are illustrative.
Replace them with the actual bridge geometry and
coefficient conventions.</p>

<p>For a two-dimensional extruded case, the reference
area must be consistent with the simulated span.</p>

<p>The exact function-object configuration also depends
on the OpenFOAM distribution and solver.</p>

<h2>3.14 Python: force statistics</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

rho = 1025
U = 1.5
D = 2.0
L = 10.0

CD_mean = 1.0
CD_amp = 0.1
CL_amp = 0.8

St = 0.2
fs = St * U / D

t = np.linspace(0, 20/fs, 10000)

CD = CD_mean + CD_amp*np.cos(4*np.pi*fs*t)
CL = CL_amp*np.sin(2*np.pi*fs*t)

qA = 0.5*rho*U**2*D*L

FD = qA*CD
FL = qA*CL

duration = t[-1] - t[0]

mean_lift = np.trapezoid(FL, t)/duration

rms_lift = np.sqrt(
    np.trapezoid((FL-mean_lift)**2, t)/duration
)

print("Mean lift:", mean_lift)
print("RMS fluctuating lift:", rms_lift)

plt.plot(t, FD/1000, label="Drag")
plt.plot(t, FL/1000, label="Lift")

plt.xlabel("Time (s)")
plt.ylabel("Force (kN)")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>3.15 Examination practice</h2>

<details>
<summary>Question 1: Can a symmetric cylinder
experience lift?</summary>

<p>Yes. Alternating vortex shedding creates an
asymmetric instantaneous pressure distribution,
producing fluctuating lift even when mean lift is zero.</p>

</details>

<details>
<summary>Question 2: What are the dimensions of circulation?</summary>

\[
[\Gamma]=[U][L]=L^2T^{-1}.
\]

</details>

<details>
<summary>Question 3: A sinusoidal lift has amplitude
20 kN. Determine its RMS value.</summary>

\[
F_{\mathrm{rms}}=\frac{20}{\sqrt2}
=\boxed{14.14\ \mathrm{kN}}.
\]

</details>

<details>
<summary>Question 4: Why is mean lift insufficient
for fatigue assessment?</summary>

<p>Fatigue depends on cyclic stress ranges and the
number of cycles, not simply the time-averaged load.</p>

</details>

<div class="chapter-summary">

\[
F_L=\frac12\rho C_LAU^2
\]

\[
\Gamma=\oint_C\mathbf u\cdot d\mathbf l
\]

\[
|f_L|=\rho U|\Gamma|
\]

\[
F_{L,\mathrm{rms}}=
\sqrt{\overline{(F_L-\overline F_L)^2}}
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Vortex shedding",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the formation of a vortex street.</li>
<li>Calculate the vortex shedding frequency.</li>
<li>Understand the Strouhal number.</li>
<li>Relate lift and drag frequencies.</li>
<li>Derive structural natural frequency and damping.</li>
<li>Understand reduced velocity and lock-in.</li>
<li>Distinguish VIV and VIM.</li>
<li>Evaluate fatigue implications and mitigation methods.</li>
</ul>
</div>

<h2>4.1 Vortex formation behind a bluff body</h2>

<p>When fluid passes around a bluff body, boundary
layers form along its surface.</p>

<p>At sufficiently large Reynolds numbers, the boundary
layers separate and form free shear layers.</p>

<p>These shear layers contain vorticity and can become
unstable, rolling up into coherent vortices.</p>

<p>Alternating vortices may be shed from opposite sides
of the cylinder, producing a von Karman vortex street.</p>

<svg viewBox="0 0 700 300" width="100%">
<defs>
<marker id="vsArrow" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<circle cx="175" cy="150" r="60"
fill="#94a3b8" stroke="#475569" stroke-width="2"/>

<g stroke="#64748b" stroke-width="2"
marker-end="url(#vsArrow)">
<line x1="15" y1="60" x2="105" y2="60"/>
<line x1="15" y1="105" x2="105" y2="105"/>
<line x1="15" y1="150" x2="105" y2="150"/>
<line x1="15" y1="195" x2="105" y2="195"/>
<line x1="15" y1="240" x2="105" y2="240"/>
</g>

<g fill="none" stroke-width="3">

<path d="M275 90 C315 60 340 120 300 125
C275 130 275 90 300 95"
stroke="#2563eb"/>

<path d="M355 210 C395 240 420 180 380 175
C355 170 355 210 380 205"
stroke="#dc2626"/>

<path d="M435 90 C475 60 500 120 460 125
C435 130 435 90 460 95"
stroke="#2563eb"/>

<path d="M515 210 C555 240 580 180 540 175
C515 170 515 210 540 205"
stroke="#dc2626"/>

<path d="M595 90 C635 60 660 120 620 125
C595 130 595 90 620 95"
stroke="#2563eb"/>

</g>

<g fill="currentColor" font-size="15">
<text x="25" y="30">Incident flow</text>
<text x="140" y="155">Cylinder</text>
<text x="355" y="30">Alternating vortex street</text>
<text x="355" y="285">Downstream wake</text>
</g>

</svg>

<h2>4.2 Reynolds number and wake development</h2>

<p>The wake behind a smooth circular cylinder changes
with Reynolds number.</p>

<table>
<tr><th>Approximate Reynolds number</th><th>Typical behaviour</th></tr>
<tr><td>Below 1</td><td>Creeping flow</td></tr>
<tr><td>Several units to about 47</td>
<td>Steady separated wake develops</td></tr>
<tr><td>Above about 47</td>
<td>Periodic vortex shedding begins</td></tr>
<tr><td>Above order 100–200</td>
<td>Three-dimensional wake instabilities develop</td></tr>
<tr><td>High engineering Reynolds numbers</td>
<td>Complex turbulent wake and boundary-layer behaviour</td></tr>
</table>

<p>These are approximate reference regimes for an
isolated circular cylinder. Geometry, confinement,
roughness and incoming turbulence can change the
observed transitions.</p>

<h2>4.3 Strouhal number</h2>

<p>The Strouhal number characterises the frequency
of unsteady vortex shedding:</p>

\[
\boxed{St=\frac{f_sD}{U}}
\]

<p>Rearranging:</p>

\[
\boxed{f_s=\frac{StU}{D}}
\]

<p>The shedding period is:</p>

\[
\boxed{T_s=\frac{D}{StU}}
\]

<p>For a circular cylinder over many subcritical
engineering Reynolds numbers, a representative
Strouhal number is approximately 0.2.</p>

<p>However, St is not constant across all flow regimes.</p>

<h2>4.4 Physical interpretation</h2>

<p>The convective timescale associated with the
cylinder diameter is:</p>

\[
t_c=\frac DU.
\]

<p>The vortex shedding timescale is:</p>

\[
T_s=\frac1{f_s}.
\]

<p>Therefore:</p>

\[
St=\frac{t_c}{T_s}.
\]

<p>For \(St=0.2\):</p>

\[
T_s=5\frac DU.
\]

<p>One complete shedding cycle takes approximately
five diameter-based convective times.</p>

<h2>4.5 Lift and drag frequencies</h2>

<p>Alternating vortex shedding produces alternating
transverse pressure forces.</p>

<p>The dominant fluctuating lift frequency is
typically the vortex shedding frequency:</p>

\[
\boxed{f_L\approx f_s}
\]

<p>For symmetric crossflow, the in-line drag force
often repeats twice during one complete alternating
shedding cycle:</p>

\[
\boxed{f_D\approx2f_s}
\]

<p>A simplified force model is:</p>

\[
F_L(t)=\widehat F_L\sin(2\pi f_st).
\]

\[
F_D(t)=
\overline F_D+
\widehat F_D\cos(4\pi f_st+\phi).
\]

<p>The exact force spectra can contain additional
frequencies because of turbulence, body motion,
asymmetry and nonlinear interactions.</p>

<h2>4.6 Worked example: shedding frequency</h2>

<div class="worked-example">

<p>A circular offshore riser has:</p>

\[
D=0.5\ \mathrm m,\qquad U=1.2\ \mathrm{m/s}.
\]

<p>Assume:</p>

\[
St=0.2.
\]

<p>Shedding frequency:</p>

\[
f_s=\frac{0.2(1.2)}{0.5}.
\]

\[
\boxed{f_s=0.48\ \mathrm{Hz}}
\]

<p>Shedding period:</p>

\[
T_s=\frac1{0.48}
=\boxed{2.083\ \mathrm s}.
\]

<p>Dominant lift frequency:</p>

\[
f_L\approx0.48\ \mathrm{Hz}.
\]

<p>Dominant fluctuating drag frequency:</p>

\[
f_D\approx0.96\ \mathrm{Hz}.
\]

</div>

<h2>4.7 Structural dynamics</h2>

<p>To understand vortex-induced vibration, begin with
a single-degree-of-freedom structural model:</p>

\[
\boxed{
m_{\mathrm{eff}}\ddot y+c\dot y+ky=F_L(t)
}
\]

<p>Where:</p>

<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>\(m_{\mathrm{eff}}\)</td>
<td>Effective structural and hydrodynamic mass</td></tr>
<tr><td>\(c\)</td><td>Damping coefficient</td></tr>
<tr><td>\(k\)</td><td>Structural stiffness</td></tr>
<tr><td>\(y\)</td><td>Transverse displacement</td></tr>
<tr><td>\(F_L\)</td><td>Transverse excitation force</td></tr>
</table>

<p>The effective mass can include hydrodynamic added mass:</p>

\[
m_{\mathrm{eff}}=m_s+m_a.
\]

<h2>4.8 Derivation of natural frequency</h2>

<p>For undamped free vibration:</p>

\[
m_{\mathrm{eff}}\ddot y+ky=0.
\]

<p>Assume harmonic motion:</p>

\[
y=A\cos(\omega_nt).
\]

<p>Differentiating twice:</p>

\[
\ddot y=-A\omega_n^2\cos(\omega_nt).
\]

<p>Substitute into the governing equation:</p>

\[
-m_{\mathrm{eff}}A\omega_n^2\cos(\omega_nt)
+kA\cos(\omega_nt)=0.
\]

<p>For nontrivial motion:</p>

\[
k-m_{\mathrm{eff}}\omega_n^2=0.
\]

<p>Therefore:</p>

\[
\boxed{
\omega_n=\sqrt{\frac{k}{m_{\mathrm{eff}}}}
}
\]

\[
\boxed{
f_n=\frac1{2\pi}
\sqrt{\frac{k}{m_{\mathrm{eff}}}}
}
\]

<p>Added mass increases effective inertia and reduces
the natural frequency for unchanged stiffness.</p>

<h2>4.9 Damping ratio</h2>

<p>The critical damping coefficient is:</p>

\[
c_{\mathrm{crit}}=
2\sqrt{km_{\mathrm{eff}}}.
\]

<p>The dimensionless damping ratio is:</p>

\[
\boxed{
\zeta=\frac{c}{2\sqrt{km_{\mathrm{eff}}}}
}
\]

<p>For an underdamped system:</p>

\[
\omega_d=\omega_n\sqrt{1-\zeta^2}.
\]

<h2>4.10 Harmonic forced response</h2>

<p>Assume prescribed sinusoidal excitation:</p>

\[
F_L(t)=F_0\sin(\omega_st).
\]

<p>The steady-state response amplitude is:</p>

\[
Y=
\frac{F_0}
{\sqrt{
(k-m_{\mathrm{eff}}\omega_s^2)^2+
(c\omega_s)^2
}}.
\]

<p>Define the frequency ratio:</p>

\[
r=\frac{\omega_s}{\omega_n}.
\]

<p>Using:</p>

\[
k=m_{\mathrm{eff}}\omega_n^2,
\]

\[
c=2\zeta m_{\mathrm{eff}}\omega_n,
\]

<p>the amplitude becomes:</p>

\[
\boxed{
Y=\frac{F_0/k}
{\sqrt{(1-r^2)^2+(2\zeta r)^2}}
}
\]

<p>The dynamic amplification factor is:</p>

\[
\boxed{
DAF=
\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}
}
\]

<p>At \(r=1\):</p>

\[
DAF=\frac1{2\zeta}.
\]

<p>Small damping can therefore produce large responses
near the natural frequency.</p>

<div class="warning">

<p>This linear forced-response model illustrates resonance.
It does not independently predict VIV amplitudes,
because the fluid excitation itself changes with
structural motion.</p>

</div>

<h2>4.11 Reduced velocity</h2>

<p>Reduced velocity is defined as:</p>

\[
\boxed{U_r=\frac{U}{f_nD}}
\]

<p>Using the stationary-cylinder Strouhal relationship:</p>

\[
f_s=\frac{StU}{D},
\]

<p>the nominal frequency ratio is:</p>

\[
\frac{f_s}{f_n}
=St\frac{U}{f_nD}.
\]

\[
\boxed{\frac{f_s}{f_n}=StU_r}
\]

<p>The nominal frequency-matching condition is:</p>

\[
f_s=f_n.
\]

\[
\boxed{U_r=\frac1{St}}
\]

<p>For \(St=0.2\):</p>

\[
U_r\approx5.
\]

<p>This identifies a nominal resonance condition.
The actual lock-in range depends on mass ratio,
damping, Reynolds number and fluid-structure coupling.</p>

<h2>4.12 Lock-in</h2>

<p>Lock-in occurs when the vortex shedding process
synchronises with structural oscillation.</p>

<p>For a stationary cylinder, shedding frequency
approximately follows the Strouhal relationship.</p>

<p>For a freely vibrating cylinder, structural motion
can alter the wake dynamics. The shedding frequency
may remain close to the structural response frequency
over a range of incident velocities.</p>

<p>Lock-in is therefore a coupled fluid-structure
phenomenon rather than simply an externally forced
linear resonance.</p>

<h2>4.13 Mass ratio</h2>

<p>For a uniform circular cylinder, one common mass
ratio convention is:</p>

\[
\boxed{
m^*=\frac{m_s'}{\rho\pi D^2/4}
}
\]

<p>Here \(m_s'\) is structural mass per unit length.</p>

<p>The denominator is displaced fluid mass per unit length.</p>

<p>Different references may use different effective-mass
or damping conventions. Always state the convention
when comparing VIV response data.</p>

<h2>4.14 Interactive resonance calculator</h2>

<div class="worked-example">

<label>Cylinder diameter (m)</label>
<input id="vivD" type="number" value="0.5" step="0.1">

<label>Current velocity (m/s)</label>
<input id="vivU" type="number" value="1.2" step="0.1">

<label>Strouhal number</label>
<input id="vivSt" type="number" value="0.2" step="0.01">

<label>Natural frequency (Hz)</label>
<input id="vivFn" type="number" value="0.5" step="0.05">

<label>Damping ratio</label>
<input id="vivZeta" type="number" value="0.03" step="0.01">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const D=get('vivD');
const U=get('vivU');
const St=get('vivSt');
const fn=get('vivFn');
const zeta=get('vivZeta');
const out=document.getElementById('vivResult');

if(!(D&gt;0 &amp;&amp; U&gt;=0 &amp;&amp; St&gt;0
&amp;&amp; fn&gt;0 &amp;&amp; zeta&gt;0)){
out.textContent='Invalid parameters.';
return;
}

const fs=St*U/D;
const Ur=U/(fn*D);
const r=fs/fn;
const DAF=1/Math.sqrt((1-r*r)**2+(2*zeta*r)**2);
const Ucrit=fn*D/St;

out.innerHTML=
'Shedding frequency: '+fs.toFixed(4)+' Hz&lt;br&gt;'
+'In-line frequency: '+(2*fs).toFixed(4)+' Hz&lt;br&gt;'
+'Reduced velocity: '+Ur.toFixed(4)+'&lt;br&gt;'
+'Frequency ratio: '+r.toFixed(4)+'&lt;br&gt;'
+'Nominal matching velocity: '+Ucrit.toFixed(4)+' m/s&lt;br&gt;'
+'Linear dynamic amplification: '+DAF.toFixed(4);
">Evaluate resonance</button>

<pre id="vivResult">Results appear here.</pre>

<p>This calculator provides frequency matching and
linear response screening, not a validated VIV
amplitude prediction.</p>

</div>

<h2>4.15 Worked example: nominal resonance</h2>

<div class="worked-example">

<p>A cylinder has:</p>

\[
D=0.5\ \mathrm m,\quad
f_n=0.5\ \mathrm{Hz},\quad St=0.2.
\]

<p>The nominal matching velocity is:</p>

\[
U_{\mathrm{match}}=\frac{f_nD}{St}.
\]

\[
U_{\mathrm{match}}
=\frac{0.5(0.5)}{0.2}.
\]

\[
\boxed{U_{\mathrm{match}}=1.25\ \mathrm{m/s}}
\]

<p>If the damping ratio is 0.03, the prescribed-force
linear amplification at frequency ratio one is:</p>

\[
DAF=\frac1{2(0.03)}.
\]

\[
\boxed{DAF=16.67}
\]

<p>This illustrates why low-damped marine structures
can be particularly sensitive to oscillatory forces.</p>

</div>

<h2>4.16 VIV versus VIM</h2>

<table>
<tr><th>Vortex-induced vibration</th>
<th>Vortex-induced motion</th></tr>
<tr><td>Often associated with flexible members</td>
<td>Often associated with global floating-body motion</td></tr>
<tr><td>Risers, cables and pipelines</td>
<td>Spars and semi-submersible platforms</td></tr>
<tr><td>Structural bending modes</td>
<td>Rigid-body sway and other global modes</td></tr>
<tr><td>Local fatigue and displacement</td>
<td>Mooring fatigue and platform offsets</td></tr>
</table>

<p>Both phenomena arise from coupled interactions
between vortex shedding and structural motion.</p>

<h2>4.17 Flexible risers and structural modes</h2>

<p>For an ideal uniform tension-dominated string,
the transverse vibration equation is:</p>

\[
m'\frac{\partial^2y}{\partial t^2}
-T_a\frac{\partial^2y}{\partial z^2}=0.
\]

<p>For pinned ends separated by length L:</p>

\[
\boxed{
f_n=\frac{n}{2L}
\sqrt{\frac{T_a}{m'}}
}
\]

<p>Here \(n=1,2,3,\ldots\) is the mode number.</p>

<p>For an ideal pinned-pinned tensioned beam,
including bending stiffness:</p>

\[
m'y_{tt}+EIy_{zzzz}-T_ay_{zz}=0.
\]

<p>The corresponding natural frequencies are:</p>

\[
\boxed{
\omega_n^2=
\frac{
EI(n\pi/L)^4+
T_a(n\pi/L)^2
}{m'}
}
\]

<p>Real offshore risers require additional consideration
of variable tension, effective mass, boundary conditions,
current profiles and hydrodynamic coupling.</p>

<h2>4.18 Fatigue implications</h2>

<p>Repeated vortex-induced stresses can cause fatigue
even when individual stress cycles remain below
the material yield strength.</p>

<p>For constant-amplitude loading, the approximate
number of cycles is:</p>

\[
N=f_st.
\]

<p>For example, a shedding frequency of 0.5 Hz acting
continuously for one day gives:</p>

\[
N=0.5(24)(3600).
\]

\[
\boxed{N=43200\ \mathrm{cycles}}
\]

<p>Fatigue assessments may use S-N curves and
Miner's cumulative damage rule:</p>

\[
\boxed{
D_f=\sum_i\frac{n_i}{N_i}
}
\]

<p>Here \(n_i\) is the applied number of cycles at a
particular stress range and \(N_i\) is the corresponding
fatigue endurance from the selected S-N curve.</p>

<p>Actual design assessments require appropriate
stress concentration factors, environmental corrections,
safety factors and load histories.</p>

<h2>4.19 Vortex-induced vibration mitigation</h2>

<p>Common mitigation approaches include:</p>

<ul>
<li>Helical strakes to disrupt coherent shedding.</li>
<li>Fairings to modify the separated wake.</li>
<li>Increasing structural damping.</li>
<li>Changing stiffness or effective mass.</li>
<li>Reducing unsupported structural spans.</li>
<li>Optimising member spacing and orientation.</li>
</ul>

<p>Mitigation measures may introduce trade-offs.
For example, helical strakes can reduce VIV while
increasing mean drag.</p>

<h2>4.20 Python: frequency-response analysis</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

r = np.linspace(0.01, 2.5, 1500)

for zeta in [0.01, 0.03, 0.05, 0.1]:

    DAF = 1 / np.sqrt(
        (1-r**2)**2 + (2*zeta*r)**2
    )

    plt.plot(
        r,
        DAF,
        label="Damping = %s" % zeta
    )

plt.axvline(1, linestyle="--", color="black")
plt.xlabel("Frequency ratio")
plt.ylabel("Dynamic amplification factor")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>4.21 Python: identifying shedding frequency from CFD</h2>

<p>Vortex shedding frequency can be estimated from
a sufficiently long, uniformly sampled lift-force
time history using Fourier analysis.</p>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

D = 0.5
U = 1.2

fs_true = 0.2*U/D

dt = 0.02
t = np.arange(0, 200, dt)

rng = np.random.default_rng(42)

# Synthetic lift signal for demonstration.
CL = (
    0.8*np.sin(2*np.pi*fs_true*t)
    + 0.08*rng.normal(size=t.size)
)

# Remove mean and apply a Hann window.
signal = CL - np.mean(CL)
window = np.hanning(len(signal))

spectrum = np.fft.rfft(signal*window)

freq = np.fft.rfftfreq(len(signal), dt)

amplitude = (
    2*np.abs(spectrum)/np.sum(window)
)

# Exclude zero frequency.
index = 1 + np.argmax(amplitude[1:])

fs = freq[index]
St = fs*D/U

print("Estimated shedding frequency:", fs)
print("Estimated Strouhal number:", St)

plt.plot(freq, amplitude)
plt.xlim(0, 3)
plt.xlabel("Frequency (Hz)")
plt.ylabel("Approximate spectral amplitude")
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>For actual CFD data:</p>

<ul>
<li>Remove the initial transient period.</li>
<li>Check that the sampling interval is sufficiently small.</li>
<li>Use a long enough sampling duration.</li>
<li>Check whether adaptive time stepping produces
nonuniformly sampled data.</li>
<li>Resample appropriately before using a standard FFT.</li>
<li>Check mesh and time-step sensitivity.</li>
</ul>

<h2>4.22 Examination practice</h2>

<details>
<summary>Question 1: A cylinder has D = 1 m,
U = 2 m/s and St = 0.2. Calculate shedding frequency.</summary>

\[
f_s=\frac{0.2(2)}1
=\boxed{0.4\ \mathrm{Hz}}.
\]

</details>

<details>
<summary>Question 2: Determine the dominant
fluctuating drag frequency for Question 1.</summary>

\[
f_D\approx2f_s
=\boxed{0.8\ \mathrm{Hz}}.
\]

</details>

<details>
<summary>Question 3: Explain the difference
between resonance and lock-in.</summary>

<p>Resonance describes strong response when an
excitation frequency approaches a natural frequency.</p>

<p>Lock-in involves synchronisation between the
structural motion and the vortex shedding process
through fluid-structure coupling.</p>

</details>

<details>
<summary>Question 4: Why does added mass affect VIV?</summary>

<p>Added mass changes the effective inertia and
therefore changes the structural natural frequency,
which alters the velocity range where frequency
matching may occur.</p>

</details>

<details>
<summary>Question 5: Calculate the nominal reduced
velocity for frequency matching when St = 0.2.</summary>

\[
U_r=\frac1{St}=\boxed{5}.
\]

</details>

<div class="chapter-summary">

\[
St=\frac{f_sD}{U}
\]

\[
f_s=\frac{StU}{D}
\]

\[
f_L\approx f_s,\qquad f_D\approx2f_s
\]

\[
f_n=\frac1{2\pi}\sqrt{\frac{k}{m_{\mathrm{eff}}}}
\]

\[
U_r=\frac{U}{f_nD}
\]

\[
DAF=
\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}
\]

</div>

`);
