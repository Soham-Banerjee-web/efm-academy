registerLesson(
"Sediment Transport · CIVE70075",
"Advection",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish contamination from pollution.</li>
<li>Classify pollutant release mechanisms.</li>
<li>Understand concentration and mass flux.</li>
<li>Derive the scalar conservation equation.</li>
<li>Solve the advection equation analytically.</li>
<li>Calculate pollutant concentrations in rivers.</li>
<li>Implement numerical advection models.</li>
</ul>
</div>

<h2>1.1 Introduction to pollutant dispersion</h2>

<p>Contamination refers to the presence of a
substance at concentrations above its natural
background level.</p>

<p>Pollution occurs when environmental contamination
or another disturbance produces harmful effects.</p>

<p>Pollutant dispersion describes the movement
and spreading of pollutants through the environment.</p>

<p>Two fundamental transport mechanisms are:</p>

<ul>
<li>Advection: transport by the fluid velocity.</li>
<li>Diffusion: spreading associated with molecular
motion or turbulent fluctuations.</li>
</ul>

<p>Advection primarily transports the pollutant,
whereas diffusion redistributes its concentration.</p>

<h2>1.2 Classification of pollutants</h2>

<table>
<tr><th>Classification</th><th>Physical behaviour</th></tr>
<tr><td>Passive scalar</td><td>Transported without
significantly modifying the carrier flow.</td></tr>
<tr><td>Active scalar</td><td>Influences the flow,
for example through density variations.</td></tr>
<tr><td>Conservative pollutant</td><td>No production
or destruction within the modelled fluid.</td></tr>
<tr><td>Non-conservative pollutant</td><td>Undergoes
reaction, decay or another removal process.</td></tr>
<tr><td>Particulate pollutant</td><td>May settle,
float, deposit or interact with the bed.</td></tr>
</table>

<p>A dilute dissolved tracer can often be modelled
as a passive scalar.</p>

<p>Dense mercury droplets cannot generally be
treated as neutrally buoyant passive tracers
because gravitational settling may be significant.</p>

<h2>1.3 Classification of releases</h2>

<table>
<tr><th>Release type</th><th>Example</th></tr>
<tr><td>Instantaneous</td><td>Sudden spill of a fixed mass.</td></tr>
<tr><td>Continuous</td><td>Discharge from an industrial outlet.</td></tr>
<tr><td>Point source</td><td>Small outlet relative to the domain.</td></tr>
<tr><td>Line source</td><td>Release distributed along a line.</td></tr>
<tr><td>Area source</td><td>Contamination distributed across a surface.</td></tr>
<tr><td>Volume source</td><td>Production throughout a fluid volume.</td></tr>
</table>

<p>The appropriate mathematical solution depends
on both the spatial geometry and time dependence
of the release.</p>

<h2>1.4 Concentration</h2>

<p>Mass concentration is the pollutant mass
contained per unit fluid volume.</p>

\[
\boxed{C=\frac MV}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>SI unit</th></tr>
<tr><td>\(C\)</td><td>Mass concentration</td><td>kg/m³</td></tr>
<tr><td>\(M\)</td><td>Pollutant mass</td><td>kg</td></tr>
<tr><td>\(V\)</td><td>Fluid volume</td><td>m³</td></tr>
</table>

<p>Environmental concentrations are frequently
expressed in milligrams per litre.</p>

\[
1\ \mathrm{kg/m^3}=1000\ \mathrm{mg/L}
\]

\[
1\ \mathrm{g/m^3}=1\ \mathrm{mg/L}
\]

<h3>Worked example</h3>

<div class="worked-example">

<p>A pollutant mass of 2 kg is uniformly mixed
through 500 m³ of water.</p>

\[
C=\frac2{500}=0.004\ \mathrm{kg/m^3}.
\]

\[
\boxed{C=4\ \mathrm{mg/L}}
\]

</div>

<h2>1.5 Physical meaning of advection</h2>

<p>Consider a pollutant cloud transported by
a uniform river current.</p>

<p>If diffusion, reactions and other transport
mechanisms are absent, the cloud translates
without changing its shape.</p>

<svg viewBox="0 0 700 280" width="100%">
<rect x="10" y="20" width="680" height="220"
fill="#3b82f6" fill-opacity=".08" rx="8"/>

<g stroke="#2563eb" stroke-width="2.5" fill="none">
<path d="M40 50H140L130 44M140 50L130 56"/>
<path d="M240 50H340L330 44M340 50L330 56"/>
<path d="M440 50H540L530 44M540 50L530 56"/>
</g>

<g fill="#0d9488" fill-opacity=".22"
stroke="#0d9488" stroke-width="2">
<ellipse cx="110" cy="145" rx="48" ry="32"/>
<ellipse cx="310" cy="145" rx="48" ry="32"/>
<ellipse cx="510" cy="145" rx="48" ry="32"/>
</g>

<g stroke="#64748b" stroke-dasharray="5 4">
<line x1="110" y1="180" x2="110" y2="240"/>
<line x1="310" y1="180" x2="310" y2="240"/>
<line x1="510" y1="180" x2="510" y2="240"/>
</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="110" y="150">t = 0</text>
<text x="310" y="150">t = 1</text>
<text x="510" y="150">t = 2</text>
<text x="350" y="265">Cloud translates without spreading</text>
<text x="610" y="55">Flow U</text>
</g>
</svg>

<p>The displacement of a fluid parcel is:</p>

\[
\boxed{x-x_0=Ut}
\]

<p>for constant velocity U.</p>

<h2>1.6 Advective mass flux</h2>

<p>Consider a fluid passing through a cross-sectional
area A during a small time interval dt.</p>

<p>The volume passing through the section is:</p>

\[
dV=UA\,dt.
\]

<p>The pollutant mass transported is:</p>

\[
dM=C\,dV.
\]

<p>Substituting:</p>

\[
dM=CUA\,dt.
\]

<p>Dividing by dt:</p>

\[
\boxed{\dot M=CUA}
\]

<p>Dividing by area:</p>

\[
\boxed{q_x=UC}
\]

<p>Here q is the mass flux per unit area.</p>

\[
[q_x]
=
\frac{\mathrm m}{\mathrm s}
\frac{\mathrm{kg}}{\mathrm{m^3}}
=
\frac{\mathrm{kg}}{\mathrm{m^2\,s}}.
\]

<p>In three dimensions:</p>

\[
\boxed{\mathbf q_{\mathrm{adv}}=\mathbf uC}
\]

<h2>1.7 Mass conservation in a control volume</h2>

<p>Consider a one-dimensional control volume
of length dx and constant cross-sectional area A.</p>

<p>The pollutant mass inside the volume is:</p>

\[
M=CA\,dx.
\]

<p>The rate of accumulation is:</p>

\[
\frac{\partial C}{\partial t}A\,dx.
\]

<p>The incoming mass flow rate is:</p>

\[
q_x(x)A.
\]

<p>The outgoing mass flow rate is:</p>

\[
q_x(x+dx)A.
\]

<p>Mass conservation requires:</p>

\[
\frac{\partial C}{\partial t}A\,dx
=
q_x(x)A-q_x(x+dx)A.
\]

<p>Using a Taylor expansion:</p>

\[
q_x(x+dx)
=
q_x(x)+
\frac{\partial q_x}{\partial x}dx
+O(dx^2).
\]

<p>Substituting and taking the differential limit:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
=
-\frac{\partial q_x}{\partial x}
}
\]

<p>In three dimensions:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
=-\nabla\cdot\mathbf q
}
\]

<h2>1.8 Including sources and sinks</h2>

<p>Let S represent pollutant production per unit
fluid volume per unit time.</p>

\[
[S]=\mathrm{kg/(m^3\,s)}.
\]

<p>The conservation equation becomes:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+\nabla\cdot\mathbf q=S
}
\]

<p>A positive source increases pollutant mass.
A negative source represents removal.</p>

<p>For first-order chemical decay:</p>

\[
S=-\lambda C,
\]

<p>where lambda has units of inverse time.</p>

<h2>1.9 Derivation of the advection equation</h2>

<p>For pure advection:</p>

\[
\mathbf q=\mathbf uC.
\]

<p>Substitute into mass conservation:</p>

\[
\frac{\partial C}{\partial t}
+\nabla\cdot(\mathbf uC)=S.
\]

<p>Apply the product rule:</p>

\[
\nabla\cdot(\mathbf uC)
=
\mathbf u\cdot\nabla C
+C\nabla\cdot\mathbf u.
\]

<p>For incompressible flow:</p>

\[
\nabla\cdot\mathbf u=0.
\]

<p>For a conservative pollutant with no sources:</p>

\[
S=0.
\]

<p>Therefore:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+\mathbf u\cdot\nabla C=0
}
\]

<p>Expanded in Cartesian coordinates:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+u\frac{\partial C}{\partial x}
+v\frac{\partial C}{\partial y}
+w\frac{\partial C}{\partial z}
=0
}
\]

<h2>1.10 Material derivative interpretation</h2>

<p>The material derivative of concentration is:</p>

\[
\frac{DC}{Dt}
=
\frac{\partial C}{\partial t}
+\mathbf u\cdot\nabla C.
\]

<p>Hence the pure advection equation becomes:</p>

\[
\boxed{\frac{DC}{Dt}=0}
\]

<p>A fluid parcel retains its concentration
as it moves through the flow.</p>

<p>This does not mean that concentration at a
fixed observation point remains constant.</p>

<h2>1.11 Method of characteristics</h2>

<p>Consider one-dimensional advection with
constant velocity U:</p>

\[
\frac{\partial C}{\partial t}
+U\frac{\partial C}{\partial x}=0.
\]

<p>Along a moving trajectory x(t), the chain rule gives:</p>

\[
\frac{dC}{dt}
=
\frac{\partial C}{\partial t}
+\frac{dx}{dt}\frac{\partial C}{\partial x}.
\]

<p>Choose the trajectory to satisfy:</p>

\[
\frac{dx}{dt}=U.
\]

<p>Then:</p>

\[
\frac{dC}{dt}=0.
\]

<p>Integrating the trajectory equation:</p>

\[
x=x_0+Ut.
\]

<p>Rearranging:</p>

\[
x_0=x-Ut.
\]

<p>If the initial concentration is:</p>

\[
C(x,0)=C_0(x),
\]

<p>the solution is:</p>

\[
\boxed{C(x,t)=C_0(x-Ut)}
\]

<h2>1.12 Verification by differentiation</h2>

<p>Define:</p>

\[
X=x-Ut.
\]

\[
C(x,t)=C_0(X).
\]

<p>Using the chain rule:</p>

\[
\frac{\partial C}{\partial t}
=
C_0'(X)\frac{\partial X}{\partial t}
=-UC_0'(X).
\]

<p>Similarly:</p>

\[
\frac{\partial C}{\partial x}
=C_0'(X).
\]

<p>Substituting:</p>

\[
-UC_0'(X)+UC_0'(X)=0.
\]

<p>The proposed solution therefore satisfies
the governing equation.</p>

<h2>1.13 Gaussian initial concentration</h2>

<p>Suppose the initial concentration is:</p>

\[
C_0(x)=C_p
\exp\left(-\frac{x^2}{2\sigma_0^2}\right).
\]

<p>The pure advection solution is:</p>

\[
\boxed{
C(x,t)=C_p
\exp\left[-\frac{(x-Ut)^2}{2\sigma_0^2}\right]
}
\]

<p>The cloud centre moves according to:</p>

\[
x_c=Ut.
\]

<p>Its peak concentration and width remain unchanged.</p>

<h2>1.14 Continuous discharge into a river</h2>

<p>Consider a river of uniform cross-sectional
area A and mean velocity U.</p>

<p>A source releases pollutant continuously
at a mass rate M-dot.</p>

<p>Assume:</p>

<ul>
<li>Complete mixing across the river section.</li>
<li>Steady uniform flow.</li>
<li>No chemical reactions.</li>
<li>No absorption or deposition at boundaries.</li>
<li>Negligible background concentration.</li>
</ul>

<p>During time dt, the released mass is:</p>

\[
dM=\dot M\,dt.
\]

<p>The volume of river water passing the source is:</p>

\[
dV=UA\,dt.
\]

<p>Therefore:</p>

\[
C=\frac{\dot M\,dt}{UA\,dt}.
\]

\[
\boxed{C=\frac{\dot M}{UA}}
\]

<p>Since the river discharge is:</p>

\[
Q=UA,
\]

<p>the concentration can also be written as:</p>

\[
\boxed{C=\frac{\dot M}{Q}}
\]

<p>With a nonzero background concentration:</p>

\[
\boxed{C=C_{\mathrm{background}}+\frac{\dot M}{Q}}
\]

<p>This is a fully mixed concentration estimate,
not a prediction of local near-source concentration.</p>

<h2>1.15 Worked river contamination example</h2>

<div class="worked-example">

\[
U=0.8\ \mathrm{m/s}
\]

\[
B=20\ \mathrm m,\qquad h=2\ \mathrm m.
\]

\[
\dot M=0.12\ \mathrm{kg/s}.
\]

<p>Cross-sectional area:</p>

\[
A=Bh=20(2)=40\ \mathrm{m^2}.
\]

<p>River discharge:</p>

\[
Q=UA=0.8(40)=32\ \mathrm{m^3/s}.
\]

<p>Pollutant concentration:</p>

\[
C=\frac{0.12}{32}
=0.00375\ \mathrm{kg/m^3}.
\]

\[
\boxed{C=3.75\ \mathrm{mg/L}}
\]

<p>The travel time to a location 5 km downstream
under pure advection is:</p>

\[
t=\frac{x}{U}
=\frac{5000}{0.8}
=6250\ \mathrm s.
\]

\[
\boxed{t\approx1.74\ \mathrm{hours}}
\]

<p>Actual arrival times may differ because of
velocity variation, dispersion and storage zones.</p>

</div>

<h2>1.16 Advection with first-order decay</h2>

<p>For a pollutant undergoing first-order removal:</p>

\[
\frac{\partial C}{\partial t}
+U\frac{\partial C}{\partial x}
=-\lambda C.
\]

<p>Along a characteristic:</p>

\[
\frac{dC}{dt}=-\lambda C.
\]

<p>Separate the variables:</p>

\[
\frac{dC}{C}=-\lambda\,dt.
\]

<p>Integrate:</p>

\[
\ln C=-\lambda t+K.
\]

<p>Applying the initial concentration:</p>

\[
\boxed{
C(x,t)=C_0(x-Ut)e^{-\lambda t}
}
\]

<p>The half-life is obtained from:</p>

\[
\frac12=e^{-\lambda t_{1/2}}.
\]

\[
\boxed{t_{1/2}=\frac{\ln2}{\lambda}}
\]

<h2>1.17 Interactive river concentration calculator</h2>

<div class="worked-example">

<label>River width (m)</label>
<input id="advB" type="number" value="20">

