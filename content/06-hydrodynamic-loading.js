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
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Added mass",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical origin of added mass.</li>
<li>Distinguish structural mass and hydrodynamic mass.</li>
<li>Derive added mass for a circular cylinder.</li>
<li>Understand the Froude-Krylov force.</li>
<li>Distinguish added-mass and inertia coefficients.</li>
<li>Calculate the effect of added mass on natural frequency.</li>
<li>Understand frequency-dependent added mass.</li>
</ul>
</div>

<h2>5.1 Physical interpretation</h2>

<p>When a submerged body accelerates, it must accelerate
some of the surrounding fluid.</p>

<p>Consequently, the force required to accelerate the body
is greater than the force required to accelerate the same
body in a vacuum.</p>

<p>This additional resistance to acceleration is represented
by the hydrodynamic added mass.</p>

<svg viewBox="0 0 720 340" width="100%">
<defs>
<marker id="amArrow" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<ellipse cx="330" cy="170" rx="180" ry="125"
fill="#3b82f6" fill-opacity="0.08"
stroke="#3b82f6" stroke-dasharray="6 6"/>

<ellipse cx="330" cy="170" rx="130" ry="95"
fill="#3b82f6" fill-opacity="0.1"/>

<circle cx="330" cy="170" r="65"
fill="#94a3b8" stroke="#475569" stroke-width="3"/>

<g stroke="#2563eb" stroke-width="2"
marker-end="url(#amArrow)">
<line x1="410" y1="130" x2="480" y2="130"/>
<line x1="410" y1="170" x2="510" y2="170"/>
<line x1="410" y1="210" x2="480" y2="210"/>
<line x1="160" y1="170" x2="230" y2="170"/>
</g>

<line x1="330" y1="170" x2="440" y2="170"
stroke="#16a34a" stroke-width="4"
marker-end="url(#amArrow)"/>

<line x1="330" y1="170" x2="205" y2="170"
stroke="#dc2626" stroke-width="4"
marker-end="url(#amArrow)"/>

<g fill="currentColor" font-size="15">
<text x="270" y="40">Accelerated fluid</text>
<text x="390" y="110">Body acceleration</text>
<text x="40" y="145">Reaction force</text>
<text x="305" y="195">Body</text>
<text x="130" y="315">Schematic representation of added-mass effects</text>
</g>
</svg>

<p>The shaded region is a conceptual illustration.
Added mass does not mean that a fixed volume of water
is physically attached to the body.</p>

<h2>5.2 Newton's second law</h2>

<p>For a body in a vacuum:</p>

\[
F_{\mathrm{ext}}=m_s\ddot x.
\]

<p>For a submerged body accelerating through otherwise
stationary ideal fluid:</p>

\[
F_{\mathrm{ext}}+F_A=m_s\ddot x.
\]

<p>The hydrodynamic reaction is:</p>

\[
F_A=-m_a\ddot x.
\]

<p>Therefore:</p>

\[
F_{\mathrm{ext}}-m_a\ddot x=m_s\ddot x.
\]

\[
\boxed{
F_{\mathrm{ext}}=(m_s+m_a)\ddot x
}
\]

<p>The effective inertia is:</p>

\[
\boxed{m_{\mathrm{eff}}=m_s+m_a}
\]

<h2>5.3 Added-mass coefficient</h2>

<p>The added mass is commonly expressed relative to the
mass of displaced fluid:</p>

\[
\boxed{m_a=C_A\rho V}
\]

<p>Where:</p>

<table>
<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th></tr>
<tr><td>Added mass</td><td>\(m_a\)</td><td>kg</td></tr>
<tr><td>Added-mass coefficient</td><td>\(C_A\)</td><td>Dimensionless</td></tr>
<tr><td>Fluid density</td><td>\(\rho\)</td><td>kg/m³</td></tr>
<tr><td>Displaced volume</td><td>\(V\)</td><td>m³</td></tr>
</table>

<p>For a circular cylinder undergoing transverse motion:</p>

\[
V=\frac{\pi D^2}{4}L.
\]

<p>Added mass per unit length is:</p>

\[
\boxed{
m_a'=C_A\rho\frac{\pi D^2}{4}
}
\]

<p>The prime indicates a quantity per unit length.</p>

<h2>5.4 Potential-flow assumptions</h2>

<p>To derive the theoretical added mass of a circular
cylinder, assume:</p>

<ul>
<li>Incompressible fluid.</li>
<li>Inviscid fluid.</li>
<li>Irrotational exterior flow.</li>
<li>An infinitely long circular cylinder.</li>
<li>An unbounded surrounding fluid domain.</li>
<li>Transverse translation of the cylinder.</li>
</ul>

<p>Because the flow is irrotational:</p>

\[
\mathbf u=\nabla\phi.
\]

<p>Mass continuity requires:</p>

\[
\nabla\cdot\mathbf u=0.
\]

<p>Therefore:</p>

\[
\boxed{\nabla^2\phi=0}
\]

<h2>5.5 Laplace equation in polar coordinates</h2>

<p>For two-dimensional polar coordinates:</p>

\[
\frac{\partial^2\phi}{\partial r^2}
+\frac1r\frac{\partial\phi}{\partial r}
+\frac1{r^2}
\frac{\partial^2\phi}{\partial\theta^2}=0.
\]

<p>Consider a cylinder of radius R moving in the positive
x-direction with instantaneous velocity V(t).</p>

<p>The fluid is otherwise stationary at infinity.</p>

<p>Seek a potential of the form:</p>

\[
\phi(r,\theta,t)=f(r,t)\cos\theta.
\]

<p>Substituting into Laplace's equation gives:</p>

\[
\frac{\partial^2f}{\partial r^2}
+\frac1r\frac{\partial f}{\partial r}
-\frac{f}{r^2}=0.
\]

<p>The general radial solution is:</p>

\[
f(r,t)=A(t)r+\frac{B(t)}r.
\]

<p>The velocity must vanish at infinity, so:</p>

\[
A(t)=0.
\]

<p>Hence:</p>

\[
\phi=\frac{B(t)}r\cos\theta.
\]

<h2>5.6 Body boundary condition</h2>

<p>At the cylinder surface, fluid normal velocity must
equal the normal component of body velocity:</p>

\[
\left.
\frac{\partial\phi}{\partial r}
\right|_{r=R}
=V(t)\cos\theta.
\]

<p>Differentiating the potential:</p>

\[
\frac{\partial\phi}{\partial r}
=-\frac{B(t)}{r^2}\cos\theta.
\]

<p>At the surface:</p>

\[
-\frac{B(t)}{R^2}\cos\theta
=V(t)\cos\theta.
\]

<p>Therefore:</p>

\[
B(t)=-V(t)R^2.
\]

<p>The velocity potential is:</p>

\[
\boxed{
\phi=-\frac{V(t)R^2}{r}\cos\theta
}
\]

<p>The coordinates here are centred on the translating
cylinder. For the acceleration-dependent force, the
corresponding linear unsteady potential is sufficient.</p>

<h2>5.7 Velocity components</h2>

<p>The radial velocity is:</p>

\[
u_r=\frac{\partial\phi}{\partial r}.
\]

\[
\boxed{
u_r=\frac{VR^2}{r^2}\cos\theta
}
\]

<p>The tangential velocity is:</p>

\[
u_\theta=\frac1r\frac{\partial\phi}{\partial\theta}.
\]

\[
\boxed{
u_\theta=\frac{VR^2}{r^2}\sin\theta
}
\]

<p>The velocity disturbance decays with distance as
\(r^{-2}\).</p>

<h2>5.8 Derivation using fluid kinetic energy</h2>

<p>The kinetic energy of the surrounding fluid per
unit cylinder length is:</p>

\[
K_f'=
\frac12\rho
\int_R^\infty
\int_0^{2\pi}
(u_r^2+u_\theta^2)r\,d\theta\,dr.
\]

<p>Substituting the velocity components:</p>

\[
u_r^2+u_\theta^2
=
\frac{V^2R^4}{r^4}
(\cos^2\theta+\sin^2\theta).
\]

<p>Using the trigonometric identity:</p>

\[
\cos^2\theta+\sin^2\theta=1,
\]

\[
K_f'=
\frac12\rho V^2R^4
\int_0^{2\pi}d\theta
\int_R^\infty r^{-3}\,dr.
\]

<p>The angular integral is:</p>

\[
\int_0^{2\pi}d\theta=2\pi.
\]

<p>The radial integral is:</p>

\[
\int_R^\infty r^{-3}\,dr
=
\left[-\frac1{2r^2}\right]_R^\infty
=
\frac1{2R^2}.
\]

<p>Therefore:</p>

\[
K_f'=
\frac12\rho V^2R^4
(2\pi)\frac1{2R^2}.
\]

\[
K_f'=\frac12\rho\pi R^2V^2.
\]

<p>Define added mass through the equivalent kinetic energy:</p>

\[
K_f'=\frac12m_a'V^2.
\]

<p>Comparing the two expressions:</p>