<label>Mean depth (m)</label>
<input id="advH" type="number" value="2">

<label>Mean velocity (m/s)</label>
<input id="advU" type="number" value="0.8" step="0.1">

<label>Pollutant release rate (kg/s)</label>
<input id="advM" type="number" value="0.12" step="0.01">

<label>Downstream distance (m)</label>
<input id="advX" type="number" value="5000">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const B=get('advB');
const h=get('advH');
const U=get('advU');
const M=get('advM');
const x=get('advX');
const out=document.getElementById('advResult');

if(!(B&gt;0 &amp;&amp; h&gt;0 &amp;&amp; U&gt;0
&amp;&amp; M&gt;=0 &amp;&amp; x&gt;=0)){
out.textContent='Invalid physical parameters.';
return;
}

const A=B*h;
const Q=U*A;
const C=M/Q;

out.textContent=[
'Cross-sectional area: '+A.toFixed(3)+' m²',
'River discharge: '+Q.toFixed(3)+' m³/s',
'Added concentration: '+(1000*C).toFixed(4)+' mg/L',
'Travel time: '+(x/U/3600).toFixed(4)+' hours'
].join('\n');
">Calculate river transport</button>

<pre id="advResult">Results appear here.</pre>

</div>

<h2>1.18 Numerical solution: upwind scheme</h2>

<p>For positive constant velocity U:</p>

\[
\frac{\partial C}{\partial t}
+U\frac{\partial C}{\partial x}=0.
\]

<p>Approximate the time derivative using forward Euler:</p>

\[
\frac{\partial C}{\partial t}
\approx\frac{C_i^{n+1}-C_i^n}{\Delta t}.
\]

<p>Approximate the spatial derivative using
the upstream grid point:</p>

\[
\frac{\partial C}{\partial x}
\approx\frac{C_i^n-C_{i-1}^n}{\Delta x}.
\]

<p>Substituting:</p>

\[
\frac{C_i^{n+1}-C_i^n}{\Delta t}
+
U\frac{C_i^n-C_{i-1}^n}{\Delta x}
=0.
\]

<p>Rearranging:</p>

\[
\boxed{
C_i^{n+1}
=C_i^n-\mathrm{Co}(C_i^n-C_{i-1}^n)
}
\]

<p>where:</p>

\[
\boxed{\mathrm{Co}=\frac{U\Delta t}{\Delta x}}
\]

<p>For this one-dimensional explicit scheme,
the stability and monotonicity condition is:</p>

\[
0\le\mathrm{Co}\le1.
\]

<p>For negative velocity, the upstream direction
is reversed.</p>

<h2>1.19 Numerical diffusion</h2>

<p>The first-order upwind method introduces
artificial spreading even when the physical
diffusion coefficient is zero.</p>

<p>The leading-order numerical diffusivity
for positive constant U is:</p>

\[
\boxed{
D_{\mathrm{num}}
\approx
\frac{U\Delta x}{2}(1-\mathrm{Co})
}
\]

<p>This numerical error is particularly important
when modelling sharp pollutant fronts.</p>

<p>Mesh refinement and suitable higher-order
bounded schemes can reduce artificial spreading.</p>

<h2>1.20 Python: analytical advection</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

U = 0.8

x = np.linspace(-100, 500, 1500)

sigma = 15.0
C_peak = 10.0

for t in [0, 100, 200, 300]:

    C = C_peak*np.exp(
        -(x-U*t)**2/(2*sigma**2)
    )

    plt.plot(
        x, C,
        label="t = "+str(t)+" s"
    )

plt.xlabel("Downstream distance (m)")
plt.ylabel("Concentration (mg/L)")
plt.title("Pure advection of a Gaussian cloud")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>1.21 Python: numerical advection and mass conservation</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 600.0
N = 600

dx = L/N

x = np.arange(N)*dx

U = 0.8

Co = 0.5

dt = Co*dx/U

C_initial = np.exp(
    -(x-100)**2/(2*15**2)
)

C = C_initial.copy()

mass_initial = C.sum()*dx

steps = 400

# Periodic boundaries are used for this
# educational numerical experiment.

for _ in range(steps):

    C = C-Co*(C-np.roll(C, 1))

t = steps*dt

mass_final = C.sum()*dx

C_exact = np.exp(
    -(x-100-U*t)**2/(2*15**2)
)

print("Elapsed time:", t)
print("Initial integrated concentration:", mass_initial)
print("Final integrated concentration:", mass_final)

assert np.isclose(
    mass_initial,
    mass_final,
    rtol=1e-10
)

plt.plot(x, C_initial, label="Initial")
plt.plot(x, C_exact, label="Analytical")
plt.plot(x, C, "--", label="Upwind numerical")

plt.xlabel("Distance (m)")
plt.ylabel("Normalised concentration")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The numerical cloud becomes broader than the
analytical cloud, demonstrating numerical diffusion.</p>

<p>The integrated concentration remains conserved
because the periodic finite-difference update
is conservative.</p>

<h2>1.22 Examination practice</h2>

<details>
<summary>Question 1: Distinguish advection
from diffusion.</summary>
<p>Advection transports material with the fluid
velocity. Diffusion redistributes material through
concentration gradients and random mixing.</p>
</details>

<details>
<summary>Question 2: Derive the advective mass flux.</summary>

\[
dM=CUA\,dt
\]

\[
q_x=\frac{dM}{A\,dt}
\]

\[
\boxed{q_x=UC}
\]

</details>

<details>
<summary>Question 3: A river carries 50 m³/s.
A pollutant enters at 0.25 kg/s.
Find the fully mixed concentration.</summary>

\[
C=\frac{0.25}{50}=0.005\ \mathrm{kg/m^3}.
\]

\[
\boxed{C=5\ \mathrm{mg/L}}
\]

</details>

<details>
<summary>Question 4: A pollutant cloud moves at
1.2 m/s for 30 minutes. Find its displacement.</summary>

\[
x=1.2(30)(60).
\]

\[
\boxed{x=2160\ \mathrm m}
\]

</details>

<details>
<summary>Question 5: Why can numerical advection
spread a cloud even when physical diffusion is zero?</summary>
<p>Discretisation introduces truncation errors.
First-order upwind discretisation contains an
effective artificial diffusion term.</p>
</details>

<div class="chapter-summary">

\[
C=\frac MV
\]

\[
\mathbf q_{\mathrm{adv}}=\mathbf uC
\]

\[
\frac{\partial C}{\partial t}
+\nabla\cdot\mathbf q=S
\]

\[
\frac{\partial C}{\partial t}
+\mathbf u\cdot\nabla C=0
\]

\[
C(x,t)=C_0(x-Ut)
\]

\[
C=\frac{\dot M}{Q}
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Diffusion",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand molecular and turbulent diffusion.</li>
<li>Derive Fick's diffusion equation.</li>
<li>Understand Gaussian fundamental solutions.</li>
<li>Calculate pollutant cloud spreading rates.</li>
<li>Apply Dirichlet and Neumann boundary conditions.</li>
<li>Understand instantaneous and continuous releases.</li>
<li>Implement numerical diffusion models.</li>
</ul>
</div>

<h2>2.1 Molecular diffusion</h2>

<p>Molecules undergo continuous random thermal
motion even when the mean fluid velocity is zero.</p>

<p>If pollutant concentration varies spatially,
this random motion produces a net transport
from regions of higher concentration towards
regions of lower concentration.</p>

<p>This process is molecular diffusion.</p>

<h2>2.2 Fick's first law</h2>

<p>The diffusive mass flux is proportional to
the negative concentration gradient.</p>

\[
\boxed{
q_x=-D\frac{\partial C}{\partial x}
}
\]

<p>In three dimensions:</p>

\[
\boxed{\mathbf q=-D\nabla C}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(D\)</td><td>Diffusion coefficient</td><td>m²/s</td></tr>
<tr><td>\(C\)</td><td>Mass concentration</td><td>kg/m³</td></tr>
<tr><td>\(\nabla C\)</td><td>Concentration gradient</td><td>kg/m⁴</td></tr>
<tr><td>\(\mathbf q\)</td><td>Diffusive mass flux</td><td>kg/(m² s)</td></tr>
</table>

<p>The negative sign ensures that diffusion
acts down the concentration gradient.</p>

<h3>Worked example</h3>

<div class="worked-example">

\[
D=10^{-9}\ \mathrm{m^2/s}
\]

\[
\frac{\partial C}{\partial x}
=-0.02\ \mathrm{kg/m^4}.
\]

\[
q_x=-(10^{-9})(-0.02).
\]

\[
\boxed{q_x=2\times10^{-11}\ \mathrm{kg/(m^2\,s)}}
\]

<p>The positive flux indicates transport in
the positive x-direction.</p>

</div>

<h2>2.3 Derivation of Fick's second law</h2>

<p>Mass conservation without sources requires:</p>

\[
\frac{\partial C}{\partial t}
=-\nabla\cdot\mathbf q.
\]

<p>Substitute Fick's first law:</p>

\[
\frac{\partial C}{\partial t}
=-\nabla\cdot(-D\nabla C).
\]

\[
\boxed{
\frac{\partial C}{\partial t}
=\nabla\cdot(D\nabla C)
}
\]

<p>For spatially constant diffusivity:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
=D\nabla^2C
}
\]

<p>In Cartesian coordinates:</p>

\[
\frac{\partial C}{\partial t}
=
D\left(
\frac{\partial^2C}{\partial x^2}
+\frac{\partial^2C}{\partial y^2}
+\frac{\partial^2C}{\partial z^2}
\right).
\]

<p>In one dimension:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
=D\frac{\partial^2C}{\partial x^2}
}
\]

<div class="warning">
<p>If diffusivity varies spatially, retain the
divergence form.</p>

\[
\nabla\cdot(D\nabla C)
=
D\nabla^2C+\nabla D\cdot\nabla C.
\]

</div>

<h2>2.4 Physical meaning of concentration curvature</h2>

<p>The diffusion equation depends on the
second spatial derivative of concentration.</p>

<p>At a local concentration maximum:</p>

\[
\frac{\partial^2C}{\partial x^2}&lt;0.
\]

<p>Therefore:</p>

\[
\frac{\partial C}{\partial t}&lt;0.
\]

<p>The maximum concentration decreases.</p>

<p>At a local minimum, positive curvature
causes concentration to increase.</p>

<p>Diffusion therefore smooths concentration
variations.</p>

<h2>2.5 Random-walk interpretation</h2>

<p>Consider particles taking independent random
steps of length l to the left or right.</p>

<p>Each step takes time dt.</p>

<p>After N steps, the mean displacement is zero:</p>

\[
E[X]=0.
\]

<p>The displacement variance is:</p>

\[
E[X^2]=Nl^2.
\]

<p>Since:</p>

\[
t=N\Delta t,
\]

<p>we obtain:</p>

\[
E[X^2]=\frac{l^2}{\Delta t}t.
\]

<p>Define the one-dimensional diffusivity:</p>

\[
D=\frac{l^2}{2\Delta t}.
\]

<p>Then:</p>

\[
\boxed{E[X^2]=2Dt}
\]

<p>The standard deviation of particle positions is:</p>

\[
\boxed{\sigma=\sqrt{2Dt}}
\]

<p>Diffusive spreading increases with the square
root of time rather than linearly with time.</p>

<h2>2.6 Instantaneous one-dimensional release</h2>

<p>Consider an infinite one-dimensional domain
with constant cross-sectional area A.</p>

<p>A pollutant mass M is released at x = 0
at time t = 0.</p>

<p>The initial condition is represented using
the Dirac delta distribution:</p>

\[
C(x,0)=\frac MA\delta(x).
\]

<p>The total pollutant mass satisfies:</p>

\[
A\int_{-\infty}^{\infty}C(x,t)\,dx=M.
\]

<p>The fundamental solution is:</p>

\[
\boxed{
C(x,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left(-\frac{x^2}{4Dt}\right)
}
\]

<p>This is a Gaussian concentration distribution.</p>

<h2>2.7 Derivation using a similarity variable</h2>

<p>For clarity, write the conserved mass per
cross-sectional area as:</p>

\[
m=\frac MA.
\]

<p>The diffusion equation is:</p>

\[
C_t=DC_{xx}.
\]

<p>Introduce a dimensionless similarity variable:</p>

\[
\xi=\frac{x}{\sqrt{Dt}}.
\]

<p>Assume a self-similar concentration profile:</p>

\[
C(x,t)=t^{-1/2}f(\xi).
\]

<p>The exponent -1/2 ensures that the spatial
integral can remain constant as the cloud width
increases proportionally to the square root of time.</p>

<p>Differentiate the similarity variable:</p>

\[
\frac{\partial\xi}{\partial t}
=-\frac{\xi}{2t}.
\]

\[
\frac{\partial\xi}{\partial x}
=\frac1{\sqrt{Dt}}.
\]

<p>Calculate the time derivative:</p>

\[
C_t
=
-\frac12t^{-3/2}f
-\frac12t^{-3/2}\xi f'.
\]

<p>Calculate the spatial derivatives:</p>

\[
C_x=\frac{f'}{\sqrt D\,t}.
\]

\[
C_{xx}=\frac{f''}{Dt^{3/2}}.
\]

<p>Substitute into the diffusion equation:</p>

\[
-\frac12(f+\xi f')=f''.
\]

<p>Rearranging:</p>

\[
f''+\frac12\xi f'+\frac12f=0.
\]

<p>Recognise that:</p>

\[
\frac{d}{d\xi}
\left(f'+\frac12\xi f\right)=0.
\]

<p>Integrating once:</p>

\[
f'+\frac12\xi f=K.
\]

<p>For a symmetric decaying concentration
profile, K = 0.</p>

\[
\frac{df}{d\xi}=-\frac{\xi}{2}f.
\]

<p>Separate variables:</p>

\[
\frac{df}{f}=-\frac{\xi}{2}d\xi.
\]

<p>Integrate:</p>

\[
\ln f=-\frac{\xi^2}{4}+K_2.
\]

\[
f=B\exp\left(-\frac{\xi^2}{4}\right).
\]

<p>Returning to physical coordinates:</p>

\[
C=Bt^{-1/2}
\exp\left(-\frac{x^2}{4Dt}\right).
\]

<p>Apply mass conservation:</p>

\[
m=
Bt^{-1/2}
\int_{-\infty}^{\infty}
\exp\left(-\frac{x^2}{4Dt}\right)dx.
\]

<p>Using the Gaussian integral:</p>

\[
\int_{-\infty}^{\infty}
e^{-x^2/(4Dt)}dx
=\sqrt{4\pi Dt}.
\]

<p>Therefore:</p>

\[
B=\frac{m}{\sqrt{4\pi D}}.
\]

<p>The final solution is:</p>

\[
\boxed{
C(x,t)=
\frac{m}{\sqrt{4\pi Dt}}
\exp\left(-\frac{x^2}{4Dt}\right)
}
\]

<h2>2.8 Cloud width and peak concentration</h2>

<p>Comparing the fundamental solution with
a standard Gaussian distribution:</p>

\[
C(x,t)=
\frac{m}{\sqrt{2\pi}\sigma}
\exp\left(-\frac{x^2}{2\sigma^2}\right),
\]

<p>gives:</p>

\[
\boxed{\sigma^2=2Dt}
\]

<p>The maximum concentration occurs at x = 0:</p>

\[
\boxed{
C_{\max}=\frac{m}{\sqrt{4\pi Dt}}
}
\]

<p>Consequently:</p>

\[
\sigma\propto t^{1/2},
\qquad
C_{\max}\propto t^{-1/2}.
\]

<p>Approximately 95.45 percent of the pollutant
mass lies within two standard deviations of
the cloud centre.</p>

<h2>2.9 Initially finite cloud width</h2>

<p>Real pollutant releases generally have
a nonzero initial spatial extent.</p>

<p>For an initially Gaussian concentration cloud
with variance sigma-zero squared:</p>

\[
\boxed{\sigma^2(t)=\sigma_0^2+2Dt}
\]

<p>The concentration is:</p>

\[
\boxed{
C(x,t)=
\frac{m}{\sqrt{2\pi(\sigma_0^2+2Dt)}}
\exp\left[
-\frac{x^2}{2(\sigma_0^2+2Dt)}
\right]
}
\]

<p>This solution avoids the singular initial
concentration of an ideal point release.</p>

<h2>2.10 Two-dimensional diffusion</h2>

<p>Consider a pollutant release that is uniformly
mixed over a constant water depth h.</p>

<p>The depth-averaged concentration satisfies:</p>

\[
C_t=D(C_{xx}+C_{yy}).
\]

<p>For an instantaneous release of total mass M:</p>

\[
\boxed{
C(x,y,t)=
\frac{M}{4\pi Dth}
\exp\left[-\frac{x^2+y^2}{4Dt}\right]
}
\]

<p>The mass conservation condition is:</p>

\[
h\iint C\,dx\,dy=M.
\]

<p>The peak concentration decreases as:</p>

\[
C_{\max}\propto t^{-1}.
\]

<h2>2.11 Three-dimensional diffusion</h2>

<p>For an instantaneous point release in an
unbounded three-dimensional fluid:</p>

\[
\boxed{
C(x,y,z,t)=
\frac{M}{(4\pi Dt)^{3/2}}
\exp\left[
-\frac{x^2+y^2+z^2}{4Dt}
\right]
}
\]

<p>Define the radial distance:</p>

\[
r=\sqrt{x^2+y^2+z^2}.
\]

<p>Then:</p>

\[
\boxed{
C(r,t)=
\frac{M}{(4\pi Dt)^{3/2}}
e^{-r^2/(4Dt)}
}
\]

<p>The peak concentration decreases as:</p>

\[
C_{\max}\propto t^{-3/2}.
\]

<h2>2.12 Comparison of spatial dimensions</h2>

<table>
<tr><th>Dimension</th><th>Peak concentration scaling</th></tr>
<tr><td>1-D</td><td>\(t^{-1/2}\)</td></tr>
<tr><td>2-D</td><td>\(t^{-1}\)</td></tr>
<tr><td>3-D</td><td>\(t^{-3/2}\)</td></tr>
</table>

<p>Spreading into additional dimensions
causes faster reduction of peak concentration.</p>

<h2>2.13 Diffusion timescale</h2>

<p>Using the characteristic spreading distance:</p>

\[
L\sim\sqrt{Dt},
\]

<p>the diffusion timescale is:</p>

\[
\boxed{t_D\sim\frac{L^2}{D}}
\]

<p>If L is specifically defined as the
one-dimensional standard deviation:</p>

\[
\boxed{t=\frac{L^2}{2D}}
\]

<p>These expressions differ only because of
the definition of characteristic distance.</p>

<h3>Worked example: molecular diffusion</h3>

<div class="worked-example">

\[
D=10^{-9}\ \mathrm{m^2/s}.
\]

<p>Find the standard deviation after one hour:</p>

\[
\sigma=\sqrt{2(10^{-9})(3600)}.
\]

\[
\boxed{\sigma\approx2.68\ \mathrm{mm}}
\]

<p>Molecular diffusion alone is therefore
extremely slow over river-scale distances.</p>

</div>

<h2>2.14 Turbulent diffusion</h2>

<p>In turbulent flow, eddies transport pollutant
between different fluid regions.</p>

<p>Decompose velocity and concentration into
mean and fluctuating components:</p>

\[
u_i=\overline u_i+u_i',
\]

\[
C=\overline C+C'.
\]

<p>The averaged advective flux becomes:</p>

\[
\overline{u_iC}
=
\overline u_i\,\overline C
+\overline{u_i'C'}.
\]

<p>The second term represents turbulent
scalar transport.</p>

<p>A gradient-diffusion closure approximates it as:</p>

\[
\boxed{
\overline{u_i'C'}
=
-D_t\frac{\partial\overline C}{\partial x_i}
}
\]

<p>Here Dt is turbulent diffusivity.</p>

<p>The effective diffusivity is:</p>

\[
\boxed{D_{\mathrm{eff}}=D_m+D_t}
\]

<p>For many environmental turbulent flows:</p>

\[
D_t\gg D_m.
\]

<p>However, turbulent diffusivity is not a
universal material property. It depends on
flow conditions, geometry and mixing scales.</p>

<h2>2.15 Schmidt number</h2>

<p>The molecular Schmidt number is:</p>

\[
\boxed{Sc=\frac{\nu}{D_m}}
\]

<p>It compares momentum diffusivity with
molecular mass diffusivity.</p>

<p>For turbulent transport models:</p>

\[
\boxed{Sc_t=\frac{\nu_t}{D_t}}
\]

<p>Therefore:</p>

\[
D_t=\frac{\nu_t}{Sc_t}.
\]

<p>The turbulent Schmidt number is a modelling
parameter requiring an appropriate choice
for the flow and scalar under consideration.</p>

<h2>2.16 Boundary conditions</h2>

<h3>Dirichlet condition</h3>

<p>Concentration is prescribed at the boundary:</p>

\[
\boxed{C=C_b}
\]

<p>For an ideal perfectly absorbing boundary:</p>

\[
C=0.
\]

<h3>Neumann condition</h3>

<p>The normal concentration gradient or diffusive
flux is prescribed:</p>

\[
-D\frac{\partial C}{\partial n}=q_n.
\]

<p>For an impermeable, non-absorbing boundary:</p>

\[
\boxed{\frac{\partial C}{\partial n}=0}
\]

<h3>Robin condition</h3>

<p>A boundary exchange model can be represented by:</p>

\[
-D\frac{\partial C}{\partial n}
=k_m(C-C_{\mathrm{external}}).
\]

<p>The mass-transfer coefficient km has units of m/s.</p>

<h2>2.17 Method of images: reflecting boundary</h2>

<p>Consider a semi-infinite domain x greater than
or equal to zero.</p>

<p>An instantaneous pollutant release is located
at x = b, where b is positive.</p>

<p>Define the one-dimensional diffusion kernel:</p>

\[
G(x,t)=
\frac1{\sqrt{4\pi Dt}}
e^{-x^2/(4Dt)}.
\]

<p>To impose a zero-gradient boundary at x = 0,
introduce an identical mathematical image
source at x = -b.</p>

\[
\boxed{
C(x,t)=m[G(x-b,t)+G(x+b,t)]
}
\]

<p>At the boundary, the concentration gradients
of the two terms cancel.</p>

\[
\left.\frac{\partial C}{\partial x}\right|_{x=0}=0.
\]

<p>The total physical pollutant mass within
the semi-infinite domain remains conserved.</p>

<h2>2.18 Method of images: absorbing boundary</h2>

<p>For a zero-concentration boundary, use an
image source with the opposite sign.</p>

\[
\boxed{
C(x,t)=m[G(x-b,t)-G(x+b,t)]
}
\]

<p>At x = 0:</p>

\[
G(-b,t)=G(b,t).
\]

<p>Therefore:</p>

\[
\boxed{C(0,t)=0}
\]

<p>Pollutant mass decreases in the physical
domain because the boundary absorbs pollutant.</p>

<p>The negative image source is a mathematical
construction, not a physical negative
pollutant concentration.</p>

<h2>2.19 Continuous point release in three dimensions</h2>

<p>Suppose a source releases pollutant at a
constant rate M-dot into a stationary,
unbounded three-dimensional fluid.</p>

<p>Each infinitesimal release contributes
a Gaussian cloud.</p>

<p>Superposition gives:</p>

\[
C(r,t)=
\dot M\int_0^t
\frac1{(4\pi D\tau)^{3/2}}
\exp\left(-\frac{r^2}{4D\tau}\right)
d\tau.
\]

<p>Evaluating the integral for r greater than zero:</p>

\[
\boxed{
C(r,t)=
\frac{\dot M}{4\pi Dr}
\operatorname{erfc}
\left(\frac{r}{\sqrt{4Dt}}\right)
}
\]

<p>The complementary error function is:</p>

\[
\operatorname{erfc}(x)=
\frac2{\sqrt\pi}\int_x^\infty e^{-s^2}\,ds.
\]

<p>As time approaches infinity:</p>

\[
\operatorname{erfc}(0)=1.
\]

<p>Therefore the local steady concentration is:</p>

\[
\boxed{
C_{\mathrm{steady}}(r)=
\frac{\dot M}{4\pi Dr}
}
\]

<p>This steady solution is specific to an
unbounded three-dimensional diffusion problem.</p>

<p>For continuous sources in unbounded one-
and two-dimensional pure diffusion problems,
the concentration at a fixed point does not
approach a finite steady value.</p>

<h2>2.20 Interactive diffusion laboratory</h2>

<div class="worked-example">

<label>Released mass (kg)</label>
<input id="diffM" type="number" value="1">

<label>Cross-sectional area (m²)</label>
<input id="diffA" type="number" value="1">

<label>Effective diffusivity (m²/s)</label>
<input id="diffD" type="number" value="0.05" step="0.01">

<label>Elapsed time (s)</label>
<input id="diffT" type="number" value="100">

<label>Distance from release (m)</label>
<input id="diffX" type="number" value="5">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const M=get('diffM');
const A=get('diffA');
const D=get('diffD');
const t=get('diffT');
const x=get('diffX');
const out=document.getElementById('diffResult');

if(!(M&gt;=0 &amp;&amp; A&gt;0 &amp;&amp; D&gt;0 &amp;&amp; t&gt;0)){
out.textContent='Invalid physical parameters.';
return;
}

const sigma=Math.sqrt(2*D*t);
const peak=M/(A*Math.sqrt(4*Math.PI*D*t));
const C=peak*Math.exp(-x*x/(4*D*t));

out.textContent=[
'Cloud standard deviation: '+sigma.toFixed(4)+' m',
'Peak concentration: '+(1000*peak).toFixed(4)+' mg/L',
'Local concentration: '+(1000*C).toFixed(4)+' mg/L',
'Approximate 95% cloud width: '+(4*sigma).toFixed(4)+' m'
].join('\n');

const points=Array.from({length:201},(_,i)=>{
const X=-4*sigma+8*sigma*i/200;
const Y=Math.exp(-X*X/(4*D*t));
return (40+620*i/200)+','+(210-170*Y);
}).join(' ');

document.getElementById('diffCurve')
.setAttribute('points',points);

document.getElementById('diffAxis')
.textContent='Distance: ±'+(4*sigma).toFixed(2)+' m';
">Calculate diffusion</button>

<pre id="diffResult">Results appear here.</pre>

<svg viewBox="0 0 700 260" width="100%">
<path d="M40 20V210H660" stroke="currentColor"
fill="none" opacity=".6"/>
<polyline id="diffCurve" points=""
stroke="#2563eb" stroke-width="3" fill="none"/>
<text x="10" y="20" fill="currentColor"
font-size="14">C/Cmax</text>
<text id="diffAxis" x="350" y="245"
text-anchor="middle" fill="currentColor"
font-size="14">Distance</text>
</svg>

<p>The graph uses normalised concentration and
automatically scales its horizontal axis to
the current cloud width.</p>

</div>

<h2>2.21 Python: diffusion of an instantaneous release</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

M = 1.0
A = 1.0
D = 0.05

x = np.linspace(-40, 40, 2001)

for t in [10, 50, 100, 200]:

    C = (
        M/(A*np.sqrt(4*np.pi*D*t))
        *np.exp(-x**2/(4*D*t))
    )

    mass = A*np.trapezoid(C, x)

    print(
        "Time:", t,
        "Recovered mass:", mass
    )

    plt.plot(
        x,
        C,
        label="t = "+str(t)+" s"
    )

plt.xlabel("Distance (m)")
plt.ylabel("Concentration (kg/m³)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>2.22 Python: method of images</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

D = 0.05
m = 1.0

b = 2.0
t = 100.0

x = np.linspace(0, 40, 2001)


def G(x, t):

    return (
        np.exp(-x**2/(4*D*t))
        /np.sqrt(4*np.pi*D*t)
    )


reflecting = m*(
    G(x-b, t)+G(x+b, t)
)

absorbing = m*(
    G(x-b, t)-G(x+b, t)
)

print(
    "Reflecting mass:",
    np.trapezoid(reflecting, x)
)

print(
    "Absorbing mass:",
    np.trapezoid(absorbing, x)
)

assert np.isclose(absorbing[0], 0)

plt.plot(x, reflecting, label="Reflecting wall")
plt.plot(x, absorbing, label="Absorbing wall")

plt.xlabel("Distance from wall (m)")
plt.ylabel("Concentration")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>2.23 Numerical diffusion equation</h2>

<p>Using forward Euler in time and central
differences in space:</p>

\[
\frac{C_i^{n+1}-C_i^n}{\Delta t}
=
D\frac{C_{i+1}^n-2C_i^n+C_{i-1}^n}
{\Delta x^2}.
\]

<p>Rearranging:</p>

\[
\boxed{
C_i^{n+1}
=
C_i^n+r(C_{i+1}^n-2C_i^n+C_{i-1}^n)
}
\]

<p>where the diffusion number is:</p>

\[
\boxed{r=\frac{D\Delta t}{\Delta x^2}}
\]

<p>The one-dimensional explicit stability
condition is:</p>

\[
\boxed{0\le r\le\frac12}
\]

<h2>2.24 Python: explicit diffusion solver</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 100.0
N = 1000

dx = L/N

x = np.arange(N)*dx

D = 0.05
r = 0.4

dt = r*dx**2/D

sigma0 = 1.0

C = np.exp(
    -(x-50)**2/(2*sigma0**2)
)

initial = C.copy()

mass_initial = C.sum()*dx

steps = 1000

for _ in range(steps):

    C = C+r*(
        np.roll(C, -1)
        -2*C
        +np.roll(C, 1)
    )

t = steps*dt

sigma = np.sqrt(sigma0**2+2*D*t)

exact = (
    sigma0/sigma
    *np.exp(-(x-50)**2/(2*sigma**2))
)

assert np.isclose(
    C.sum()*dx,
    mass_initial
)

plt.plot(x, initial, label="Initial")
plt.plot(x, exact, label="Analytical")
plt.plot(x, C, "--", label="Numerical")

plt.xlabel("Distance (m)")
plt.ylabel("Normalised concentration")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>Periodic boundaries are used here. The cloud
remains sufficiently far from the boundaries
for comparison with the unbounded solution.</p>

<h2>2.25 Examination practice</h2>

<details>
<summary>Question 1: Why is the negative sign
required in Fick's first law?</summary>
<p>Diffusion transports pollutant down its
concentration gradient.</p>
</details>

<details>
<summary>Question 2: If diffusion time increases
by a factor of four, what happens to cloud width?</summary>

\[
\sigma\propto\sqrt t.
\]

\[
\boxed{\sigma_2=2\sigma_1}
\]

</details>

<details>
<summary>Question 3: Calculate the standard deviation
after 200 seconds when D = 0.1 m²/s.</summary>

\[
\sigma=\sqrt{2(0.1)(200)}.
\]

\[
\boxed{\sigma=6.325\ \mathrm m}
\]

</details>

<details>
<summary>Question 4: Which image-source sign
produces a reflecting boundary?</summary>
<p>An identical positive image source produces
a zero normal concentration gradient.</p>
</details>

<details>
<summary>Question 5: Explain why turbulent
diffusion dominates molecular diffusion in
many environmental flows.</summary>
<p>Turbulent eddies transport fluid and pollutant
over distances much larger than molecular
random-walk steps, producing greater effective
mixing rates.</p>
</details>

<div class="chapter-summary">

\[
\mathbf q=-D\nabla C
\]

\[
C_t=\nabla\cdot(D\nabla C)
\]

\[
\sigma^2=\sigma_0^2+2Dt
\]

\[
C_{\mathrm{1D}}=
\frac{M}{A\sqrt{4\pi Dt}}e^{-x^2/(4Dt)}
\]

\[
C_{\mathrm{3D}}=
\frac{M}{(4\pi Dt)^{3/2}}e^{-r^2/(4Dt)}
\]

\[
D_{\mathrm{eff}}=D_m+D_t
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Advection–diffusion",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Derive the advection-diffusion equation.</li>
<li>Understand the physical meaning of each term.</li>
<li>Calculate and interpret the Péclet number.</li>
<li>Solve instantaneous pollutant release problems.</li>
<li>Understand continuous pollutant plumes.</li>
<li>Calculate anisotropic dispersion.</li>
<li>Implement conservative numerical transport models.</li>
</ul>
</div>

<h2>3.1 Combined transport mechanisms</h2>

<p>Most environmental pollutant transport involves
both advection and diffusion.</p>

<p>Advection determines the movement of the
pollutant cloud with the mean flow.</p>

<p>Diffusion determines the spreading of pollutant
relative to that moving cloud.</p>

<svg viewBox="0 0 700 300" width="100%">
<rect x="10" y="20" width="680" height="240"
fill="#3b82f6" fill-opacity=".06" rx="8"/>

<g fill="#0d9488" stroke="#0d9488" stroke-width="2">
<ellipse cx="100" cy="145" rx="20" ry="16"
fill-opacity=".5"/>
<ellipse cx="270" cy="145" rx="45" ry="35"
fill-opacity=".3"/>
<ellipse cx="440" cy="145" rx="70" ry="55"
fill-opacity=".18"/>
<ellipse cx="590" cy="145" rx="95" ry="75"
fill-opacity=".1"/>
</g>

<g stroke="#2563eb" stroke-width="2.5" fill="none">
<path d="M50 45H650L640 39M650 45L640 51"/>
</g>

<g fill="currentColor" font-size="14"
text-anchor="middle">
<text x="350" y="35">Mean flow direction</text>
<text x="100" y="240">Initial release</text>
<text x="270" y="240">Early time</text>
<text x="440" y="240">Intermediate</text>
<text x="590" y="240">Later time</text>
<text x="350" y="285">Translation and spreading occur simultaneously</text>
</g>
</svg>

<h2>3.2 Total pollutant mass flux</h2>

<p>The advective mass flux is:</p>

\[
\mathbf q_a=\mathbf uC.
\]

<p>The diffusive mass flux is:</p>

\[
\mathbf q_d=-D\nabla C.
\]

<p>Combining the two mechanisms:</p>

\[
\boxed{
\mathbf q=\mathbf uC-D\nabla C
}
\]

<p>Both terms have units of mass per unit
area per unit time.</p>

<h2>3.3 Derivation of the governing equation</h2>

<p>Begin with pollutant mass conservation:</p>

\[
\frac{\partial C}{\partial t}
+\nabla\cdot\mathbf q=S.
\]

<p>Substitute the combined mass flux:</p>

\[
\frac{\partial C}{\partial t}
+\nabla\cdot(\mathbf uC-D\nabla C)=S.
\]

<p>Expand the divergence:</p>

\[
\frac{\partial C}{\partial t}
+\nabla\cdot(\mathbf uC)
=
\nabla\cdot(D\nabla C)+S.
\]

<p>Apply the product rule:</p>

\[
\nabla\cdot(\mathbf uC)
=
\mathbf u\cdot\nabla C
+C\nabla\cdot\mathbf u.
\]

<p>For incompressible flow:</p>

\[
\nabla\cdot\mathbf u=0.
\]

<p>Therefore:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+\mathbf u\cdot\nabla C
=
\nabla\cdot(D\nabla C)+S
}
\]

<p>If D is constant and there are no sources:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+\mathbf u\cdot\nabla C
=D\nabla^2C
}
\]

<h2>3.4 Interpretation of the governing terms</h2>

<table>
<tr><th>Term</th><th>Physical interpretation</th></tr>
<tr><td>\(\partial C/\partial t\)</td>
<td>Local concentration accumulation.</td></tr>
<tr><td>\(\mathbf u\cdot\nabla C\)</td>
<td>Transport by the mean fluid motion.</td></tr>
<tr><td>\(D\nabla^2C\)</td>
<td>Diffusive redistribution of pollutant.</td></tr>
<tr><td>\(S\)</td>
<td>Production or removal of pollutant.</td></tr>
</table>

<p>Every term has units of:</p>

\[
\mathrm{kg/(m^3\,s)}.
\]

<h2>3.5 One-dimensional equation</h2>

<p>For constant velocity U and constant
diffusivity D:</p>

\[
\boxed{
C_t+UC_x=DC_{xx}
}
\]

<p>This equation combines a first-order
spatial transport term with a second-order
spatial spreading term.</p>

<h2>3.6 Transformation into a moving coordinate system</h2>

<p>Introduce a coordinate moving with the
mean fluid velocity:</p>

\[
X=x-Ut.
\]

<p>Define:</p>

\[
\tau=t.
\]

<p>Write the concentration as:</p>

\[
C(x,t)=F(X,\tau).
\]

<p>Using the chain rule:</p>

\[
\frac{\partial C}{\partial t}
=
\frac{\partial F}{\partial X}
\frac{\partial X}{\partial t}
+
\frac{\partial F}{\partial\tau}
\frac{\partial\tau}{\partial t}.
\]

<p>Since:</p>

\[
\frac{\partial X}{\partial t}=-U,
\qquad
\frac{\partial\tau}{\partial t}=1,
\]

<p>we obtain:</p>

\[
C_t=-UF_X+F_\tau.
\]

<p>The spatial derivatives become:</p>

\[
C_x=F_X,
\]

\[
C_{xx}=F_{XX}.
\]

<p>Substitute into the governing equation:</p>

\[
-UF_X+F_\tau+UF_X=DF_{XX}.
\]

<p>The advection terms cancel:</p>

\[
\boxed{F_\tau=DF_{XX}}
\]

<p>Therefore, in the moving reference frame,
the problem reduces to pure diffusion.</p>

<h2>3.7 Instantaneous one-dimensional release</h2>

<p>Consider an instantaneous release of mass M
into a uniform channel with cross-sectional area A.</p>

<p>Using the diffusion solution in the
moving coordinate system:</p>

\[
F(X,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left(-\frac{X^2}{4Dt}\right).
\]

<p>Substitute \(X=x-Ut\):</p>

\[
\boxed{
C(x,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left[-\frac{(x-Ut)^2}{4Dt}\right]
}
\]

<p>The cloud centre is:</p>

\[
\boxed{x_c=Ut}
\]

<p>The cloud standard deviation is:</p>

\[
\boxed{\sigma=\sqrt{2Dt}}
\]

<p>The peak concentration is:</p>

\[
\boxed{
C_{\max}=
\frac{M}{A\sqrt{4\pi Dt}}
}
\]

<p>Advection determines the centre position,
whereas diffusion determines the cloud width
and reduction in peak concentration.</p>

<h2>3.8 Worked example: instantaneous river spill</h2>

<div class="worked-example">

<p>Consider a fully cross-sectionally mixed
instantaneous pollutant release.</p>

\[
M=100\ \mathrm{kg}
\]

\[
A=40\ \mathrm{m^2}
\]

\[
U=0.8\ \mathrm{m/s}
\]

\[
D=0.5\ \mathrm{m^2/s}
\]

\[
t=600\ \mathrm s.
\]

<h3>Step 1: Cloud centre</h3>

\[
x_c=Ut=0.8(600).
\]

\[
\boxed{x_c=480\ \mathrm m}
\]

<h3>Step 2: Cloud standard deviation</h3>

\[
\sigma=\sqrt{2(0.5)(600)}.
\]

\[
\boxed{\sigma=24.495\ \mathrm m}
\]

<h3>Step 3: Peak concentration</h3>

\[
C_{\max}
=
\frac{100}
{40\sqrt{4\pi(0.5)(600)}}.
\]

\[
C_{\max}\approx0.04072\ \mathrm{kg/m^3}.
\]

\[
\boxed{C_{\max}\approx40.72\ \mathrm{mg/L}}
\]

<h3>Step 4: Concentration at x = 500 m</h3>

\[
C(500,600)
=
C_{\max}
\exp\left[
-\frac{(500-480)^2}{4(0.5)(600)}
\right].
\]

\[
=40.72e^{-1/3}.
\]

\[
\boxed{C\approx29.18\ \mathrm{mg/L}}
\]

<h3>Step 5: Approximate 95 percent cloud region</h3>

\[
x_c-2\sigma\le x\le x_c+2\sigma.
\]

\[
\boxed{
431.0\ \mathrm m
\le x\le529.0\ \mathrm m
}
\]

<p>This region contains approximately 95.45
percent of the released mass under the
Gaussian model.</p>

</div>

<h2>3.9 Péclet number</h2>

<p>The relative importance of advection
and diffusion is characterised by the
Péclet number.</p>

<p>Estimate the magnitude of advection:</p>

\[
UC_x\sim\frac{U_0C_0}{L_0}.
\]

<p>Estimate the magnitude of diffusion:</p>

\[
DC_{xx}\sim\frac{DC_0}{L_0^2}.
\]

<p>Taking their ratio:</p>

\[
Pe=
\frac{U_0C_0/L_0}{DC_0/L_0^2}.
\]

<p>Simplifying:</p>

\[
\boxed{Pe=\frac{U_0L_0}{D}}
\]

<h2>3.10 Nondimensionalisation</h2>

<p>Define dimensionless variables:</p>

\[
\hat x=\frac{x}{L_0},
\]

\[
\hat t=\frac{tU_0}{L_0},
\]

\[
\hat C=\frac C{C_0},
\]

\[
\hat U=\frac U{U_0}.
\]

<p>The dimensional derivatives become:</p>

\[
C_t=
\frac{C_0U_0}{L_0}
\frac{\partial\hat C}{\partial\hat t},
\]

\[
C_x=
\frac{C_0}{L_0}
\frac{\partial\hat C}{\partial\hat x},
\]

\[
C_{xx}=
\frac{C_0}{L_0^2}
\frac{\partial^2\hat C}{\partial\hat x^2}.
\]

<p>Substitute into the dimensional equation:</p>

\[
\frac{C_0U_0}{L_0}
\frac{\partial\hat C}{\partial\hat t}
+
\frac{C_0U_0}{L_0}
\hat U\frac{\partial\hat C}{\partial\hat x}
=
\frac{DC_0}{L_0^2}
\frac{\partial^2\hat C}{\partial\hat x^2}.
\]

<p>Divide by the common advective scale:</p>

\[
\boxed{
\frac{\partial\hat C}{\partial\hat t}
+
\hat U\frac{\partial\hat C}{\partial\hat x}
=
\frac1{Pe}
\frac{\partial^2\hat C}{\partial\hat x^2}
}
\]

<p>The Péclet number therefore arises naturally
from the governing equation.</p>

<h2>3.11 Physical interpretation</h2>

<table>
<tr><th>Regime</th><th>Interpretation</th></tr>
<tr><td>\(Pe\ll1\)</td>
<td>Diffusion dominates transport at the
selected characteristic scale.</td></tr>
<tr><td>\(Pe\sim1\)</td>
<td>Both mechanisms are important.</td></tr>
<tr><td>\(Pe\gg1\)</td>
<td>Advection dominates at the selected scale.</td></tr>
</table>

<p>A large Péclet number does not imply that
diffusion is unimportant in every direction
or at every spatial scale.</p>

<p>For example, cross-stream mixing may remain
controlled by diffusion when the mean
cross-stream velocity is approximately zero.</p>

<h2>3.12 Relationship with Reynolds and Schmidt numbers</h2>

\[
Re=\frac{U_0L_0}{\nu}.
\]

\[
Sc=\frac{\nu}{D}.
\]

<p>Multiplying:</p>

\[
Re\,Sc=
\frac{U_0L_0}{\nu}\frac{\nu}{D}.
\]

\[
\boxed{Pe=Re\,Sc}
\]

<p>This relationship uses consistent characteristic
scales and molecular transport properties.</p>

<h2>3.13 Course example: river Péclet number</h2>

<div class="worked-example">

\[
U_0=1\ \mathrm{m/s},
\qquad L_0=10\ \mathrm m.
\]

\[
D=10^{-9}\ \mathrm{m^2/s}.
\]

\[
\mu=10^{-3}\ \mathrm{Pa\,s},
\qquad \rho=1000\ \mathrm{kg/m^3}.
\]

<p>Kinematic viscosity:</p>

\[
\nu=\frac{\mu}{\rho}=10^{-6}\ \mathrm{m^2/s}.
\]

<p>Reynolds number:</p>

\[
Re=\frac{1(10)}{10^{-6}}.
\]

\[
\boxed{Re=10^7}
\]

<p>Schmidt number:</p>

\[
Sc=\frac{10^{-6}}{10^{-9}}.
\]

\[
\boxed{Sc=10^3}
\]

<p>Péclet number:</p>

\[
Pe=Re\,Sc.
\]

\[
\boxed{Pe=10^{10}}
\]

<p>Advection overwhelmingly dominates molecular
diffusion at this characteristic river scale.</p>

<p>Using an effective turbulent diffusivity
would produce a different Péclet number.</p>

</div>

<h2>3.14 Characteristic timescales</h2>

<p>The advective transport timescale is:</p>

\[
t_A=\frac LU.
\]

<p>The characteristic diffusion timescale is:</p>

\[
t_D=\frac{L^2}{D}.
\]

<p>Their ratio is:</p>

\[
\frac{t_D}{t_A}
=
\frac{L^2/D}{L/U}.
\]

\[
\boxed{Pe=\frac{t_D}{t_A}}
\]

<p>A high Péclet number indicates that advection
acts more rapidly than diffusion over the
selected characteristic distance.</p>

<h2>3.15 Three-dimensional instantaneous release</h2>

<p>For a uniform velocity vector:</p>

\[
\mathbf U=(U,V,W),
\]

<p>the centre of a pollutant cloud released
at the origin is:</p>

\[
\mathbf r_c=\mathbf U t.
\]

<p>For isotropic diffusivity D:</p>

\[
\boxed{
C(\mathbf r,t)=
\frac{M}{(4\pi Dt)^{3/2}}
\exp\left[
-\frac{|\mathbf r-\mathbf U t|^2}{4Dt}
\right]
}
\]

<p>Expanded in Cartesian coordinates:</p>

\[
C=
\frac{M}{(4\pi Dt)^{3/2}}
\exp\left[
-\frac{(x-Ut)^2+(y-Vt)^2+(z-Wt)^2}{4Dt}
\right].
\]

<h2>3.16 Anisotropic dispersion</h2>

<p>Environmental mixing rates can differ
between the streamwise, transverse and
vertical directions.</p>

<p>For a constant diagonal diffusivity tensor:</p>

\[
\mathbf D=
\begin{pmatrix}
D_x&amp;0&amp;0\\
0&amp;D_y&amp;0\\
0&amp;0&amp;D_z
\end{pmatrix},
\]

<p>the governing equation is:</p>

\[
C_t+UC_x
=
D_xC_{xx}+D_yC_{yy}+D_zC_{zz}.
\]

<p>For an instantaneous point release:</p>

\[
\boxed{
C=
\frac{M}
{(4\pi t)^{3/2}\sqrt{D_xD_yD_z}}
\exp\left[
-\frac{(x-Ut)^2}{4D_xt}
-\frac{y^2}{4D_yt}
-\frac{z^2}{4D_zt}
\right]
}
\]

<p>The directional standard deviations are:</p>

\[
\sigma_x=\sqrt{2D_xt},
\]

\[
\sigma_y=\sqrt{2D_yt},
\]

\[
\sigma_z=\sqrt{2D_zt}.
\]

<p>These different spreading rates produce
ellipsoidal rather than spherical concentration
contours in the moving reference frame.</p>

<h2>3.17 Continuous three-dimensional release</h2>

<p>Consider a constant point-source emission
rate M-dot into a uniform flow:</p>

\[
\mathbf U=(U,0,0).
\]

<p>A continuous release can be represented
as a sequence of infinitesimal instantaneous
releases.</p>

<p>For a release of age tau:</p>

\[
dM=\dot M\,d\tau.
\]

<p>Its contribution to concentration is:</p>

\[
dC=
\frac{\dot M\,d\tau}{(4\pi D\tau)^{3/2}}
\exp\left[
-\frac{(x-U\tau)^2+y^2+z^2}{4D\tau}
\right].
\]

<p>Integrating all release ages:</p>

\[
\boxed{
C(x,y,z,t)=
\dot M\int_0^t
\frac{
\exp\left[
-\frac{(x-U\tau)^2+y^2+z^2}{4D\tau}
\right]
}
{(4\pi D\tau)^{3/2}}
\,d\tau
}
\]

<h2>3.18 Steady continuous point-source solution</h2>

<p>Define:</p>

\[
r=\sqrt{x^2+y^2+z^2}.
\]

<p>Expand the squared distance:</p>

\[
(x-U\tau)^2+y^2+z^2
=r^2-2Ux\tau+U^2\tau^2.
\]

<p>Therefore the exponential becomes:</p>

\[
\exp\left[
-\frac{r^2}{4D\tau}
+\frac{Ux}{2D}
-\frac{U^2\tau}{4D}
\right].
\]

<p>For a source maintained indefinitely,
the upper integration limit approaches infinity.</p>

\[
C=
\frac{\dot M e^{Ux/(2D)}}{(4\pi D)^{3/2}}
\int_0^\infty
\tau^{-3/2}
e^{-r^2/(4D\tau)-U^2\tau/(4D)}
d\tau.
\]

<p>Use the integral identity:</p>

\[
\int_0^\infty
s^{-3/2}e^{-a/s-bs}\,ds
=
\sqrt{\frac{\pi}{a}}e^{-2\sqrt{ab}},
\]

<p>for positive a and nonnegative b.</p>

<p>Substituting:</p>

\[
a=\frac{r^2}{4D},
\qquad
b=\frac{U^2}{4D}.
\]

<p>For U greater than or equal to zero:</p>

\[
2\sqrt{ab}=\frac{Ur}{2D}.
\]

<p>After simplification:</p>

\[
\boxed{
C=
\frac{\dot M}{4\pi Dr}
\exp\left[-\frac{U(r-x)}{2D}\right]
}
\]

<p>This is the steady continuous point-source
solution in an unbounded three-dimensional
fluid with uniform velocity and constant
isotropic diffusivity.</p>

<h2>3.19 Upstream and downstream concentrations</h2>

<p>Along the downstream centreline:</p>

\[
x&gt;0,\qquad y=z=0.
\]

<p>Since r = x:</p>

\[
\boxed{
C_{\mathrm{downstream}}=
\frac{\dot M}{4\pi Dx}
}
\]

<p>Along the upstream centreline:</p>

\[
x&lt;0,\qquad r=|x|.
\]

<p>Therefore:</p>

\[
\boxed{
C_{\mathrm{upstream}}=
\frac{\dot M}{4\pi D|x|}
e^{-U|x|/D}
}
\]

<p>Upstream concentration is exponentially
suppressed as the Péclet number increases.</p>

<h2>3.20 High-Péclet-number plume approximation</h2>

<p>Far downstream, assume longitudinal diffusion
is small relative to advection.</p>

<p>The steady governing equation becomes:</p>

\[
U\frac{\partial C}{\partial x}
=
D_y\frac{\partial^2C}{\partial y^2}
+
D_z\frac{\partial^2C}{\partial z^2}.
\]

<p>Introduce the travel time:</p>

\[
t_a=\frac xU.
\]

<p>The downstream coordinate behaves like time
in a transverse diffusion problem.</p>

<p>The resulting Gaussian plume solution is:</p>

\[
\boxed{
C(x,y,z)=
\frac{\dot M}{4\pi x\sqrt{D_yD_z}}
\exp\left[
-\frac{Uy^2}{4D_yx}
-\frac{Uz^2}{4D_zx}
\right]
}
\]

<p>The plume widths are:</p>

\[
\boxed{
\sigma_y=\sqrt{\frac{2D_yx}{U}}
}
\]

\[
\boxed{
\sigma_z=\sqrt{\frac{2D_zx}{U}}
}
\]

<p>The integrated advective mass flux across
a downstream plane satisfies:</p>

\[
U\iint C\,dy\,dz=\dot M.
\]

<p>This solution neglects longitudinal diffusion,
boundaries and spatial variation of diffusivity.</p>

<h2>3.21 Shear dispersion</h2>

<p>Real river velocity varies across the
channel and with water depth.</p>

<p>Pollutant in faster-moving regions travels
further downstream than pollutant in
slower-moving regions.</p>

<p>Transverse diffusion exchanges pollutant
between these regions.</p>

<p>The combined effect can produce enhanced
longitudinal spreading known as shear dispersion.</p>

<p>A cross-sectionally averaged river model
may therefore use an effective longitudinal
dispersion coefficient \(K_x\):</p>

\[
\frac{\partial C}{\partial t}
+
U\frac{\partial C}{\partial x}
=
K_x\frac{\partial^2C}{\partial x^2}.
\]

<p>The coefficient Kx is not generally equal
to molecular diffusivity or local turbulent
diffusivity.</p>

<p>For fully developed laminar flow in a circular
pipe, Taylor-Aris dispersion gives the long-time
effective axial diffusivity:</p>

\[
\boxed{
D_{\mathrm{eff}}
=
D_m+\frac{U^2R^2}{48D_m}
}
\]

<p>Here U is the cross-sectional mean velocity
and R is the pipe radius.</p>

<p>This specific formula requires sufficient time
for transverse diffusion across the pipe and
must not be applied directly to turbulent rivers.</p>

<h2>3.22 Reactive advection-diffusion</h2>

<p>For first-order pollutant decay:</p>

\[
C_t+UC_x=DC_{xx}-\lambda C.
\]

<p>For an instantaneous release in an unbounded
domain with constant coefficients:</p>

\[
\boxed{
C(x,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left[
-\frac{(x-Ut)^2}{4Dt}-\lambda t
\right]
}
\]

<p>The remaining pollutant mass is:</p>

\[
\boxed{M(t)=M_0e^{-\lambda t}}
\]

<p>Unlike conservative diffusion, reaction
changes the total pollutant mass.</p>

<h2>3.23 Interactive advection-diffusion laboratory</h2>

<div class="worked-example">

<label>Released mass (kg)</label>
<input id="adM" type="number" value="100">

<label>Cross-sectional area (m²)</label>
<input id="adA" type="number" value="40">

<label>Mean velocity (m/s)</label>
<input id="adU" type="number" value="0.8" step="0.1">

<label>Effective diffusivity (m²/s)</label>
<input id="adD" type="number" value="0.5" step="0.1">

<label>Elapsed time (s)</label>
<input id="adT" type="number" value="600">

<label>Characteristic length (m)</label>
<input id="adL" type="number" value="100">

<label>Observation distance (m)</label>
<input id="adX" type="number" value="500">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const M=get('adM');
const A=get('adA');
const U=get('adU');
const D=get('adD');
const t=get('adT');
const L=get('adL');
const x=get('adX');
const out=document.getElementById('adResult');

if(!(M&gt;=0 &amp;&amp; A&gt;0 &amp;&amp; D&gt;0
&amp;&amp; t&gt;0 &amp;&amp; L&gt;0)){
out.textContent='Invalid physical parameters.';
return;
}

const xc=U*t;
const sigma=Math.sqrt(2*D*t);
const peak=M/(A*Math.sqrt(4*Math.PI*D*t));
const C=peak*Math.exp(-(x-xc)**2/(4*D*t));
const Pe=Math.abs(U)*L/D;

out.textContent=[
'Cloud centre: '+xc.toFixed(3)+' m',
'Cloud standard deviation: '+sigma.toFixed(3)+' m',
'Peak concentration: '+(1000*peak).toFixed(3)+' mg/L',
'Observation concentration: '+(1000*C).toFixed(3)+' mg/L',
'Péclet number: '+Pe.toPrecision(5)
].join('\n');

const xmin=Math.min(0,xc-4*sigma,x);
const xmax=Math.max(0,xc+4*sigma,x);
const scale=xmax-xmin;

const points=Array.from({length:301},(_,i)=>{
const X=xmin+scale*i/300;
const Y=Math.exp(-(X-xc)**2/(4*D*t));
return (40+620*i/300)+','+(220-180*Y);
}).join(' ');

document.getElementById('adCurve')
.setAttribute('points',points);

document.getElementById('adMarker')
.setAttribute('cx',40+620*(x-xmin)/scale);

document.getElementById('adMarker')
.setAttribute('cy',220-180*Math.exp(-(x-xc)**2/(4*D*t)));

document.getElementById('adAxis').textContent=
xmin.toFixed(1)+' m to '+xmax.toFixed(1)+' m';
">Calculate and visualise transport</button>

<pre id="adResult">Results appear here.</pre>

<svg viewBox="0 0 700 270" width="100%">
<path d="M40 20V220H660" fill="none"
stroke="currentColor" opacity=".6"/>
<polyline id="adCurve" points=""
fill="none" stroke="#2563eb" stroke-width="3"/>
<circle id="adMarker" cx="40" cy="220"
r="5" fill="#dc2626"/>
<text x="5" y="15" font-size="14"
fill="currentColor">C/Cmax</text>
<text id="adAxis" x="350" y="255"
text-anchor="middle" font-size="14"
fill="currentColor">Downstream distance</text>
</svg>

<p>The red marker indicates the observation point.
The vertical axis is normalised by peak concentration.</p>

</div>

<h2>3.24 Python: analytical transport model</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt


def instantaneous_release(
    x, t, M, A, U, D,
    decay=0.0
):

    if min(t, A, D) &lt;= 0:
        raise ValueError("Positive t, A and D required")

    if min(M, decay) &lt; 0:
        raise ValueError("Invalid mass or decay rate")

    x = np.asarray(x, dtype=float)

    return (
        M/(A*np.sqrt(4*np.pi*D*t))
        *np.exp(
            -(x-U*t)**2/(4*D*t)
            -decay*t
        )
    )


x = np.linspace(-200, 1500, 3000)

M = 100
A = 40
U = 0.8
D = 0.5

for t in [100, 300, 600, 1000]:

    C = instantaneous_release(
        x, t, M, A, U, D
    )

    recovered_mass = (
        A*np.trapezoid(C, x)
    )

    print(
        "Time:", t,
        "Recovered mass:", recovered_mass
    )

    assert np.isclose(
        recovered_mass,
        M,
        rtol=1e-5
    )

    plt.plot(
        x,
        1000*C,
        label="t = "+str(t)+" s"
    )

plt.xlabel("Downstream distance (m)")
plt.ylabel("Concentration (mg/L)")
plt.title("Advection-diffusion of a river spill")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>3.25 Python: two-dimensional pollutant plume</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

M = 100.0

depth = 2.0

U = 0.8

Dx = 1.0
Dy = 0.1

t = 600.0

x = np.linspace(200, 750, 500)
y = np.linspace(-60, 60, 300)

X, Y = np.meshgrid(x, y)

C = (
    M/(4*np.pi*t*depth*np.sqrt(Dx*Dy))
    *np.exp(
        -(X-U*t)**2/(4*Dx*t)
        -Y**2/(4*Dy*t)
    )
)

plt.figure(figsize=(12, 5))

plt.contourf(
    X,
    Y,
    1000*C,
    levels=40,
    cmap="viridis"
)

plt.colorbar(label="Concentration (mg/L)")

plt.xlabel("Downstream distance (m)")
plt.ylabel("Transverse distance (m)")
plt.title("Depth-averaged anisotropic dispersion")

plt.tight_layout()
plt.show()
</code></pre>

<h2>3.26 Python: continuous point-source solution</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

release_rate = 0.01

D = 0.1

U = 0.5

x = np.linspace(-10, 50, 600)
y = np.linspace(-15, 15, 300)

X, Y = np.meshgrid(x, y)

R = np.sqrt(X**2+Y**2)

# Exclude the ideal point-source singularity.

R = np.where(R &lt; 0.1, np.nan, R)

C = (
    release_rate/(4*np.pi*D*R)
    *np.exp(-U*(R-X)/(2*D))
)

plt.figure(figsize=(12, 5))

plt.contourf(
    X,
    Y,
    np.log10(np.maximum(C, 1e-12)),
    levels=40,
    cmap="viridis"
)

plt.colorbar(
    label="log10 concentration (kg/m³)"
)

plt.xlabel("Downstream distance (m)")
plt.ylabel("Transverse distance (m)")
plt.title("Steady 3-D point source: z = 0 slice")

plt.tight_layout()
plt.show()
</code></pre>

<h2>3.27 Numerical advection-diffusion equation</h2>

<p>For positive U, combine an upwind
advective derivative with a central
diffusion derivative.</p>

\[
\frac{C_i^{n+1}-C_i^n}{\Delta t}
+
U\frac{C_i^n-C_{i-1}^n}{\Delta x}
=
D\frac{C_{i+1}^n-2C_i^n+C_{i-1}^n}
{\Delta x^2}.
\]

<p>Define:</p>

\[
Co=\frac{U\Delta t}{\Delta x},
\]

\[
r=\frac{D\Delta t}{\Delta x^2}.
\]

<p>Rearranging:</p>

\[
\boxed{
C_i^{n+1}
=
(1-Co-2r)C_i^n
+(Co+r)C_{i-1}^n
+rC_{i+1}^n
}
\]

<p>For nonnegative coefficients and a
monotone explicit update:</p>

\[
\boxed{Co+2r\le1}
\]

<p>Therefore a suitable timestep satisfies:</p>

\[
\boxed{
\Delta t\le
\frac1{U/\Delta x+2D/\Delta x^2}
}
\]

<p>For negative U, reverse the upwind
direction and use the velocity magnitude
in the timestep restriction.</p>

<h2>3.28 Cell Péclet number</h2>

<p>The cell Péclet number compares transport
mechanisms at the numerical grid scale:</p>

\[
\boxed{
Pe_{\Delta x}=\frac{|U|\Delta x}{D}
}
\]

<p>This differs from the physical Péclet
number based on the overall domain scale.</p>

<p>Large cell Péclet numbers can cause
oscillations in conventional centred
advection discretisations.</p>

<p>For the standard one-dimensional steady
central-difference discretisation, a cell
Péclet number no greater than two is
associated with nonnegative neighbour
coefficients.</p>

<h2>3.29 Python: conservative numerical solver</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 1000.0
N = 2000

dx = L/N

x = np.arange(N)*dx

U = 0.8
D = 0.5

sigma0 = 10.0

C = np.exp(
    -(x-100)**2/(2*sigma0**2)
)

initial = C.copy()

mass_initial = C.sum()*dx

dt_limit = 1/(
    abs(U)/dx+2*D/dx**2
)

t_end = 500.0

steps = int(np.ceil(
    t_end/(0.8*dt_limit)
))

dt = t_end/steps

Co = U*dt/dx
r = D*dt/dx**2

assert Co+2*r &lt;= 1

for _ in range(steps):

    left = np.roll(C, 1)
    right = np.roll(C, -1)

    C = (
        C-Co*(C-left)
        +r*(right-2*C+left)
    )

sigma = np.sqrt(
    sigma0**2+2*D*t_end
)

exact = (
    sigma0/sigma
    *np.exp(
        -(x-100-U*t_end)**2
        /(2*sigma**2)
    )
)

assert np.isclose(
    C.sum()*dx,
    mass_initial,
    rtol=1e-10
)

assert np.min(C) &gt;= -1e-12

print("Courant number:", Co)
print("Diffusion number:", r)
print("Cell Peclet number:", U*dx/D)

plt.plot(x, initial, label="Initial")
plt.plot(x, exact, label="Analytical")
plt.plot(x, C, "--", label="Numerical")

plt.xlabel("Distance (m)")
plt.ylabel("Normalised concentration")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The solver uses periodic boundaries and
positive constant velocity. Its analytical
comparison is appropriate while the cloud
remains far from the domain boundaries.</p>

<h2>3.30 Examination practice</h2>

<details>
<summary>Question 1: Derive the combined
advection-diffusion equation.</summary>

\[
\mathbf q=\mathbf uC-D\nabla C
\]

\[
C_t=-\nabla\cdot\mathbf q
\]

\[
C_t+\nabla\cdot(\mathbf uC)
=\nabla\cdot(D\nabla C)
\]

<p>For incompressible flow and constant D:</p>

\[
\boxed{C_t+\mathbf u\cdot\nabla C=D\nabla^2C}
\]

</details>

<details>
<summary>Question 2: Calculate Pe for
U = 0.5 m/s, L = 20 m and D = 0.1 m²/s.</summary>

\[
Pe=\frac{0.5(20)}{0.1}.
\]

\[
\boxed{Pe=100}
\]

<p>Advection dominates at the selected scale.</p>

</details>

<details>
<summary>Question 3: Does increasing velocity
increase the spreading rate of a Gaussian cloud
at a fixed elapsed time?</summary>

<p>Not in the constant-coefficient uniform-flow
model. The cloud centre changes through Ut,
while the variance remains determined by 2Dt.</p>

</details>

<details>
<summary>Question 4: Why does a continuous
release produce a plume rather than a single cloud?</summary>

<p>Successive released masses have different
travel times. Their advected and diffused
concentration fields superimpose.</p>

</details>

<details>
<summary>Question 5: Explain the difference
between molecular diffusion and longitudinal
river dispersion.</summary>

<p>Molecular diffusion results from molecular
motion. Longitudinal dispersion can include
the combined effects of velocity shear and
transverse mixing, producing much greater
effective spreading.</p>

</details>

<div class="chapter-summary">

\[
\mathbf q=\mathbf uC-D\nabla C
\]

\[
C_t+\mathbf u\cdot\nabla C=D\nabla^2C
\]

\[
Pe=\frac{UL}{D}=Re\,Sc
\]

\[
C_{\mathrm{1D}}=
\frac{M}{A\sqrt{4\pi Dt}}
e^{-(x-Ut)^2/(4Dt)}
\]

\[
C_{\mathrm{steady,3D}}=
\frac{\dot M}{4\pi Dr}
e^{-U(r-x)/(2D)}
\]

\[
Co+2r\le1
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Particle forces",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand discrete particle transport.</li>
<li>Calculate particle volume, area and mass.</li>
<li>Derive gravitational and buoyancy forces.</li>
<li>Understand hydrodynamic drag and lift.</li>
<li>Calculate particle Reynolds number.</li>
<li>Understand added mass and particle inertia.</li>
<li>Derive the particle equation of motion.</li>
<li>Introduce terminal settling velocity.</li>
</ul>
</div>

<h2>4.1 From dissolved pollutants to particles</h2>

<p>The previous chapters considered pollutants
that move approximately with the carrier fluid.</p>

<p>Discrete particles can move relative to
the surrounding fluid because of gravity,
buoyancy, inertia and hydrodynamic forces.</p>

<p>Examples include:</p>

<ul>
<li>Sand and gravel particles in rivers.</li>
<li>Suspended sediment in coastal waters.</li>
<li>Microplastic particles.</li>
<li>Oil droplets.</li>
<li>Dense liquid-metal droplets.</li>
<li>Organic matter and cohesive sediment flocs.</li>
</ul>

<p>The motion of a particle depends on both
the surrounding fluid and its own physical
properties.</p>

<h2>4.2 Eulerian and Lagrangian descriptions</h2>

<h3>Eulerian description</h3>

<p>Particle concentration is represented
as a continuous field:</p>

\[
C=C(x,y,z,t).
\]

<p>This approach is useful when modelling
large populations of suspended particles.</p>

<h3>Lagrangian description</h3>

<p>Individual particles are tracked through
their positions and velocities:</p>

\[
\mathbf x_p(t),
\qquad
\mathbf v_p(t).
\]

<p>The particle trajectory satisfies:</p>

\[
\boxed{
\frac{d\mathbf x_p}{dt}=\mathbf v_p
}
\]

<p>The particle velocity is determined
from its equation of motion.</p>

<h2>4.3 Particle geometry</h2>

<p>Consider a spherical particle of diameter dp.</p>

<p>Its radius is:</p>

\[
r_p=\frac{d_p}{2}.
\]

<p>Its volume is:</p>

\[
V_p=\frac43\pi r_p^3.
\]

<p>Substituting the diameter:</p>

\[
\boxed{
V_p=\frac{\pi d_p^3}{6}
}
\]

<p>The projected frontal area is:</p>

\[
\boxed{
A_p=\frac{\pi d_p^2}{4}
}
\]

<p>The total spherical surface area is:</p>

\[
\boxed{A_s=\pi d_p^2}
\]

<p>The projected area and total surface area
are different quantities.</p>

<p>The conventional spherical drag equation
uses the projected frontal area.</p>

<h2>4.4 Particle mass</h2>

<p>For particle density rho-p:</p>

\[
\boxed{m_p=\rho_pV_p}
\]

<p>For a spherical particle:</p>

\[
\boxed{
m_p=\rho_p\frac{\pi d_p^3}{6}
}
\]

<p>Particle mass increases with the cube
of particle diameter.</p>

<h2>4.5 Density ratio and submerged relative density</h2>

<p>Define the particle-to-fluid density ratio:</p>

\[
\boxed{s=\frac{\rho_p}{\rho_f}}
\]

<p>The submerged relative density is:</p>

\[
\boxed{
R=s-1=\frac{\rho_p-\rho_f}{\rho_f}
}
\]

<table>
<tr><th>Condition</th><th>Behaviour in stationary fluid</th></tr>
<tr><td>\(\rho_p&gt;\rho_f\)</td><td>Particle tends to settle.</td></tr>
<tr><td>\(\rho_p=\rho_f\)</td><td>Neutrally buoyant particle.</td></tr>
<tr><td>\(\rho_p&lt;\rho_f\)</td><td>Particle tends to rise.</td></tr>
</table>

<h2>4.6 Gravitational force</h2>

<p>The gravitational force is:</p>

\[
\mathbf F_g=m_p\mathbf g.
\]

<p>Substituting the particle mass:</p>

\[
\boxed{
\mathbf F_g=\rho_pV_p\mathbf g
}
\]

<p>For a spherical particle, its magnitude is:</p>

\[
\boxed{
F_g=\rho_p\frac{\pi d_p^3}{6}g
}
\]

<h2>4.7 Buoyancy force</h2>

<p>Archimedes' principle states that a submerged
body experiences an upward buoyancy force
equal to the weight of displaced fluid.</p>

\[
\boxed{
\mathbf F_b=-\rho_fV_p\mathbf g
}
\]

<p>Its magnitude is:</p>

\[
F_b=\rho_fV_pg.
\]

<p>For a fully submerged sphere:</p>

\[
\boxed{
F_b=\rho_f\frac{\pi d_p^3}{6}g
}
\]

<h2>4.8 Derivation of submerged weight</h2>

<p>Combine gravity and buoyancy:</p>

\[
\mathbf F_g+\mathbf F_b
=
\rho_pV_p\mathbf g-\rho_fV_p\mathbf g.
\]

\[
\boxed{
\mathbf F_{\mathrm{sub}}
=(\rho_p-\rho_f)V_p\mathbf g
}
\]

<p>For a dense spherical particle, the
downward submerged weight is:</p>

\[
\boxed{
F_{\mathrm{sub}}
=
(\rho_p-\rho_f)
\frac{\pi d_p^3}{6}g
}
\]

<p>Using submerged relative density:</p>

\[
F_{\mathrm{sub}}
=\rho_fRV_pg.
\]

<h2>4.9 Reduced gravity</h2>

<p>A commonly used sediment transport
acceleration scale is:</p>

\[
\boxed{
g'=Rg
=
\frac{\rho_p-\rho_f}{\rho_f}g
}
\]

<p>This is a buoyancy-related acceleration
scale, not the actual initial acceleration
of an isolated particle.</p>

<p>Ignoring added mass and drag, the particle
acceleration would instead be:</p>

\[
a_p=
\frac{F_{\mathrm{sub}}}{m_p}.
\]

\[
\boxed{
a_p=
g\left(1-\frac{\rho_f}{\rho_p}\right)
}
\]

<p>Distinguishing these two expressions is
important when deriving particle dynamics.</p>

<h2>4.10 Worked example: quartz sediment</h2>

<div class="worked-example">

\[
d_p=1\ \mathrm{mm}=10^{-3}\ \mathrm m.
\]

\[
\rho_p=2650\ \mathrm{kg/m^3}.
\]

\[
\rho_f=1000\ \mathrm{kg/m^3}.
\]

<p>Particle volume:</p>

\[
V_p=\frac{\pi(10^{-3})^3}{6}.
\]

\[
V_p=5.236\times10^{-10}\ \mathrm{m^3}.
\]

<p>Particle mass:</p>

\[
m_p=2650(5.236\times10^{-10}).
\]

\[
m_p=1.388\times10^{-6}\ \mathrm{kg}.
\]

<p>Gravitational force:</p>

\[
F_g=m_pg.
\]

\[
F_g\approx1.361\times10^{-5}\ \mathrm N.
\]

<p>Buoyancy:</p>

\[
F_b=1000V_pg.
\]

\[
F_b\approx5.137\times10^{-6}\ \mathrm N.
\]

<p>Submerged weight:</p>

\[
F_{\mathrm{sub}}=F_g-F_b.
\]

\[
\boxed{
F_{\mathrm{sub}}\approx8.475\times10^{-6}\ \mathrm N
}
\]

<p>Submerged relative density:</p>

\[
R=\frac{2650-1000}{1000}.
\]

\[
\boxed{R=1.65}
\]

</div>

<h2>4.11 Relative particle velocity</h2>

<p>Hydrodynamic drag depends on the velocity
of the particle relative to the surrounding
fluid.</p>

<p>Let:</p>

\[
\mathbf u_f=\text{undisturbed fluid velocity},
\]

\[
\mathbf v_p=\text{particle velocity}.
\]

<p>Define the fluid velocity relative to
the particle:</p>

\[
\boxed{
\mathbf u_r=\mathbf u_f-\mathbf v_p
}
\]

<p>The relative speed is:</p>

\[
U_r=|\mathbf u_r|.
\]

<p>A particle moving at the same velocity as
the surrounding fluid has zero relative
velocity and zero conventional steady drag.</p>

<h2>4.12 Hydrodynamic drag</h2>

<p>The conventional drag force is:</p>

\[
\boxed{
\mathbf F_D=
\frac12\rho_fC_DA_p
|\mathbf u_r|\mathbf u_r
}
\]

<p>The magnitude is:</p>

\[
\boxed{
F_D=\frac12\rho_fC_DA_pU_r^2
}
\]

<p>For a sphere:</p>

\[
\boxed{
F_D=\frac{\pi}{8}\rho_fC_Dd_p^2U_r^2
}
\]

<p>The force acts to reduce the relative
motion between the particle and fluid.</p>

<h2>4.13 Particle Reynolds number</h2>

<p>The particle Reynolds number compares
inertial and viscous effects in the
flow around a particle.</p>

\[
\boxed{
Re_p=\frac{\rho_fU_rd_p}{\mu}
=\frac{U_rd_p}{\nu}
}
\]

<p>Unlike the river Reynolds number,
the characteristic length is the particle
diameter and the characteristic velocity
is the relative velocity.</p>

<h3>Worked example</h3>

\[
d_p=0.5\ \mathrm{mm},
\]

\[
U_r=0.1\ \mathrm{m/s},
\]

\[
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

\[
Re_p=
\frac{0.1(0.0005)}{10^{-6}}.
\]

\[
\boxed{Re_p=50}
\]

<p>This particle is not in the creeping-flow
limit despite its small diameter.</p>

<h2>4.14 Drag regimes</h2>

<table>
<tr><th>Regime</th><th>Dominant characteristics</th></tr>
<tr><td>\(Re_p\ll1\)</td>
<td>Viscous creeping flow; Stokes drag.</td></tr>
<tr><td>Intermediate Reynolds number</td>
<td>Both viscous and inertial effects matter.</td></tr>
<tr><td>Higher Reynolds number</td>
<td>Flow separation and wake pressure
drag become important.</td></tr>
</table>

<p>Regime boundaries are approximate and
depend on particle shape and flow conditions.</p>

<h2>4.15 Stokes drag</h2>

<p>For a rigid sphere in unbounded creeping
flow, the analytical Stokes drag law is:</p>

\[
\boxed{
F_D=6\pi\mu r_pU_r
}
\]

<p>Using diameter:</p>

\[
\boxed{
F_D=3\pi\mu d_pU_r
}
\]

<p>Unlike constant-coefficient quadratic
drag, Stokes drag is linear in relative
velocity.</p>

<h2>4.16 Derivation of the Stokes drag coefficient</h2>

<p>Equate the general drag representation
with Stokes drag:</p>

\[
\frac12\rho_fC_D
\frac{\pi d_p^2}{4}U_r^2
=
3\pi\mu d_pU_r.
\]

<p>Simplify:</p>

\[
\frac{\rho_fC_Dd_p^2U_r^2}{8}
=
3\mu d_pU_r.
\]

<p>Rearranging:</p>

\[
C_D=
\frac{24\mu}{\rho_fd_pU_r}.
\]

<p>Recognising the particle Reynolds number:</p>

\[
\boxed{C_D=\frac{24}{Re_p}}
\]

<p>This relationship is valid in the
creeping-flow limit.</p>

<h2>4.17 Intermediate Reynolds-number drag</h2>

<p>A widely used engineering correlation
for isolated rigid spheres is the
Schiller-Naumann expression:</p>

\[
\boxed{
C_D=
\frac{24}{Re_p}
\left(1+0.15Re_p^{0.687}\right)
}
\]

<p>It is commonly applied up to approximately
Reynolds number 1000.</p>

<p>For an illustrative higher-Reynolds-number
sphere model, a constant coefficient of
approximately 0.44 may be used over part
of the subcritical drag regime.</p>

<div class="warning">

<p>A constant drag coefficient is not valid
for all high-Reynolds-number flows.</p>

<p>Drag crisis, particle shape, deformation,
surface roughness and turbulence can alter
the drag coefficient substantially.</p>

</div>

<h2>4.18 Drag-coefficient comparison</h2>

<svg viewBox="0 0 700 350" width="100%">
<g stroke="currentColor" opacity=".13">
<path d="M70 35H660 M70 95H660 M70 155H660
M70 215H660 M70 275H660"/>
<path d="M70 35V275 M168 35V275 M266 35V275
M364 35V275 M462 35V275 M560 35V275
M660 35V275"/>
</g>

<path d="M70 35V275H660"
stroke="currentColor" fill="none"/>

<path d="M70 72L168 132L266 192L364 252"
stroke="#2563eb" stroke-width="2.5"
stroke-dasharray="6 4" fill="none"/>

<path d="M70 72L168 130L266 184
Q310 204 364 218
Q410 232 462 237
L560 237L660 237"
stroke="#0d9488" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="35" y="40">1000</text>
<text x="40" y="100">100</text>
<text x="45" y="160">10</text>
<text x="50" y="220">1</text>
<text x="40" y="280">0.1</text>

<text x="55" y="300">0.1</text>
<text x="165" y="300">1</text>
<text x="255" y="300">10</text>
<text x="350" y="300">100</text>
<text x="445" y="300">1000</text>
<text x="540" y="300">10000</text>
<text x="635" y="300">100000</text>

<text x="365" y="335" text-anchor="middle">
Particle Reynolds number (log scale)
</text>

<text x="8" y="20">CD</text>

<text x="390" y="75" fill="#2563eb">Stokes law</text>
<text x="390" y="100" fill="#0d9488">Sphere drag trend</text>
</g>
</svg>

<p>This schematic illustrates the general
drag-coefficient trend. Use the numerical
correlations rather than reading precise
values from this diagram.</p>

<h2>4.19 Hydrodynamic lift</h2>

<p>Particles in shear flows or near solid
boundaries may experience forces perpendicular
to the relative velocity.</p>

<p>A simplified engineering representation is:</p>

\[
\boxed{
F_L=\frac12\rho_fC_LA_pU_r^2
}
\]

<p>The direction and coefficient depend on
the physical mechanism producing lift.</p>

<p>Possible mechanisms include:</p>

<ul>
<li>Velocity gradients across the particle.</li>
<li>Particle rotation.</li>
<li>Asymmetric pressure distributions.</li>
<li>Proximity to a sediment bed.</li>
</ul>

<p>Lift is particularly relevant to sediment
entrainment from a river bed.</p>

<h2>4.20 Added mass</h2>

<p>When a particle accelerates through a fluid,
some surrounding fluid must also accelerate.</p>

<p>This creates an additional inertial effect
known as added mass.</p>

<p>For an isolated sphere in ideal unbounded
potential flow:</p>

\[
\boxed{
m_a=C_A\rho_fV_p
}
\]

<p>where:</p>

\[
C_A=\frac12.
\]

<p>In stationary fluid, the added-mass reaction
opposes particle acceleration:</p>

\[
\mathbf F_a=-m_a\frac{d\mathbf v_p}{dt}.
\]

<p>The effective inertial mass becomes:</p>

\[
\boxed{
m_{\mathrm{eff}}=m_p+m_a
}
\]

<p>Added mass affects transient acceleration
but vanishes when the particle reaches
constant velocity in stationary fluid.</p>

<h2>4.21 Pressure-gradient force</h2>

<p>A particle immersed in an accelerating
fluid may experience a force associated
with the undisturbed pressure gradient.</p>

<p>For an idealised small particle in a
locally uniform accelerating fluid, the
undisturbed pressure force can be expressed as:</p>

\[
\mathbf F_p=-V_p\nabla p.
\]

<p>For inviscid fluid motion:</p>

\[
\rho_f\frac{D\mathbf u_f}{Dt}
=
-\nabla p+\rho_f\mathbf g.
\]

<p>Rearranging:</p>

\[
-\nabla p
=
\rho_f\frac{D\mathbf u_f}{Dt}
-\rho_f\mathbf g.
\]

<p>Therefore:</p>

\[
\boxed{
\mathbf F_p=
\rho_fV_p\frac{D\mathbf u_f}{Dt}
-\rho_fV_p\mathbf g
}
\]

<p>The second term is hydrostatic buoyancy.</p>

<p>When using this complete pressure-gradient
force, do not add hydrostatic buoyancy
a second time.</p>

<h2>4.22 History force</h2>

<p>The hydrodynamic force on an accelerating
particle can depend on its previous relative
motion because the viscous disturbance
takes time to develop.</p>

<p>This is often referred to as the Basset
history force in low-Reynolds-number
particle dynamics.</p>

<p>It is particularly relevant when particle
velocity changes rapidly and the particle
density is not much greater than the
fluid density.</p>

<p>Simple terminal settling calculations
usually neglect the history force.</p>

<h2>4.23 Particle equation of motion</h2>

<p>Newton's second law gives:</p>

\[
\boxed{
m_p\frac{d\mathbf v_p}{dt}
=
\sum\mathbf F
}
\]

<p>A simplified particle force balance
in stationary fluid is:</p>

\[
m_p\frac{d\mathbf v_p}{dt}
=
(\rho_p-\rho_f)V_p\mathbf g
+\mathbf F_D+\mathbf F_a.
\]

<p>Substituting the added-mass reaction:</p>

\[
(m_p+m_a)\frac{d\mathbf v_p}{dt}
=
(\rho_p-\rho_f)V_p\mathbf g+\mathbf F_D.
\]

<p>For a dense particle settling downward,
choose downward velocity w as positive.</p>

<p>Then:</p>

\[
\boxed{
(m_p+m_a)\frac{dw}{dt}
=
(\rho_p-\rho_f)V_pg
-\frac12\rho_fC_DA_pw|w|
}
\]

<p>This equation assumes an isolated sphere,
stationary fluid and a quasi-steady drag law.</p>

<h2>4.24 Initial particle acceleration</h2>

<p>Suppose the particle is released from rest.</p>

\[
w(0)=0.
\]

<p>Initially, quasi-steady drag is zero.</p>

<p>Therefore:</p>

\[
(m_p+m_a)a_0
=
(\rho_p-\rho_f)V_pg.
\]

<p>Substituting the masses:</p>

\[
(\rho_p+C_A\rho_f)V_pa_0
=
(\rho_p-\rho_f)V_pg.
\]

<p>Cancel the volume:</p>

\[
\boxed{
a_0=
\frac{\rho_p-\rho_f}
{\rho_p+C_A\rho_f}g
}
\]

<p>This is the initial acceleration predicted
by the simplified added-mass model.</p>

<h2>4.25 Terminal settling condition</h2>

<p>As the particle accelerates, its drag
force increases.</p>

<p>Eventually, drag balances the submerged
weight and acceleration becomes zero.</p>

\[
\frac{dw}{dt}=0.
\]

<p>At terminal settling velocity ws:</p>

\[
(\rho_p-\rho_f)V_pg
=
\frac12\rho_fC_DA_pw_s^2.
\]

<p>Substitute spherical geometry:</p>

\[
(\rho_p-\rho_f)
\frac{\pi d_p^3}{6}g
=
\frac12\rho_fC_D
\frac{\pi d_p^2}{4}w_s^2.
\]

<p>Cancel the common factors:</p>

\[
\frac{(\rho_p-\rho_f)d_pg}{6}
=
\frac{\rho_fC_Dw_s^2}{8}.
\]

<p>Rearranging:</p>

\[
w_s^2=
\frac{4(\rho_p-\rho_f)gd_p}
{3\rho_fC_D}.
\]

<p>Therefore:</p>

\[
\boxed{
w_s=
\sqrt{\frac{4Rgd_p}{3C_D}}
}
\]

<p>Because CD generally depends on particle
Reynolds number, this expression is usually
an implicit equation for settling velocity.</p>

<h2>4.26 Stokes settling velocity</h2>

<p>In creeping flow:</p>

\[
F_D=3\pi\mu d_pw_s.
\]

<p>At terminal velocity:</p>

\[
(\rho_p-\rho_f)
\frac{\pi d_p^3}{6}g
=
3\pi\mu d_pw_s.
\]

<p>Solving:</p>

\[
\boxed{
w_s=
\frac{(\rho_p-\rho_f)gd_p^2}{18\mu}
}
\]

<p>Equivalently:</p>

\[
\boxed{
w_s=\frac{Rgd_p^2}{18\nu}
}
\]

<p>After calculating ws, the particle Reynolds
number must be checked to verify that the
Stokes approximation is appropriate.</p>

<h2>4.27 Particle response time</h2>

<p>Ignoring added mass and history force,
the Stokes drag equation for a particle
in stationary fluid is:</p>

\[
m_p\frac{dw}{dt}
=
F_{\mathrm{sub}}-3\pi\mu d_pw.
\]

<p>Divide by particle mass:</p>

\[
\frac{dw}{dt}
+
\frac{3\pi\mu d_p}{m_p}w
=
\frac{F_{\mathrm{sub}}}{m_p}.
\]

<p>Define the Stokes particle response time:</p>

\[
\tau_p=\frac{m_p}{3\pi\mu d_p}.
\]

<p>Substituting spherical particle mass:</p>

\[
\boxed{
\tau_p=\frac{\rho_pd_p^2}{18\mu}
}
\]

<p>With added mass included in the simplified
model:</p>

\[
\boxed{
\tau_{\mathrm{eff}}
=
\frac{(\rho_p+C_A\rho_f)d_p^2}{18\mu}
}
\]

<h2>4.28 Transient Stokes settling solution</h2>

<p>The particle equation becomes:</p>

\[
\frac{dw}{dt}+\frac w{\tau_p}
=\frac{w_s}{\tau_p}.
\]

<p>Rearranging:</p>

\[
\frac{dw}{dt}
=
\frac{w_s-w}{\tau_p}.
\]

<p>Separate variables:</p>

\[
\frac{dw}{w_s-w}=\frac{dt}{\tau_p}.
\]

<p>Integrating:</p>

\[
-\ln(w_s-w)=\frac t{\tau_p}+K.
\]

<p>For release from rest:</p>

\[
\boxed{
w(t)=w_s(1-e^{-t/\tau_p})
}
\]

<p>Integrating velocity gives the downward
displacement:</p>

\[
\boxed{
z_p(t)=
w_s\left[
t-\tau_p(1-e^{-t/\tau_p})
\right]
}
\]

<p>The particle reaches approximately 95 percent
of its terminal velocity after three response
times.</p>

<h2>4.29 Constant-coefficient quadratic settling</h2>

<p>Assume CD is constant and define:</p>

\[
m_e=m_p+m_a,
\]

\[
B=\frac12\rho_fC_DA_p,
\]

\[
W'=F_{\mathrm{sub}}.
\]

<p>The settling equation becomes:</p>

\[
m_e\frac{dw}{dt}=W'-Bw^2.
\]

<p>The terminal velocity is:</p>

\[
w_s=\sqrt{\frac{W'}B}.
\]

<p>Therefore:</p>

\[
\frac{dw}{dt}
=
\frac{W'}{m_e}
\left(1-\frac{w^2}{w_s^2}\right).
\]

<p>Define:</p>

\[
a_0=\frac{W'}{m_e}.
\]

<p>Separate variables:</p>

\[
\frac{dw}{1-w^2/w_s^2}=a_0dt.
\]

<p>Using the inverse hyperbolic tangent:</p>

\[
w_s\operatorname{atanh}(w/w_s)=a_0t.
\]

<p>For release from rest:</p>

\[
\boxed{
w(t)=w_s\tanh\left(\frac{a_0t}{w_s}\right)
}
\]

<p>The downward displacement is:</p>

\[
\boxed{
z_p(t)=
\frac{w_s^2}{a_0}
\ln\left[
\cosh\left(\frac{a_0t}{w_s}\right)
\right]
}
\]

<p>This analytical solution is illustrative
because a constant drag coefficient is
generally not valid throughout acceleration
from rest.</p>

<h2>4.30 Stokes number</h2>

<p>The Stokes number compares the particle
response time with a characteristic fluid
motion timescale.</p>

\[
\boxed{
Stk=\frac{\tau_p}{\tau_f}
}
\]

<p>If the fluid timescale is:</p>

\[
\tau_f=\frac LU,
\]

<p>then:</p>

\[
\boxed{
Stk=\frac{\tau_pU}{L}
}
\]

<table>
<tr><th>Regime</th><th>Particle behaviour</th></tr>
<tr><td>\(Stk\ll1\)</td>
<td>Particle responds rapidly to changes
in fluid motion.</td></tr>
<tr><td>\(Stk\sim1\)</td>
<td>Particle inertia becomes important.</td></tr>
<tr><td>\(Stk\gg1\)</td>
<td>Particle responds slowly relative to
the characteristic fluid motion.</td></tr>
</table>

<p>A small Stokes number does not necessarily
imply negligible gravitational settling.</p>

<h2>4.31 Particle-fluid coupling</h2>

<h3>One-way coupling</h3>

<p>The fluid influences particle motion,
but particles do not significantly modify
the carrier flow.</p>

<h3>Two-way coupling</h3>

<p>Particles exchange momentum with the fluid
and alter the carrier flow.</p>

<h3>Four-way coupling</h3>

<p>Particle-particle interactions and collisions
are also significant.</p>

<p>The appropriate model depends on particle
concentration, density ratio, size and
flow conditions.</p>

<h2>4.32 Non-spherical particles and droplets</h2>

<p>Natural sediment particles are rarely
perfect spheres.</p>

<p>Shape affects projected area, orientation,
drag coefficient and settling velocity.</p>

<p>Liquid droplets introduce additional
physical mechanisms:</p>

<ul>
<li>Interfacial tension.</li>
<li>Internal circulation.</li>
<li>Deformation.</li>
<li>Breakup and coalescence.</li>
</ul>

<p>The Weber number compares fluid inertial
forces with interfacial tension:</p>

\[
\boxed{
We=\frac{\rho_fU_r^2d_p}{\gamma}
}
\]

<p>The Bond number compares gravity-related
forces with interfacial tension:</p>

\[
\boxed{
Bo=\frac{|\rho_p-\rho_f|gd_p^2}{\gamma}
}
\]

<p>Here gamma is the relevant interfacial
tension between the droplet and surrounding
fluid.</p>

<p>Large Weber or Bond numbers can indicate
that a rigid spherical particle approximation
requires particular caution.</p>

<h2>4.33 Interactive particle force calculator</h2>

<div class="worked-example">

<label>Particle diameter (mm)</label>
<input id="pfD" type="number" value="1" step="0.1">

<label>Particle density (kg/m³)</label>
<input id="pfRhoP" type="number" value="2650">

<label>Fluid density (kg/m³)</label>
<input id="pfRhoF" type="number" value="1000">

<label>Dynamic viscosity (Pa s)</label>
<input id="pfMu" type="number" value="0.001" step="0.0001">

<label>Downward particle speed (m/s)</label>
<input id="pfU" type="number" value="0.1" step="0.01">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const d=get('pfD')/1000;
const rp=get('pfRhoP');
const rf=get('pfRhoF');
const mu=get('pfMu');
const u=get('pfU');
const out=document.getElementById('pfResult');

if(!(d&gt;0 &amp;&amp; rp&gt;0 &amp;&amp; rf&gt;0
&amp;&amp; mu&gt;0 &amp;&amp; u&gt;=0)){
out.textContent='Invalid physical parameters.';
return;
}

const V=Math.PI*d**3/6;
const A=Math.PI*d*d/4;
const m=rp*V;
const Fg=m*9.81;
const Fb=rf*V*9.81;
const W=Fg-Fb;
const Re=rf*u*d/mu;

let CD=0;
let drag=0;

if(Re&gt;0){
CD=Re&lt;1000
?24/Re*(1+0.15*Re**0.687)
:0.44;

drag=0.5*rf*CD*A*u*u;
}

const effectiveMass=m+0.5*rf*V;
const acceleration=(W-drag)/effectiveMass;

out.textContent=[
'Particle volume: '+V.toExponential(5)+' m³',
'Particle mass: '+m.toExponential(5)+' kg',
'Weight: '+Fg.toExponential(5)+' N',
'Buoyancy: '+Fb.toExponential(5)+' N',
'Signed submerged weight: '+W.toExponential(5)+' N',
'Particle Reynolds number: '+Re.toPrecision(5),
'Drag coefficient: '+(Re===0?'Undefined at zero speed':CD.toPrecision(5)),
'Drag magnitude: '+drag.toExponential(5)+' N',
'Signed downward acceleration: '+acceleration.toFixed(5)+' m/s²'
].join('\n');
">Calculate particle forces</button>

<pre id="pfResult">Results appear here.</pre>

<p>This calculator assumes an isolated rigid
sphere moving downward in stationary fluid.
It includes an illustrative added-mass
coefficient of 0.5 and neglects history,
lift and wall effects.</p>

</div>

<h2>4.34 Python: reusable spherical particle model</h2>

<pre><code class="language-python">
from dataclasses import dataclass

import numpy as np


@dataclass(frozen=True)
class Particle:

    diameter: float
    density: float

    def __post_init__(self):

        if min(self.diameter, self.density) &lt;= 0:

            raise ValueError(
                "Positive particle properties required"
            )

    @property
    def volume(self):

        return np.pi*self.diameter**3/6

    @property
    def projected_area(self):

        return np.pi*self.diameter**2/4

    @property
    def mass(self):

        return self.density*self.volume


@dataclass(frozen=True)
class Fluid:

    density: float = 1000.0
    viscosity: float = 1e-3
    gravity: float = 9.81

    def __post_init__(self):

        if min(
            self.density,
            self.viscosity,
            self.gravity
        ) &lt;= 0:

            raise ValueError(
                "Positive fluid properties required"
            )

    @property
    def kinematic_viscosity(self):

        return self.viscosity/self.density


def particle_reynolds(particle, fluid, speed):

    return (
        abs(speed)*particle.diameter
        /fluid.kinematic_viscosity
    )


def drag_coefficient(Re):

    if Re &lt;= 0:

        raise ValueError(
            "Positive Reynolds number required"
        )

    if Re &lt; 1000:

        return (
            24/Re*(1+0.15*Re**0.687)
        )

    return 0.44


def drag_force(particle, fluid, relative_velocity):

    u = np.asarray(
        relative_velocity,
        dtype=float
    )

    speed = np.linalg.norm(u)

    if speed == 0:

        return np.zeros_like(u)

    Re = particle_reynolds(
        particle,
        fluid,
        speed
    )

    CD = drag_coefficient(Re)

    return (
        0.5*fluid.density*CD
        *particle.projected_area
        *speed*u
    )


def submerged_weight(particle, fluid):

    return (
        (particle.density-fluid.density)
        *particle.volume
        *fluid.gravity
    )


particle = Particle(
    diameter=0.001,
    density=2650
)

water = Fluid()

print("Volume:", particle.volume)
print("Mass:", particle.mass)

print(
    "Submerged weight:",
    submerged_weight(particle, water)
)

# Cartesian coordinates with z positive upward.
# The particle moves downward at 0.1 m/s.
# The fluid is stationary.

particle_velocity = np.array([
    0.0, 0.0, -0.1
])

fluid_velocity = np.zeros(3)

relative_velocity = (
    fluid_velocity-particle_velocity
)

force = drag_force(
    particle,
    water,
    relative_velocity
)

print("Drag vector:", force)

assert force[2] &gt; 0

assert np.allclose(
    drag_force(particle, water, [0, 0, 0]),
    0
)
</code></pre>

<h2>4.35 Python: drag coefficient across regimes</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

Re = np.logspace(-3, 5, 1000)

CD_stokes = 24/Re

CD_sphere = np.where(
    Re &lt; 1000,
    24/Re*(1+0.15*Re**0.687),
    0.44
)

plt.loglog(
    Re,
    CD_stokes,
    "--",
    label="Stokes law"
)

plt.loglog(
    Re,
    CD_sphere,
    label="Illustrative sphere correlation"
)

plt.axvline(
    1,
    linestyle=":",
    label="Re = 1"
)

plt.xlabel("Particle Reynolds number")
plt.ylabel("Drag coefficient")
plt.grid(True, which="both", alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>4.36 Python: transient particle settling</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

from scipy.integrate import solve_ivp
from scipy.optimize import brentq

rho_p = 2650.0
rho_f = 1000.0

mu = 0.001

d = 0.001

g = 9.81

CA = 0.5

V = np.pi*d**3/6
A = np.pi*d**2/4

m_eff = (rho_p+CA*rho_f)*V

W = (rho_p-rho_f)*V*g


def signed_drag(w):

    speed = abs(w)

    if speed == 0:

        return 0.0

    Re = rho_f*speed*d/mu

    if Re &lt; 1000:

        # Equivalent Schiller-Naumann force
        # written to avoid division by Re.

        return (
            3*np.pi*mu*d*w
            *(1+0.15*Re**0.687)
        )

    return (
        0.5*rho_f*0.44*A
        *speed*w
    )


def rhs(t, state):

    z, w = state

    acceleration = (
        W-signed_drag(w)
    )/m_eff

    return [w, acceleration]


upper = 0.1

while signed_drag(upper) &lt; W:

    upper *= 2

ws = brentq(
    lambda w: signed_drag(w)-W,
    0,
    upper
)

t = np.linspace(0, 2, 1001)

solution = solve_ivp(
    rhs,
    (0, 2),
    [0, 0],
    t_eval=t,
    rtol=1e-8,
    atol=1e-10,
    max_step=0.005
)

z = solution.y[0]
w = solution.y[1]

print("Terminal velocity:", ws)
print("Final numerical velocity:", w[-1])
print("Final displacement:", z[-1])

print(
    "Terminal Reynolds number:",
    rho_f*ws*d/mu
)

plt.plot(
    t,
    w,
    label="Transient settling"
)

plt.axhline(
    ws,
    linestyle="--",
    label="Terminal velocity"
)

plt.xlabel("Time (s)")
plt.ylabel("Downward velocity (m/s)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The calculation includes quasi-steady
drag and ideal spherical added mass.
It excludes history force, particle deformation,
wall effects and turbulent fluctuations.</p>

<h2>4.37 Particle force scaling</h2>

<p>Submerged weight scales as:</p>

\[
F_{\mathrm{sub}}\propto d_p^3.
\]

<p>Stokes drag at fixed relative velocity
scales as:</p>

\[
F_D\propto d_p.
\]

<p>Constant-coefficient quadratic drag at
fixed relative velocity scales as:</p>

\[
F_D\propto d_p^2.
\]

<p>Therefore, the balance between gravity
and drag changes strongly with particle size.</p>

<p>In the Stokes settling regime:</p>

\[
w_s\propto d_p^2.
\]

<p>In a constant-CD inertial settling regime:</p>

\[
w_s\propto\sqrt{d_p}.
\]

<p>These different scalings are fundamental
to sediment transport and particle sorting.</p>

<h2>4.38 Examination practice</h2>

<details>
<summary>Question 1: Derive the submerged
weight of a spherical particle.</summary>

\[
F_{\mathrm{sub}}=F_g-F_b
\]

\[
=(\rho_p-\rho_f)V_pg
\]

\[
\boxed{
F_{\mathrm{sub}}=
(\rho_p-\rho_f)\frac{\pi d_p^3}{6}g
}
\]

</details>

<details>
<summary>Question 2: Why does particle
Reynolds number use relative velocity?</summary>

<p>The flow disturbance around a particle
depends on its motion relative to the
surrounding fluid, rather than its absolute
velocity in a fixed coordinate system.</p>

</details>

<details>
<summary>Question 3: Derive the terminal
settling velocity using a general drag coefficient.</summary>

\[
(\rho_p-\rho_f)V_pg
=
\frac12\rho_fC_DA_pw_s^2
\]

<p>Using spherical geometry:</p>

\[
\boxed{
w_s=\sqrt{\frac{4Rgd_p}{3C_D}}
}
\]

</details>

<details>
<summary>Question 4: Particle diameter doubles
in the Stokes settling regime. Determine
the change in terminal velocity.</summary>

\[
w_s\propto d_p^2.
\]

\[
\boxed{w_{s,2}=4w_{s,1}}
\]

<p>The new particle Reynolds number must
still satisfy the creeping-flow assumption.</p>

</details>

<details>
<summary>Question 5: Does added mass affect
terminal settling velocity?</summary>

<p>Not in the simplified stationary-fluid
model, because added-mass force is proportional
to acceleration and acceleration is zero
at terminal velocity.</p>

</details>

<details>
<summary>Question 6: Why might a large
mercury droplet not behave like a rigid sphere?</summary>

<p>It is a liquid droplet with an interface.
Internal circulation, deformation, interfacial
tension and possible breakup can alter its
hydrodynamic drag and settling behaviour.</p>

</details>

<div class="chapter-summary">

\[
V_p=\frac{\pi d_p^3}{6}
\]

\[
A_p=\frac{\pi d_p^2}{4}
\]

\[
R=\frac{\rho_p-\rho_f}{\rho_f}
\]

\[
F_{\mathrm{sub}}=(\rho_p-\rho_f)V_pg
\]

\[
\mathbf F_D=
\frac12\rho_fC_DA_p|\mathbf u_r|\mathbf u_r
\]

\[
Re_p=\frac{U_rd_p}{\nu}
\]

\[
C_{D,\mathrm{Stokes}}=\frac{24}{Re_p}
\]

\[
w_s=\sqrt{\frac{4Rgd_p}{3C_D}}
\]

\[
w_{s,\mathrm{Stokes}}=
\frac{Rgd_p^2}{18\nu}
\]

\[
\tau_p=\frac{\rho_pd_p^2}{18\mu}
\]

</div>

`);