\[
\boxed{m_a'=\rho\pi R^2}
\]

<p>Since \(R=D/2\):</p>

\[
\boxed{
m_a'=\rho\frac{\pi D^2}{4}
}
\]

<p>Thus, for this ideal cylinder:</p>

\[
\boxed{C_A=1}
\]

<h2>5.9 Independent derivation using pressure</h2>

<p>The linear acceleration-dependent pressure is obtained
from the unsteady Bernoulli equation:</p>

\[
p'=-\rho\frac{\partial\phi}{\partial t}.
\]

<p>At the cylinder surface:</p>

\[
\phi(R,\theta,t)=-VR\cos\theta.
\]

<p>Therefore:</p>

\[
p'=\rho R\dot V\cos\theta.
\]

<p>The horizontal pressure force per unit length is:</p>

\[
f_x=-R\int_0^{2\pi}p'\cos\theta\,d\theta.
\]

<p>Substitute the pressure expression:</p>

\[
f_x=
-\rho R^2\dot V
\int_0^{2\pi}\cos^2\theta\,d\theta.
\]

<p>Since:</p>

\[
\int_0^{2\pi}\cos^2\theta\,d\theta=\pi,
\]

<p>we obtain:</p>

\[
\boxed{f_x=-\rho\pi R^2\dot V}
\]

<p>The force opposes body acceleration.</p>

<p>This confirms the kinetic-energy derivation:</p>

\[
f_x=-m_a'\dot V.
\]

<h2>5.10 Added mass of different geometries</h2>

<table>
<tr><th>Geometry and motion</th><th>Ideal added-mass coefficient</th></tr>
<tr><td>Infinite circular cylinder, transverse translation</td>
<td>1</td></tr>
<tr><td>Sphere, translation</td><td>0.5</td></tr>
<tr><td>Infinite circular cylinder, axial translation</td>
<td>0 in ideal slip flow</td></tr>
</table>

<p>These theoretical values assume unbounded inviscid
fluid and the specified geometry and direction of motion.</p>

<p>Finite length, free surfaces, nearby walls and the
seabed can change the added mass.</p>

<h2>5.11 Froude-Krylov force</h2>

<p>Now consider a fixed body in accelerating incident flow.</p>

<p>Even without disturbance of the incident flow, a
pressure gradient exists in the surrounding fluid.</p>

<p>The incident pressure force is:</p>

\[
\mathbf F_{FK}=-\int_Sp_I\mathbf n\,dS.
\]

<p>Applying the divergence theorem:</p>

\[
\mathbf F_{FK}=-\int_V\nabla p_I\,dV.
\]

<p>For linear horizontal incident acceleration:</p>

\[
-\frac{\partial p_I}{\partial x}
=\rho\frac{\partial u_I}{\partial t}.
\]

<p>If the incident acceleration is approximately uniform
over the displaced volume:</p>

\[
\boxed{
F_{FK}=\rho V\frac{\partial u_I}{\partial t}
}
\]

<p>This is the Froude-Krylov contribution.</p>

<h2>5.12 Total inertia force</h2>

<p>The presence of the body also disturbs the accelerating
fluid, creating an additional acceleration-related force.</p>

<p>For a fixed slender body:</p>

\[
F_A=C_A\rho V\frac{\partial u_I}{\partial t}.
\]

<p>The total inertia force is:</p>

\[
F_I=F_{FK}+F_A.
\]

\[
F_I=
\rho V\frac{\partial u_I}{\partial t}
+
C_A\rho V\frac{\partial u_I}{\partial t}.
\]

\[
F_I=(1+C_A)\rho V
\frac{\partial u_I}{\partial t}.
\]

<p>Define the inertia coefficient:</p>

\[
\boxed{C_M=1+C_A}
\]

<p>Therefore:</p>

\[
\boxed{
F_I=C_M\rho V\frac{\partial u_I}{\partial t}
}
\]

<p>For an ideal circular cylinder:</p>

\[
C_A=1,\qquad C_M=2.
\]

<div class="warning">

<p>Do not confuse the added-mass coefficient with the
total inertia coefficient.</p>

\[
C_A\ne C_M.
\]

<p>Using \(C_A=1\) in place of \(C_M=2\) for the ideal
fixed-cylinder inertia force would underestimate that
force by a factor of two.</p>

</div>

<h2>5.13 Moving body in accelerating flow</h2>

<p>For a moving body, distinguish incident fluid
acceleration and body acceleration.</p>

<p>A simplified slender-body inertia model is:</p>

\[
F_I=
\rho V\dot u+
C_A\rho V(\dot u-\ddot x).
\]

<p>Expanding:</p>

\[
\boxed{
F_I=C_M\rho V\dot u-C_A\rho V\ddot x
}
\]

<p>For a fixed body:</p>

\[
\ddot x=0,
\]

\[
F_I=C_M\rho V\dot u.
\]

<p>For a moving body in stationary fluid:</p>

\[
\dot u=0,
\]

\[
F_I=-C_A\rho V\ddot x.
\]

<p>The two limiting cases recover the fixed-body excitation
and moving-body added-mass reaction respectively.</p>

<h2>5.14 Worked example: cylinder added mass</h2>

<div class="worked-example">

<p>Consider a submerged circular cylinder:</p>

\[
D=4\ \mathrm m,\qquad L=40\ \mathrm m.
\]

\[
\rho=1025\ \mathrm{kg/m^3},\qquad C_A=1.
\]

<p>Cross-sectional area:</p>

\[
A_c=\frac{\pi D^2}{4}
=4\pi.
\]

\[
A_c=12.566\ \mathrm{m^2}.
\]

<p>Added mass per unit length:</p>

\[
m_a'=1025(12.566).
\]

\[
\boxed{m_a'=12880.5\ \mathrm{kg/m}}
\]

<p>Total idealised added mass:</p>

\[
m_a=m_a'L.
\]

\[
\boxed{m_a\approx515221\ \mathrm{kg}}
\]

<p>If the cylinder accelerates at \(0.5\ \mathrm{m/s^2}\)
through otherwise stationary water:</p>

\[
F_A=-m_a(0.5).
\]

\[
\boxed{F_A\approx-257.61\ \mathrm{kN}}
\]

<p>The infinite-cylinder coefficient has been applied
over the finite length as an engineering approximation.</p>

</div>

<h2>5.15 Effect on structural natural frequency</h2>

<p>Consider a submerged single-degree-of-freedom system:</p>

\[
(m_s+m_a)\ddot x+c\dot x+Kx=F(t).
\]

<p>Ignoring damping for the natural-frequency calculation:</p>

\[
\boxed{
\omega_{n,\mathrm{wet}}=
\sqrt{\frac{K}{m_s+m_a}}
}
\]

<p>In the absence of hydrodynamic added mass:</p>

\[
\omega_{n,\mathrm{dry}}=
\sqrt{\frac K{m_s}}.
\]

<p>The frequency ratio is:</p>

\[
\boxed{
\frac{\omega_{n,\mathrm{wet}}}
{\omega_{n,\mathrm{dry}}}
=
\frac1{\sqrt{1+m_a/m_s}}
}
\]

<p>For unchanged stiffness, added mass lowers natural
frequency and increases natural period.</p>

<h2>5.16 Worked example: wet natural frequency</h2>

<div class="worked-example">

\[
m_s=200000\ \mathrm{kg}
\]

\[
m_a=100000\ \mathrm{kg}
\]

\[
K=8\times10^6\ \mathrm{N/m}.
\]

<p>Dry natural frequency:</p>

\[
f_{n,\mathrm{dry}}=
\frac1{2\pi}
\sqrt{\frac{8\times10^6}{200000}}.
\]

\[
\boxed{f_{n,\mathrm{dry}}=1.007\ \mathrm{Hz}}
\]

<p>Wet natural frequency:</p>

\[
f_{n,\mathrm{wet}}=
\frac1{2\pi}
\sqrt{\frac{8\times10^6}{300000}}.
\]

\[
\boxed{f_{n,\mathrm{wet}}=0.822\ \mathrm{Hz}}
\]

<p>Percentage reduction:</p>

\[
100\left(1-\sqrt{\frac23}\right).
\]

\[
\boxed{18.35\%}
\]

</div>

<h2>5.17 Added-mass matrix</h2>

<p>For a three-dimensional body, acceleration in one
direction may produce forces or moments in other
directions.</p>

<p>Marine rigid-body motion is commonly described using
six degrees of freedom:</p>

<table>
<tr><th>Translation</th><th>Rotation</th></tr>
<tr><td>Surge</td><td>Roll</td></tr>
<tr><td>Sway</td><td>Pitch</td></tr>
<tr><td>Heave</td><td>Yaw</td></tr>
</table>

<p>Define the generalised displacement vector:</p>

\[
\mathbf q=
[x,y,z,\phi,\theta,\psi]^T.
\]

<p>The linear added-mass reaction is:</p>

\[
\boxed{
\mathbf F_A=-\mathbf A\ddot{\mathbf q}
}
\]

<p>Here \(\mathbf A\) is the six-by-six added-mass matrix.</p>

<p>The off-diagonal terms represent coupling between
different degrees of freedom.</p>

<p>For ideal potential-flow formulations, reciprocity
typically gives a symmetric added-mass matrix.</p>

<h2>5.18 Free-surface and radiation effects</h2>

<p>A floating body oscillating near a free surface can
generate outgoing waves.</p>

<p>These radiated waves influence both the effective
inertia and the hydrodynamic damping.</p>

<p>For linear harmonic motion, the frequency-domain
equation can be written:</p>

\[
\left[
-\omega^2(\mathbf M+\mathbf A(\omega))
+i\omega\mathbf B(\omega)
+\mathbf K
\right]\widehat{\mathbf q}
=
\widehat{\mathbf F}_{exc}.
\]

<p>Where:</p>

<ul>
<li>M is the structural mass matrix.</li>
<li>A is the frequency-dependent added-mass matrix.</li>
<li>B is the radiation damping matrix.</li>
<li>K is the restoring stiffness matrix.</li>
</ul>

<p>This formulation is fundamental to floating offshore
platforms and wave-energy systems.</p>

<h2>5.19 Interactive added-mass calculator</h2>

<div class="worked-example">

<label>Diameter (m)</label>
<input id="amD" type="number" value="4" step="0.1">

<label>Submerged length (m)</label>
<input id="amL" type="number" value="40">

<label>Fluid density (kg/m³)</label>
<input id="amRho" type="number" value="1025">

<label>Added-mass coefficient</label>
<input id="amCA" type="number" value="1" step="0.1">

<label>Structural mass (kg)</label>
<input id="amMass" type="number" value="500000">

<label>Structural stiffness (N/m)</label>
<input id="amK" type="number" value="8000000">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const D=get('amD');
const L=get('amL');
const rho=get('amRho');
const CA=get('amCA');
const m=get('amMass');
const K=get('amK');
const out=document.getElementById('amResult');

if(!(D&gt;0 &amp;&amp; L&gt;0 &amp;&amp; rho&gt;0
&amp;&amp; CA&gt;=0 &amp;&amp; m&gt;0 &amp;&amp; K&gt;0)){
out.textContent='Enter valid physical parameters.';
return;
}

const ma=CA*rho*Math.PI*D*D*L/4;
const fd=Math.sqrt(K/m)/(2*Math.PI);
const fw=Math.sqrt(K/(m+ma))/(2*Math.PI);

out.innerHTML=
'Added mass: '+ma.toFixed(2)+' kg&lt;br&gt;'
+'Added mass per length: '+(ma/L).toFixed(2)+' kg/m&lt;br&gt;'
+'Inertia coefficient: '+(1+CA).toFixed(3)+'&lt;br&gt;'
+'Dry frequency: '+fd.toFixed(4)+' Hz&lt;br&gt;'
+'Wet frequency: '+fw.toFixed(4)+' Hz&lt;br&gt;'
+'Frequency reduction: '+(100*(1-fw/fd)).toFixed(2)+'%';
">Calculate added mass</button>

<pre id="amResult">Results appear here.</pre>

</div>

<h2>5.20 Python implementation</h2>

<pre><code class="language-python">
import numpy as np


def cylinder_added_mass(
    diameter,
    length,
    rho=1025.0,
    CA=1.0
):
    if min(diameter, length, rho) &lt;= 0:
        raise ValueError("Positive dimensions required")

    if CA &lt; 0:
        raise ValueError("CA must be nonnegative")

    volume = np.pi*diameter**2*length/4

    return CA*rho*volume


def natural_frequency(mass, stiffness, added_mass=0):

    if mass &lt;= 0 or stiffness &lt;= 0:
        raise ValueError("Invalid mass or stiffness")

    if added_mass &lt; 0:
        raise ValueError("Invalid constant added mass")

    return np.sqrt(
        stiffness/(mass+added_mass)
    )/(2*np.pi)


ma = cylinder_added_mass(4, 40)

print("Added mass:", ma)

print(
    "Wet natural frequency:",
    natural_frequency(500000, 8e6, ma)
)

assert np.isclose(
    cylinder_added_mass(8, 40),
    4*cylinder_added_mass(4, 40)
)
</code></pre>

<h2>5.21 Python: added-mass sensitivity</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

mass_ratio = np.linspace(0, 5, 500)

frequency_ratio = 1/np.sqrt(1+mass_ratio)

period_ratio = np.sqrt(1+mass_ratio)

plt.plot(
    mass_ratio,
    frequency_ratio,
    label="Wet/dry frequency"
)

plt.plot(
    mass_ratio,
    period_ratio,
    label="Wet/dry period"
)

plt.xlabel("Added mass / structural mass")
plt.ylabel("Normalised response")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>5.22 Examination practice</h2>

<details>
<summary>Question 1: Explain why added mass exists
even in an inviscid fluid.</summary>

<p>Accelerating a submerged body requires acceleration
of the surrounding fluid. The resulting unsteady
pressure distribution produces a reaction force,
without requiring viscosity.</p>

</details>

<details>
<summary>Question 2: What is the ideal transverse
added-mass coefficient of a circular cylinder?</summary>

\[
C_A=1.
\]

<p>The corresponding total inertia coefficient is:</p>

\[
C_M=2.
\]

</details>

<details>
<summary>Question 3: What happens to cylinder added
mass when diameter doubles?</summary>

<p>For unchanged length, density and coefficient:</p>

\[
m_a\propto D^2.
\]

\[
m_{a,2}=4m_{a,1}.
\]

</details>

<details>
<summary>Question 4: Added mass equals structural
mass. Determine the wet/dry frequency ratio.</summary>

\[
\frac{f_{\mathrm{wet}}}{f_{\mathrm{dry}}}
=
\frac1{\sqrt{1+1}}.
\]

\[
\boxed{0.7071}
\]

</details>

<div class="chapter-summary">

\[
m_a=C_A\rho V
\]

\[
m_a'=C_A\rho\frac{\pi D^2}{4}
\]

\[
C_M=1+C_A
\]

\[
F_I=C_M\rho V\dot u-C_A\rho V\ddot x
\]

\[
f_{n,\mathrm{wet}}=
\frac1{2\pi}\sqrt{\frac K{m_s+m_a}}
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Morison equation",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the derivation and assumptions of Morison loading.</li>
<li>Calculate combined drag and inertia forces.</li>
<li>Determine the phase of maximum hydrodynamic loading.</li>
<li>Apply linear wave kinematics to submerged cylinders.</li>
<li>Combine wave and current velocities correctly.</li>
<li>Calculate forces on inclined and horizontal members.</li>
<li>Implement distributed Morison loading in Python.</li>
</ul>
</div>

<h2>6.1 Introduction</h2>

<p>Morison's equation is an engineering model for
estimating hydrodynamic forces on slender structures
subjected to unsteady fluid motion.</p>

<p>It combines two principal mechanisms:</p>

<ul>
<li>Velocity-dependent drag.</li>
<li>Acceleration-dependent inertia.</li>
</ul>

\[
\boxed{f=f_D+f_I}
\]

<p>For a fixed circular cylinder in normal flow:</p>

\[
\boxed{
f=
\frac12\rho C_DD u|u|
+
\rho C_M\frac{\pi D^2}{4}
\frac{\partial u}{\partial t}
}
\]

<p>The result is force per unit actual cylinder length,
measured in N/m.</p>

<h2>6.2 Physical assumptions</h2>

<ul>
<li>The structural member is sufficiently slender relative
to the incident wavelength.</li>
<li>Incident-flow kinematics can be estimated without
explicitly resolving wave scattering by the member.</li>
<li>Drag and inertia coefficients represent the relevant
flow regime and geometry.</li>
<li>The local flow can be decomposed into components
normal and parallel to the member.</li>
<li>Wake interaction and shielding are either negligible
or represented through appropriate corrections.</li>
</ul>

<p>Morison's equation does not automatically account for
wave breaking, impact loading, strong diffraction,
complex shielding or fully coupled vortex-induced motion.</p>

<h2>6.3 Dimensional consistency</h2>

<p>Drag term:</p>

\[
[\rho D u^2]
=
\frac{M}{L^3}L\frac{L^2}{T^2}.
\]

\[
[\rho D u^2]=MT^{-2}.
\]

<p>Inertia term:</p>

\[
[\rho D^2\dot u]
=
\frac{M}{L^3}L^2\frac{L}{T^2}.
\]

\[
[\rho D^2\dot u]=MT^{-2}.
\]

<p>Both have units:</p>

\[
\boxed{\mathrm{N/m}=\mathrm{kg/s^2}}
\]

<h2>6.4 Sinusoidal incident flow</h2>

<p>Consider:</p>

\[
u=U_m\sin\psi,
\qquad
\psi=\omega t-kx.
\]

<p>At a fixed spatial position:</p>

\[
\frac{\partial u}{\partial t}
=\omega U_m\cos\psi.
\]

<p>Substituting into Morison's equation:</p>

\[
f=
\frac12\rho C_DDU_m^2
\sin\psi|\sin\psi|
+
\rho C_M\frac{\pi D^2}{4}
\omega U_m\cos\psi.
\]

<p>Define the drag amplitude:</p>

\[
A_D=\frac12\rho C_DDU_m^2.
\]

<p>Define the inertia amplitude:</p>

\[
A_I=\rho C_M\frac{\pi D^2}{4}
\omega U_m.
\]

<p>Then:</p>

\[
\boxed{
f(\psi)=A_D\sin\psi|\sin\psi|
+A_I\cos\psi
}
\]

<h2>6.5 Phase relationship</h2>

<table>
<tr><th>Phase</th><th>Velocity</th><th>Acceleration</th><th>Force</th></tr>
<tr><td>0 degrees</td><td>0</td><td>Maximum positive</td>
<td>\(A_I\)</td></tr>
<tr><td>90 degrees</td><td>Maximum positive</td><td>0</td>
<td>\(A_D\)</td></tr>
<tr><td>180 degrees</td><td>0</td><td>Maximum negative</td>
<td>\(-A_I\)</td></tr>
<tr><td>270 degrees</td><td>Maximum negative</td><td>0</td>
<td>\(-A_D\)</td></tr>
</table>

<p>The inertia component leads the velocity by
90 degrees under the adopted phase convention.</p>

<div class="warning">

<p>The maximum combined force is not generally:</p>

\[
f_{\max}\ne A_D+A_I.
\]

<p>The component maxima do not occur simultaneously.</p>

</div>

<h2>6.6 Analytical maximum combined force</h2>

<p>For positive drag and inertia amplitudes, the maximum
positive force occurs in the first quadrant or at its
boundary.</p>

<p>Within the first quadrant:</p>

\[
f=A_D\sin^2\psi+A_I\cos\psi.
\]

<p>Differentiate with respect to phase:</p>

\[
\frac{df}{d\psi}
=
2A_D\sin\psi\cos\psi
-A_I\sin\psi.
\]

<p>Factorise:</p>

\[
\frac{df}{d\psi}
=
\sin\psi(2A_D\cos\psi-A_I).
\]

<p>Stationary points satisfy:</p>

\[
\sin\psi=0
\]

<p>or:</p>

\[
2A_D\cos\psi-A_I=0.
\]

<p>Therefore, the interior maximum phase is:</p>

\[
\boxed{
\psi_{\max}=
\cos^{-1}\left(\frac{A_I}{2A_D}\right)
}
\]

<p>This interior solution exists only when:</p>

\[
A_I\le2A_D.
\]

<p>Substituting:</p>

\[
\sin^2\psi_{\max}
=
1-\frac{A_I^2}{4A_D^2}.
\]

<p>The maximum force becomes:</p>

\[
f_{\max}
=
A_D\left(
1-\frac{A_I^2}{4A_D^2}
\right)
+
A_I\frac{A_I}{2A_D}.
\]

<p>Simplifying:</p>

\[
\boxed{
f_{\max}=A_D+\frac{A_I^2}{4A_D}
}
\]

<p>For the inertia-dominated case with \(A_I\ge2A_D\),
the maximum occurs at zero phase:</p>

\[
\boxed{f_{\max}=A_I}
\]

<p>The complete result is:</p>

\[
\boxed{
f_{\max}=
\begin{cases}
A_I,&amp;A_I\ge2A_D,\\
A_D+\dfrac{A_I^2}{4A_D},&amp;A_I&lt;2A_D.
\end{cases}
}
\]

<p>This analytical result applies to zero-mean sinusoidal
normal flow with constant coefficients and the specified
drag-inertia phase relationship.</p>

<h2>6.7 Worked example: combined force</h2>

<div class="worked-example">

<p>Consider:</p>

\[
D=2\ \mathrm m,\quad U_m=3\ \mathrm{m/s}.
\]

\[
T=12\ \mathrm s,\quad
\rho=1025\ \mathrm{kg/m^3}.
\]

\[
C_D=1,\qquad C_M=2.
\]

<p>Angular frequency:</p>

\[
\omega=\frac{2\pi}{12}
=0.5236\ \mathrm{rad/s}.
\]

<p>Drag amplitude:</p>

\[
A_D=\frac12(1025)(1)(2)(3)^2.
\]

\[
\boxed{A_D=9225\ \mathrm{N/m}}
\]

<p>Inertia amplitude:</p>

\[
A_I=
1025(2)\frac{\pi(2)^2}{4}
(0.5236)(3).
\]

\[
\boxed{A_I\approx10116.3\ \mathrm{N/m}}
\]

<p>Since \(A_I&lt;2A_D\), an interior maximum exists.</p>

\[
\psi_{\max}
=
\cos^{-1}\left(\frac{10116.3}{18450}\right).
\]

\[
\boxed{\psi_{\max}\approx56.75^\circ}
\]

<p>The maximum combined force is:</p>

\[
f_{\max}
=
9225+\frac{10116.3^2}{4(9225)}.
\]

\[
\boxed{f_{\max}\approx11.998\ \mathrm{kN/m}}
\]

<p>Simply adding the separate amplitudes would give
approximately 19.34 kN/m, which is not the actual
maximum of this force history.</p>

</div>

<h2>6.8 Linear wave kinematics</h2>

<p>Consider a regular progressive wave with:</p>

\[
\eta=a\sin(\omega t-kx).
\]

<p>The vertical coordinate is measured from mean water
level, with:</p>

\[
z=0\quad\text{at mean water level},
\]

\[
z=-d\quad\text{at the seabed}.
\]

<p>The dispersion equation is:</p>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

<p>Define the depth-dependent factor:</p>

\[
Q(z)=\frac{\cosh[k(z+d)]}{\sinh(kd)}.
\]

<p>Horizontal velocity:</p>

\[
u=a\omega Q(z)\sin\psi.
\]

<p>Horizontal acceleration:</p>

\[
\dot u=a\omega^2Q(z)\cos\psi.
\]

<p>Substitute into Morison's equation:</p>

\[
\boxed{
f_D(z,t)=
\frac12\rho C_DDa^2\omega^2Q^2(z)
\sin\psi|\sin\psi|
}
\]

\[
\boxed{
f_I(z,t)=
\rho C_M\frac{\pi D^2}{4}
a\omega^2Q(z)\cos\psi
}
\]

<p>Notice that drag depends on the square of the
depth-dependent velocity factor, while inertia
depends linearly on it.</p>

<h2>6.9 Vertical distribution of loading</h2>

<p>In deep water:</p>

\[
Q(z)\approx e^{kz}.
\]

<p>Therefore:</p>

\[
f_D\propto e^{2kz},
\]

\[
f_I\propto e^{kz}.
\]

<p>Drag decays more rapidly with depth than inertia.</p>

<p>This is one reason why different parts of a deep
offshore structure may experience different relative
contributions from drag and inertia.</p>

<svg viewBox="0 0 700 360" width="100%">
<g stroke="#94a3b8" stroke-width="1">
<line x1="100" y1="35" x2="100" y2="315"/>
<line x1="100" y1="315" x2="650" y2="315"/>
<line x1="100" y1="35" x2="650" y2="35"
stroke-dasharray="5 5"/>
<line x1="100" y1="175" x2="650" y2="175"
stroke-dasharray="5 5"/>
</g>

<path d="M620 35 C350 100 220 200 140 315"
stroke="#ea580c" stroke-width="3" fill="none"/>

<path d="M620 35 C230 90 120 210 103 315"
stroke="#2563eb" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14">
<text x="15" y="40">Surface</text>
<text x="20" y="320">Depth</text>
<text x="250" y="350">Normalised force amplitude</text>
<text x="350" y="115" fill="#ea580c">Inertia</text>
<text x="180" y="145" fill="#2563eb">Drag</text>
</g>
</svg>

<p>The figure illustrates the qualitative deep-water
decay of the separate force amplitudes.</p>

<h2>6.10 Combined waves and current</h2>

<p>Let a steady current be represented by \(U_c(z)\).</p>

<p>The total horizontal velocity is:</p>

\[
u_{\mathrm{total}}=U_c+u_w.
\]

<p>For a time-independent current:</p>

\[
\frac{\partial u_{\mathrm{total}}}{\partial t}
=
\frac{\partial u_w}{\partial t}.
\]

<p>The simplified combined-loading equation is:</p>

\[
\boxed{
f=
\frac12\rho C_DD
(U_c+u_w)|U_c+u_w|
+
\rho C_M\frac{\pi D^2}{4}\dot u_w
}
\]

<p>It is generally incorrect to calculate wave drag and
current drag independently and then add them.</p>

\[
(U_c+u_w)|U_c+u_w|
\ne
U_c|U_c|+u_w|u_w|.
\]

<p>The nonlinear drag term must use the combined
relative velocity.</p>

<p>For strong currents, the wave kinematics and dispersion
relationship may also require wave-current interaction
corrections.</p>

<h2>6.11 Mean drag in non-reversing combined flow</h2>

<p>Assume:</p>

\[
U_c\ge U_m,
\qquad
u=U_c+U_m\sin\psi.
\]

<p>The velocity remains nonnegative.</p>

<p>Then:</p>

\[
u|u|=(U_c+U_m\sin\psi)^2.
\]

<p>Expanding:</p>

\[
u|u|=
U_c^2+
2U_cU_m\sin\psi+
U_m^2\sin^2\psi.
\]

<p>Using:</p>

\[
\sin^2\psi=\frac{1-\cos2\psi}{2},
\]

<p>we obtain:</p>

\[
u|u|=
U_c^2+\frac{U_m^2}{2}
+2U_cU_m\sin\psi
-\frac{U_m^2}{2}\cos2\psi.
\]

<p>Therefore the mean drag is:</p>

\[
\boxed{
\overline f_D=
\frac12\rho C_DD
\left(U_c^2+\frac{U_m^2}{2}\right)
}
\]

<p>The wave increases the mean drag even though its
mean velocity is zero.</p>

<p>This expansion is not valid when the combined
velocity reverses direction.</p>

<h2>6.12 Morison equation for moving members</h2>

<p>For a moving member in one-dimensional normal flow:</p>

\[
u_r=u-\dot x.
\]

<p>The relative drag force is:</p>

\[
f_D=\frac12\rho C_DD
(u-\dot x)|u-\dot x|.
\]

<p>The inertia force is:</p>

\[
f_I=
\rho A_c\dot u+
\rho C_AA_c(\dot u-\ddot x).
\]

<p>Using \(C_M=1+C_A\):</p>

\[
\boxed{
f=
\frac12\rho C_DD
(u-\dot x)|u-\dot x|
+
\rho C_MA_c\dot u
-
\rho C_AA_c\ddot x
}
\]

<p>The body-acceleration term may be transferred to
the left-hand side of the structural equation of motion
to form an effective mass.</p>

<h2>6.13 Three-dimensional member loading</h2>

<p>For a straight cylindrical member with unit tangent:</p>

\[
\mathbf e_s=
\frac{\mathbf r_2-\mathbf r_1}
{|\mathbf r_2-\mathbf r_1|}.
\]

<p>Define the normal projection matrix:</p>

\[
\boxed{
\mathbf P_n=
\mathbf I-\mathbf e_s\mathbf e_s^T
}
\]

<p>The normal fluid velocity is:</p>

\[
\mathbf u_n=\mathbf P_n\mathbf u.
\]

<p>The normal fluid acceleration is:</p>

\[
\mathbf a_n=\mathbf P_n\mathbf a.
\]

<p>For a fixed member:</p>

\[
\boxed{
\mathbf f=
\frac12\rho C_DD|\mathbf u_n|\mathbf u_n
+
\rho C_MA_c\mathbf a_n
}
\]

<p>This vector formulation is particularly useful for
offshore jacket structures with vertical, horizontal
and diagonal members.</p>

<h2>6.14 Inclined-member example</h2>

<p>Suppose a member lies in the x-z plane and makes
an angle theta with the positive x-direction:</p>

\[
\mathbf e_s=
(\cos\theta,0,\sin\theta).
\]

<p>Assume horizontal incident velocity only:</p>

\[
\mathbf u=(u,0,0).
\]

<p>The normal velocity is:</p>

\[
\mathbf u_n=
(u,0,0)
-u\cos\theta
(\cos\theta,0,\sin\theta).
\]

<p>Expanding:</p>

\[
\mathbf u_n=
(u\sin^2\theta,0,
-u\sin\theta\cos\theta).
\]

<p>The normal velocity magnitude is:</p>

\[
|\mathbf u_n|=|u||\sin\theta|.
\]

<p>The global x-component of drag becomes:</p>

\[
\boxed{
f_{D,x}=
\frac12\rho C_DD
u|u||\sin\theta|^3
}
\]

<p>The global x-component of inertia becomes:</p>

\[
\boxed{
f_{I,x}=
\rho C_MA_c\dot u\sin^2\theta
}
\]

<p>Drag and inertia therefore have different angular
dependence.</p>

<div class="warning">

<p>These simplified angle relationships assume that
incident velocity and acceleration are entirely horizontal.</p>

<p>In a real wave field, vertical particle velocity
and acceleration may contribute to normal loading,
particularly on horizontal and inclined members.</p>

<p>Use the full vector projection when these components
are significant.</p>

</div>

<h2>6.15 Horizontal members</h2>

<p>Consider a horizontal member parallel to the
direction of wave propagation:</p>

\[
\mathbf e_s=(1,0,0).
\]

<p>For purely horizontal incident velocity:</p>

\[
\mathbf u=(u,0,0),
\]

\[
\mathbf u_n=\mathbf 0.
\]

<p>Thus the normal crossflow drag is zero.</p>

<p>However, if vertical wave velocity exists:</p>

\[
\mathbf u=(u,0,w),
\]

<p>then:</p>

\[
\mathbf u_n=(0,0,w).
\]

<p>The member can experience vertical drag and inertia
even when the horizontal crossflow force is zero.</p>

<p>Vertical forces may also contribute to the global
overturning moment through horizontal lever arms.</p>

<h2>6.16 Interactive Morison force laboratory</h2>

<div class="worked-example">

<label>Diameter (m)</label>
<input id="morD" type="number" value="2" step="0.1">

<label>Velocity amplitude (m/s)</label>
<input id="morU" type="number" value="3" step="0.1">

<label>Period (s)</label>
<input id="morT" type="number" value="12" step="0.5">

<label>Drag coefficient</label>
<input id="morCD" type="number" value="1" step="0.1">

<label>Inertia coefficient</label>
<input id="morCM" type="number" value="2" step="0.1">

<label>Density (kg/m³)</label>
<input id="morRho" type="number" value="1025">

<label>Steady current (m/s)</label>
<input id="morCurrent" type="number" value="0" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const D=get('morD');
const U=get('morU');
const T=get('morT');
const CD=get('morCD');
const CM=get('morCM');
const rho=get('morRho');
const current=get('morCurrent');
const out=document.getElementById('morResult');

if(!(D&gt;0 &amp;&amp; U&gt;=0 &amp;&amp; T&gt;0
&amp;&amp; rho&gt;0 &amp;&amp; CD&gt;=0 &amp;&amp; CM&gt;=0)){
out.textContent='Invalid physical parameters.';
return;
}

const omega=2*Math.PI/T;
const A=Math.PI*D*D/4;
const drag=[];
const inertia=[];
const total=[];
let peak=-Infinity;
let minimum=Infinity;
let phase=0;

for(let i=0;i&lt;=720;i++){
const p=2*Math.PI*i/720;
const u=current+U*Math.sin(p);
const a=omega*U*Math.cos(p);
const fd=0.5*rho*CD*D*u*Math.abs(u);
const fi=rho*CM*A*a;
drag.push(fd);
inertia.push(fi);
total.push(fd+fi);

if(fd+fi&gt;peak){
peak=fd+fi;
phase=p*180/Math.PI;
}

minimum=Math.min(minimum,fd+fi);
}

const scale=Math.max(
1,
...drag.map(Math.abs),
...inertia.map(Math.abs),
...total.map(Math.abs)
);

const path=arr=>arr.map((v,i)=>
(i===0?'M':'L')
+(40+620*i/720).toFixed(2)+','
+(150-110*v/scale).toFixed(2)
).join(' ');

document.getElementById('morDragPath')
.setAttribute('d',path(drag));

document.getElementById('morInertiaPath')
.setAttribute('d',path(inertia));

document.getElementById('morTotalPath')
.setAttribute('d',path(total));

out.innerHTML=
'KC = '+(U*T/D).toFixed(3)+'&lt;br&gt;'
+'Maximum positive force = '+(peak/1000).toFixed(4)
+' kN/m&lt;br&gt;'
+'Minimum signed force = '+(minimum/1000).toFixed(4)
+' kN/m&lt;br&gt;'
+'Maximum absolute force = '
+(Math.max(Math.abs(peak),Math.abs(minimum))/1000)
.toFixed(4)+' kN/m&lt;br&gt;'
+'Phase of maximum positive force = '
+phase.toFixed(2)+' degrees';
">Calculate and plot force history</button>

<pre id="morResult">Results appear here.</pre>

<svg viewBox="0 0 700 320" width="100%">

<g stroke="#94a3b8" stroke-width="1">
<line x1="40" y1="20" x2="40" y2="280"/>
<line x1="40" y1="150" x2="660" y2="150"/>
<line x1="195" y1="20" x2="195" y2="280"
stroke-dasharray="4 4"/>
<line x1="350" y1="20" x2="350" y2="280"
stroke-dasharray="4 4"/>
<line x1="505" y1="20" x2="505" y2="280"
stroke-dasharray="4 4"/>
</g>

<path id="morDragPath" fill="none"
stroke="#2563eb" stroke-width="2"/>

<path id="morInertiaPath" fill="none"
stroke="#ea580c" stroke-width="2"/>

<path id="morTotalPath" fill="none"
stroke="#16a34a" stroke-width="3"/>

<g fill="currentColor" font-size="13">
<text x="35" y="300">0</text>
<text x="185" y="300">90</text>
<text x="335" y="300">180</text>
<text x="490" y="300">270</text>
<text x="640" y="300">360</text>
<text x="45" y="15">Normalised force history</text>
<text x="400" y="15" fill="#2563eb">Drag</text>
<text x="460" y="15" fill="#ea580c">Inertia</text>
<text x="540" y="15" fill="#16a34a">Total</text>
</g>

</svg>

</div>

<h2>6.17 Python: vector Morison equation</h2>

<pre><code class="language-python">
import numpy as np


def morison_force(
    velocity,
    acceleration,
    axis,
    diameter,
    rho=1025.0,
    CD=1.0,
    CM=2.0
):
    u = np.asarray(velocity, dtype=float)
    a = np.asarray(acceleration, dtype=float)
    e = np.asarray(axis, dtype=float)

    if e.shape != (3,):
        raise ValueError("Axis must be a 3D vector")

    if diameter &lt;= 0 or rho &lt;= 0:
        raise ValueError("Invalid physical parameters")

    if min(CD, CM) &lt; 0:
        raise ValueError("Invalid force coefficients")

    norm = np.linalg.norm(e)

    if norm == 0:
        raise ValueError("Zero member axis")

    e = e/norm

    P = np.eye(3)-np.outer(e, e)

    un = u @ P
    an = a @ P

    speed = np.linalg.norm(
        un, axis=-1, keepdims=True
    )

    area = np.pi*diameter**2/4

    drag = 0.5*rho*CD*diameter*speed*un

    inertia = rho*CM*area*an

    return drag, inertia, drag+inertia


FD, FI, F = morison_force(
    velocity=[2, 0, 0.4],
    acceleration=[0.3, 0, -0.1],
    axis=[1, 0, 1],
    diameter=1.5
)

print("Drag:", FD)
print("Inertia:", FI)
print("Total force per length:", F)

assert abs(np.dot(F, [1, 0, 1])) &lt; 1e-8
</code></pre>

<h2>6.18 Python: phase of maximum force</h2>

<pre><code class="language-python">
import numpy as np


def maximum_morison_force(AD, AI):

    if AD &lt; 0 or AI &lt; 0:
        raise ValueError("Amplitudes must be nonnegative")

    if AI &gt;= 2*AD:
        return AI, 0.0

    phase = np.arccos(AI/(2*AD))

    maximum = AD + AI**2/(4*AD)

    return maximum, phase


rho = 1025
D = 2
U = 3
T = 12
CD = 1
CM = 2

omega = 2*np.pi/T

AD = 0.5*rho*CD*D*U**2

AI = rho*CM*np.pi*D**2/4*omega*U

Fmax, phase = maximum_morison_force(AD, AI)

print("Maximum force:", Fmax)
print("Maximum phase:", np.degrees(phase))

# Independent numerical verification.
p = np.linspace(0, 2*np.pi, 100000)

force = (
    AD*np.sin(p)*np.abs(np.sin(p))
    + AI*np.cos(p)
)

assert np.isclose(
    Fmax,
    np.max(force),
    rtol=1e-6
)
</code></pre>

<h2>6.19 Coefficient selection and uncertainty</h2>

<p>The drag and inertia coefficients are not universal
material properties.</p>

<p>They depend on factors including:</p>

<ul>
<li>Reynolds number.</li>
<li>Keulegan-Carpenter number.</li>
<li>Oscillatory frequency parameter.</li>
<li>Surface roughness and marine growth.</li>
<li>Member proximity and shielding.</li>
<li>Structural motion.</li>
<li>Wave-current conditions.</li>
</ul>

<p>For coursework, use the coefficients specified by
the problem or the relevant lecture charts.</p>

<p>For engineering design, use applicable standards,
experimental data and validated hydrodynamic models.</p>

<h2>6.20 Examination practice</h2>

<details>
<summary>Question 1: Why is inertia nonzero when
fluid velocity is zero?</summary>

<p>Inertia depends on fluid acceleration rather than
velocity. In sinusoidal flow, acceleration reaches
its maximum when velocity passes through zero.</p>

</details>

<details>
<summary>Question 2: Derive the ratio of maximum drag
and inertia amplitudes.</summary>

\[
\frac{A_D}{A_I}
=
\frac{C_DKC}{\pi^2C_M}.
\]

</details>

<details>
<summary>Question 3: Drag amplitude is 10 kN/m and
inertia amplitude is 12 kN/m. Find the maximum
combined force.</summary>

\[
12&lt;2(10).
\]

\[
f_{\max}=10+\frac{12^2}{4(10)}.
\]

\[
\boxed{f_{\max}=13.6\ \mathrm{kN/m}}
\]

</details>

<details>
<summary>Question 4: Explain why wave drag and
current drag should not generally be added separately.</summary>

<p>Drag is nonlinear in velocity. The combined velocity
must be evaluated before applying the signed quadratic
drag expression.</p>

</details>

<div class="chapter-summary">

\[
f=
\frac12\rho C_DDu|u|
+\rho C_MA_c\dot u
\]

\[
C_M=1+C_A
\]

\[
\mathbf u_n=
(\mathbf I-\mathbf e_s\mathbf e_s^T)\mathbf u
\]

\[
f_{\max}=
\begin{cases}
A_I,&amp;A_I\ge2A_D,\\
A_D+A_I^2/(4A_D),&amp;A_I&lt;2A_D.
\end{cases}
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Diffraction",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of wave diffraction.</li>
<li>Identify when Morison loading becomes insufficient.</li>
<li>Formulate the linear diffraction boundary-value problem.</li>
<li>Understand Bessel and Hankel functions.</li>
<li>Derive the MacCamy-Fuchs cylinder force coefficient.</li>
<li>Calculate diffraction-induced base shear and moment.</li>
<li>Understand the small-cylinder and deep-water limits.</li>
</ul>
</div>

<h2>7.1 Physical meaning of diffraction</h2>

<p>When incident waves encounter a sufficiently large
structure, the structure modifies the surrounding wave field.</p>

<p>The incident waves generate a scattered wave field.</p>

<p>The total wave field is therefore the superposition of
incident and scattered waves:</p>

\[
\boxed{\phi=\phi_I+\phi_S}
\]

<p>Where:</p>

<ul>
<li>Incident potential describes the undisturbed waves.</li>
<li>Scattered potential describes the disturbance caused
by the fixed structure.</li>
</ul>

<p>Morison's equation uses incident-flow kinematics with
empirical force coefficients. It does not explicitly solve
the spatially modified wave field around a large structure.</p>

<h2>7.2 Diffraction parameter</h2>

\[
\boxed{\frac D\lambda}
\]

<p>The course uses the approximate screening criterion:</p>

\[
\frac D\lambda&gt;0.2
\]

<p>to identify significant linear diffraction effects.</p>

<p>Equivalently:</p>

\[
kD&gt;0.4\pi.
\]

<p>For a cylinder of radius R:</p>

\[
kR&gt;0.2\pi.
\]

<p>The threshold is an engineering guideline.
Diffraction and viscous effects can coexist, particularly
outside the small-amplitude potential-flow assumptions.</p>

<h2>7.3 Linear diffraction assumptions</h2>

<p>The classical MacCamy-Fuchs solution considers:</p>

<ul>
<li>A fixed vertical circular cylinder.</li>
<li>A cylinder extending from the seabed through the
free surface.</li>
<li>Constant water depth.</li>
<li>Incompressible, inviscid and irrotational flow.</li>
<li>Small wave height relative to wavelength.</li>
<li>Small wave height relative to water depth.</li>
<li>Small wave height relative to cylinder diameter.</li>
<li>Linearised free-surface boundary conditions.</li>
</ul>

<p>The geometric restrictions may be written:</p>

\[
H\ll\lambda,\qquad H\ll d,\qquad H\ll D.
\]

<h2>7.4 Governing equation</h2>

<p>Because the flow is incompressible and irrotational:</p>

\[
\mathbf u=\nabla\phi.
\]

\[
\boxed{\nabla^2\phi=0}
\]

<p>In cylindrical coordinates:</p>

\[
\frac{\partial^2\phi}{\partial r^2}
+\frac1r\frac{\partial\phi}{\partial r}
+\frac1{r^2}
\frac{\partial^2\phi}{\partial\theta^2}
+\frac{\partial^2\phi}{\partial z^2}=0.
\]

<h2>7.5 Boundary conditions</h2>

<h3>Seabed</h3>

<p>The horizontal seabed is impermeable:</p>

\[
\boxed{
\frac{\partial\phi}{\partial z}=0
\quad\text{at }z=-d
}
\]

<h3>Linear dynamic free-surface condition</h3>

\[
\boxed{
\frac{\partial\phi}{\partial t}+g\eta=0
\quad\text{at }z=0
}
\]

<h3>Linear kinematic free-surface condition</h3>

\[
\boxed{
\frac{\partial\eta}{\partial t}
=
\frac{\partial\phi}{\partial z}
\quad\text{at }z=0
}
\]

<p>Combining these gives:</p>

\[
\boxed{
\frac{\partial^2\phi}{\partial t^2}
+g\frac{\partial\phi}{\partial z}=0
\quad\text{at }z=0
}
\]

<h3>Cylinder surface</h3>

<p>The fixed cylinder is impermeable:</p>

\[
\boxed{
\frac{\partial\phi}{\partial r}=0
\quad\text{at }r=R
}
\]

<p>Therefore:</p>

\[
\frac{\partial\phi_S}{\partial r}
=
-\frac{\partial\phi_I}{\partial r}.
\]

<h3>Radiation condition</h3>

<p>Scattered waves must propagate away from the structure
rather than arrive from infinity.</p>

<p>Using the harmonic convention \(e^{-i\omega t}\),
the Sommerfeld radiation condition is:</p>

\[
\boxed{
\lim_{r\to\infty}
\sqrt r
\left(
\frac{\partial\Phi_S}{\partial r}
-ik\Phi_S
\right)=0
}
\]

<p>Here capital Phi denotes the complex spatial amplitude.</p>

<h2>7.6 Complex harmonic representation</h2>

<p>For the diffraction derivation, use:</p>

\[
\phi=
\operatorname{Re}
\left\{
\Phi(r,\theta,z)e^{-i\omega t}
\right\}.
\]

<p>This convention represents the same physical waves
as the sine-phase convention used in earlier chapters,
provided the complex amplitude is assigned consistently.</p>

<p>The vertical structure satisfying the seabed and
free-surface conditions is:</p>

\[
Z(z)=
\frac{\cosh[k(z+d)]}{\cosh(kd)}.
\]

<p>Let:</p>

\[
\Phi=Z(z)P(r,\theta).
\]

<p>Since:</p>

\[
Z''=k^2Z,
\]

<p>Laplace's equation reduces to:</p>

\[
\boxed{
P_{rr}+\frac1rP_r+
\frac1{r^2}P_{\theta\theta}
+k^2P=0
}
\]

<p>This is the two-dimensional Helmholtz equation.</p>

<h2>7.7 Separation of variables</h2>

<p>Assume:</p>

\[
P(r,\theta)=R_n(r)\Theta_n(\theta).
\]

<p>The angular solution is periodic:</p>

\[
\Theta_n=\cos(n\theta)
\]

<p>or:</p>

\[
\Theta_n=\sin(n\theta).
\]

<p>The radial equation becomes:</p>

\[
r^2R_n''+rR_n'+
(k^2r^2-n^2)R_n=0.
\]

<p>Introducing:</p>

\[
q=kr,
\]

<p>gives:</p>

\[
\boxed{
q^2R_n''+qR_n'+(q^2-n^2)R_n=0
}
\]

<p>This is Bessel's differential equation.</p>

<h2>7.8 Bessel functions</h2>

<p>Two independent radial solutions are:</p>

\[
J_n(kr),\qquad Y_n(kr).
\]

<p>These are Bessel functions of the first and second
kinds respectively.</p>

<p>Unlike sine and cosine functions in Cartesian
coordinates, Bessel functions naturally describe
radial wave behaviour in cylindrical geometry.</p>

<p>The Hankel function of the first kind is:</p>

\[
\boxed{
H_n^{(1)}(q)=J_n(q)+iY_n(q)
}
\]

<p>For the \(e^{-i\omega t}\) time convention,
this represents outgoing cylindrical waves.</p>

<h2>7.9 Expansion of the incident wave</h2>

<p>Consider a plane wave propagating in the positive
x-direction:</p>

\[
e^{ikx}=e^{ikr\cos\theta}.
\]

<p>The Jacobi-Anger expansion gives:</p>

\[
e^{ikr\cos\theta}
=
\sum_{n=0}^{\infty}
\epsilon_n i^nJ_n(kr)\cos(n\theta).
\]

<p>Where:</p>

\[
\epsilon_n=
\begin{cases}
1,&amp;n=0,\\
2,&amp;n\ge1.
\end{cases}
\]

<p>Define the incident potential amplitude:</p>

\[
\Phi_I=
\frac{ag}{\omega}Z(z)
\sum_{n=0}^{\infty}
\epsilon_n i^nJ_n(kr)\cos(n\theta).
\]

<p>With the adopted complex time convention, this
potential corresponds to the earlier elevation
convention \(\eta=a\sin(\omega t-kx)\).</p>

<h2>7.10 Scattered-wave solution</h2>

<p>The outgoing scattered field can be represented as:</p>

\[
\Phi_S=
\frac{ag}{\omega}Z(z)
\sum_{n=0}^{\infty}
\epsilon_n i^nB_n
H_n^{(1)}(kr)\cos(n\theta).
\]

<p>The total potential is:</p>

\[
\Phi=
\frac{ag}{\omega}Z(z)
\sum_{n=0}^{\infty}
\epsilon_n i^n
\left[
J_n(kr)+B_nH_n^{(1)}(kr)
\right]\cos(n\theta).
\]

<h2>7.11 Applying the cylinder boundary condition</h2>

<p>At the cylinder surface:</p>

\[
\frac{\partial\Phi}{\partial r}=0.
\]

<p>For each angular mode:</p>

\[
kJ_n'(kR)+kB_nH_n^{(1)\prime}(kR)=0.
\]

<p>Dividing by k and rearranging:</p>

\[
\boxed{
B_n=
-\frac{J_n'(kR)}
{H_n^{(1)\prime}(kR)}
}
\]

<p>The resulting total potential is:</p>

\[
\boxed{
\Phi=
\frac{ag}{\omega}Z(z)
\sum_{n=0}^{\infty}
\epsilon_n i^n
\left[
J_n(kr)
-
\frac{J_n'(kR)}
{H_n^{(1)\prime}(kR)}
H_n^{(1)}(kr)
\right]\cos(n\theta)
}
\]

<p>This is the classical linear diffraction solution
for a surface-piercing circular cylinder.</p>

<h2>7.12 Pressure distribution</h2>

<p>Linear unsteady Bernoulli gives:</p>

\[
p'=-\rho\frac{\partial\phi}{\partial t}.
\]

<p>For the complex harmonic representation:</p>

\[
\boxed{
\widehat p=i\rho\omega\Phi
}
\]

<p>The horizontal force per unit cylinder length is:</p>

\[
\widehat f_x=
-R\int_0^{2\pi}
\widehat p(R,\theta,z)\cos\theta\,d\theta.
\]

<p>Substituting the modal expansion introduces integrals
of the form:</p>

\[
\int_0^{2\pi}
\cos(n\theta)\cos\theta\,d\theta.
\]

<p>By orthogonality, these vanish except when:</p>

\[
n=1.
\]

<p>For the first angular mode:</p>

\[
\int_0^{2\pi}\cos^2\theta\,d\theta=\pi.
\]

<p>Therefore only the first angular mode contributes
to the net linear horizontal force on the circular
cylinder.</p>

<h2>7.13 Derivation of the diffraction force amplitude</h2>

<p>Let:</p>

\[
q=kR.
\]

<p>The relevant first-mode radial factor is:</p>

\[
J_1(q)-
\frac{J_1'(q)}
{H_1^{(1)\prime}(q)}
H_1^{(1)}(q).
\]

<p>Combining the terms:</p>

\[
\frac{
J_1(q)H_1^{(1)\prime}(q)
-J_1'(q)H_1^{(1)}(q)
}
{H_1^{(1)\prime}(q)}.
\]

<p>The Bessel-Hankel Wronskian identity is:</p>

\[
J_1H_1^{(1)\prime}
-J_1'H_1^{(1)}
=
\frac{2i}{\pi q}.
\]

<p>Substitution into the pressure-force integral gives
the complex force amplitude:</p>

\[
\boxed{
\widehat f_x(z)=
\frac{4i\rho ga}{kH_1^{(1)\prime}(q)}
Z(z)
}
\]

<p>The magnitude is:</p>

\[
\boxed{
|\widehat f_x(z)|=
\frac{4\rho ga}{k}
\frac{Z(z)}
{\sqrt{J_1'(q)^2+Y_1'(q)^2}}
}
\]

<h2>7.14 Modified inertia coefficient</h2>

<p>The force amplitude may be expressed using a
diffraction-modified inertia coefficient:</p>

\[
|\widehat f_x(z)|
=
\rho C_M^*A_cagkZ(z).
\]

<p>Here:</p>

\[
A_c=\pi R^2.
\]

<p>Comparing this with the exact diffraction force
amplitude gives:</p>

\[
\boxed{
C_M^*=
\frac{4}
{\pi(kR)^2
\sqrt{J_1'(kR)^2+Y_1'(kR)^2}}
}
\]

<p>This coefficient represents the magnitude of the
linear diffraction correction.</p>

<p>For time-history calculations, the complex coefficient
must also retain the diffraction-induced phase shift:</p>

\[
\boxed{
\mathcal C_M^*=
\frac{4i}
{\pi(kR)^2H_1^{(1)\prime}(kR)}
}
\]

\[
C_M^*=|\mathcal C_M^*|.
\]

<p>Using only its magnitude is sufficient for the maximum
single-cylinder harmonic force, but not for general
phase-sensitive multi-structure loading.</p>

<h2>7.15 Small-cylinder limit</h2>

<p>For small q:</p>

\[
J_1(q)\sim\frac q2,
\]

\[
Y_1(q)\sim-\frac{2}{\pi q}.
\]

<p>Differentiating:</p>

\[
J_1'(q)\sim\frac12,
\]

\[
Y_1'(q)\sim\frac{2}{\pi q^2}.
\]

<p>Therefore:</p>

\[
\sqrt{J_1'(q)^2+Y_1'(q)^2}
\sim\frac{2}{\pi q^2}.
\]

<p>Substitute into the modified inertia coefficient:</p>

\[
C_M^*
\sim
\frac4{\pi q^2}
\frac{\pi q^2}{2}.
\]

\[
\boxed{
\lim_{kR\to0}C_M^*=2
}
\]

<p>The linear diffraction solution therefore recovers
the ideal slender-cylinder inertia coefficient.</p>

<h2>7.16 Integrated diffraction base shear</h2>

<p>The force amplitude per unit length is:</p>

\[
f_0(z)=
\rho C_M^*A_cagk
\frac{\cosh[k(z+d)]}{\cosh(kd)}.
\]

<p>Integrate over the mean submerged length:</p>

\[
F_0=\int_{-d}^{0}f_0(z)\,dz.
\]

<p>Introduce:</p>

\[
y=z+d.
\]

<p>The integration becomes:</p>

\[
F_0=
\frac{\rho C_M^*A_cagk}{\cosh(kd)}
\int_0^d\cosh(ky)\,dy.
\]

<p>Since:</p>

\[
\int\cosh(ky)\,dy=\frac{\sinh(ky)}k,
\]

<p>we obtain:</p>

\[
F_0=
\rho C_M^*A_cag
\frac{\sinh(kd)}{\cosh(kd)}.
\]

\[
\boxed{
F_0=\rho C_M^*A_cag\tanh(kd)
}
\]

<p>Using the dispersion equation:</p>

\[
g\tanh(kd)=\frac{\omega^2}{k},
\]

<p>an equivalent expression is:</p>

\[
\boxed{
F_0=\rho C_M^*A_c
\frac{a\omega^2}{k}
}
\]

<h2>7.17 Integrated diffraction overturning moment</h2>

<p>The moment amplitude about the seabed is:</p>

\[
M_0=
\int_{-d}^{0}(z+d)f_0(z)\,dz.
\]

<p>Using y measured from the seabed:</p>

\[
M_0=
\frac{\rho C_M^*A_cagk}{\cosh(kd)}
\int_0^d y\cosh(ky)\,dy.
\]

<p>Integrate by parts:</p>

\[
\int y\cosh(ky)\,dy
=
\frac{y\sinh(ky)}k
-\frac{\cosh(ky)}{k^2}.
\]

<p>Evaluate the limits:</p>

\[
\int_0^d y\cosh(ky)\,dy
=
\frac{d\sinh(kd)}k
-\frac{\cosh(kd)-1}{k^2}.
\]

<p>Substitution gives:</p>

\[
\boxed{
M_0=
\rho C_M^*A_cag
\left[
d\tanh(kd)
-\frac{1-\operatorname{sech}(kd)}k
\right]
}
\]

<p>An equivalent expression is:</p>

\[
\boxed{
M_0=
\frac{\rho C_M^*A_cag}{k}
\left[
kd\tanh(kd)+\operatorname{sech}(kd)-1
\right]
}
\]

<h2>7.18 Worked example: Tutorial Sheet 5</h2>

<div class="worked-example">

<p>A large vertical cylinder extends from the seabed
through the free surface.</p>

\[
D=30\ \mathrm m,\qquad d=20\ \mathrm m.
\]

\[
T=6\ \mathrm s,\qquad H=4\ \mathrm m.
\]

<p>Wave amplitude:</p>

\[
a=\frac H2=2\ \mathrm m.
\]

<p>Angular frequency:</p>

\[
\omega=\frac{2\pi}{6}
=1.0472\ \mathrm{rad/s}.
\]

<p>Solve:</p>

\[
\omega^2=gk\tanh(20k).
\]

<p>The course solution uses approximately:</p>

\[
k=0.114\ \mathrm{m^{-1}}.
\]

<p>Wavelength:</p>

\[
\lambda=\frac{2\pi}{k}
\approx55.1\ \mathrm m.
\]

<p>Relative diameter:</p>

\[
\frac D\lambda\approx0.54.
\]

<p>Therefore diffraction is significant.</p>

<p>The tutorial obtains a modified inertia coefficient
from the course graph of approximately:</p>

\[
C_M^*\approx0.7.
\]

<p>The course solution reports approximately:</p>

\[
\boxed{F_{\max}=9.5\ \mathrm{MN}}
\]

\[
\boxed{M_{\max}=121.7\ \mathrm{MN\,m}}
\]

<p>These are the rounded tutorial results. Direct evaluation
of the Bessel-function coefficient and use of a specified
water density may produce different numerical values.</p>

<p>The following Python implementation calculates the
coefficient directly instead of reading it from a graph.</p>

<h3>Accuracy considerations</h3>

\[
\frac H\lambda\approx0.073,
\]

\[
\frac Hd=0.2,
\]

\[
\frac HD\approx0.133.
\]

<p>The wave height is not asymptotically small compared
with every characteristic dimension. The linear
diffraction result should therefore be interpreted
with appropriate caution.</p>

</div>

<h2>7.19 Lighthill's deep-water inertia load</h2>

<p>For a slender cylinder in deep water:</p>

\[
u=a\omega e^{kz}\sin\psi.
\]

<p>Hence:</p>

\[
\dot u=a\omega^2e^{kz}\cos\psi.
\]

<p>Using the ideal inertia coefficient \(C_M=2\):</p>

\[
f_I=2\rho A_ca\omega^2e^{kz}\cos\psi.
\]

<p>Integrate from infinite depth to mean water level:</p>

\[
F_I=
2\rho A_ca\omega^2\cos\psi
\int_{-\infty}^{0}e^{kz}\,dz.
\]

<p>The integral is:</p>

\[
\int_{-\infty}^{0}e^{kz}\,dz=\frac1k.
\]

<p>Therefore:</p>

\[
F_I=
2\rho A_ca\frac{\omega^2}{k}\cos\psi.
\]

<p>Using the deep-water dispersion relation:</p>

\[
\omega^2=gk,
\]

<p>we obtain:</p>

\[
\boxed{
F_I=2\rho gaA_c\cos\psi
}
\]

<p>For a circular cylinder:</p>

\[
\boxed{
F_I=
2\rho ga\frac{\pi D^2}{4}\cos\psi
}
\]

<p>At x = 0, this is the deep-water inertia expression
requested in the second part of Tutorial Sheet 5.</p>

<h2>7.20 Python: MacCamy-Fuchs solver</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq
from scipy.special import jvp, yvp


def wave_number(T, d, g=9.81):

    if min(T, d, g) &lt;= 0:
        raise ValueError("Positive parameters required")

    omega = 2*np.pi/T

    def residual(k):
        return g*k*np.tanh(k*d)-omega**2

    upper = omega**2/g

    while residual(upper) &lt; 0:
        upper *= 2

    return brentq(residual, 0, upper)


def diffraction_coefficient(k, D):

    if min(k, D) &lt;= 0:
        raise ValueError("Positive k and D required")

    q = k*D/2

    Jprime = jvp(1, q, 1)
    Yprime = yvp(1, q, 1)

    complex_CM = (
        4j/(np.pi*q**2*(Jprime+1j*Yprime))
    )

    return complex_CM


def diffraction_loads(
    D,
    d,
    T,
    H,
    rho=1025.0,
    g=9.81
):

    if min(D, d, T, rho, g) &lt;= 0 or H &lt; 0:
        raise ValueError("Invalid physical parameters")

    a = H/2

    k = wave_number(T, d, g)

    wavelength = 2*np.pi/k

    CM_complex = diffraction_coefficient(k, D)

    CM = abs(CM_complex)

    A = np.pi*D**2/4

    q = k*d

    # Stable evaluation of sech(q).
    sech = 2*np.exp(-q)/(1+np.exp(-2*q))

    F = rho*CM*A*a*g*np.tanh(q)

    M = (
        rho*CM*A*a*g
        *(d*np.tanh(q)-(1-sech)/k)
    )

    return {
        "k": k,
        "wavelength": wavelength,
        "D_over_lambda": D/wavelength,
        "CM_diffraction": CM,
        "phase_rad": np.angle(CM_complex),
        "base_shear_N": F,
        "moment_Nm": M
    }


result = diffraction_loads(
    D=30,
    d=20,
    T=6,
    H=4
)

for name, value in result.items():
    print(name, value)

assert np.isclose(
    abs(diffraction_coefficient(1e-4, 1)),
    2,
    rtol=1e-5
)
</code></pre>

<h2>7.21 Python: diffraction coefficient chart</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt
from scipy.special import jvp, yvp

relative_diameter = np.geomspace(
    0.001, 2, 1000
)

q = np.pi*relative_diameter

Hprime = jvp(1, q, 1)+1j*yvp(1, q, 1)

CM_complex = 4j/(np.pi*q**2*Hprime)

CM = np.abs(CM_complex)

plt.plot(
    relative_diameter,
    CM,
    label="MacCamy-Fuchs coefficient"
)

plt.axhline(
    2,
    linestyle="--",
    label="Slender-cylinder limit"
)

plt.axvline(
    0.2,
    linestyle=":",
    label="Diffraction screening criterion"
)

plt.xscale("log")
plt.xlabel("Diameter / wavelength")
plt.ylabel("Modified inertia coefficient")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>7.22 Python: diffraction wave-field visualisation</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt
from scipy.special import jv, jvp, hankel1, h1vp

D = 30.0
R = D/2
k = 0.114

x = np.linspace(-80, 80, 400)
y = np.linspace(-80, 80, 400)

X, Y = np.meshgrid(x, y)

r = np.sqrt(X**2+Y**2)
theta = np.arctan2(Y, X)

outside = r &gt;= R

P = np.full(
    r.shape,
    np.nan+1j*np.nan,
    dtype=complex
)

P[outside] = 0j

# Modal expansion outside the cylinder.
for n in range(25):

    eps = 1 if n == 0 else 2

    B = -jvp(n, k*R, 1)/h1vp(n, k*R, 1)

    radial = (
        jv(n, k*r[outside])
        + B*hankel1(n, k*r[outside])
    )

    P[outside] += (
        eps*(1j**n)*radial
        *np.cos(n*theta[outside])
    )

# Normalised free-surface elevation at t = 0.
eta = np.real(1j*P)

fig, ax = plt.subplots(figsize=(8, 7))

plot = ax.contourf(
    X, Y, eta,
    levels=60,
    cmap="RdBu_r"
)

body = plt.Circle(
    (0, 0),
    R,
    color="gray"
)

ax.add_patch(body)

ax.set_aspect("equal")
ax.set_xlabel("x (m)")
ax.set_ylabel("y (m)")
ax.set_title("Linear diffraction wave field")

fig.colorbar(
    plot,
    label="Normalised surface elevation"
)

plt.show()
</code></pre>

<p>Increase the number of angular modes and spatial
resolution to check convergence for other values
of cylinder diameter and wavelength.</p>

<h2>7.23 Engineering model selection</h2>

<table>
<tr><th>Model</th><th>Typical application</th></tr>
<tr><td>Morison equation</td><td>Slender structural members</td></tr>
<tr><td>MacCamy-Fuchs</td><td>Fixed vertical circular cylinders
in linear diffraction conditions</td></tr>
<tr><td>Boundary element method</td><td>Complex potential-flow
diffraction and radiation problems</td></tr>
<tr><td>RANS or LES CFD</td><td>Viscous and separated flows</td></tr>
<tr><td>Free-surface CFD</td><td>Strong nonlinear wave-body
interaction and breaking-wave problems</td></tr>
</table>

<h2>7.24 Examination practice</h2>

<details>
<summary>Question 1: Explain why Morison's equation
becomes insufficient in the diffraction regime.</summary>

<p>The structure modifies the incident wave field.
A model that uses only undisturbed incident kinematics
cannot explicitly resolve the scattered-wave pressure
distribution.</p>

</details>

<details>
<summary>Question 2: State the governing equation
and four principal boundary conditions.</summary>

<p>Laplace's equation, impermeable seabed, linear
free-surface conditions, impermeable cylinder surface
and outgoing scattered-wave radiation condition.</p>

</details>

<details>
<summary>Question 3: Why does only the first angular
mode contribute to horizontal cylinder force?</summary>

<p>The pressure-force integral contains the product
of the pressure angular modes and cosine theta.
Orthogonality eliminates every mode except n = 1.</p>

</details>

<details>
<summary>Question 4: What is the small-cylinder
limit of the modified inertia coefficient?</summary>

\[
\boxed{C_M^*\to2}
\]

</details>

<div class="chapter-summary">

\[
\phi=\phi_I+\phi_S
\]

\[
\nabla^2\phi=0
\]

\[
C_M^*=
\frac4{\pi(kR)^2|H_1^{(1)\prime}(kR)|}
\]

\[
F_0=\rho C_M^*A_cag\tanh(kd)
\]

\[
M_0=
\rho C_M^*A_cag
\left[
d\tanh(kd)
-\frac{1-\operatorname{sech}(kd)}k
\right]
\]

</div>

`);
registerLesson(
"Hydrodynamic Loading · CIVE70080",
"Base shear",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of base shear.</li>
<li>Integrate distributed hydrodynamic loading.</li>
<li>Derive analytical drag and inertia base-shear expressions.</li>
<li>Calculate forces under finite-depth wave conditions.</li>
<li>Account for wave phase differences between columns.</li>
<li>Implement numerical integration along structural members.</li>
<li>Understand load combinations and global peak forces.</li>
</ul>
</div>

<h2>8.1 Definition of base shear</h2>

<p>Base shear is the resultant horizontal load transferred
through a structure to its supporting base or foundation.</p>

<p>For a fixed vertical offshore cylinder, the applied
horizontal hydrodynamic resultant is:</p>

\[
\boxed{
F_B(t)=\int_{-d}^{0}f_x(z,t)\,dz
}
\]

<p>The equal and opposite foundation reaction balances
this applied load in a quasi-static analysis.</p>

<p>For a dynamically responding structure, actual support
reactions also depend on structural inertia, damping
and other applied forces.</p>

<svg viewBox="0 0 700 390" width="100%">
<defs>
<marker id="bsArrow" markerWidth="8" markerHeight="8"
refX="6" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#2563eb"/>
</marker>
</defs>

<rect x="0" y="70" width="700" height="260"
fill="#3b82f6" fill-opacity="0.08"/>

<path d="M0 70 Q50 55 100 70 T200 70 T300 70
T400 70 T500 70 T600 70 T700 70"
fill="none" stroke="#2563eb" stroke-width="2"/>

<rect x="300" y="35" width="60" height="295"
fill="#94a3b8" stroke="#475569" stroke-width="2"/>

<rect x="230" y="330" width="200" height="20"
fill="#64748b"/>

<g stroke="#2563eb" stroke-width="3"
marker-end="url(#bsArrow)">
<line x1="80" y1="95" x2="290" y2="95"/>
<line x1="120" y1="135" x2="290" y2="135"/>
<line x1="155" y1="175" x2="290" y2="175"/>
<line x1="190" y1="215" x2="290" y2="215"/>
<line x1="215" y1="255" x2="290" y2="255"/>
<line x1="230" y1="295" x2="290" y2="295"/>
</g>

<line x1="360" y1="320" x2="570" y2="320"
stroke="#dc2626" stroke-width="5"
marker-end="url(#bsArrow)"/>

<g fill="currentColor" font-size="15">
<text x="20" y="35">Mean water level</text>
<text x="20" y="185">Distributed loading</text>
<text x="390" y="200">Vertical column</text>
<text x="440" y="305">Applied base shear</text>
<text x="270" y="375">Seabed foundation</text>
</g>
</svg>

<h2>8.2 Local force versus total force</h2>

<p>Morison's equation provides distributed force:</p>

\[
[f_x]=\mathrm{N/m}.
\]

<p>Integrating over member length produces total force:</p>

\[
[F_B]=\mathrm{N}.
\]

<p>For a general member coordinate s:</p>

\[
\boxed{
\mathbf F(t)=
\int_{s_1}^{s_2}\mathbf f(s,t)\,ds
}
\]

<p>For a vertical member, the actual length coordinate
can be identified with elevation.</p>

<p>For inclined members, integration must use actual
member length rather than vertical depth alone.</p>

<h2>8.3 Uniform steady current</h2>

<p>For a fixed vertical cylinder in a uniform current:</p>

\[
f_D=\frac12\rho C_DDU_c|U_c|.
\]

<p>Integrating over depth:</p>

\[
F_B=
\int_{-d}^{0}
\frac12\rho C_DDU_c|U_c|\,dz.
\]

<p>All quantities are constant with depth:</p>

\[
\boxed{
F_B=
\frac12\rho C_DDdU_c|U_c|
}
\]

<p>The sign indicates the direction of the applied force.</p>

<h2>8.4 Nonuniform steady current</h2>

<p>If current velocity varies with depth:</p>

\[
U_c=U_c(z).
\]

<p>The base shear is:</p>

\[
\boxed{
F_B=
\frac12\rho C_DD
\int_{-d}^{0}U_c(z)|U_c(z)|\,dz
}
\]

<p>Using a depth-averaged velocity inside the quadratic
drag formula is generally not equivalent to integrating
the actual velocity profile.</p>

<p>For a nonnegative current profile:</p>

\[
\frac1d\int_{-d}^{0}U_c^2(z)\,dz
\ge
\left[
\frac1d\int_{-d}^{0}U_c(z)\,dz
\right]^2.
\]

<p>Thus, using the arithmetic mean velocity can
underestimate drag for a nonuniform current.</p>

<h2>8.5 Wave-induced inertia base shear</h2>

<p>For linear finite-depth wave theory:</p>

\[
u=
a\omega
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\sin\psi.
\]

<p>Acceleration is:</p>

\[
\dot u=
a\omega^2
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\cos\psi.
\]

<p>Inertia force per unit length:</p>

\[
f_I=
\rho C_MA_ca\omega^2
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\cos\psi.
\]

<p>The total inertia force is:</p>

\[
F_I=
\frac{\rho C_MA_ca\omega^2\cos\psi}
{\sinh(kd)}
\int_{-d}^{0}\cosh[k(z+d)]\,dz.
\]

<p>Substitute:</p>

\[
y=z+d.
\]

<p>Then:</p>

\[
F_I=
\frac{\rho C_MA_ca\omega^2\cos\psi}
{\sinh(kd)}
\int_0^d\cosh(ky)\,dy.
\]

<p>Evaluate the integral:</p>

\[
\int_0^d\cosh(ky)\,dy
=\frac{\sinh(kd)}k.
\]

<p>The hyperbolic terms cancel:</p>

\[
\boxed{
F_I=
\rho C_MA_c\frac{a\omega^2}{k}
\cos\psi
}
\]

<p>The inertia amplitude is therefore:</p>

\[
\boxed{
B_I=
\rho C_MA_c\frac{a\omega^2}{k}
}
\]

<p>Using the dispersion relationship:</p>

\[
\boxed{
B_I=\rho C_MA_cag\tanh(kd)
}
\]

<h2>8.6 Wave-induced drag base shear</h2>

<p>The horizontal velocity is:</p>

\[
u=a\omega Q(z)\sin\psi,
\]

<p>where:</p>

\[
Q(z)=
\frac{\cosh[k(z+d)]}{\sinh(kd)}.
\]

<p>The signed drag is:</p>

\[
f_D=
\frac12\rho C_DDa^2\omega^2
Q^2(z)\sin\psi|\sin\psi|.
\]

<p>Integrating over depth:</p>

\[
F_D=
\frac{\rho C_DDa^2\omega^2}
{2\sinh^2(kd)}
\sin\psi|\sin\psi|
\int_0^d\cosh^2(ky)\,dy.
\]

<p>Use the hyperbolic identity:</p>

\[
\cosh^2(ky)
=\frac{1+\cosh(2ky)}2.
\]

<p>Therefore:</p>

\[
\int_0^d\cosh^2(ky)\,dy
=
\frac12\int_0^d1\,dy
+
\frac12\int_0^d\cosh(2ky)\,dy.
\]

<p>The first integral is:</p>

\[
\frac d2.
\]

<p>The second integral is:</p>

\[
\frac{\sinh(2kd)}{4k}.
\]

<p>Thus:</p>

\[
\boxed{
\int_0^d\cosh^2(ky)\,dy
=
\frac d2+\frac{\sinh(2kd)}{4k}
}
\]

<p>Define the total drag amplitude:</p>

\[
\boxed{
B_D=
\frac{\rho C_DDa^2\omega^2}
{2\sinh^2(kd)}
\left[
\frac d2+\frac{\sinh(2kd)}{4k}
\right]
}
\]

<p>The time-dependent drag base shear is:</p>

\[
\boxed{
F_D=B_D\sin\psi|\sin\psi|
}
\]

<h2>8.7 Total base shear</h2>

<p>Adding the integrated drag and inertia terms:</p>

\[
\boxed{
F_B=
B_D\sin\psi|\sin\psi|
+B_I\cos\psi
}
\]

<p>Because all elevations of a vertical column share
the same horizontal wave phase, the integrated
force retains the same mathematical form as the
local Morison equation.</p>

<p>Consequently, the analytical peak-force result
from Chapter 6 applies:</p>

\[
\boxed{
F_{B,\max}=
\begin{cases}
B_I,&amp;B_I\ge2B_D,\\
B_D+\dfrac{B_I^2}{4B_D},&amp;B_I&lt;2B_D.
\end{cases}
}
\]

<p>This assumes constant coefficients, no current,
linear incident-wave kinematics and integration
over the fixed mean submerged length.</p>

<h2>8.8 Worked example: vertical offshore column</h2>

<div class="worked-example">

<p>Consider the following illustrative geometry:</p>

\[
D=4\ \mathrm m,\quad d=40\ \mathrm m.
\]

\[
T=10\ \mathrm s,\quad H=4\ \mathrm m.
\]

\[
\rho=1025\ \mathrm{kg/m^3}.
\]

\[
C_D=1,\quad C_M=2.
\]

<p>Wave amplitude:</p>

\[
a=2\ \mathrm m.
\]

<p>Angular frequency:</p>

\[
\omega=\frac{2\pi}{10}
=0.62832\ \mathrm{rad/s}.
\]

<p>Solve the finite-depth dispersion relation:</p>

\[
0.62832^2=9.81k\tanh(40k).
\]

<p>The positive root is approximately:</p>

\[
k\approx0.0429\ \mathrm{m^{-1}}.
\]

<p>Hence:</p>

\[
\lambda\approx146.5\ \mathrm m.
\]

<p>The inertia amplitude is:</p>

\[
B_I=
1025(2)\frac{\pi(4)^2}{4}
\frac{2(0.62832)^2}{k}.
\]

\[
\boxed{B_I\approx0.474\ \mathrm{MN}}
\]

<p>The drag amplitude is obtained using:</p>

\[
B_D=
\frac{1025(1)(4)(2)^2(0.62832)^2}
{2\sinh^2(40k)}
\left[
20+\frac{\sinh(80k)}{4k}
\right].
\]

<p>Numerical evaluation gives approximately:</p>

\[
\boxed{B_D\approx0.097\ \mathrm{MN}}
\]

<p>Since:</p>

\[
B_I&gt;2B_D,
\]

<p>the maximum combined base shear occurs at zero
wave phase:</p>

\[
\boxed{F_{B,\max}\approx0.474\ \mathrm{MN}}
\]

<p>Although drag does not increase the maximum above
the inertia amplitude in this example, it still changes
the force history and can influence structural response
and fatigue.</p>

</div>

<h2>8.9 Deep-water limiting expressions</h2>

<p>For deep water:</p>

\[
u=a\omega e^{kz}\sin\psi.
\]

<p>The drag amplitude becomes:</p>

\[
B_D=
\frac12\rho C_DDa^2\omega^2
\int_{-\infty}^{0}e^{2kz}\,dz.
\]

<p>Since:</p>

\[
\int_{-\infty}^{0}e^{2kz}\,dz
=\frac1{2k},
\]

<p>we obtain:</p>

\[
B_D=
\frac{\rho C_DDa^2\omega^2}{4k}.
\]

<p>Using \(\omega^2=gk\):</p>

\[
\boxed{
B_D=\frac14\rho C_DDga^2
}
\]

<p>The inertia amplitude becomes:</p>

\[
\boxed{
B_I=\rho C_MA_cga
}
\]

<p>These results assume integration over a cylinder
extending effectively to infinite depth.</p>

<h2>8.10 Shallow-water limiting expressions</h2>

<p>For \(kd\ll1\):</p>

\[
\sinh(kd)\approx kd.
\]

\[
\cosh[k(z+d)]\approx1.
\]

<p>The horizontal velocity becomes approximately
uniform with depth:</p>

\[
u\approx
\frac{a\omega}{kd}\sin\psi.
\]

<p>Using:</p>

\[
\frac{\omega}{k}\approx\sqrt{gd},
\]

<p>we obtain:</p>

\[
\boxed{
U_m\approx a\sqrt{\frac gd}
}
\]

<p>The integrated drag amplitude is:</p>

\[
B_D\approx
\frac12\rho C_DDd
\left(a^2\frac gd\right).
\]

\[
\boxed{
B_D\approx\frac12\rho C_DDga^2
}
\]

<p>The inertia amplitude is:</p>

\[
B_I\approx
\rho C_MA_ca\omega\sqrt{gd}.
\]

<p>These expressions require both shallow-water
conditions and the small-amplitude wave assumptions.</p>

<h2>8.11 Multiple columns and phase differences</h2>

<p>Consider two identical vertical columns separated
by a distance L along the wave propagation direction.</p>

<p>The wave phases are:</p>

\[
\psi_1=\omega t-kx_1,
\]

\[
\psi_2=\omega t-kx_2.
\]

<p>The phase difference magnitude is:</p>

\[
\boxed{\Delta\psi=kL}
\]

<p>For pure inertia loading:</p>

\[
F_1=B_I\cos\psi,
\]

\[
F_2=B_I\cos(\psi-\Delta\psi).
\]

<p>The combined force is:</p>

\[
F_{\mathrm{total}}
=
B_I[\cos\psi+\cos(\psi-\Delta\psi)].
\]

<p>Use the trigonometric identity:</p>

\[
\cos A+\cos B
=
2\cos\left(\frac{A+B}{2}\right)
\cos\left(\frac{A-B}{2}\right).
\]

<p>Therefore:</p>

\[
F_{\mathrm{total}}
=
2B_I
\cos\left(\frac{\Delta\psi}{2}\right)
\cos\left(\psi-\frac{\Delta\psi}{2}\right).
\]

<p>The combined force amplitude is:</p>

\[
\boxed{
F_{\max}=
2B_I
\left|
\cos\left(\frac{\Delta\psi}{2}\right)
\right|
}
\]

<p>The maximum total force can be smaller than the
sum of the separate column maxima.</p>

<h2>8.12 Four-column square jacket</h2>

<p>Consider a square jacket with four identical vertical
columns and horizontal side length L.</p>

<svg viewBox="0 0 700 380" width="100%">
<rect x="180" y="75" width="300" height="230"
fill="#3b82f6" fill-opacity="0.05"
stroke="#64748b" stroke-dasharray="6 5"/>

<g fill="#94a3b8" stroke="#475569" stroke-width="2">
<circle cx="180" cy="75" r="24"/>
<circle cx="180" cy="305" r="24"/>
<circle cx="480" cy="75" r="24"/>
<circle cx="480" cy="305" r="24"/>
</g>

<g stroke="#2563eb" stroke-width="2">
<line x1="45" y1="35" x2="45" y2="345"/>
<line x1="90" y1="35" x2="90" y2="345"/>
<line x1="135" y1="35" x2="135" y2="345"/>
<line x1="300" y1="35" x2="300" y2="345"
stroke-opacity="0.35"/>
<line x1="550" y1="35" x2="550" y2="345"
stroke-opacity="0.35"/>
</g>

<g fill="currentColor" font-size="15">
<text x="172" y="80">A</text>
<text x="172" y="310">B</text>
<text x="472" y="80">C</text>
<text x="472" y="310">D</text>
<text x="240" y="180">Column spacing L</text>
<text x="200" y="365">Wave propagation along x</text>
<text x="160" y="30">Front row</text>
<text x="440" y="30">Rear row</text>
</g>

<path d="M240 200 H420 L410 194 M420 200 L410 206"
fill="none" stroke="#dc2626" stroke-width="3"/>

</svg>

<p>For head-on waves, two columns share the front-row
phase and two share the rear-row phase.</p>

<p>Ignoring shielding and diffraction interaction:</p>

\[
F_{\mathrm{columns}}
=
2B_I\cos\psi
+
2B_I\cos(\psi-kL).
\]

<p>Therefore:</p>

\[
\boxed{
F_{\mathrm{columns,max}}
=
4B_I\left|\cos\left(\frac{kL}{2}\right)\right|
}
\]

<p>This analytical expression applies to the
inertia-only loading of identical columns.</p>

<p>When drag is included, the signed nonlinear drag
histories must also be summed at each time instant.</p>

<h2>8.13 Worked example: jacket phase reduction</h2>

<div class="worked-example">

<p>Consider:</p>

\[
L=30\ \mathrm m,
\qquad
\lambda=150\ \mathrm m.
\]

<p>Phase difference:</p>

\[
\Delta\psi=\frac{2\pi L}{\lambda}.
\]

\[
\Delta\psi=
\frac{2\pi(30)}{150}.
\]

\[
\boxed{\Delta\psi=72^\circ}
\]

<p>The pure-inertia phase reduction factor is:</p>

\[
R_\phi=
\left|\cos\frac{\Delta\psi}{2}\right|.
\]

\[
R_\phi=\cos36^\circ.
\]

\[
\boxed{R_\phi=0.8090}
\]

<p>If the maximum inertia force on one column is
0.5 MN, the four-column maximum is:</p>

\[
F_{\max}=4(0.5)(0.8090).
\]

\[
\boxed{F_{\max}=1.618\ \mathrm{MN}}
\]

<p>Assuming simultaneous maxima would instead give
2 MN.</p>

</div>

<h2>8.14 Oblique wave incidence</h2>

<p>For waves propagating at an angle alpha relative
to the positive x-direction:</p>

\[
\mathbf k=
k(\cos\alpha,\sin\alpha).
\]

<p>At a member position \((x,y)\), the wave phase is:</p>

\[
\boxed{
\psi=\omega t-k(x\cos\alpha+y\sin\alpha)
}
\]

<p>For two structural positions:</p>

\[
\Delta\psi=
k(\Delta x\cos\alpha+\Delta y\sin\alpha).
\]

<p>For a square arrangement of four identical columns
at coordinates \((\pm L/2,\pm L/2)\), the pure-inertia
force amplitude is:</p>

\[
\boxed{
F_{\max}=
4B_I
\left|
\cos\left(\frac{kL\cos\alpha}{2}\right)
\cos\left(\frac{kL\sin\alpha}{2}\right)
\right|
}
\]

<p>This is the resultant along the incident-wave direction
under the identical-column, independent-loading
assumptions.</p>

<h2>8.15 Interactive jacket phase calculator</h2>

<div class="worked-example">

<label>Square jacket side length (m)</label>
<input id="bsSpacing" type="number" value="30">

<label>Wavelength (m)</label>
<input id="bsLambda" type="number" value="150">

<label>Single-column inertia amplitude (MN)</label>
<input id="bsAmplitude" type="number"
value="0.5" step="0.1">

<label>Wave heading (degrees)</label>
<input id="bsHeading" type="range"
min="0" max="90" value="0"
oninput="
document.getElementById('bsHeadingValue')
.textContent=this.value+' degrees';
">

<p id="bsHeadingValue">0 degrees</p>

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const L=get('bsSpacing');
const wavelength=get('bsLambda');
const B=get('bsAmplitude');
const heading=get('bsHeading');
const out=document.getElementById('bsResult');

if(!(L&gt;=0 &amp;&amp; wavelength&gt;0 &amp;&amp; B&gt;=0)){
out.textContent='Invalid parameters.';
return;
}

const k=2*Math.PI/wavelength;
const a=heading*Math.PI/180;

const px=k*L*Math.cos(a);
const py=k*L*Math.sin(a);

const reduction=Math.abs(
Math.cos(px/2)*Math.cos(py/2)
);

const F=4*B*reduction;

out.innerHTML=
'Phase difference along x = '
+(px*180/Math.PI).toFixed(3)+' degrees&lt;br&gt;'
+'Phase difference along y = '
+(py*180/Math.PI).toFixed(3)+' degrees&lt;br&gt;'
+'Phase reduction factor = '
+reduction.toFixed(5)+'&lt;br&gt;'
+'Maximum combined inertia = '
+F.toFixed(4)+' MN&lt;br&gt;'
+'Sum of independent maxima = '
+(4*B).toFixed(4)+' MN';
">Calculate jacket base shear</button>

<pre id="bsResult">Results appear here.</pre>

</div>

<h2>8.16 Numerical integration: trapezoidal rule</h2>

<p>For an arbitrary distributed force, an analytical
integral may not be available.</p>

<p>Divide the member into N intervals.</p>

<p>For uniform interval length:</p>

\[
\Delta s=\frac LN.
\]

<p>The trapezoidal approximation is:</p>

\[
\boxed{
F\approx
\Delta s
\left[
\frac{f_0}{2}
+\sum_{j=1}^{N-1}f_j
+\frac{f_N}{2}
\right]
}
\]

<p>For smooth functions, the global integration error
typically decreases as the square of the interval size.</p>

<p>Refining the integration grid helps establish
numerical convergence.</p>

<h2>8.17 Member parameterisation</h2>

<p>Consider a straight member between points:</p>

\[
\mathbf r_1=(x_1,y_1,z_1),
\]

\[
\mathbf r_2=(x_2,y_2,z_2).
\]

<p>Define a dimensionless coordinate:</p>

\[
0\le\xi\le1.
\]

<p>The member position is:</p>

\[
\boxed{
\mathbf r(\xi)=
\mathbf r_1+\xi(\mathbf r_2-\mathbf r_1)
}
\]

<p>The member length is:</p>

\[
L=|\mathbf r_2-\mathbf r_1|.
\]

<p>Since:</p>

\[
ds=L\,d\xi,
\]

<p>the total member force becomes:</p>

\[
\boxed{
\mathbf F=
L\int_0^1\mathbf f(\xi)\,d\xi
}
\]

<p>This formulation works for vertical, horizontal
and inclined members.</p>

<h2>8.18 Python: analytical and numerical base shear</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import brentq

rho = 1025.0
g = 9.81

D = 4.0
d = 40.0
T = 10.0
H = 4.0

CD = 1.0
CM = 2.0

a = H/2
omega = 2*np.pi/T
A = np.pi*D**2/4


def residual(k):
    return g*k*np.tanh(k*d)-omega**2


upper = omega**2/g

while residual(upper) &lt; 0:
    upper *= 2

k = brentq(residual, 0, upper)

z = np.linspace(-d, 0, 1001)

phase = np.linspace(0, 2*np.pi, 721)

Q = np.cosh(k*(z+d))/np.sinh(k*d)

u = a*omega*Q[:, None]*np.sin(phase)

acceleration = (
    a*omega**2*Q[:, None]*np.cos(phase)
)

fd = 0.5*rho*CD*D*u*np.abs(u)

fi = rho*CM*A*acceleration

FD = np.trapezoid(fd, z, axis=0)
FI = np.trapezoid(fi, z, axis=0)

F = FD+FI

BD = (
    rho*CD*D*a**2*omega**2
    /(2*np.sinh(k*d)**2)
    *(d/2+np.sinh(2*k*d)/(4*k))
)

BI = rho*CM*A*a*omega**2/k

F_exact = (
    BD*np.sin(phase)*np.abs(np.sin(phase))
    + BI*np.cos(phase)
)

print("Wave number:", k)
print("Wavelength:", 2*np.pi/k)
print("Drag amplitude:", BD)
print("Inertia amplitude:", BI)
print("Maximum force:", np.max(F))

print(
    "Maximum numerical error:",
    np.max(np.abs(F-F_exact))
)

assert np.allclose(
    F, F_exact,
    rtol=1e-5,
    atol=1
)

plt.plot(
    np.degrees(phase),
    FD/1e6,
    label="Drag"
)

plt.plot(
    np.degrees(phase),
    FI/1e6,
    label="Inertia"
)

plt.plot(
    np.degrees(phase),
    F/1e6,
    label="Combined"
)

plt.xlabel("Wave phase (degrees)")
plt.ylabel("Base shear (MN)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>8.19 Python: general three-dimensional member solver</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq


def solve_k(T, d, g=9.81):

    omega = 2*np.pi/T

    def residual(k):
        return g*k*np.tanh(k*d)-omega**2

    upper = omega**2/g

    while residual(upper) &lt; 0:
        upper *= 2

    return brentq(residual, 0, upper)


def member_load_history(
    start,
    end,
    diameter,
    t,
    H,
    T,
    d,
    heading=0.0,
    current=(0.0, 0.0, 0.0),
    rho=1025.0,
    CD=1.0,
    CM=2.0,
    n=301
):

    if min(diameter, T, d, rho) &lt;= 0:
        raise ValueError("Invalid physical parameters")

    if H &lt; 0 or min(CD, CM) &lt; 0 or n &lt; 2:
        raise ValueError("Invalid input")

    start = np.asarray(start, dtype=float)
    end = np.asarray(end, dtype=float)
    t = np.atleast_1d(t).astype(float)

    vector = end-start
    length = np.linalg.norm(vector)

    if length == 0:
        raise ValueError("Zero member length")

    axis = vector/length

    projection = (
        np.eye(3)-np.outer(axis, axis)
    )

    s = np.linspace(0, length, n)

    r = start+s[:, None]*axis

    x, y, z = r.T

    if np.any(z &lt; -d-1e-9) or np.any(z &gt; 1e-9):
        raise ValueError(
            "Member must lie in the mean submerged domain"
        )

    omega = 2*np.pi/T
    k = solve_k(T, d)
    a = H/2

    alpha = np.radians(heading)

    direction = np.array([
        np.cos(alpha),
        np.sin(alpha),
        0.0
    ])

    distance = x*np.cos(alpha)+y*np.sin(alpha)

    phase = (
        omega*t[None, :]
        - k*distance[:, None]
    )

    C = np.cosh(k*(z+d))/np.sinh(k*d)
    S = np.sinh(k*(z+d))/np.sinh(k*d)

    u = a*omega*C[:, None]*np.sin(phase)

    w = a*omega*S[:, None]*np.cos(phase)

    ax = (
        a*omega**2*C[:, None]*np.cos(phase)
    )

    az = (
        -a*omega**2*S[:, None]*np.sin(phase)
    )

    velocity = u[:, :, None]*direction

    velocity[:, :, 2] += w

    velocity += np.asarray(current)

    acceleration = ax[:, :, None]*direction

    acceleration[:, :, 2] += az

    un = velocity @ projection

    an = acceleration @ projection

    speed = np.linalg.norm(
        un, axis=-1, keepdims=True
    )

    area = np.pi*diameter**2/4

    fd = 0.5*rho*CD*diameter*speed*un

    fi = rho*CM*area*an

    FD = np.trapezoid(fd, s, axis=0)

    FI = np.trapezoid(fi, s, axis=0)

    return FD, FI, FD+FI


t = np.linspace(0, 10, 721)

FD, FI, F = member_load_history(
    start=[0, 0, -40],
    end=[0, 0, 0],
    diameter=4,
    t=t,
    H=4,
    T=10,
    d=40
)

print(
    "Peak horizontal force:",
    np.max(np.abs(F[:, 0]))
)
</code></pre>

<p>The solver uses linear incident-wave kinematics
and a fixed mean submerged geometry. It does not
model moving waterline effects, diffraction interaction
or member shielding.</p>

<h2>8.20 Python: four-column jacket loading</h2>

<p>Use the member solver from Section 8.19.</p>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 30.0
d = 40.0
D = 4.0
T = 10.0
H = 4.0

t = np.linspace(0, T, 1001)

positions = [
    (-L/2, -L/2),
    (-L/2,  L/2),
    ( L/2, -L/2),
    ( L/2,  L/2)
]

for heading in [0, 30, 45, 90]:

    total = np.zeros((len(t), 3))

    independent_maxima = 0.0

    direction = np.array([
        np.cos(np.radians(heading)),
        np.sin(np.radians(heading)),
        0
    ])

    for x, y in positions:

        FD, FI, F = member_load_history(
            start=[x, y, -d],
            end=[x, y, 0],
            diameter=D,
            t=t,
            H=H,
            T=T,
            d=d,
            heading=heading
        )

        total += F

        independent_maxima += np.max(
            np.abs(F @ direction)
        )

    along_wave = total @ direction

    peak = np.max(np.abs(along_wave))

    print("Heading:", heading)
    print("Actual peak:", peak)
    print("Sum of separate peaks:", independent_maxima)

    plt.plot(
        t,
        along_wave/1e6,
        label="Heading %s degrees" % heading
    )

plt.xlabel("Time (s)")
plt.ylabel("Column-only base shear (MN)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>This example evaluates the four vertical columns
only. Horizontal and diagonal members will be added
in the Jacket Structures chapter.</p>

<h2>8.21 Numerical convergence</h2>

<p>Both spatial integration and time discretisation
must be sufficiently fine.</p>

<p>Suggested checks:</p>

<ul>
<li>Repeat the calculation with increasing numbers
of integration points along each member.</li>
<li>Increase the number of wave phases used to
identify maximum force.</li>
<li>Compare analytical and numerical results for a
single vertical cylinder.</li>
<li>Check force symmetry for symmetric structures.</li>
<li>Verify that parallel flow produces zero ideal
normal crossflow force.</li>
<li>Check that all forces use consistent global
coordinate directions.</li>
</ul>

<p>A relative convergence measure is:</p>

\[
\epsilon=
\frac{|F_{\mathrm{fine}}-F_{\mathrm{coarse}}|}
{|F_{\mathrm{fine}}|}.
\]

<p>Use an absolute error measure instead when the
reference force is close to zero.</p>

<h2>8.22 Common examination mistakes</h2>

<div class="warning">

<ul>
<li>Using wave height instead of wave amplitude.</li>
<li>Using deep-water dispersion without checking kd.</li>
<li>Omitting the absolute value in signed drag.</li>
<li>Confusing force per unit length with total force.</li>
<li>Integrating inclined-member forces over vertical
depth rather than actual member length.</li>
<li>Ignoring the phase differences between columns.</li>
<li>Adding independent member maxima.</li>
<li>Using the added-mass coefficient instead of the
total inertia coefficient.</li>
<li>Confusing the applied hydrodynamic resultant with
the dynamic foundation reaction.</li>
</ul>

</div>

<h2>8.23 Examination practice</h2>

<details>
<summary>Question 1: Derive the finite-depth inertia
base shear for a vertical cylinder.</summary>

\[
F_I=
\rho C_MA_ca\omega^2\cos\psi
\int_{-d}^{0}
\frac{\cosh[k(z+d)]}{\sinh(kd)}\,dz.
\]

\[
\boxed{
F_I=
\rho C_MA_c\frac{a\omega^2}{k}\cos\psi
}
\]

</details>

<details>
<summary>Question 2: Two identical columns are
separated by half a wavelength. What is their
combined pure-inertia force?</summary>

\[
\Delta\psi=\pi.
\]

\[
F_{\max}=2B_I|\cos(\pi/2)|.
\]

\[
\boxed{F_{\max}=0}
\]

<p>This exact cancellation assumes identical force
amplitudes, no interaction and purely harmonic
inertia loading.</p>

</details>

<details>
<summary>Question 3: Why does the maximum total
jacket force not equal the sum of member maxima?</summary>

<p>Different members experience different wave phases.
Their maximum loads generally occur at different times.
The correct procedure is to sum signed force histories
at each instant and then determine the global maximum.</p>

</details>

<details>
<summary>Question 4: Explain how to integrate the
load on an inclined brace.</summary>

<p>Parameterise the brace using its actual length.
Evaluate the local incident kinematics, project velocity
and acceleration onto the normal plane, calculate
the vector Morison force and integrate over actual
member length.</p>

</details>

<div class="chapter-summary">

\[
\mathbf F=
\int_L\mathbf f\,ds
\]

\[
B_I=
\rho C_MA_c\frac{a\omega^2}{k}
\]

\[
B_D=
\frac{\rho C_DDa^2\omega^2}
{2\sinh^2(kd)}
\left[
\frac d2+\frac{\sinh(2kd)}{4k}
\right]
\]

\[
F_B=B_D\sin\psi|\sin\psi|+B_I\cos\psi
\]

\[
\Delta\psi=
k(\Delta x\cos\alpha+\Delta y\sin\alpha)
\]

\[
\mathbf F_{\mathrm{total}}(t)
=
\sum_j\mathbf F_j(t)
\]

</div>

`);