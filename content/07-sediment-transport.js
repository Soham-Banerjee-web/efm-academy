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
const C=peak*Math.exp(-((x-xc)**2)/(4*D*t));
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
const Y=Math.exp(-((X-xc)**2)/(4*D*t));
return (40+620*i/300)+','+(220-180*Y);
}).join(' ');

document.getElementById('adCurve')
.setAttribute('points',points);

document.getElementById('adMarker')
.setAttribute('cx',40+620*(x-xmin)/scale);

document.getElementById('adMarker')
.setAttribute('cy',220-180*Math.exp(-((x-xc)**2)/(4*D*t)));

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
if(Re&gt;=1100){
CD=0.44;
}else{
const sn=24/Re*(1+0.15*Re**0.687);
if(Re&lt;=900){
CD=sn;
}else{
const s=(Re-900)/200;
const weight=s*s*(3-2*s);
CD=(1-weight)*sn+weight*0.44;
}
}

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

    if not np.isfinite(Re) or Re &lt;= 0:
        raise ValueError("Re must be finite and positive")

    if Re &gt;= 1100:
        return 0.44

    cd_sn = 24/Re*(1+0.15*Re**0.687)

    if Re &lt;= 900:
        return cd_sn

    s = (Re-900)/200
    weight = s*s*(3-2*s)

    return (1-weight)*cd_sn + weight*0.44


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

CD_sn = 24/Re*(1+0.15*Re**0.687)

s = np.clip((Re-900)/200, 0, 1)

weight = s*s*(3-2*s)

CD_sphere = (1-weight)*CD_sn + weight*0.44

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

    if Re &lt;= 900:

        return (
            3*np.pi*mu*d*w
            *(1+0.15*Re**0.687)
        )

    if Re &gt;= 1100:
        CD = 0.44

    else:
        cd_sn = 24/Re*(1+0.15*Re**0.687)
        s = (Re-900)/200
        weight = s*s*(3-2*s)
        CD = (1-weight)*cd_sn + weight*0.44

    return 0.5*rho_f*CD*A*speed*w


def rhs(t, state):

    z, w = state

    acceleration = (
        W-signed_drag(w)
    )/m_eff

    return [w, acceleration]


upper = 0.1

import math

for _ in range(100):
    value = signed_drag(upper)

    if not math.isfinite(value):
        raise ArithmeticError("Non-finite residual")

    if value &gt;= W:
        break

    upper *= 2

else:
    raise RuntimeError("Unable to bracket root")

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
registerLesson(
"Sediment Transport · CIVE70075",
"Settling velocity",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Derive terminal settling velocity from Newton's second law.</li>
<li>Distinguish viscous, transitional and inertial settling.</li>
<li>Calculate dimensionless particle diameter.</li>
<li>Apply empirical settling velocity correlations.</li>
<li>Solve implicit drag equations numerically.</li>
<li>Understand hindered settling and droplet deformation.</li>
<li>Assess the Valencia mercury contamination problem.</li>
</ul>
</div>

<h2>5.1 Physical meaning of settling velocity</h2>

<p>Settling velocity is the steady downward velocity
of a dense particle relative to its surrounding fluid.</p>

<p>A particle released from rest initially accelerates
under its submerged weight. As its velocity increases,
hydrodynamic drag increases until the net force vanishes.</p>

\[
\frac{dw}{dt}=0
\]

<p>Zero acceleration does not mean zero velocity.
It means the particle continues moving at constant velocity.</p>

<svg viewBox="0 0 700 300" width="100%">
<rect x="10" y="10" width="680" height="280"
rx="8" fill="#2563eb" fill-opacity=".06"/>

<g fill="#94a3b8" stroke="#64748b">
<circle cx="110" cy="65" r="20"/>
<circle cx="270" cy="105" r="20"/>
<circle cx="430" cy="155" r="20"/>
<circle cx="590" cy="200" r="20"/>
</g>

<g stroke="#dc2626" stroke-width="3" fill="none">
<path d="M110 85V120L104 112M110 120L116 112"/>
<path d="M270 125V160L264 152M270 160L276 152"/>
<path d="M430 175V210L424 202M430 210L436 202"/>
<path d="M590 220V255L584 247M590 255L596 247"/>
</g>

<g stroke="#0d9488" stroke-width="3" fill="none">
<path d="M270 85V72L264 80M270 72L276 80"/>
<path d="M430 135V108L424 116M430 108L436 116"/>
<path d="M590 180V145L584 153M590 145L596 153"/>
</g>

<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="110" y="35">Released</text>
<text x="270" y="35">Accelerating</text>
<text x="430" y="35">Approaching equilibrium</text>
<text x="590" y="35">Terminal velocity</text>
<text x="350" y="280">Red: submerged weight; green: drag</text>
</g>
</svg>

<h2>5.2 Governing force balance</h2>

<p>Consider an isolated spherical particle
with diameter d and density rho-p.</p>

<p>Its volume and projected area are:</p>

\[
V_p=\frac{\pi d^3}{6},
\qquad
A_p=\frac{\pi d^2}{4}.
\]

<p>The submerged weight is:</p>

\[
W'=(\rho_p-\rho_w)V_pg.
\]

<p>The drag force at terminal velocity is:</p>

\[
F_D=\frac12\rho_w C_D A_p w_s^2.
\]

<p>At equilibrium:</p>

\[
W'=F_D.
\]

<p>Substituting the geometric expressions:</p>

\[
(\rho_p-\rho_w)\frac{\pi d^3}{6}g
=
\frac12\rho_w C_D
\frac{\pi d^2}{4}w_s^2.
\]

<p>Cancel pi and the common diameter terms:</p>

\[
\frac{(\rho_p-\rho_w)gd}{6}
=
\frac{\rho_w C_Dw_s^2}{8}.
\]

<p>Define:</p>

\[
s=\frac{\rho_p}{\rho_w},
\qquad R=s-1.
\]

<p>The terminal settling velocity becomes:</p>

\[
\boxed{
w_s=\sqrt{\frac{4Rgd}{3C_D}}
}
\]

<h2>5.3 Why the equation is implicit</h2>

<p>The drag coefficient depends on the
particle Reynolds number:</p>

\[
Re_p=\frac{w_sd}{\nu}.
\]

<p>Therefore:</p>

\[
C_D=C_D(Re_p).
\]

<p>But Reynolds number itself depends on
the unknown settling velocity.</p>

\[
w_s
\longrightarrow Re_p
\longrightarrow C_D
\longrightarrow w_s.
\]

<p>A general settling calculation requires
either an explicit empirical correlation
or a numerical root-finding method.</p>

<h2>5.4 Viscous settling: Stokes regime</h2>

<p>For creeping flow around a rigid sphere:</p>

\[
C_D=\frac{24}{Re_p}.
\]

<p>Substitute into the general equation:</p>

\[
w_s^2=
\frac{4Rgd}{3(24/Re_p)}.
\]

\[
w_s^2=\frac{RgdRe_p}{18}.
\]

<p>Replace Reynolds number:</p>

\[
w_s^2=
\frac{Rgd}{18}\frac{w_sd}{\nu}.
\]

<p>Cancel the nonzero settling velocity:</p>

\[
\boxed{
w_s=\frac{Rgd^2}{18\nu}
}
\]

<p>Equivalently:</p>

\[
\boxed{
w_s=\frac{(\rho_p-\rho_w)gd^2}{18\mu}
}
\]

<p>This is the Stokes settling velocity.</p>

<h2>5.5 Validity of Stokes settling</h2>

<p>The Stokes solution assumes:</p>

<ul>
<li>A rigid spherical particle.</li>
<li>An unbounded Newtonian fluid.</li>
<li>Negligible fluid inertia.</li>
<li>No particle-particle interactions.</li>
<li>Particle Reynolds number much smaller than one.</li>
</ul>

<p>It is not sufficient to select Stokes law
simply because the particle diameter appears small.</p>

<p>Calculate the predicted velocity and then check:</p>

\[
Re_p=\frac{w_sd}{\nu}.
\]

<h2>5.6 Worked example: fine quartz particle</h2>

<div class="worked-example">

\[
d=20\ \mu\mathrm m=2\times10^{-5}\ \mathrm m
\]

\[
\rho_p=2650\ \mathrm{kg/m^3},
\quad \rho_w=1000\ \mathrm{kg/m^3}
\]

\[
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

<p>Submerged relative density:</p>

\[
R=2.65-1=1.65.
\]

<p>Settling velocity:</p>

\[
w_s=
\frac{1.65(9.81)(2\times10^{-5})^2}
{18\times10^{-6}}.
\]

\[
\boxed{
w_s=3.597\times10^{-4}\ \mathrm{m/s}
}
\]

<p>Particle Reynolds number:</p>

\[
Re_p=
\frac{(3.597\times10^{-4})(2\times10^{-5})}
{10^{-6}}.
\]

\[
\boxed{Re_p=0.00719}
\]

<p>The creeping-flow assumption is reasonable.</p>

<p>Time required to settle through 2 m,
assuming terminal velocity is established:</p>

\[
t_s=\frac{2}{3.597\times10^{-4}}.
\]

\[
\boxed{t_s\approx5560\ \mathrm s=92.7\ \mathrm{min}}
\]

</div>

<h2>5.7 Inertial settling regime</h2>

<p>When pressure drag dominates and the
drag coefficient is approximately constant:</p>

\[
w_s=\sqrt{\frac{4Rgd}{3C_D}}.
\]

<p>Consequently:</p>

\[
\boxed{w_s\propto d^{1/2}}
\]

<p>Compare this with Stokes settling:</p>

\[
w_s\propto d^2.
\]

<p>Doubling particle diameter increases Stokes
settling velocity by a factor of four,
but constant-CD inertial settling velocity
by only a factor of square root of two.</p>

<h2>5.8 Dimensionless particle diameter</h2>

<p>Define the dimensionless grain size:</p>

\[
\boxed{
D_*=d\left(\frac{Rg}{\nu^2}\right)^{1/3}
}
\]

<p>To verify dimensional consistency:</p>

\[
\left[\frac{Rg}{\nu^2}\right]
=
\frac{L/T^2}{L^4/T^2}
=L^{-3}.
\]

<p>Taking the cube root produces inverse length.
Multiplying by d makes the result dimensionless.</p>

<p>Unlike particle Reynolds number, D-star
can be calculated before the settling
velocity is known.</p>

<h2>5.9 Galileo and Archimedes numbers</h2>

<p>Define the Galileo number using the
submerged relative density:</p>

\[
\boxed{
Ga=\frac{\sqrt{Rgd^3}}{\nu}
}
\]

<p>The Archimedes number is:</p>

\[
\boxed{
Ar=\frac{Rgd^3}{\nu^2}
}
\]

<p>Therefore:</p>

\[
\boxed{
Ar=Ga^2=D_*^3
}
\]

<p>These dimensionless quantities express
the relative importance of gravity and viscosity.</p>

<h2>5.10 Dimensionless terminal force balance</h2>

<p>Start with:</p>

\[
w_s^2=\frac{4Rgd}{3C_D}.
\]

<p>Multiply by diameter squared divided
by kinematic viscosity squared:</p>

\[
\frac{w_s^2d^2}{\nu^2}
=
\frac{4Rgd^3}{3C_D\nu^2}.
\]

<p>Recognise the dimensionless groups:</p>

\[
Re_p^2=\frac{4Ar}{3C_D}.
\]

<p>Rearranging:</p>

\[
\boxed{
C_DRe_p^2=\frac43D_*^3
}
\]

<p>This form is particularly useful for
numerical settling velocity calculations.</p>

<h2>5.11 Schiller-Naumann drag model</h2>

<p>An engineering approximation for isolated
rigid spheres is:</p>

\[
C_D=
\frac{24}{Re_p}
(1+0.15Re_p^{0.687})
\]

<p>for Reynolds numbers below approximately 1000.</p>

<p>For an illustrative subcritical inertial
regime, use:</p>

\[
C_D\approx0.44.
\]

<h3>Continuous numerical drag transition</h3>

<p>The computational examples use the original
Schiller-Naumann expression below Re = 900
and a constant drag coefficient of 0.44 above
Re = 1100.</p>

<p>Between these limits, a cubic smoothstep
interpolation is used:</p>

\[
s=\frac{Re_p-900}{200}
\]

\[
\chi=3s^2-2s^3
\]

\[
C_D=(1-\chi)C_{D,SN}+0.44\chi
\]

<p>This interpolation is a numerical regularisation,
not an independently calibrated empirical correlation.
It removes the discontinuity near Re = 1000.
The solver also verifies the terminal force balance
after root finding.</p>

<p>Substitute the transitional drag expression
into the dimensionless force balance:</p>

\[
24Re_p(1+0.15Re_p^{0.687})
=\frac43D_*^3.
\]

<p>Define the residual:</p>

\[
f(Re_p)=
24Re_p(1+0.15Re_p^{0.687})
-\frac43D_*^3.
\]

<p>The terminal Reynolds number is the
positive root satisfying:</p>

\[
f(Re_p)=0.
\]

<h2>5.12 Numerical solution using bisection</h2>

<p>Alternatively, solve directly for velocity.</p>

\[
f(w)=
\frac12\rho_wC_D(w)A_pw^2-W'.
\]

<p>The procedure is:</p>

<ol>
<li>Calculate particle volume and submerged weight.</li>
<li>Select an appropriate drag correlation.</li>
<li>Choose a lower velocity bound of zero.</li>
<li>Increase the upper bound until drag exceeds weight.</li>
<li>Calculate the midpoint velocity.</li>
<li>Evaluate the force residual.</li>
<li>Update the appropriate bracket boundary.</li>
<li>Repeat until the velocity converges.</li>
<li>Check the final Reynolds number and model validity.</li>
</ol>

<h2>5.13 Ferguson-Church settling correlation</h2>

<p>An alternative explicit engineering
correlation is:</p>

\[
\boxed{
w_s=
\frac{Rgd^2}
{C_1\nu+\sqrt{0.75C_2Rgd^3}}
}
\]

<p>Common illustrative coefficients for
natural sediment are:</p>

\[
C_1=18,\qquad C_2=1.
\]

<p>The coefficients depend on the particle
shape and chosen calibration.</p>

<h3>Small-particle limit</h3>

<p>When the viscous denominator term dominates:</p>

\[
w_s\approx\frac{Rgd^2}{C_1\nu}.
\]

<p>With C1 equal to 18, this recovers
the Stokes expression.</p>

<h3>Large-particle limit</h3>

<p>When the inertial denominator term dominates:</p>

\[
w_s\approx
\frac{Rgd^2}{\sqrt{0.75C_2Rgd^3}}.
\]

\[
\boxed{
w_s\approx\sqrt{\frac{4Rgd}{3C_2}}
}
\]

<p>The correlation therefore connects
viscous and inertial settling regimes.</p>

<h2>5.14 Soulsby settling correlation</h2>

<p>Another commonly used empirical expression
for noncohesive sediment is:</p>

\[
\boxed{
w_s=\frac{\nu}{d}
\left[
\sqrt{10.36^2+1.049D_*^3}-10.36
\right]
}
\]

<p>This correlation is intended for sediment.
It should not automatically be treated as
a validated model for deformable liquid droplets.</p>

<h2>5.15 Settling time and horizontal transport</h2>

<p>Consider a particle settling through water
depth h with constant downward velocity ws.</p>

\[
\boxed{t_s=\frac h{w_s}}
\]

<p>If the horizontal fluid velocity is uniform
and the particle follows it horizontally:</p>

\[
x_s=Ut_s.
\]

\[
\boxed{x_s=\frac{Uh}{w_s}}
\]

<p>These expressions neglect turbulent
resuspension, vertical currents and the
initial acceleration period.</p>

<h2>5.16 Valencia mercury contamination problem</h2>

<div class="worked-example">

<h3>Problem definition</h3>

<p>Mercury droplets are released into water.
The specified droplet diameter range is
0.5 mm to 20 mm.</p>

\[
\rho_p=13534\ \mathrm{kg/m^3}.
\]

<p>For an initial engineering estimate,
assume freshwater properties:</p>

\[
\rho_w=1000\ \mathrm{kg/m^3},
\qquad
\mu=10^{-3}\ \mathrm{Pa\,s}.
\]

\[
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

<p>Use an isolated rigid-sphere drag model
as a first approximation.</p>

<h3>Step 1: Calculate submerged relative density</h3>

\[
R=\frac{13534-1000}{1000}.
\]

\[
\boxed{R=12.534}
\]

<h3>Step 2: Identify the smallest droplet</h3>

\[
d_{\min}=0.5\ \mathrm{mm}
=5\times10^{-4}\ \mathrm m.
\]

<p>Under the selected rigid-sphere model,
settling velocity increases with diameter
over the specified range.</p>

<p>The minimum predicted settling velocity
therefore corresponds to the smallest droplet.</p>

<h3>Step 3: Test the Stokes approximation</h3>

\[
w_{s,\mathrm{Stokes}}
=
\frac{12.534(9.81)(5\times10^{-4})^2}
{18\times10^{-6}}.
\]

\[
w_{s,\mathrm{Stokes}}\approx1.708\ \mathrm{m/s}.
\]

<p>Check the Reynolds number:</p>

\[
Re_p=\frac{1.708(0.0005)}{10^{-6}}.
\]

\[
\boxed{Re_p\approx854}
\]

<p>This is far outside the creeping-flow regime.</p>

<div class="warning">
<p>The Stokes prediction must be rejected.
Using Stokes law solely because the droplet
diameter is below one millimetre would produce
a substantial modelling error.</p>
</div>

<h3>Step 4: Apply the transitional drag correlation</h3>

\[
w_s=
\sqrt{
\frac{4(12.534)(9.81)(0.0005)}
{3C_D}
}.
\]

\[
w_s^2=\frac{0.08197236}{C_D}.
\]

<p>With:</p>

\[
Re_p=500w_s,
\]

\[
C_D=
\frac{24}{500w_s}
\left[1+0.15(500w_s)^{0.687}\right].
\]

<p>Solving the resulting nonlinear equation
numerically gives approximately:</p>

\[
\boxed{w_s\approx0.3001\ \mathrm{m/s}}
\]

<p>The corresponding Reynolds number is
approximately 150, within the transitional
range of the chosen correlation.</p>

<h3>Step 5: Estimate the largest droplet velocity</h3>

\[
d_{\max}=0.02\ \mathrm m.
\]

<p>For illustration, use the constant
subcritical sphere drag coefficient:</p>

\[
C_D=0.44.
\]

\[
w_s=
\sqrt{
\frac{4(12.534)(9.81)(0.02)}
{3(0.44)}
}.
\]

\[
\boxed{w_s\approx2.73\ \mathrm{m/s}}
\]

<p>The corresponding Reynolds number is
approximately 54600.</p>

<h3>Step 6: Interpret the result</h3>

<p>The estimated minimum terminal settling
velocity is approximately 0.30 m/s under
the selected isolated rigid-sphere model.</p>

<p>This is not a guaranteed lower bound for
actual mercury droplets in a river.</p>

<p>Interfacial tension, deformation, breakup,
turbulence, sediment interactions and
water chemistry may affect their behaviour.</p>

<p>A real environmental remediation assessment
requires a validated multiphase model and
site-specific measurements.</p>

</div>

<h2>5.17 Droplet deformation</h2>

<p>Mercury is a liquid rather than a rigid solid.</p>

<p>Two important dimensionless parameters are
the Weber number and Bond number:</p>

\[
We=\frac{\rho_ww_s^2d}{\gamma},
\]

\[
Bo=\frac{|\rho_p-\rho_w|gd^2}{\gamma}.
\]

<p>Here gamma is the mercury-water
interfacial tension.</p>

<p>Large values indicate that fluid inertia
or gravitational effects can become
important relative to interfacial tension.</p>

<p>Actual deformation and breakup thresholds
depend on additional properties and
the surrounding flow conditions.</p>

<h2>5.18 Hindered settling</h2>

<p>At high particle concentrations,
particles interact with one another and
modify the surrounding fluid motion.</p>

<p>The settling velocity can become smaller
than the isolated particle value.</p>

<p>A Richardson-Zaki type correlation is:</p>

\[
\boxed{
w_h=w_s(1-C_v)^n
}
\]

<p>where:</p>

<ul>
<li>Cv is the particle volume fraction.</li>
<li>n is an empirical exponent.</li>
<li>ws is the isolated settling velocity.</li>
<li>wh is the hindered settling velocity.</li>
</ul>

<p>The exponent depends on Reynolds number
and the selected experimental correlation.</p>

<div class="worked-example">

<p>Suppose:</p>

\[
w_s=0.05\ \mathrm{m/s},
\quad C_v=0.2,
\quad n=4.65.
\]

\[
w_h=0.05(0.8)^{4.65}.
\]

\[
\boxed{w_h\approx0.0177\ \mathrm{m/s}}
\]

<p>The example illustrates how particle
concentration can substantially reduce
settling velocity.</p>

</div>

<h2>5.19 Interactive settling velocity laboratory</h2>

<div class="worked-example">

<label>Particle diameter (mm)</label>
<input id="svD" type="number" value="0.5" step="0.1">

<label>Particle density (kg/m³)</label>
<input id="svRP" type="number" value="13534">

<label>Water density (kg/m³)</label>
<input id="svRW" type="number" value="1000">

<label>Kinematic viscosity (m²/s)</label>
<input id="svNu" type="number" value="0.000001" step="0.0000001">

<label>Water depth (m)</label>
<input id="svH" type="number" value="3">

<label>Horizontal velocity (m/s)</label>
<input id="svU" type="number" value="1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const d=get('svD')/1000;
const rp=get('svRP');
const rw=get('svRW');
const nu=get('svNu');
const h=get('svH');
const U=get('svU');
const out=document.getElementById('svResult');

if(!(d&gt;0 &amp;&amp; rp&gt;rw &amp;&amp; rw&gt;0
&amp;&amp; nu&gt;0 &amp;&amp; h&gt;0 &amp;&amp; U&gt;=0)){
out.textContent='Enter valid dense-particle parameters.';
return;
}

const R=rp/rw-1;
const g=9.81;

const cd=re=>{
if(!Number.isFinite(re)||re&lt;=0)return NaN;
if(re&gt;=1100)return 0.44;
const sn=24/re*(1+0.15*re**0.687);
if(re&lt;=900)return sn;
const s=(re-900)/200;
const weight=s*s*(3-2*s);
return (1-weight)*sn+weight*0.44;
};

const residual=w=>{
if(w===0)return -4*R*g*d/3;
return cd(w*d/nu)*w*w-4*R*g*d/3;
};

let lo=0;
let hi=1;

for(let i=0;i&lt;100 &amp;&amp; residual(hi)&lt;0;i++){
hi*=2;
}

for(let i=0;i&lt;100;i++){
const mid=(lo+hi)/2;
if(residual(mid)&gt;0)hi=mid;
else lo=mid;
}

const ws=(lo+hi)/2;

const relativeError=Math.abs(residual(ws))/(4*R*g*d/3);

if(!Number.isFinite(relativeError)||relativeError&gt;1e-6){
out.textContent='Terminal force balance did not converge.';
return;
}

const re=ws*d/nu;
const ds=d*Math.cbrt(R*g/(nu*nu));
const stokes=R*g*d*d/(18*nu);
const fc=R*g*d*d/(18*nu+Math.sqrt(0.75*R*g*d**3));
const soulsby=nu/d*(Math.sqrt(10.36**2+1.049*ds**3)-10.36);

out.textContent=[
'Submerged relative density: '+R.toFixed(5),
'Dimensionless grain size: '+ds.toFixed(4),
'Rigid-sphere settling velocity: '+ws.toFixed(6)+' m/s',
'Terminal Reynolds number: '+re.toFixed(4),
'Drag coefficient: '+cd(re).toFixed(5),
'Stokes prediction: '+stokes.toFixed(6)+' m/s',
'Stokes Reynolds number: '+(stokes*d/nu).toFixed(4),
'Ferguson-Church estimate: '+fc.toFixed(6)+' m/s',
'Soulsby sediment estimate: '+soulsby.toFixed(6)+' m/s',
'Idealised settling time: '+(h/ws).toFixed(3)+' s',
'Idealised downstream travel: '+(U*h/ws).toFixed(3)+' m'
].join('\n');
">Calculate settling velocity</button>

<pre id="svResult">Results appear here.</pre>

<p>The calculator compares different models.
Agreement between models does not establish
their validity for deformable droplets.</p>

</div>

<h2>5.20 Python: reusable settling velocity solver</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq


def sphere_drag_coefficient(Re):

    if Re &lt;= 0:
        raise ValueError("Re must be positive")

    if not np.isfinite(Re) or Re &lt;= 0:
        raise ValueError("Re must be finite and positive")

    if Re &gt;= 1100:
        return 0.44

    cd_sn = 24/Re*(1+0.15*Re**0.687)

    if Re &lt;= 900:
        return cd_sn

    s = (Re-900)/200
    weight = s*s*(3-2*s)

    return (1-weight)*cd_sn + weight*0.44


def settling_velocity(
    diameter,
    rho_p=2650,
    rho_w=1000,
    nu=1e-6,
    g=9.81
):

    if not np.all(np.isfinite(
        [diameter, rho_p, rho_w, nu, g]
    )):
        raise ValueError("Physical inputs must be finite")

    if min(diameter, rho_w, nu, g) &lt;= 0:
        raise ValueError("Invalid physical properties")

    if rho_p &lt;= rho_w:
        raise ValueError("Dense particles only")

    R = rho_p/rho_w-1

    target = 4*R*g*diameter/3

    def residual(w):

        if w == 0:
            return -target

        Re = w*diameter/nu

        return (
            sphere_drag_coefficient(Re)*w*w
            -target
        )

    upper = 1.0

    for _ in range(100):

        value = residual(upper)

        if not np.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Could not bracket root")

    ws = brentq(
        residual,
        0,
        upper,
        xtol=1e-12
    )

    relative_error = abs(residual(ws))/target

    if not np.isfinite(relative_error) or relative_error &gt; 1e-6:
        raise RuntimeError(
            "Terminal force balance did not converge"
        )

    Re = ws*diameter/nu

    return {
        "velocity": ws,
        "Reynolds": Re,
        "drag_coefficient":
            sphere_drag_coefficient(Re),
        "dimensionless_diameter":
            diameter*(R*g/nu**2)**(1/3)
    }


result = settling_velocity(
    diameter=0.0005,
    rho_p=13534
)

for name, value in result.items():

    print(name, value)
</code></pre>

<h2>5.21 Python: mercury diameter sensitivity</h2>

<p>Append this code below the previous solver
to compare droplet sizes.</p>

<pre><code class="language-python">
import matplotlib.pyplot as plt

diameters = np.geomspace(
    0.0005,
    0.02,
    300
)

velocities = np.array([
    settling_velocity(
        d,
        rho_p=13534
    )["velocity"]
    for d in diameters
])

reynolds = velocities*diameters/1e-6

print("Minimum:", velocities.min())
print("Maximum:", velocities.max())

plt.loglog(
    diameters*1000,
    velocities
)

plt.xlabel("Mercury droplet diameter (mm)")
plt.ylabel("Terminal velocity (m/s)")
plt.title("Rigid-sphere mercury settling estimate")
plt.grid(True, which="both", alpha=0.3)
plt.show()

plt.loglog(
    diameters*1000,
    reynolds
)

plt.axhline(1, linestyle="--")
plt.axhline(1000, linestyle="--")

plt.xlabel("Droplet diameter (mm)")
plt.ylabel("Particle Reynolds number")
plt.grid(True, which="both", alpha=0.3)
plt.show()
</code></pre>

<h2>5.22 Examination practice</h2>

<details>
<summary>Question 1: Derive Stokes settling velocity.</summary>

\[
(\rho_p-\rho_w)\frac{\pi d^3}{6}g
=3\pi\mu dw_s.
\]

\[
\boxed{
w_s=\frac{(\rho_p-\rho_w)gd^2}{18\mu}
}
\]

</details>

<details>
<summary>Question 2: Why is Stokes law invalid
for the smallest mercury droplet?</summary>

<p>The predicted particle Reynolds number
is approximately 854, which violates
the creeping-flow assumption.</p>

</details>

<details>
<summary>Question 3: A particle settles at
0.02 m/s in a 4 m deep river moving at
0.5 m/s. Estimate its downstream travel.</summary>

\[
t_s=\frac4{0.02}=200\ \mathrm s.
\]

\[
\boxed{x_s=0.5(200)=100\ \mathrm m}
\]

</details>

<details>
<summary>Question 4: Explain why terminal
velocity calculations are generally implicit.</summary>

<p>The drag coefficient depends on Reynolds
number, which itself depends on the unknown
terminal velocity.</p>

</details>

<div class="chapter-summary">

\[
w_s=\sqrt{\frac{4Rgd}{3C_D}}
\]

\[
w_{s,\mathrm{Stokes}}=\frac{Rgd^2}{18\nu}
\]

\[
D_*=d(Rg/\nu^2)^{1/3}
\]

\[
C_DRe_p^2=\frac43D_*^3
\]

\[
t_s=\frac h{w_s},
\qquad x_s=\frac{Uh}{w_s}
\]

\[
w_h=w_s(1-C_v)^n
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"River hydrodynamics",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the hydraulics of open-channel flow.</li>
<li>Calculate hydraulic radius and discharge.</li>
<li>Derive bed shear stress from momentum conservation.</li>
<li>Distinguish mean velocity from shear velocity.</li>
<li>Understand smooth, transitional and rough flow.</li>
<li>Derive the depth-averaged logarithmic resistance law.</li>
<li>Apply Keulegan, Cheng and Manning resistance equations.</li>
<li>Determine normal depth using numerical methods.</li>
</ul>
</div>

<h2>6.1 Open-channel flow</h2>

<p>Open-channel flow is fluid motion with
a free surface exposed to atmospheric pressure.</p>

<p>Examples include rivers, canals, estuaries
and drainage channels.</p>

<p>Gravity provides the driving force,
while bed and sidewall resistance oppose motion.</p>

<svg viewBox="0 0 700 310" width="100%">
<path d="M80 55L620 110V240L80 185Z"
fill="#3b82f6" fill-opacity=".16"/>

<path d="M40 181L660 244"
stroke="#92734f" stroke-width="12"/>

<path d="M80 55L620 110"
stroke="#2563eb" stroke-width="3"/>

<path d="M40 55H180"
stroke="currentColor" stroke-dasharray="5 5"/>

<path d="M100 70L230 83L219 75M230 83L218 89"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path d="M350 83V214"
stroke="currentColor" stroke-width="2"/>

<path d="M343 91L350 83L357 91
M343 206L350 214L357 206"
stroke="currentColor" fill="none"/>

<g fill="currentColor" font-size="15">
<text x="365" y="150">Flow depth h</text>
<text x="150" y="60">Mean velocity U</text>
<text x="450" y="75">Free surface</text>
<text x="420" y="265">River bed</text>
<text x="40" y="40">Bed slope S</text>
<text x="350" y="300" text-anchor="middle">
Steady uniform open-channel flow
</text>
</g>
</svg>

<h2>6.2 Classification of open-channel flow</h2>

<table>
<tr><th>Classification</th><th>Meaning</th></tr>
<tr><td>Steady</td><td>Flow properties do not change with time.</td></tr>
<tr><td>Unsteady</td><td>Flow properties change with time.</td></tr>
<tr><td>Uniform</td><td>Depth and mean velocity remain constant along the channel.</td></tr>
<tr><td>Nonuniform</td><td>Depth or velocity changes along the channel.</td></tr>
<tr><td>Gradually varied</td><td>Flow depth changes slowly along the channel.</td></tr>
<tr><td>Rapidly varied</td><td>Flow properties change over a short distance.</td></tr>
</table>

<p>The following resistance equations primarily
describe steady uniform flow.</p>

<h2>6.3 Channel geometry</h2>

<p>Define:</p>

\[
A=\text{flow cross-sectional area},
\]

\[
P_w=\text{wetted perimeter},
\]

\[
T=\text{free-surface width}.
\]

<p>The hydraulic radius is:</p>

\[
\boxed{R_h=\frac{A}{P_w}}
\]

<p>The hydraulic depth is:</p>

\[
\boxed{D_h=\frac{A}{T}}
\]

<p>These two quantities are generally different.</p>

<h3>Rectangular channel</h3>

<p>For channel width b and water depth h:</p>

\[
A=bh,
\]

\[
P_w=b+2h,
\]

\[
T=b.
\]

<p>Therefore:</p>

\[
\boxed{R_h=\frac{bh}{b+2h}}
\]

\[
\boxed{D_h=h}
\]

<svg viewBox="0 0 700 280" width="100%">
<rect x="130" y="60" width="440" height="160"
fill="#3b82f6" fill-opacity=".15"/>

<path d="M130 30V220H570V30"
stroke="#92734f" stroke-width="9" fill="none"/>

<path d="M130 60H570"
stroke="#2563eb" stroke-width="3"/>

<path d="M130 250H570M130 243V257M570 243V257"
stroke="currentColor" stroke-width="2"/>

<path d="M600 60V220M593 60H607M593 220H607"
stroke="currentColor" stroke-width="2"/>

<g fill="currentColor" font-size="16">
<text x="350" y="270" text-anchor="middle">Width b</text>
<text x="615" y="145">h</text>
<text x="350" y="145" text-anchor="middle">A = bh</text>
<text x="350" y="45" text-anchor="middle">Free surface</text>
</g>
</svg>

<h3>Wide-channel approximation</h3>

<p>When channel width is much greater than depth:</p>

\[
b\gg h.
\]

<p>Then:</p>

\[
R_h=\frac{h}{1+2h/b}.
\]

<p>Since 2h/b becomes small:</p>

\[
\boxed{R_h\approx h}
\]

<p>This approximation is widely used in
sediment transport calculations.</p>

<h2>6.4 Continuity equation</h2>

<p>For steady incompressible flow:</p>

\[
\boxed{Q=UA}
\]

<p>For a rectangular channel:</p>

\[
Q=Ubh.
\]

<p>Discharge per unit channel width is:</p>

\[
q=\frac Qb.
\]

<p>Therefore:</p>

\[
\boxed{q=Uh}
\]

<p>Total discharge has units of cubic metres
per second. Unit-width discharge has units
of square metres per second.</p>

<h2>6.5 Derivation of boundary shear stress</h2>

<p>Consider a steady uniform channel reach
of length L.</p>

<p>The water volume is:</p>

\[
V=AL.
\]

<p>The component of fluid weight parallel
to the bed is:</p>

\[
F_g=\rho_wgAL\sin\alpha.
\]

<p>For a small channel slope:</p>

\[
S\approx\sin\alpha.
\]

<p>Therefore:</p>

\[
F_g\approx\rho_wgALS.
\]

<p>The total resisting boundary force is:</p>

\[
F_r=\tau_0P_wL.
\]

<p>For steady uniform flow, the streamwise
momentum flux and hydrostatic pressure forces
at the two ends balance.</p>

<p>Consequently:</p>

\[
\rho_wgALS=\tau_0P_wL.
\]

<p>Cancel the reach length:</p>

\[
\tau_0=\rho_wg\frac{A}{P_w}S.
\]

<p>Recognising the hydraulic radius:</p>

\[
\boxed{\tau_0=\rho_wgR_hS}
\]

<p>This represents the mean boundary shear
stress for the assumed uniform channel.</p>

<p>For a sufficiently wide channel,
sidewall resistance becomes relatively small:</p>

\[
\boxed{\tau_0\approx\rho_wghS}
\]

<h2>6.6 Shear velocity</h2>

<p>Define shear velocity, also called friction
velocity, through the bed shear stress:</p>

\[
\boxed{
u_*=\sqrt{\frac{\tau_0}{\rho_w}}
}
\]

<p>Substituting the uniform-flow shear stress:</p>

\[
u_*=
\sqrt{\frac{\rho_wgR_hS}{\rho_w}}.
\]

\[
\boxed{u_*=\sqrt{gR_hS}}
\]

<p>For a wide channel:</p>

\[
\boxed{u_*=\sqrt{ghS}}
\]

<div class="warning">
<p>Shear velocity is not the actual velocity
of a water particle at the bed.</p>

<p>It is a velocity scale representing the
magnitude of momentum transfer and boundary
shear stress.</p>
</div>

<h2>6.7 Worked example: river shear stress</h2>

<div class="worked-example">

\[
h=3\ \mathrm m,
\qquad S=10^{-4},
\qquad \rho_w=1000\ \mathrm{kg/m^3}.
\]

<p>Assume a wide channel.</p>

\[
\tau_0=1000(9.81)(3)(10^{-4}).
\]

\[
\boxed{\tau_0=2.943\ \mathrm{Pa}}
\]

<p>Shear velocity:</p>

\[
u_*=\sqrt{9.81(3)(10^{-4})}.
\]

\[
\boxed{u_*=0.05425\ \mathrm{m/s}}
\]

<p>This value will be used again in the
Shields and bedload chapters.</p>

</div>

<h2>6.8 Vertical shear stress distribution</h2>

<p>Let z be the elevation above the river bed.</p>

\[
z=0\quad\text{at the bed},
\]

\[
z=h\quad\text{at the free surface}.
\]

<p>Consider the water layer between elevation z
and the free surface.</p>

<p>For steady uniform wide-channel flow,
with negligible wind stress:</p>

\[
\tau(z)=\rho_wgS(h-z).
\]

<p>Since:</p>

\[
\tau_0=\rho_wghS,
\]

<p>we obtain:</p>

\[
\boxed{
\tau(z)=\tau_0\left(1-\frac zh\right)
}
\]

<p>Shear stress is greatest at the bed
and decreases towards the free surface.</p>

<svg viewBox="0 0 700 300" width="100%">
<rect x="70" y="30" width="550" height="230"
fill="#3b82f6" fill-opacity=".06"/>

<path d="M70 30H620"
stroke="#2563eb" stroke-width="2"/>

<path d="M70 260H620"
stroke="#92734f" stroke-width="8"/>

<path d="M120 30V260H580"
stroke="currentColor" stroke-width="1.5" fill="none"/>

<path d="M120 30L550 260H120Z"
fill="#0d9488" fill-opacity=".15"
stroke="#0d9488" stroke-width="2"/>

<g fill="currentColor" font-size="15">
<text x="85" y="35">h</text>
<text x="85" y="260">0</text>
<text x="100" y="280">0</text>
<text x="540" y="280">τ₀</text>
<text x="350" y="295" text-anchor="middle">Shear stress</text>
<text x="400" y="60">τ(z) = τ₀(1 − z/h)</text>
</g>
</svg>

<h2>6.9 Turbulent momentum transfer</h2>

<p>For turbulent open-channel flow, total
shear stress contains viscous and turbulent
contributions:</p>

\[
\boxed{
\tau=
\mu\frac{d\overline u}{dz}
-\rho_w\overline{u'w'}
}
\]

<p>The Reynolds shear stress is:</p>

\[
\tau_t=-\rho_w\overline{u'w'}.
\]

<p>Using an eddy-viscosity approximation:</p>

\[
-\overline{u'w'}
=
\nu_t\frac{d\overline u}{dz}.
\]

<p>Therefore:</p>

\[
\tau=
\rho_w(\nu+\nu_t)
\frac{d\overline u}{dz}.
\]

<p>In the turbulent logarithmic region,
eddy viscosity dominates molecular viscosity.</p>

<h2>6.10 Derivation of the logarithmic velocity law</h2>

<p>Within an idealised near-bed logarithmic
region, assume:</p>

\[
\tau\approx\tau_0=\rho_wu_*^2.
\]

<p>Use the mixing-length approximation:</p>

\[
\ell_m=\kappa z.
\]

<p>The turbulent shear stress is:</p>

\[
\tau_t=
\rho_w\ell_m^2
\left(\frac{d\overline u}{dz}\right)^2.
\]

<p>Substituting:</p>

\[
\rho_wu_*^2
=
\rho_w\kappa^2z^2
\left(\frac{d\overline u}{dz}\right)^2.
\]

<p>Cancel density and take the positive square root:</p>

\[
u_*=\kappa z\frac{d\overline u}{dz}.
\]

<p>Rearranging:</p>

\[
d\overline u=
\frac{u_*}{\kappa}\frac{dz}{z}.
\]

<p>Integrating:</p>

\[
\overline u=
\frac{u_*}{\kappa}\ln z+C.
\]

<p>Introducing an appropriate roughness length:</p>

\[
\boxed{
\frac{\overline u(z)}{u_*}
=
\frac1\kappa\ln\left(\frac z{z_0}\right)
}
\]

<p>The von Kármán constant is approximately:</p>

\[
\boxed{\kappa=0.41}
\]

<h2>6.11 Equivalent sand roughness</h2>

<p>The equivalent sand roughness ks is a
hydraulic parameter representing the
resistance associated with a rough boundary.</p>

<p>For the sediment examples in this course,
an approximate grain roughness is:</p>

\[
\boxed{k_s=2.5d_{50}}
\]

<p>Here d50 is the median grain diameter.</p>

<p>This is a modelling approximation rather
than a universal relationship.</p>

<p>Bedforms, vegetation and sediment mixtures
can produce additional hydraulic resistance.</p>

<h2>6.12 Roughness Reynolds number</h2>

\[
\boxed{
Re_k=\frac{u_*k_s}{\nu}
}
\]

<table>
<tr><th>Approximate regime</th><th>Physical interpretation</th></tr>
<tr><td>\(Re_k\lesssim5\)</td>
<td>Hydraulically smooth.</td></tr>
<tr><td>\(5\lesssim Re_k\lesssim70\)</td>
<td>Transitionally rough.</td></tr>
<tr><td>\(Re_k\gtrsim70\)</td>
<td>Hydraulically rough.</td></tr>
</table>

<p>These boundaries are approximate.</p>

<p>In hydraulically smooth flow, roughness
elements remain largely within the viscous
near-wall region.</p>

<p>In fully rough flow, resistance becomes
strongly dependent on roughness geometry.</p>

<h2>6.13 Fully rough logarithmic velocity law</h2>

<p>For fully rough conditions, the logarithmic
velocity profile can be written as:</p>

\[
\boxed{
\frac{\overline u(z)}{u_*}
=
\frac1\kappa\ln\left(\frac z{k_s}\right)+B
}
\]

<p>Use the approximate fully rough constant:</p>

\[
B=8.5.
\]

<p>Therefore:</p>

\[
\boxed{
\overline u(z)=u_*
\left[
\frac1{0.41}\ln\left(\frac z{k_s}\right)+8.5
\right]
}
\]

<p>This equation is not valid arbitrarily
close to the bed or throughout every
region of the water column.</p>

<h2>6.14 Worked example: river velocity profile</h2>

<div class="worked-example">

\[
h=0.75\ \mathrm m,
\]

\[
S=2\times10^{-5},
\]

\[
d_{50}=5\ \mathrm{mm}.
\]

<p>Calculate shear velocity:</p>

\[
u_*=\sqrt{9.81(0.75)(2\times10^{-5})}.
\]

\[
u_*=0.01213\ \mathrm{m/s}.
\]

<p>Equivalent roughness:</p>

\[
k_s=2.5(0.005)=0.0125\ \mathrm m.
\]

<p>Assume:</p>

\[
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

\[
Re_k=\frac{0.01213(0.0125)}{10^{-6}}
\approx152.
\]

<p>The fully rough approximation is reasonable.</p>

<p>At elevation z = 0.20 m:</p>

\[
\overline u=
0.01213
\left[
\frac1{0.41}\ln\left(\frac{0.20}{0.0125}\right)
+8.5
\right].
\]

\[
\boxed{\overline u\approx0.185\ \mathrm{m/s}}
\]

</div>

<h2>6.15 Obtaining shear velocity from measurements</h2>

<p>Suppose two mean velocities are measured
at elevations z1 and z2 within the same
logarithmic region.</p>

\[
\overline u_1=
u_*\left[
\frac1\kappa\ln(z_1/k_s)+B
\right].
\]

\[
\overline u_2=
u_*\left[
\frac1\kappa\ln(z_2/k_s)+B
\right].
\]

<p>Subtract the first equation from the second:</p>

\[
\overline u_2-\overline u_1
=
\frac{u_*}{\kappa}
\left[
\ln(z_2/k_s)-\ln(z_1/k_s)
\right].
\]

<p>Use the logarithmic identity:</p>

\[
\ln a-\ln b=\ln(a/b).
\]

<p>Then:</p>

\[
\overline u_2-\overline u_1
=
\frac{u_*}{\kappa}
\ln\left(\frac{z_2}{z_1}\right).
\]

<p>Solving for shear velocity:</p>

\[
\boxed{
u_*=
\frac{\kappa(\overline u_2-\overline u_1)}
{\ln(z_2/z_1)}
}
\]

<h3>Course-style numerical example</h3>

\[
z_1=0.15\ \mathrm m,
\qquad z_2=0.25\ \mathrm m.
\]

\[
\overline u_1=0.49\ \mathrm{m/s},
\qquad
\overline u_2=0.53\ \mathrm{m/s}.
\]

\[
u_*=
\frac{0.41(0.53-0.49)}
{\ln(0.25/0.15)}.
\]

\[
\boxed{u_*\approx0.0321\ \mathrm{m/s}}
\]

<p>Bed shear stress for freshwater:</p>

\[
\tau_0=1000(0.0321)^2.
\]

\[
\boxed{\tau_0\approx1.03\ \mathrm{Pa}}
\]

<h2>6.16 Keulegan resistance law</h2>

<p>The depth-averaged velocity is defined by:</p>

\[
U=\frac1h\int_0^h\overline u(z)\,dz.
\]

<p>Using the idealised fully rough logarithmic
profile:</p>

\[
\frac U{u_*}
=
\frac1h
\int_0^h
\left[
\frac1\kappa\ln(z/k_s)+B
\right]dz.
\]

<p>The logarithmic integral is:</p>

\[
\int\ln(z/k_s)\,dz
=
z\ln(z/k_s)-z.
\]

<p>Since:</p>

\[
\lim_{z\to0^+}z\ln z=0,
\]

<p>the formal integral becomes:</p>

\[
\int_0^h\ln(z/k_s)\,dz
=
h\ln(h/k_s)-h.
\]

<p>Therefore:</p>

\[
\boxed{
\frac U{u_*}
\approx
\frac1\kappa\ln\left(\frac h{k_s}\right)
+B-\frac1\kappa
}
\]

<p>This is the depth-integrated logarithmic
resistance approximation used in the
stable-channel example.</p>

<p>The integration formally extrapolates the
logarithmic profile into regions where it is
not locally valid. It is used here as an
engineering resistance approximation.</p>

<h2>6.17 Darcy friction factor</h2>

<p>Define the Darcy friction factor f through:</p>

\[
\boxed{\tau_0=\frac18\rho_wfU^2}
\]

<p>Since:</p>

\[
\tau_0=\rho_wu_*^2,
\]

<p>we obtain:</p>

\[
u_*^2=\frac f8U^2.
\]

\[
\boxed{\frac U{u_*}=\sqrt{\frac8f}}
\]

<p>For uniform wide-channel flow:</p>

\[
\boxed{
ghS=\frac f8U^2
}
\]

<p>Do not confuse the Darcy friction factor
with the Fanning friction factor.</p>

<h2>6.18 Cheng resistance formulation</h2>

<p>The resistance formulation included in the
stable-channel tutorial is:</p>

\[
\beta=\frac{k_s}{h}.
\]

\[
\boxed{
f=
0.115\beta^{1/3}
(1+0.75\beta)^5
(1+0.375\beta)^{-16/3}
}
\]

<p>Combine this with the momentum equation:</p>

\[
U=\sqrt{\frac{8ghS}{f}}.
\]

<p>And continuity:</p>

\[
q=Uh.
\]

<p>For specified discharge, slope and roughness,
the unknown normal depth can be obtained
by numerical iteration.</p>

<div class="exam-tip">
<p>Keulegan and Cheng provide alternative
resistance closures. Select one resistance
law when solving the hydraulic equations.
Do not impose both as independent exact
equations simultaneously.</p>
</div>

<h2>6.19 Manning equation</h2>

<p>Another widely used engineering resistance
equation is:</p>

\[
\boxed{
U=\frac1nR_h^{2/3}S^{1/2}
}
\]

<p>where n is Manning's roughness coefficient.</p>

<p>In SI units:</p>

\[
[n]=\mathrm{s/m^{1/3}}.
\]

<p>Multiplying by flow area:</p>

\[
\boxed{
Q=\frac AnR_h^{2/3}S^{1/2}
}
\]

<p>For a wide rectangular channel:</p>

\[
Q\approx\frac bn h^{5/3}S^{1/2}.
\]

<p>Solving for normal depth:</p>

\[
\boxed{
h_n=
\left(
\frac{nQ}{b\sqrt S}
\right)^{3/5}
}
\]

<p>This explicit depth expression relies on
the wide-channel approximation.</p>

<h2>6.20 Chezy equation</h2>

<p>The Chezy resistance equation is:</p>

\[
\boxed{U=C\sqrt{R_hS}}
\]

<p>Combining with:</p>

\[
u_*=\sqrt{gR_hS},
\]

<p>gives:</p>

\[
\frac U{u_*}=\frac C{\sqrt g}.
\]

<p>Comparing with the Darcy friction factor:</p>

\[
\boxed{C=\sqrt{\frac{8g}{f}}}
\]

<p>Comparing with Manning's equation:</p>

\[
\boxed{C=\frac{R_h^{1/6}}n}
\]

<h2>6.21 Froude number and flow regime</h2>

<p>The Froude number compares mean flow
velocity with the shallow-water gravity-wave
speed.</p>

\[
\boxed{
Fr=\frac U{\sqrt{gD_h}}
}
\]

<p>For rectangular channels:</p>

\[
Fr=\frac U{\sqrt{gh}}.
\]

<table>
<tr><th>Regime</th><th>Interpretation</th></tr>
<tr><td>\(Fr&lt;1\)</td><td>Subcritical flow.</td></tr>
<tr><td>\(Fr=1\)</td><td>Critical flow.</td></tr>
<tr><td>\(Fr&gt;1\)</td><td>Supercritical flow.</td></tr>
</table>

<p>For a rectangular channel:</p>

\[
U=\frac qh.
\]

<p>At critical flow:</p>

\[
\frac{q}{h_c\sqrt{gh_c}}=1.
\]

<p>Squaring and rearranging:</p>

\[
\boxed{
h_c=\left(\frac{q^2}{g}\right)^{1/3}
}
\]

<h2>6.22 Specific energy</h2>

<p>For a rectangular channel with approximately
uniform velocity:</p>

\[
E=h+\frac{U^2}{2g}.
\]

<p>Substituting continuity:</p>

\[
\boxed{
E=h+\frac{q^2}{2gh^2}
}
\]

<p>Differentiate at fixed unit discharge:</p>

\[
\frac{dE}{dh}
=
1-\frac{q^2}{gh^3}.
\]

<p>At minimum specific energy:</p>

\[
\frac{dE}{dh}=0.
\]

\[
h_c^3=\frac{q^2}{g}.
\]

<p>Therefore the minimum specific energy
occurs at critical flow.</p>

\[
\boxed{E_c=\frac32h_c}
\]

<h2>6.23 Grain resistance and form resistance</h2>

<p>The total resistance of a natural river
may contain contributions from:</p>

<ul>
<li>Individual sediment grains.</li>
<li>Ripples and dunes.</li>
<li>Large-scale bed geometry.</li>
<li>Vegetation and obstacles.</li>
<li>Channel banks.</li>
</ul>

<p>A simplified stress partition is:</p>

\[
\tau_{\mathrm{total}}
=
\tau_{\mathrm{grain}}
+
\tau_{\mathrm{form}}.
\]

<p>Many sediment transport correlations are
intended to use grain-related skin friction.</p>

<p>Applying total boundary stress directly
can overestimate sediment transport when
form resistance is substantial.</p>

<h2>6.24 Interactive river hydraulics calculator</h2>

<div class="worked-example">

<label>Channel width (m)</label>
<input id="rhB" type="number" value="57">

<label>Flow depth (m)</label>
<input id="rhH" type="number" value="3" step="0.1">

<label>Channel slope</label>
<input id="rhS" type="number" value="0.0001" step="0.00001">

<label>Manning coefficient</label>
<input id="rhN" type="number" value="0.025" step="0.001">

<label>Median grain diameter (mm)</label>
<input id="rhD" type="number" value="8">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const b=get('rhB');
const h=get('rhH');
const S=get('rhS');
const n=get('rhN');
const d=get('rhD')/1000;
const out=document.getElementById('rhResult');

if(!(b&gt;0 &amp;&amp; h&gt;0 &amp;&amp; S&gt;0
&amp;&amp; n&gt;0 &amp;&amp; d&gt;0)){
out.textContent='Enter positive physical parameters.';
return;
}

const A=b*h;
const P=b+2*h;
const R=A/P;
const g=9.81;
const rho=1000;
const nu=1e-6;
const ks=2.5*d;
const tau=rho*g*R*S;
const us=Math.sqrt(g*R*S);
const Rek=us*ks/nu;
const U=R**(2/3)*Math.sqrt(S)/n;
const Q=U*A;
const Fr=U/Math.sqrt(g*h);
const f=8*us*us/(U*U);

out.textContent=[
'Cross-sectional area: '+A.toFixed(4)+' m²',
'Wetted perimeter: '+P.toFixed(4)+' m',
'Hydraulic radius: '+R.toFixed(4)+' m',
'Mean boundary shear stress: '+tau.toFixed(5)+' Pa',
'Shear velocity: '+us.toFixed(6)+' m/s',
'Mean velocity: '+U.toFixed(5)+' m/s',
'Discharge: '+Q.toFixed(4)+' m³/s',
'Froude number: '+Fr.toFixed(5),
'Darcy friction factor: '+f.toFixed(5),
'Roughness Reynolds number: '+Rek.toFixed(3)
].join('\n');
">Calculate river hydraulics</button>

<pre id="rhResult">Results appear here.</pre>

<p>The calculator uses Manning resistance
and the exact rectangular hydraulic radius.</p>

</div>

<h2>6.25 Python: normal-depth solver</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq


def normal_depth_manning(Q, b, S, n):

    if min(Q, b, S, n) &lt;= 0:
        raise ValueError("Positive parameters required")

    def discharge(h):

        A = b*h
        P = b+2*h
        Rh = A/P

        return A*Rh**(2/3)*np.sqrt(S)/n

    upper = 1.0

    import math

    for _ in range(100):
        value = discharge(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= Q:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

    return brentq(
        lambda h: discharge(h)-Q,
        1e-10,
        upper
    )


Q = 223.0
b = 57.0
S = 1e-4
n = 0.025

h = normal_depth_manning(Q, b, S, n)

A = b*h
Rh = A/(b+2*h)

U = Q/A
us = np.sqrt(9.81*Rh*S)
tau = 1000*us**2

print("Normal depth:", h)
print("Mean velocity:", U)
print("Shear velocity:", us)
print("Boundary shear stress:", tau)
print("Froude number:", U/np.sqrt(9.81*h))
</code></pre>

<h2>6.26 Python: Keulegan and Cheng comparison</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq

g = 9.81
kappa = 0.41
B = 8.5

Q = 223.0
b = 57.0
S = 1e-4
d50 = 0.008

ks = 2.5*d50

q = Q/b


def keulegan_velocity(h):

    us = np.sqrt(g*h*S)

    return us*(
        np.log(h/ks)/kappa
        +B-1/kappa
    )


def cheng_friction(h):

    beta = ks/h

    return (
        0.115*beta**(1/3)
        *(1+0.75*beta)**5
        *(1+0.375*beta)**(-16/3)
    )


def cheng_velocity(h):

    f = cheng_friction(h)

    return np.sqrt(8*g*h*S/f)


for name, velocity in [
    ("Keulegan", keulegan_velocity),
    ("Cheng", cheng_velocity)
]:

    h = brentq(
        lambda h: h*velocity(h)-q,
        0.1,
        30
    )

    U = velocity(h)
    us = np.sqrt(g*h*S)

    print(name)
    print("Depth:", h)
    print("Velocity:", U)
    print("Shear velocity:", us)
    print("Shear stress:", 1000*us**2)

    assert np.isclose(
        U*h,
        q,
        rtol=1e-8
    )
</code></pre>

<p>Both resistance models here use the
wide-channel approximation and grain-based
equivalent roughness.</p>

<h2>6.27 Python: logarithmic velocity profile</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

h = 3.0
S = 1e-4
ks = 0.02

us = np.sqrt(9.81*h*S)

# Restrict the illustrative profile to
# elevations away from the roughness elements.

z = np.linspace(3*ks, 0.3*h, 300)

u = us*(
    np.log(z/ks)/0.41+8.5
)

plt.plot(u, z, linewidth=2)

plt.xlabel("Mean velocity (m/s)")
plt.ylabel("Elevation above bed (m)")
plt.title("Near-bed logarithmic velocity profile")
plt.grid(alpha=0.3)
plt.show()

z = np.linspace(0, h, 300)

tau = 1000*9.81*S*(h-z)

plt.plot(tau, z, linewidth=2)

plt.xlabel("Total shear stress (Pa)")
plt.ylabel("Elevation above bed (m)")
plt.title("Vertical shear stress distribution")
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>6.28 Examination practice</h2>

<details>
<summary>Question 1: Derive the uniform-flow
boundary shear stress.</summary>

\[
\rho_wgALS=\tau_0P_wL.
\]

\[
\boxed{\tau_0=\rho_wgR_hS}
\]

</details>

<details>
<summary>Question 2: Calculate shear velocity
for a wide channel with h = 2 m and S = 0.001.</summary>

\[
u_*=\sqrt{9.81(2)(0.001)}.
\]

\[
\boxed{u_*=0.1401\ \mathrm{m/s}}
\]

</details>

<details>
<summary>Question 3: Why is shear velocity
different from mean flow velocity?</summary>

<p>Shear velocity is defined from boundary
stress. Mean velocity represents the
cross-sectional average of the actual
fluid velocity field.</p>

</details>

<details>
<summary>Question 4: What happens to bed shear
stress if flow depth doubles at fixed slope
in a wide uniform channel?</summary>

\[
\tau_0=\rho_wghS.
\]

<p>Bed shear stress doubles, while shear
velocity increases by a factor of square
root of two.</p>

</details>

<div class="chapter-summary">

\[
Q=UA,\qquad q=Uh
\]

\[
R_h=\frac A{P_w}
\]

\[
\tau_0=\rho_wgR_hS
\]

\[
u_*=\sqrt{gR_hS}
\]

\[
Re_k=\frac{u_*k_s}{\nu}
\]

\[
\frac{\overline u}{u_*}
=\frac1\kappa\ln(z/k_s)+B
\]

\[
\frac U{u_*}
\approx\frac1\kappa\ln(h/k_s)+B-\frac1\kappa
\]

\[
U=\frac1nR_h^{2/3}\sqrt S
\]

\[
Fr=\frac U{\sqrt{gD_h}}
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Shields parameter",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand inception of sediment movement.</li>
<li>Identify the forces acting on bed particles.</li>
<li>Derive the dimensionless Shields parameter.</li>
<li>Distinguish actual and critical Shields parameters.</li>
<li>Interpret the Shields diagram.</li>
<li>Calculate critical shear stress and shear velocity.</li>
<li>Assess sediment stability in rivers.</li>
<li>Solve the course stable-channel design problem.</li>
</ul>
</div>

<h2>7.1 Inception of sediment movement</h2>

<p>Sediment particles resting on a river bed
experience hydrodynamic forces from the
surrounding flow.</p>

<p>At sufficiently low flow intensity,
particles remain approximately stationary.</p>

<p>As flow intensity increases, drag,
lift and turbulent fluctuations can
overcome resisting forces.</p>

<p>The transition to sediment movement is
called inception of movement or incipient motion.</p>

<h2>7.2 Forces acting on a bed particle</h2>

<table>
<tr><th>Force</th><th>Role</th></tr>
<tr><td>Submerged weight</td>
<td>Resists lifting and contributes to grain stability.</td></tr>
<tr><td>Hydrodynamic drag</td>
<td>Promotes downstream movement.</td></tr>
<tr><td>Hydrodynamic lift</td>
<td>Reduces effective contact loading and may lift particles.</td></tr>
<tr><td>Contact resistance</td>
<td>Resists sliding or rolling through grain contacts.</td></tr>
</table>

<p>Particle exposure, packing and the geometry
of neighbouring grains affect the balance.</p>

<h2>7.3 Simplified sliding criterion</h2>

<p>Consider an idealised particle resting
on a horizontal bed.</p>

<p>The submerged weight is:</p>

\[
W'=(\rho_p-\rho_w)V_pg.
\]

<p>If upward lift is FL, the normal
contact force is approximately:</p>

\[
N=W'-F_L.
\]

<p>The maximum static friction force is:</p>

\[
F_R=\mu_sN.
\]

<p>Sliding becomes possible when:</p>

\[
F_D\ge\mu_s(W'-F_L).
\]

<p>Rearranging:</p>

\[
\boxed{
F_D+\mu_sF_L\ge\mu_sW'
}
\]

<p>This simplified model illustrates how
drag and lift can promote entrainment.</p>

<p>Actual sediment grains may roll around
contact points rather than slide directly.</p>

<h2>7.4 Rolling criterion</h2>

<p>Consider a particle pivoting about a
downstream contact point.</p>

<p>Define moment arms:</p>

\[
l_D=\text{drag moment arm},
\]

\[
l_L=\text{lift moment arm},
\]

\[
l_W=\text{submerged weight moment arm}.
\]

<p>Rolling becomes possible when the
destabilising moment exceeds the
resisting moment:</p>

\[
\boxed{
F_Dl_D+F_Ll_L\ge W'l_W
}
\]

<p>This explains why particle arrangement
and exposure influence the threshold
for sediment motion.</p>

<h2>7.5 Derivation of the Shields parameter</h2>

<p>Estimate the hydrodynamic force associated
with bed shear stress:</p>

\[
F_{\mathrm{hyd}}\sim\tau_0d^2.
\]

<p>The submerged particle weight scales as:</p>

\[
W'\sim(\rho_p-\rho_w)gd^3.
\]

<p>Form the ratio:</p>

\[
\frac{F_{\mathrm{hyd}}}{W'}
\sim
\frac{\tau_0d^2}
{(\rho_p-\rho_w)gd^3}.
\]

<p>Cancel the common diameter terms:</p>

\[
\boxed{
\theta=
\frac{\tau_0}
{(\rho_p-\rho_w)gd}
}
\]

<p>This dimensionless stress is called
the Shields parameter.</p>

<p>Using:</p>

\[
s=\frac{\rho_p}{\rho_w},
\]

<p>we obtain the course notation:</p>

\[
\boxed{
\theta=
\frac{\tau_0}
{\rho_w(s-1)gd_{50}}
}
\]

<h2>7.6 Shields parameter using shear velocity</h2>

<p>Since:</p>

\[
\tau_0=\rho_wu_*^2,
\]

<p>substitute into the Shields definition:</p>

\[
\theta=
\frac{\rho_wu_*^2}
{\rho_w(s-1)gd_{50}}.
\]

<p>Cancel water density:</p>

\[
\boxed{
\theta=
\frac{u_*^2}{(s-1)gd_{50}}
}
\]

<p>For uniform wide-channel flow:</p>

\[
u_*^2=ghS.
\]

<p>Therefore:</p>

\[
\boxed{
\theta=
\frac{hS}{(s-1)d_{50}}
}
\]

<p>This last expression is particularly
convenient for river sediment calculations.</p>

<h2>7.7 Dimensional verification</h2>

<p>Bed shear stress has units:</p>

\[
[\tau_0]=ML^{-1}T^{-2}.
\]

<p>The denominator has units:</p>

\[
[(\rho_p-\rho_w)gd]
=
(ML^{-3})(LT^{-2})(L).
\]

\[
=ML^{-1}T^{-2}.
\]

<p>Consequently:</p>

\[
[\theta]=1.
\]

<p>The Shields parameter is dimensionless.</p>

<h2>7.8 Critical Shields parameter</h2>

<p>The critical Shields parameter is the
empirical threshold associated with
the initiation of sediment transport.</p>

\[
\theta_{\mathrm{crit}}.
\]

<table>
<tr><th>Condition</th><th>Interpretation</th></tr>
<tr><td>\(\theta&lt;\theta_{\mathrm{crit}}\)</td>
<td>Bed approximately stable under the selected criterion.</td></tr>
<tr><td>\(\theta\approx\theta_{\mathrm{crit}}\)</td>
<td>Near the threshold of sediment movement.</td></tr>
<tr><td>\(\theta&gt;\theta_{\mathrm{crit}}\)</td>
<td>Sediment transport is expected.</td></tr>
</table>

<p>The actual Shields parameter describes
the current hydraulic condition.</p>

<p>The critical Shields parameter describes
the estimated threshold for movement.</p>

<p>They must not be treated as identical.</p>

<h2>7.9 Shear Reynolds number</h2>

<p>The grain shear Reynolds number is:</p>

\[
\boxed{
Re_*=\frac{u_*d_{50}}{\nu}
}
\]

<p>It characterises the grain size relative
to the viscous length scale.</p>

<p>Define the viscous length:</p>

\[
\ell_\nu=\frac{\nu}{u_*}.
\]

<p>Then:</p>

\[
Re_*=\frac{d_{50}}{\ell_\nu}.
\]

<p>This differs from the settling particle
Reynolds number:</p>

\[
Re_p=\frac{w_sd}{\nu}.
\]

<p>It also differs from the roughness
Reynolds number:</p>

\[
Re_k=\frac{u_*k_s}{\nu}.
\]

<p>When ks = 2.5d50:</p>

\[
Re_k=2.5Re_*.
\]

<h2>7.10 The Shields diagram</h2>

<p>The traditional Shields diagram relates
critical dimensionless shear stress to
the grain shear Reynolds number.</p>

<p>It is obtained from experimental evidence
rather than an exact universal theoretical
force balance.</p>

<svg viewBox="0 0 700 380" width="100%">

<g stroke="currentColor" opacity=".12">
<path d="M80 40H660 M80 140H660 M80 240H660 M80 320H660"/>
<path d="M80 40V320 M196 40V320 M312 40V320
M428 40V320 M544 40V320 M660 40V320"/>
</g>

<path d="M80 40V320H660"
stroke="currentColor" stroke-width="2" fill="none"/>

<path d="M80 65
C130 115 180 190 235 245
C270 275 310 280 350 268
C420 240 490 225 660 225
L660 40H80Z"
fill="#dc2626" fill-opacity=".08"/>

<path d="M80 65
C130 115 180 190 235 245
C270 275 310 280 350 268
C420 240 490 225 660 225
L660 320H80Z"
fill="#0d9488" fill-opacity=".08"/>

<path d="M80 65
C130 115 180 190 235 245
C270 275 310 280 350 268
C420 240 490 225 660 225"
stroke="#2563eb" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="35" y="45">1</text>
<text x="35" y="145">0.2</text>
<text x="35" y="245">0.04</text>
<text x="35" y="325">0.01</text>

<text x="65" y="340">0.1</text>
<text x="190" y="340">1</text>
<text x="300" y="340">10</text>
<text x="415" y="340">100</text>
<text x="525" y="340">1000</text>
<text x="635" y="340">10000</text>

<text x="360" y="365" text-anchor="middle">
Grain shear Reynolds number
</text>

<text x="10" y="22">θcrit</text>
<text x="385" y="115" fill="#dc2626">
Sediment movement
</text>
<text x="390" y="305" fill="#0d9488">
Approximately stable
</text>
<text x="360" y="20" text-anchor="middle">
Schematic Shields diagram
</text>
</g>

</svg>

<p>The curve is schematic and is intended
to explain the physical trend.</p>

<p>Use the supplied course Shields diagram
or an appropriate calibrated correlation
for numerical threshold calculations.</p>

<h2>7.11 Physical interpretation of the diagram</h2>

<h3>Low grain shear Reynolds number</h3>

<p>Viscous effects are important near
the sediment grains.</p>

<p>The critical dimensionless shear stress
can be relatively large.</p>

<h3>Transitional region</h3>

<p>Both viscosity and inertia influence
the forces around sediment grains.</p>

<p>The critical Shields curve reaches
a relatively low region.</p>

<h3>High grain shear Reynolds number</h3>

<p>Grain-scale inertial effects dominate
and the threshold becomes less sensitive
to viscosity.</p>

<p>A critical Shields parameter of order
0.04 to 0.06 is commonly encountered
for coarse noncohesive sediment, although
the precise value depends on the chosen
diagram and experimental conditions.</p>

<h2>7.12 Dimensionless grain size representation</h2>

<p>An alternative representation uses:</p>

\[
D_*=d_{50}
\left[
\frac{(s-1)g}{\nu^2}
\right]^{1/3}.
\]

<p>Unlike Re-star, D-star does not require
prior knowledge of shear velocity.</p>

<p>The two dimensionless quantities are
related through the Shields parameter.</p>

<p>Start with:</p>

\[
Re_*^2=\frac{u_*^2d_{50}^2}{\nu^2}.
\]

<p>Substitute:</p>

\[
u_*^2=\theta(s-1)gd_{50}.
\]

\[
Re_*^2=
\theta\frac{(s-1)gd_{50}^3}{\nu^2}.
\]

<p>Recognising D-star cubed:</p>

\[
\boxed{Re_*^2=\theta D_*^3}
\]

<h2>7.13 Soulsby-Whitehouse threshold correlation</h2>

<p>For noncohesive sediment, an explicit
engineering approximation to the critical
Shields parameter is:</p>

\[
\boxed{
\theta_{\mathrm{crit}}
=
\frac{0.30}{1+1.2D_*}
+
0.055
\left[
1-\exp(-0.020D_*)
\right]
}
\]

<p>This provides a convenient numerical
alternative to reading a graphical
Shields curve.</p>

<p>It is supplementary to the course diagram
and may produce slightly different
threshold estimates.</p>

<h2>7.14 Critical shear stress</h2>

<p>At the threshold of movement:</p>

\[
\theta_{\mathrm{crit}}
=
\frac{\tau_{\mathrm{crit}}}
{(\rho_p-\rho_w)gd_{50}}.
\]

<p>Rearranging:</p>

\[
\boxed{
\tau_{\mathrm{crit}}
=
\theta_{\mathrm{crit}}
(\rho_p-\rho_w)gd_{50}
}
\]

<p>The corresponding critical shear velocity is:</p>

\[
\boxed{
u_{*,\mathrm{crit}}
=
\sqrt{
\theta_{\mathrm{crit}}
(s-1)gd_{50}
}
}
\]

<h2>7.15 Mobility ratio</h2>

<p>A useful indicator of sediment mobility is:</p>

\[
\boxed{
M=\frac{\theta}{\theta_{\mathrm{crit}}}
}
\]

<p>Equivalently:</p>

\[
M=\frac{\tau_0}{\tau_{\mathrm{crit}}}.
\]

<p>When M exceeds one, the selected
threshold model predicts sediment mobility.</p>

<p>The mobility ratio is not itself a
sediment transport rate.</p>

<h2>7.16 Course example: 1 mm sand</h2>

<div class="worked-example">

<p>Consider quartz sand:</p>

\[
d_{50}=0.001\ \mathrm m,
\]

\[
s=2.65,
\qquad
\nu=10^{-6}\ \mathrm{m^2/s}.
\]

<p>Assess the particle mobility for shear
velocities from 0.01 to 0.05 m/s.</p>

<p>First calculate the common denominator:</p>

\[
(s-1)gd_{50}
=
1.65(9.81)(0.001).
\]

\[
=0.0161865\ \mathrm{m^2/s^2}.
\]

<p>Then:</p>

\[
\theta=\frac{u_*^2}{0.0161865}.
\]

<table>
<tr><th>u* (m/s)</th><th>Re*</th><th>Shields parameter</th></tr>
<tr><td>0.01</td><td>10</td><td>0.00618</td></tr>
<tr><td>0.02</td><td>20</td><td>0.02471</td></tr>
<tr><td>0.03</td><td>30</td><td>0.05560</td></tr>
<tr><td>0.04</td><td>40</td><td>0.09885</td></tr>
<tr><td>0.05</td><td>50</td><td>0.15445</td></tr>
</table>

<p>The dimensionless grain diameter is:</p>

\[
D_*\approx25.3.
\]

<p>The Soulsby-Whitehouse approximation gives:</p>

\[
\theta_{\mathrm{crit}}\approx0.0314.
\]

<p>Under this particular threshold correlation,
the first two conditions are below the
threshold and the final three exceed it.</p>

<p>The estimated critical shear velocity is:</p>

\[
u_{*,\mathrm{crit}}
=
\sqrt{0.0314(0.0161865)}.
\]

\[
\boxed{
u_{*,\mathrm{crit}}\approx0.0225\ \mathrm{m/s}
}
\]

<p>For an examination requiring the original
Shields diagram, read the threshold from
that diagram instead.</p>

</div>

<h2>7.17 Course example: design of a stable channel</h2>

<div class="worked-example">

<h3>Problem definition</h3>

<p>An engineering firm proposes using gravel
with median diameter 8 mm to stabilise
a river channel.</p>

\[
d_{50}=0.008\ \mathrm m.
\]

\[
Q=223000\ \mathrm{L/s}
=223\ \mathrm{m^3/s}.
\]

\[
b=57\ \mathrm m,
\qquad S=10^{-4}.
\]

<p>Assume quartz-density gravel and freshwater:</p>

\[
s=2.65,
\qquad \nu=10^{-6}\ \mathrm{m^2/s}.
\]

<h3>Step 1: Unit-width discharge</h3>

\[
q=\frac{223}{57}.
\]

\[
\boxed{q=3.9123\ \mathrm{m^2/s}}
\]

<h3>Step 2: Equivalent roughness</h3>

\[
k_s=2.5d_{50}.
\]

\[
\boxed{k_s=0.02\ \mathrm m}
\]

<h3>Step 3: Hydraulic equations</h3>

<p>Use the wide-channel momentum equation:</p>

\[
u_*=\sqrt{ghS}.
\]

<p>Continuity gives:</p>

\[
U=\frac qh.
\]

<p>Keulegan's resistance approximation gives:</p>

\[
U=
\sqrt{ghS}
\left[
\frac1\kappa\ln(h/k_s)
+B-\frac1\kappa
\right].
\]

<p>Combining continuity and resistance:</p>

\[
\boxed{
q=
h\sqrt{ghS}
\left[
\frac1\kappa\ln(h/k_s)
+B-\frac1\kappa
\right]
}
\]

<p>The unknown flow depth occurs in both
the square root and logarithmic term.</p>

<h3>Step 4: Numerical solution</h3>

<p>Define the discharge residual:</p>

\[
F(h)=
h\sqrt{ghS}
\left[
\frac1\kappa\ln(h/k_s)
+B-\frac1\kappa
\right]-q.
\]

<p>Use bisection or another root-finding method
to solve F(h) = 0.</p>

<p>The Keulegan solution gives approximately:</p>

\[
h\approx3.56\ \mathrm m.
\]

\[
U\approx1.10\ \mathrm{m/s}.
\]

\[
u_*\approx0.0591\ \mathrm{m/s}.
\]

<h3>Step 5: Bed shear stress</h3>

\[
\tau_0=\rho_wghS.
\]

\[
\boxed{\tau_0\approx3.49\ \mathrm{Pa}}
\]

<h3>Step 6: Actual Shields parameter</h3>

\[
\theta=
\frac{hS}{(s-1)d_{50}}.
\]

\[
\theta\approx
\frac{3.56(10^{-4})}
{1.65(0.008)}.
\]

\[
\boxed{\theta\approx0.0270}
\]

<h3>Step 7: Grain shear Reynolds number</h3>

\[
Re_*=
\frac{0.0591(0.008)}{10^{-6}}.
\]

\[
\boxed{Re_*\approx473}
\]

<h3>Step 8: Stability assessment</h3>

<p>The dimensionless grain diameter is
approximately 202.</p>

<p>The Soulsby-Whitehouse correlation gives:</p>

\[
\theta_{\mathrm{crit}}\approx0.0553.
\]

<p>Therefore:</p>

\[
M=\frac{0.0270}{0.0553}\approx0.49.
\]

\[
\boxed{\theta&lt;\theta_{\mathrm{crit}}}
\]

<p>The proposed gravel is predicted to be
stable under the assumed steady uniform
flow and selected threshold model.</p>

<p>Real channel design must also consider
flood flows, local scour, bedforms,
sediment grading, bank effects and
uncertainty in hydraulic resistance.</p>

</div>

<h2>7.18 Critical grain size</h2>

<p>For a prescribed bed shear stress and
an assumed constant critical Shields
parameter:</p>

\[
\theta_{\mathrm{crit}}
=
\frac{\tau_0}
{(\rho_p-\rho_w)gd_{\mathrm{crit}}}.
\]

<p>Solving for the critical diameter:</p>

\[
\boxed{
d_{\mathrm{crit}}
=
\frac{\tau_0}
{\theta_{\mathrm{crit}}(\rho_p-\rho_w)g}
}
\]

<p>For wide uniform flow:</p>

\[
\boxed{
d_{\mathrm{crit}}
=
\frac{hS}{\theta_{\mathrm{crit}}(s-1)}
}
\]

<p>However, the critical Shields parameter
generally depends on grain diameter.</p>

<p>In addition, changing the grain diameter
can change the channel roughness and
therefore the flow depth.</p>

<p>A fully coupled stable-channel design
requires iteration between the hydraulic
and sediment stability calculations.</p>

<h2>7.19 Critical channel slope</h2>

<p>For a specified flow depth and grain size:</p>

\[
\theta=\frac{hS}{(s-1)d_{50}}.
\]

<p>At the threshold of movement:</p>

\[
\boxed{
S_{\mathrm{crit}}
=
\frac{
\theta_{\mathrm{crit}}(s-1)d_{50}
}{h}
}
\]

<p>This expression assumes the flow depth
remains fixed when slope changes.</p>

<h2>7.20 Effect of a sloping sediment bed</h2>

<p>Gravity can promote sediment movement
along a downward-sloping bed.</p>

<p>For an idealised sliding model without lift,
the resisting force on a slope angle alpha is:</p>

\[
F_R=
W'(\mu_s\cos\alpha-\sin\alpha).
\]

<p>Using the angle of repose phi:</p>

\[
\mu_s=\tan\phi.
\]

<p>An approximate downslope threshold
correction is:</p>

\[
\boxed{
\theta_{\mathrm{crit},\alpha}
\approx
\theta_{\mathrm{crit},0}
\left(
\cos\alpha-\frac{\sin\alpha}{\tan\phi}
\right)
}
\]

<p>This simplified correction assumes
downslope transport and a particular
idealised resistance mechanism.</p>

<h2>7.21 Cohesive sediment</h2>

<p>The conventional Shields framework is
primarily intended for noncohesive grains.</p>

<p>For clay, cohesive mud and consolidated
sediment, additional resistance may arise
from interparticle bonding.</p>

<p>Critical erosion stress can depend on:</p>

<ul>
<li>Water content.</li>
<li>Consolidation history.</li>
<li>Clay mineralogy.</li>
<li>Organic material.</li>
<li>Salinity and biological activity.</li>
</ul>

<p>Consequently, a noncohesive grain-size
correlation cannot reliably represent
every cohesive sediment bed.</p>

<h2>7.22 Interactive Shields calculator</h2>

<div class="worked-example">

<label>Median grain diameter (mm)</label>
<input id="shD" type="number" value="1" step="0.1">

<label>Particle density (kg/m³)</label>
<input id="shRP" type="number" value="2650">

<label>Water density (kg/m³)</label>
<input id="shRW" type="number" value="1000">

<label>Shear velocity (m/s)</label>
<input id="shU" type="number" value="0.03" step="0.005">

<label>Kinematic viscosity (m²/s)</label>
<input id="shNu" type="number" value="0.000001" step="0.0000001">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const d=get('shD')/1000;
const rp=get('shRP');
const rw=get('shRW');
const us=get('shU');
const nu=get('shNu');
const out=document.getElementById('shResult');

if(!(d&gt;0 &amp;&amp; rp&gt;rw &amp;&amp; rw&gt;0
&amp;&amp; us&gt;=0 &amp;&amp; nu&gt;0)){
out.textContent='Invalid physical parameters.';
return;
}

const g=9.81;
const R=rp/rw-1;
const ds=d*Math.cbrt(R*g/(nu*nu));
const tc=0.30/(1+1.2*ds)
+0.055*(1-Math.exp(-0.020*ds));

const theta=us*us/(R*g*d);
const tau=rw*us*us;
const tauc=tc*rw*R*g*d;
const uc=Math.sqrt(tc*R*g*d);
const re=us*d/nu;
const mobility=theta/tc;

out.textContent=[
'Dimensionless grain size: '+ds.toFixed(5),
'Shear Reynolds number: '+re.toFixed(5),
'Bed shear stress: '+tau.toFixed(5)+' Pa',
'Actual Shields parameter: '+theta.toFixed(6),
'Critical Shields parameter: '+tc.toFixed(6),
'Critical shear stress: '+tauc.toFixed(5)+' Pa',
'Critical shear velocity: '+uc.toFixed(6)+' m/s',
'Mobility ratio: '+mobility.toFixed(5),
'Prediction: '+(theta&gt;tc?'Sediment movement':'Below threshold')
].join('\n');

const bar=document.getElementById('shBar');
bar.setAttribute('width',Math.min(580,290*mobility));
bar.setAttribute('fill',mobility&gt;1?'#dc2626':'#0d9488');
">Assess sediment stability</button>

<pre id="shResult">Results appear here.</pre>

<svg viewBox="0 0 700 130" width="100%">
<rect x="60" y="40" width="580" height="30"
rx="5" fill="currentColor" opacity=".1"/>

<rect id="shBar" x="60" y="40" width="0"
height="30" rx="5" fill="#0d9488"/>

<path d="M350 25V85"
stroke="currentColor" stroke-width="2"
stroke-dasharray="5 4"/>

<g fill="currentColor" font-size="13" text-anchor="middle">
<text x="60" y="100">0</text>
<text x="350" y="100">1</text>
<text x="640" y="100">2+</text>
<text x="350" y="15">Critical threshold</text>
<text x="350" y="125">Mobility ratio</text>
</g>
</svg>

<p>The threshold is calculated using the
Soulsby-Whitehouse correlation.</p>

</div>

<h2>7.23 Python: Shields parameter functions</h2>

<pre><code class="language-python">
import numpy as np


def dimensionless_diameter(
    d,
    rho_p=2650,
    rho_w=1000,
    nu=1e-6,
    g=9.81
):

    if min(d, rho_w, nu, g) &lt;= 0:
        raise ValueError("Invalid properties")

    if rho_p &lt;= rho_w:
        raise ValueError("Dense sediment required")

    R = rho_p/rho_w-1

    return d*(R*g/nu**2)**(1/3)


def critical_shields(Dstar):

    return (
        0.30/(1+1.2*Dstar)
        +0.055*(1-np.exp(-0.020*Dstar))
    )


def shields_parameter(
    us,
    d,
    rho_p=2650,
    rho_w=1000,
    g=9.81
):

    if us &lt; 0 or min(d, rho_w, g) &lt;= 0:
        raise ValueError("Invalid parameters")

    if rho_p &lt;= rho_w:
        raise ValueError("Dense sediment required")

    R = rho_p/rho_w-1

    return us**2/(R*g*d)


d = 0.001

Dstar = dimensionless_diameter(d)
theta_c = critical_shields(Dstar)

for us in np.linspace(0.01, 0.05, 5):

    theta = shields_parameter(us, d)

    print(
        "u*:", round(us, 3),
        "theta:", round(theta, 5),
        "critical:", round(theta_c, 5),
        "mobile:", theta &gt; theta_c
    )
</code></pre>

<h2>7.24 Python: critical Shields curve</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

Dstar = np.logspace(-1, 4, 1000)

theta_c = (
    0.30/(1+1.2*Dstar)
    +0.055*(1-np.exp(-0.020*Dstar))
)

Re_critical = np.sqrt(
    theta_c*Dstar**3
)

plt.loglog(
    Re_critical,
    theta_c,
    linewidth=2,
    label="Soulsby-Whitehouse threshold"
)

plt.fill_between(
    Re_critical,
    theta_c,
    1,
    alpha=0.12,
    label="Above threshold"
)

plt.fill_between(
    Re_critical,
    0.005,
    theta_c,
    alpha=0.12,
    label="Below threshold"
)

plt.xlabel("Critical grain shear Reynolds number")
plt.ylabel("Critical Shields parameter")
plt.ylim(0.005, 1)
plt.grid(True, which="both", alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>7.25 Python: stable-channel design</h2>

<pre><code class="language-python">
import numpy as np
from scipy.optimize import brentq

g = 9.81
nu = 1e-6
rho_w = 1000
rho_p = 2650

R = rho_p/rho_w-1

Q = 223
b = 57
S = 1e-4

q = Q/b


def evaluate_gravel(d):

    ks = 2.5*d

    def velocity(h):

        us = np.sqrt(g*h*S)

        return us*(
            np.log(h/ks)/0.41
            +8.5-1/0.41
        )

    h = brentq(
        lambda h: h*velocity(h)-q,
        max(0.01, ks),
        100
    )

    us = np.sqrt(g*h*S)

    theta = us**2/(R*g*d)

    Dstar = d*(R*g/nu**2)**(1/3)

    theta_c = (
        0.30/(1+1.2*Dstar)
        +0.055*(1-np.exp(-0.020*Dstar))
    )

    return {
        "depth": h,
        "velocity": q/h,
        "shear_velocity": us,
        "theta": theta,
        "theta_critical": theta_c,
        "mobility": theta/theta_c
    }


result = evaluate_gravel(0.008)

for key, value in result.items():
    print(key, value)


diameters = np.geomspace(
    0.001,
    0.05,
    200
)

import matplotlib.pyplot as plt

mobility = [
    evaluate_gravel(d)["mobility"]
    for d in diameters
]

plt.semilogx(
    diameters*1000,
    mobility
)

plt.axhline(
    1,
    linestyle="--",
    label="Movement threshold"
)

plt.xlabel("Grain diameter (mm)")
plt.ylabel("Mobility ratio")
plt.grid(True, which="both", alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The grain-size sweep includes hydraulic
feedback through the roughness-dependent
normal depth.</p>

<p>The fully rough resistance approximation
should be checked for each grain size.</p>

<h2>7.26 Examination practice</h2>

<details>
<summary>Question 1: Derive the Shields
parameter using force scaling.</summary>

\[
F_{\mathrm{hyd}}\sim\tau_0d^2
\]

\[
W'\sim(\rho_p-\rho_w)gd^3
\]

\[
\boxed{
\theta=
\frac{\tau_0}{(\rho_p-\rho_w)gd}
}
\]

</details>

<details>
<summary>Question 2: Determine the critical
shear stress for 2 mm quartz sediment
if the critical Shields parameter is 0.045.</summary>

\[
\tau_c=
0.045(2650-1000)(9.81)(0.002).
\]

\[
\boxed{\tau_c=1.457\ \mathrm{Pa}}
\]

</details>

<details>
<summary>Question 3: What is the difference
between actual and critical Shields parameters?</summary>

<p>The actual Shields parameter represents
the applied dimensionless bed stress.</p>

<p>The critical Shields parameter represents
the empirical threshold for appreciable
sediment movement.</p>

</details>

<details>
<summary>Question 4: Why is the Shields
threshold not an exact universal constant?</summary>

<p>Particle shape, packing, exposure,
turbulence, viscosity, bed slope and
the definition of incipient motion
influence the measured threshold.</p>

</details>

<div class="chapter-summary">

\[
\theta=
\frac{\tau_0}{\rho_w(s-1)gd_{50}}
\]

\[
\theta=\frac{u_*^2}{(s-1)gd_{50}}
\]

\[
\theta=\frac{hS}{(s-1)d_{50}}
\quad\text{(wide uniform channel)}
\]

\[
Re_*=\frac{u_*d_{50}}{\nu}
\]

\[
Re_*^2=\theta D_*^3
\]

\[
\tau_{\mathrm{crit}}
=
\theta_{\mathrm{crit}}(\rho_p-\rho_w)gd_{50}
\]

\[
M=\frac{\theta}{\theta_{\mathrm{crit}}}
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Bedload",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish bedload from suspended load.</li>
<li>Understand rolling, sliding and saltation.</li>
<li>Define volumetric sediment transport rate.</li>
<li>Derive dimensionless bedload transport rate.</li>
<li>Apply Meyer-Peter-Müller and Ribberink correlations.</li>
<li>Calculate total volumetric and mass transport.</li>
<li>Understand transport under oscillatory flow.</li>
<li>Assess sensitivity to hydraulic conditions.</li>
</ul>
</div>

<h2>8.1 Modes of sediment transport</h2>

<p>Once the hydrodynamic forces become
sufficient to mobilise sediment particles,
the particles may move in different ways.</p>

<h3>Rolling</h3>

<p>Particles rotate along the bed while
maintaining contact with neighbouring grains.</p>

<h3>Sliding</h3>

<p>Particles translate along the bed
without necessarily rotating significantly.</p>

<h3>Saltation</h3>

<p>Particles perform short jumps above
the bed before returning to it.</p>

<h3>Suspension</h3>

<p>Turbulent fluctuations maintain particles
within the water column for relatively
long periods.</p>

<svg viewBox="0 0 700 320" width="100%">

<rect x="15" y="20" width="670" height="260"
fill="#3b82f6" fill-opacity=".06"/>

<rect x="15" y="250" width="670" height="30"
fill="#a68b6a" fill-opacity=".4"/>

<g fill="#a68b6a" stroke="#806b50">
<circle cx="40" cy="255" r="15"/>
<circle cx="75" cy="255" r="15"/>
<circle cx="110" cy="255" r="15"/>
<circle cx="145" cy="255" r="15"/>
<circle cx="180" cy="255" r="15"/>
<circle cx="215" cy="255" r="15"/>
<circle cx="250" cy="255" r="15"/>
<circle cx="285" cy="255" r="15"/>
<circle cx="320" cy="255" r="15"/>
<circle cx="355" cy="255" r="15"/>
<circle cx="390" cy="255" r="15"/>
<circle cx="425" cy="255" r="15"/>
<circle cx="460" cy="255" r="15"/>
<circle cx="495" cy="255" r="15"/>
<circle cx="530" cy="255" r="15"/>
<circle cx="565" cy="255" r="15"/>
<circle cx="600" cy="255" r="15"/>
<circle cx="635" cy="255" r="15"/>
<circle cx="670" cy="255" r="15"/>
</g>

<circle cx="100" cy="225" r="12" fill="#64748b"/>

<path d="M87 210Q100 195 115 210L106 207"
stroke="#2563eb" stroke-width="2" fill="none"/>

<path d="M200 225H265L255 219M265 225L255 231"
stroke="#0d9488" stroke-width="2.5" fill="none"/>

<circle cx="205" cy="225" r="11" fill="#64748b"/>

<path d="M300 230Q350 130 400 230
Q450 140 500 230"
stroke="#dc2626" stroke-width="2.5"
stroke-dasharray="6 4" fill="none"/>

<circle cx="350" cy="180" r="9" fill="#dc2626"/>
<circle cx="450" cy="185" r="9" fill="#dc2626"/>

<path d="M480 125Q530 30 570 100
T665 65"
stroke="#7c3aed" stroke-width="2.5"
stroke-dasharray="6 4" fill="none"/>

<g fill="#7c3aed">
<circle cx="490" cy="110" r="5"/>
<circle cx="540" cy="60" r="5"/>
<circle cx="590" cy="100" r="5"/>
<circle cx="650" cy="72" r="5"/>
</g>

<g fill="currentColor" font-size="14">
<text x="70" y="175">Rolling</text>
<text x="190" y="195">Sliding</text>
<text x="365" y="125">Saltation</text>
<text x="530" y="35">Suspension</text>
<text x="350" y="310" text-anchor="middle">
Different sediment transport mechanisms
</text>
</g>
</svg>

<p>Bedload consists primarily of particles
moving close to the bed through rolling,
sliding and saltation.</p>

<h2>8.2 Bedload layer</h2>

<p>Consider an idealised moving sediment
layer immediately above the stationary bed.</p>

<p>Define:</p>

\[
\delta_b=\text{bedload layer thickness},
\]

\[
\alpha_b=\text{solid volume fraction},
\]

\[
u_b=\text{mean bedload particle velocity}.
\]

<p>The volumetric transport rate per unit
channel width is:</p>

\[
\boxed{
q_b=u_b\alpha_b\delta_b
}
\]

<p>This expression follows from volume
flux through a cross-sectional area.</p>

<p>More generally:</p>

\[
\boxed{
q_b=\int_{\mathrm{bedload\ layer}}
C_v(z)u_p(z)\,dz
}
\]

<p>The simplified product assumes suitable
layer-averaged concentration and velocity.</p>

<h2>8.3 Units of sediment transport rate</h2>

<p>Since:</p>

\[
[u_b]=\mathrm{m/s},
\]

\[
[\alpha_b]=1,
\]

\[
[\delta_b]=\mathrm m,
\]

<p>the units are:</p>

\[
\boxed{
[q_b]=\mathrm{m^2/s}
}
\]

<p>This is the solid sediment volume
transported per unit width per unit time.</p>

<p>It is not a fluid velocity.</p>

<h2>8.4 Total bedload discharge</h2>

<p>For a channel of width b with approximately
uniform unit-width transport:</p>

\[
\boxed{Q_b=bq_b}
\]

<p>Units:</p>

\[
[Q_b]=\mathrm{m^3/s}.
\]

<p>The dry sediment mass transport rate is:</p>

\[
\boxed{
\dot M_b=\rho_pQ_b
}
\]

<p>For nonuniform transport across the width:</p>

\[
\boxed{
Q_b=\int_0^bq_b(y)\,dy
}
\]

<h2>8.5 Solid volume and bulk sediment volume</h2>

<p>Bedload correlations generally describe
the volume of sediment solids.</p>

<p>A deposited sediment bed also contains
void space between particles.</p>

<p>Define bed porosity:</p>

\[
p=\frac{V_{\mathrm{void}}}{V_{\mathrm{bulk}}}.
\]

<p>The solid volume is:</p>

\[
V_s=(1-p)V_{\mathrm{bulk}}.
\]

<p>Therefore:</p>

\[
\boxed{
V_{\mathrm{bulk}}=\frac{V_s}{1-p}
}
\]

<p>Porosity becomes important when converting
sediment transport into bed-level change.</p>

<h2>8.6 Characteristic sediment velocity scale</h2>

<p>For dense noncohesive sediment,
define the gravity-related velocity scale:</p>

\[
\boxed{
U_g=\sqrt{(s-1)gd_{50}}
}
\]

<p>This scale is based on submerged gravity
and particle diameter.</p>

<p>Multiplying by particle diameter gives
a characteristic transport rate:</p>

\[
q_{\mathrm{scale}}=
d_{50}\sqrt{(s-1)gd_{50}}.
\]

<p>Equivalently:</p>

\[
q_{\mathrm{scale}}=
\sqrt{(s-1)gd_{50}^3}.
\]

<h2>8.7 Dimensionless bedload transport rate</h2>

<p>Define the dimensionless bedload transport
parameter:</p>

\[
\boxed{
\phi_b=
\frac{q_b}
{d_{50}\sqrt{(s-1)gd_{50}}}
}
\]

<p>Equivalently:</p>

\[
\boxed{
\phi_b=
\frac{q_b}{\sqrt{(s-1)gd_{50}^3}}
}
\]

<p>Rearranging:</p>

\[
\boxed{
q_b=
\phi_b\sqrt{(s-1)gd_{50}^3}
}
\]

<p>The denominator has units of square metres
per second, so phi-b is dimensionless.</p>

<h2>8.8 Excess Shields parameter</h2>

<p>The actual Shields parameter is:</p>

\[
\theta=
\frac{\tau_0}
{\rho_w(s-1)gd_{50}}.
\]

<p>The critical Shields parameter is:</p>

\[
\theta_{\mathrm{crit}}=
\frac{\tau_{\mathrm{crit}}}
{\rho_w(s-1)gd_{50}}.
\]

<p>Subtracting:</p>

\[
\boxed{
\theta-\theta_{\mathrm{crit}}
=
\frac{\tau_0-\tau_{\mathrm{crit}}}
{\rho_w(s-1)gd_{50}}
}
\]

<p>This is the excess dimensionless stress
available to mobilise sediment.</p>

<p>Define its nonnegative part:</p>

\[
\boxed{
\theta_e=
\max(\theta-\theta_{\mathrm{crit}},0)
}
\]

<p>This avoids nonphysical negative transport
predictions in simple threshold models.</p>

<h2>8.9 General empirical bedload correlation</h2>

<p>Many engineering bedload formulas
have the structure:</p>

\[
\boxed{
\phi_b=A_b\theta_e^{m_b}
}
\]

<p>Here Ab and mb are empirically determined
coefficients.</p>

<p>These are not universal constants
derived exactly from first principles.</p>

<p>Different experimental datasets and
transport conditions produce different
calibrated relationships.</p>

<h2>8.10 Meyer-Peter-Müller equation</h2>

<p>The classical Meyer-Peter-Müller
bedload relationship is:</p>

\[
\boxed{
\phi_b=
8(\theta-\theta_{\mathrm{crit}})^{3/2}
}
\]

<p>For numerical implementation:</p>

\[
\boxed{
\phi_b=8\theta_e^{3/2}
}
\]

<p>The dimensional transport rate is:</p>

\[
\boxed{
q_b=
8\sqrt{(s-1)gd_{50}^3}
\theta_e^{3/2}
}
\]

<p>The classical formula is often associated
with a critical Shields parameter near
0.047, but the threshold and stress
definition must follow the selected
formulation or examination instructions.</p>

<h2>8.11 Dimensional stress form of MPM</h2>

<p>Substitute:</p>

\[
\theta_e=
\frac{\tau_0-\tau_{\mathrm{crit}}}
{\rho_w(s-1)gd_{50}}
\]

<p>for conditions above the threshold.</p>

\[
q_b=
8\sqrt{(s-1)gd_{50}^3}
\left[
\frac{\tau_0-\tau_{\mathrm{crit}}}
{\rho_w(s-1)gd_{50}}
\right]^{3/2}.
\]

<p>Collect the diameter terms:</p>

\[
d_{50}^{3/2}/d_{50}^{3/2}=1.
\]

<p>Collect the submerged gravity terms:</p>

\[
[(s-1)g]^{1/2-3/2}
=
\frac1{(s-1)g}.
\]

<p>Therefore:</p>

\[
\boxed{
q_b=
\frac{
8(\tau_0-\tau_{\mathrm{crit}})^{3/2}
}{
\rho_w^{3/2}(s-1)g
}
}
\]

<p>Particle diameter still affects the
critical shear stress and may influence
the applied grain-related shear stress.</p>

<h2>8.12 Ribberink equation</h2>

<p>The Ribberink bedload formulation included
in the course material is:</p>

\[
\boxed{
\phi_b=
10.4(\theta-\theta_{\mathrm{crit}})^{1.67}
}
\]

<p>for conditions above the threshold.</p>

<p>Using nonnegative excess stress:</p>

\[
\boxed{
\phi_b=10.4\theta_e^{1.67}
}
\]

<p>The dimensional transport rate is:</p>

\[
\boxed{
q_b=
10.4\sqrt{(s-1)gd_{50}^3}
\theta_e^{1.67}
}
\]

<p>This formulation is also relevant to
coastal sediment transport under
unsteady and oscillatory flows.</p>

<h2>8.13 Comparison of empirical correlations</h2>

<table>
<tr><th>Model</th><th>Dimensionless transport rate</th></tr>
<tr><td>Meyer-Peter-Müller</td><td>\(8\theta_e^{1.5}\)</td></tr>
<tr><td>Ribberink</td><td>\(10.4\theta_e^{1.67}\)</td></tr>
</table>

<p>Their ratio, for the same positive
excess Shields parameter, is:</p>

\[
\frac{\phi_{\mathrm{Rib}}}
{\phi_{\mathrm{MPM}}}
=
\frac{10.4}{8}
\theta_e^{1.67-1.5}.
\]

\[
\boxed{
\frac{\phi_{\mathrm{Rib}}}
{\phi_{\mathrm{MPM}}}
=
1.3\theta_e^{0.17}
}
\]

<p>Neither model necessarily predicts
a larger transport rate under every
flow condition.</p>

<h2>8.14 Course example: bedload transport</h2>

<div class="worked-example">

<h3>Given conditions</h3>

\[
S=10^{-4},
\]

\[
d_{50}=0.65\ \mathrm{mm}
=6.5\times10^{-4}\ \mathrm m,
\]

\[
h=3\ \mathrm m.
\]

<p>Assume quartz sediment and freshwater:</p>

\[
s=2.65,
\quad \rho_w=1000\ \mathrm{kg/m^3},
\quad \nu=10^{-6}\ \mathrm{m^2/s}.
\]

<h3>Step 1: Bed shear stress</h3>

<p>For a wide uniform channel:</p>

\[
\tau_0=\rho_wghS.
\]

\[
=1000(9.81)(3)(10^{-4}).
\]

\[
\boxed{\tau_0=2.943\ \mathrm{Pa}}
\]

<h3>Step 2: Shear velocity</h3>

\[
u_*=\sqrt{ghS}.
\]

\[
\boxed{u_*=0.05425\ \mathrm{m/s}}
\]

<h3>Step 3: Shields parameter</h3>

\[
\theta=
\frac{2.943}
{1000(1.65)(9.81)(0.00065)}.
\]

\[
\boxed{\theta\approx0.2797}
\]

<h3>Step 4: Grain shear Reynolds number</h3>

\[
Re_*=
\frac{0.05425(0.00065)}
{10^{-6}}.
\]

\[
\boxed{Re_*\approx35.26}
\]

<h3>Step 5: Critical Shields parameter</h3>

<p>The course example reads approximately
0.035 from the Shields diagram.</p>

\[
\theta_{\mathrm{crit}}\approx0.035.
\]

<p>Therefore:</p>

\[
\theta_e=0.2797-0.035.
\]

\[
\theta_e\approx0.2447.
\]

<p>The applied stress substantially exceeds
the threshold of movement.</p>

<h3>Step 6: Ribberink dimensionless transport</h3>

\[
\phi_b=
10.4(0.2447)^{1.67}.
\]

\[
\boxed{\phi_b\approx0.99}
\]

<h3>Step 7: Dimensional transport rate</h3>

\[
q_b=
\phi_b
\sqrt{(s-1)gd_{50}^3}.
\]

\[
q_b=
0.99
\sqrt{
1.65(9.81)(0.00065)^3
}.
\]

\[
\boxed{
q_b\approx6.6\times10^{-5}\ \mathrm{m^2/s}
}
\]

<h3>Step 8: MPM comparison</h3>

<p>For comparison, retain the same threshold
value in both formulas.</p>

\[
\phi_{\mathrm{MPM}}
=
8(0.2447)^{1.5}.
\]

\[
\phi_{\mathrm{MPM}}\approx0.968.
\]

\[
\boxed{
q_{\mathrm{MPM}}
\approx6.45\times10^{-5}\ \mathrm{m^2/s}
}
\]

<p>The two models produce similar estimates
for this particular hydraulic condition.</p>

</div>

<h2>8.15 Conversion to daily sediment transport</h2>

<div class="worked-example">

<p>Suppose the preceding bedload rate applies
uniformly across a channel width of 20 m.</p>

\[
q_b=6.6\times10^{-5}\ \mathrm{m^2/s}.
\]

<p>Total solid-volume transport rate:</p>

\[
Q_b=bq_b.
\]

\[
Q_b=20(6.6\times10^{-5}).
\]

\[
\boxed{
Q_b=1.32\times10^{-3}\ \mathrm{m^3/s}
}
\]

<p>For constant conditions over one day:</p>

\[
V_s=Q_b(86400).
\]

\[
\boxed{V_s=114.048\ \mathrm{m^3/day}}
\]

<p>Dry sediment mass transport:</p>

\[
M_s=\rho_pV_s.
\]

\[
M_s=2650(114.048).
\]

\[
\boxed{
M_s\approx302.2\ \mathrm{tonnes/day}
}
\]

<p>If this entire solid volume were deposited
with bed porosity 0.4:</p>

\[
V_{\mathrm{bulk}}=
\frac{114.048}{1-0.4}.
\]

\[
\boxed{
V_{\mathrm{bulk}}=190.08\ \mathrm{m^3}
}
\]

<p>This deposition calculation is hypothetical.
Actual deposition depends on the divergence
of sediment transport and local sediment
exchange processes.</p>

</div>

<h2>8.16 Sensitivity to bed shear stress</h2>

<p>Consider the general transport model:</p>

\[
\phi_b=A_b(\theta-\theta_c)^m.
\]

<p>For conditions above the threshold,
differentiate with respect to theta:</p>

\[
\boxed{
\frac{d\phi_b}{d\theta}
=
A_bm(\theta-\theta_c)^{m-1}
}
\]

<p>The relative sensitivity is:</p>

\[
\frac1{\phi_b}\frac{d\phi_b}{d\theta}
=
\frac{m}{\theta-\theta_c}.
\]

<p>Therefore:</p>

\[
\boxed{
\frac{d\phi_b}{\phi_b}
\approx
\frac{m\,d\theta}{\theta-\theta_c}
}
\]

<p>Near the threshold, small uncertainties
in applied stress can produce large
relative uncertainties in predicted
sediment transport.</p>

<h2>8.17 Effect of doubling shear velocity</h2>

<p>Because:</p>

\[
\theta=\frac{u_*^2}{(s-1)gd},
\]

<p>doubling shear velocity increases the
Shields parameter by a factor of four.</p>

\[
u_{*,2}=2u_{*,1}
\]

\[
\boxed{\theta_2=4\theta_1}
\]

<p>When the applied Shields parameter is
much greater than its critical value:</p>

\[
q_b\propto\theta^m.
\]

<p>Therefore:</p>

\[
q_b\propto u_*^{2m}.
\]

<p>For MPM:</p>

\[
q_b\propto u_*^3.
\]

<p>For Ribberink:</p>

\[
q_b\propto u_*^{3.34}.
\]

<p>This explains why sediment transport
can increase very rapidly during floods.</p>

<h2>8.18 Sediment transport under oscillatory flow</h2>

<p>In coastal environments, wave-induced
bed shear stress can change direction
during each wave cycle.</p>

<p>Represent the signed Shields parameter
as:</p>

\[
\theta(t)=
\frac{\tau_b(t)}
{\rho_w(s-1)gd_{50}}.
\]

<p>For a quasi-steady signed extension
of the Ribberink relationship:</p>

\[
\boxed{
\phi_b(t)=
10.4
\left[
\max(|\theta(t)|-\theta_c,0)
\right]^{1.67}
\operatorname{sgn}(\theta(t))
}
\]

<p>The sign indicates the instantaneous
transport direction.</p>

<p>The instantaneous dimensional rate is:</p>

\[
q_b(t)=
\phi_b(t)
\sqrt{(s-1)gd_{50}^3}.
\]

<h2>8.19 Wave-cycle-averaged bedload</h2>

<p>For a periodic wave of period T:</p>

\[
\boxed{
\overline q_b=
\frac1T\int_0^Tq_b(t)\,dt
}
\]

<p>Suppose the signed Shields parameter is
perfectly sinusoidal:</p>

\[
\theta(t)=\theta_a\sin(\omega t).
\]

<p>For a symmetric quasi-steady transport
relationship:</p>

\[
q_b(t+T/2)=-q_b(t).
\]

<p>Consequently:</p>

\[
\boxed{\overline q_b=0}
\]

<p>This does not mean no sediment moves.</p>

<p>It means the idealised forward and backward
transport volumes cancel over a complete cycle.</p>

<p>Nonzero net transport may arise from:</p>

<ul>
<li>Mean currents.</li>
<li>Wave velocity asymmetry.</li>
<li>Wave acceleration asymmetry.</li>
<li>Transport phase lag.</li>
<li>Bed slope.</li>
<li>Spatial variations in sediment transport.</li>
</ul>

<h2>8.20 Wave-current bed shear approximation</h2>

<p>A simplified instantaneous signed
quadratic stress model is:</p>

\[
\tau_b(t)=
\frac12\rho_wf_w
u_b(t)|u_b(t)|.
\]

<p>For an illustrative combined velocity:</p>

\[
u_b(t)=U_c+U_w\cos(\omega t).
\]

<p>Here Uc is the mean current velocity
and Uw is the wave velocity amplitude.</p>

<p>Even if the oscillatory velocity is
symmetric, a nonzero mean current
introduces asymmetry into the stress
and transport calculations.</p>

<p>This simplified model does not replace
a calibrated wave-current boundary-layer
model, which may account for separate
current and wave friction and phase lag.</p>

<h2>8.21 Transport capacity and sediment supply</h2>

<p>Empirical bedload equations generally
estimate the transport capacity of the
flow under the specified bed conditions.</p>

<p>The actual sediment transport rate can
be limited by available sediment supply.</p>

<p>For example, a river flowing over exposed
bedrock may have a large theoretical
transport capacity but little available
mobile sediment.</p>

<p>Therefore:</p>

\[
\text{Transport capacity}
\neq
\text{Actual sediment supply}
\]

<p>in general.</p>

<h2>8.22 Graded sediment and hiding-exposure effects</h2>

<p>Natural sediment beds contain particles
with a range of diameters.</p>

<p>Small particles can be sheltered
between larger particles.</p>

<p>Large particles can protrude into the
flow and experience greater hydrodynamic
forces.</p>

<p>These mechanisms are called hiding
and exposure effects.</p>

<p>A single d50 value may be insufficient
to predict transport of a broadly
graded sediment mixture.</p>

<h2>8.23 Bedforms and stress partitioning</h2>

<p>Mobile sediment beds can develop:</p>

<ul>
<li>Ripples.</li>
<li>Dunes.</li>
<li>Plane beds.</li>
<li>Antidunes.</li>
</ul>

<p>These bedforms modify the flow and
hydraulic resistance.</p>

<p>Total bed stress can be separated
conceptually into:</p>

\[
\tau_0=
\tau_{\mathrm{grain}}
+
\tau_{\mathrm{form}}.
\]

<p>When a bedload formula is calibrated
using grain stress, using the total
stress instead can overestimate transport.</p>

<h2>8.24 Interactive bedload transport calculator</h2>

<div class="worked-example">

<label>Water depth (m)</label>
<input id="blH" type="number" value="3" step="0.1">

<label>Channel slope</label>
<input id="blS" type="number" value="0.0001" step="0.00001">

<label>Median grain diameter (mm)</label>
<input id="blD" type="number" value="0.65" step="0.05">

<label>Particle density (kg/m³)</label>
<input id="blRP" type="number" value="2650">

<label>Critical Shields parameter</label>
<input id="blTC" type="number" value="0.035" step="0.001">

<label>Channel width (m)</label>
<input id="blB" type="number" value="20">

<label>Transport duration (hours)</label>
<input id="blT" type="number" value="24">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const h=get('blH');
const S=get('blS');
const d=get('blD')/1000;
const rp=get('blRP');
const tc=get('blTC');
const b=get('blB');
const t=get('blT')*3600;
const out=document.getElementById('blResult');

if(!(h&gt;0 &amp;&amp; S&gt;=0 &amp;&amp; d&gt;0
&amp;&amp; rp&gt;1000 &amp;&amp; tc&gt;=0
&amp;&amp; b&gt;0 &amp;&amp; t&gt;=0)){
out.textContent='Invalid physical parameters.';
return;
}

const g=9.81;
const rw=1000;
const R=rp/rw-1;
const tau=rw*g*h*S;
const us=Math.sqrt(g*h*S);
const theta=us*us/(R*g*d);
const excess=Math.max(theta-tc,0);
const scale=Math.sqrt(R*g*d**3);

const phiMPM=8*excess**1.5;
const phiRib=10.4*excess**1.67;

const qMPM=phiMPM*scale;
const qRib=phiRib*scale;

out.textContent=[
'Bed shear stress: '+tau.toFixed(6)+' Pa',
'Shear velocity: '+us.toFixed(6)+' m/s',
'Shields parameter: '+theta.toFixed(6),
'Excess Shields parameter: '+excess.toFixed(6),
'MPM dimensionless rate: '+phiMPM.toFixed(6),
'Ribberink dimensionless rate: '+phiRib.toFixed(6),
'MPM unit-width transport: '+qMPM.toExponential(6)+' m²/s',
'Ribberink unit-width transport: '+qRib.toExponential(6)+' m²/s',
'MPM total solid volume: '+(qMPM*b*t).toFixed(4)+' m³',
'Ribberink total solid volume: '+(qRib*b*t).toFixed(4)+' m³',
'MPM dry sediment mass: '+(qMPM*b*t*rp/1000).toFixed(4)+' tonnes',
'Ribberink dry sediment mass: '+(qRib*b*t*rp/1000).toFixed(4)+' tonnes'
].join('\n');

const max=Math.max(qMPM,qRib,1e-30);

document.getElementById('blMPM')
.setAttribute('width',500*qMPM/max);

document.getElementById('blRib')
.setAttribute('width',500*qRib/max);
">Calculate bedload transport</button>

<pre id="blResult">Results appear here.</pre>

<svg viewBox="0 0 700 180" width="100%">
<g fill="currentColor" font-size="14">
<text x="10" y="48">MPM</text>
<text x="10" y="108">Ribberink</text>
</g>

<rect x="120" y="25" width="500" height="35"
rx="5" fill="currentColor" opacity=".08"/>

<rect x="120" y="85" width="500" height="35"
rx="5" fill="currentColor" opacity=".08"/>

<rect id="blMPM" x="120" y="25" width="0"
height="35" rx="5" fill="#2563eb"/>

<rect id="blRib" x="120" y="85" width="0"
height="35" rx="5" fill="#0d9488"/>

<text x="350" y="155" fill="currentColor"
font-size="14" text-anchor="middle">
Relative predicted transport rates
</text>
</svg>

<p>Both formulas use the same user-selected
critical Shields parameter. The hydraulic
calculation assumes a wide uniform channel.</p>

</div>

<h2>8.25 Python: reusable bedload functions</h2>

<pre><code class="language-python">
import numpy as np


def bedload_transport(
    theta,
    theta_critical,
    diameter,
    rho_p=2650,
    rho_w=1000,
    g=9.81,
    model="ribberink"
):

    if min(diameter, rho_w, g) &lt;= 0:
        raise ValueError("Invalid physical properties")

    if rho_p &lt;= rho_w:
        raise ValueError("Dense sediment required")

    if theta_critical &lt; 0:
        raise ValueError("Invalid threshold")

    theta = np.asarray(theta, dtype=float)

    if np.any(theta &lt; 0):
        raise ValueError("Use nonnegative Shields stress")

    excess = np.maximum(
        theta-theta_critical,
        0
    )

    if model == "mpm":

        phi = 8*excess**1.5

    elif model == "ribberink":

        phi = 10.4*excess**1.67

    else:

        raise ValueError("Unknown bedload model")

    R = rho_p/rho_w-1

    scale = np.sqrt(
        R*g*diameter**3
    )

    return phi*scale


d = 0.00065
h = 3.0
S = 1e-4

theta = h*S/(1.65*d)

theta_c = 0.035

for model in ["mpm", "ribberink"]:

    qb = bedload_transport(
        theta,
        theta_c,
        d,
        model=model
    )

    print(model, qb, "m²/s")


assert bedload_transport(
    0.01,
    0.035,
    d
) == 0

assert bedload_transport(
    0.035,
    0.035,
    d
) == 0
</code></pre>

<h2>8.26 Python: bedload correlation comparison</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

theta = np.linspace(0, 0.6, 1000)

theta_c = 0.035

excess = np.maximum(
    theta-theta_c,
    0
)

phi_mpm = 8*excess**1.5
phi_rib = 10.4*excess**1.67

plt.plot(
    theta,
    phi_mpm,
    label="Meyer-Peter-Müller"
)

plt.plot(
    theta,
    phi_rib,
    label="Ribberink"
)

plt.axvline(
    theta_c,
    linestyle="--",
    label="Critical Shields parameter"
)

plt.xlabel("Shields parameter")
plt.ylabel("Dimensionless bedload transport")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>8.27 Python: oscillatory bedload transport</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

T = 8.0
omega = 2*np.pi/T

t = np.linspace(0, T, 2001)

d = 0.00065

rho_w = 1000
rho_p = 2650

g = 9.81
R = rho_p/rho_w-1

theta_c = 0.035

scale = np.sqrt(R*g*d**3)


def signed_ribberink(theta):

    excess = np.maximum(
        np.abs(theta)-theta_c,
        0
    )

    return (
        10.4*excess**1.67
        *np.sign(theta)
        *scale
    )


theta_wave = 0.20*np.cos(omega*t)

theta_combined = (
    0.04+0.20*np.cos(omega*t)
)

qb_wave = signed_ribberink(theta_wave)

qb_combined = signed_ribberink(
    theta_combined
)

mean_wave = np.trapezoid(
    qb_wave, t
)/T

mean_combined = np.trapezoid(
    qb_combined, t
)/T

print("Symmetric mean:", mean_wave)
print("Biased mean:", mean_combined)

assert abs(mean_wave) &lt; 1e-12

plt.plot(
    t,
    qb_wave,
    label="Symmetric oscillatory stress"
)

plt.plot(
    t,
    qb_combined,
    label="Biased oscillatory stress"
)

plt.axhline(0, linestyle=":")

plt.xlabel("Time (s)")
plt.ylabel("Signed bedload rate (m²/s)")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The imposed stress signals are illustrative.
The model assumes instantaneous quasi-steady
transport without phase lag.</p>

<h2>8.28 Python: sediment transport during a flood</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

hours = np.linspace(0, 48, 2000)

t = hours*3600

h = (
    1.0
    +3.0*np.exp(
        -(hours-24)**2/(2*5**2)
    )
)

S = 1e-4
d = 0.001
R = 1.65

g = 9.81

theta = h*S/(R*d)

theta_c = 0.035

excess = np.maximum(
    theta-theta_c,
    0
)

qb = (
    10.4*excess**1.67
    *np.sqrt(R*g*d**3)
)

width = 30

solid_volume = width*np.trapezoid(
    qb, t
)

dry_mass = 2650*solid_volume

print(
    "Total transported solid volume:",
    solid_volume,
    "m³"
)

print(
    "Total dry sediment mass:",
    dry_mass/1000,
    "tonnes"
)

plt.plot(hours, h)

plt.xlabel("Time (hours)")
plt.ylabel("Flow depth (m)")
plt.title("Illustrative flood hydrograph")
plt.grid(alpha=0.3)
plt.show()

plt.plot(hours, qb)

plt.xlabel("Time (hours)")
plt.ylabel("Bedload transport (m²/s)")
plt.title("Sediment transport during flood")
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>The example assumes quasi-steady uniform
hydraulics and constant channel slope.</p>

<p>Real flood events can involve unsteady
momentum effects, changing bed geometry
and sediment supply limitations.</p>

<h2>8.29 Verification and validation</h2>

<p>When implementing sediment transport
models in Python or CFD, verify that:</p>

<ul>
<li>Transport is zero below the selected threshold.</li>
<li>Transport is nonnegative for positive steady stress.</li>
<li>Signed transport reverses with stress direction.</li>
<li>All dimensional quantities use consistent SI units.</li>
<li>Predictions reproduce known worked examples.</li>
<li>Numerical integration converges with time resolution.</li>
</ul>

<p>Validation requires comparison with
experimental or field measurements.</p>

<p>Agreement between two empirical formulas
does not establish physical accuracy.</p>

<h2>8.30 Engineering applications</h2>

<p>Bedload calculations are used in:</p>

<ul>
<li>River channel stabilisation.</li>
<li>Bridge foundation scour assessment.</li>
<li>Reservoir sedimentation studies.</li>
<li>Navigation channel maintenance.</li>
<li>Coastal erosion assessment.</li>
<li>Offshore pipeline exposure studies.</li>
<li>Seabed evolution modelling.</li>
</ul>

<p>Bedload transport formulas alone cannot
predict scour depth without additional
hydraulic and morphological modelling.</p>

<h2>8.31 Examination practice</h2>

<details>
<summary>Question 1: Derive the units of
unit-width bedload transport rate.</summary>

\[
q_b=u_b\alpha_b\delta_b.
\]

\[
[q_b]=(L/T)(1)(L).
\]

\[
\boxed{[q_b]=L^2/T}
\]

</details>

<details>
<summary>Question 2: Calculate dimensionless
MPM bedload transport for theta = 0.15
and critical theta = 0.05.</summary>

\[
\theta_e=0.15-0.05=0.10.
\]

\[
\phi_b=8(0.10)^{1.5}.
\]

\[
\boxed{\phi_b=0.2530}
\]

</details>

<details>
<summary>Question 3: What happens when
theta is below the critical Shields parameter?</summary>

<p>The simple threshold-based bedload
correlations predict zero transport.</p>

<p>Real beds may still experience occasional
particle motion due to turbulent fluctuations.</p>

</details>

<details>
<summary>Question 4: Why can symmetric
waves produce zero net bedload transport?</summary>

<p>For a symmetric instantaneous transport
model, the positive and negative half-cycle
transport rates cancel when integrated
over a complete wave period.</p>

</details>

<details>
<summary>Question 5: Explain why bedload
transport does not necessarily increase
linearly with flow intensity.</summary>

<p>Bedload correlations involve nonlinear
powers of excess Shields stress.</p>

<p>Furthermore, Shields stress depends
quadratically on shear velocity.</p>

</details>

<details>
<summary>Question 6: Why is porosity required
when predicting bed elevation change?</summary>

<p>Transport rates describe sediment solid
volume, whereas bed elevation changes
involve the total bulk volume containing
both solids and voids.</p>

</details>

<div class="chapter-summary">

\[
q_b=u_b\alpha_b\delta_b
\]

\[
Q_b=bq_b
\]

\[
\dot M_b=\rho_pQ_b
\]

\[
\phi_b=
\frac{q_b}{\sqrt{(s-1)gd_{50}^3}}
\]

\[
\theta_e=\max(\theta-\theta_c,0)
\]

\[
\phi_{\mathrm{MPM}}=8\theta_e^{1.5}
\]

\[
\phi_{\mathrm{Rib}}=10.4\theta_e^{1.67}
\]

\[
\overline q_b=
\frac1T\int_0^Tq_b(t)\,dt
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Suspended load and Rouse profile",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the mechanisms of suspended sediment transport.</li>
<li>Explain the balance between gravitational settling and turbulent diffusion.</li>
<li>Derive the vertical sediment diffusivity distribution.</li>
<li>Derive the Rouse concentration profile step by step.</li>
<li>Calculate and interpret the Rouse parameter.</li>
<li>Determine reference sediment concentration.</li>
<li>Calculate suspended sediment transport rate.</li>
<li>Combine suspended load and bedload transport.</li>
<li>Implement concentration profiles and transport calculations in Python.</li>
</ul>
</div>

<h2>9.1 Introduction to suspended sediment</h2>

<p>When sediment particles are entrained from
the bed, turbulence can transport them upwards
into the water column.</p>

<p>Gravity simultaneously causes particles
to settle towards the bed.</p>

<p>Suspended sediment transport therefore
depends on competition between two mechanisms:</p>

<ul>
<li>Downward gravitational settling.</li>
<li>Upward turbulent sediment diffusion.</li>
</ul>

<p>Fine particles generally remain suspended
more easily than coarse particles because
their settling velocities are smaller.</p>

<svg viewBox="0 0 700 340" width="100%">
<rect x="30" y="40" width="640" height="250"
fill="#3b82f6" fill-opacity=".12"/>

<path d="M30 40H670"
stroke="#2563eb" stroke-width="3"/>

<rect x="30" y="290" width="640" height="30"
fill="#a68b6a" fill-opacity=".5"/>

<g fill="#92734f">
<circle cx="70" cy="275" r="5"/>
<circle cx="100" cy="265" r="4"/>
<circle cx="125" cy="240" r="4"/>
<circle cx="155" cy="280" r="5"/>
<circle cx="185" cy="210" r="3"/>
<circle cx="210" cy="260" r="4"/>
<circle cx="250" cy="170" r="3"/>
<circle cx="280" cy="275" r="5"/>
<circle cx="310" cy="230" r="4"/>
<circle cx="350" cy="130" r="3"/>
<circle cx="380" cy="260" r="4"/>
<circle cx="410" cy="190" r="3"/>
<circle cx="450" cy="280" r="5"/>
<circle cx="480" cy="220" r="4"/>
<circle cx="520" cy="150" r="3"/>
<circle cx="560" cy="270" r="5"/>
<circle cx="590" cy="100" r="3"/>
<circle cx="630" cy="240" r="4"/>
</g>

<g fill="none" stroke-width="3">
<path d="M200 245V100L193 112M200 100L207 112"
stroke="#0d9488"/>

<path d="M470 100V245L463 233M470 245L477 233"
stroke="#dc2626"/>

<path d="M60 65H300L288 58M300 65L288 72"
stroke="#2563eb"/>
</g>

<g fill="currentColor" font-size="15">
<text x="180" y="90" fill="#0d9488">Turbulent diffusion</text>
<text x="480" y="175" fill="#dc2626">Settling</text>
<text x="100" y="25">Mean flow direction</text>
<text x="530" y="35">Free surface</text>
<text x="350" y="335" text-anchor="middle">
Sediment bed
</text>
</g>
</svg>

<h2>9.2 Bedload versus suspended load</h2>

<table>
<tr><th>Bedload</th><th>Suspended load</th></tr>
<tr>
<td>Particles move close to the bed.</td>
<td>Particles are distributed through the water column.</td>
</tr>
<tr>
<td>Rolling, sliding and saltation.</td>
<td>Turbulent suspension and settling.</td>
</tr>
<tr>
<td>Strongly dependent on excess Shields stress.</td>
<td>Strongly dependent on settling velocity and turbulent mixing.</td>
</tr>
<tr>
<td>Transport rate denoted by q_b.</td>
<td>Transport rate denoted by q_s.</td>
</tr>
</table>

<p>A river may transport both bedload and
suspended load simultaneously.</p>

<h2>9.3 Coordinate system and notation</h2>

<p>Let z represent vertical elevation
measured upwards from the sediment bed.</p>

\[
z=0\quad\text{at the bed}
\]

\[
z=h\quad\text{at the free surface}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>SI unit</th></tr>
<tr><td>\(h\)</td><td>Water depth</td><td>m</td></tr>
<tr><td>\(z\)</td><td>Elevation above bed</td><td>m</td></tr>
<tr><td>\(C\)</td><td>Volumetric sediment concentration</td><td>m³/m³</td></tr>
<tr><td>\(w_s\)</td><td>Positive settling speed</td><td>m/s</td></tr>
<tr><td>\(u_*\)</td><td>Shear velocity</td><td>m/s</td></tr>
<tr><td>\(D_t\)</td><td>Turbulent sediment diffusivity</td><td>m²/s</td></tr>
<tr><td>\(\kappa\)</td><td>Von Kármán constant</td><td>Dimensionless</td></tr>
<tr><td>\(z_a\)</td><td>Reference elevation</td><td>m</td></tr>
<tr><td>\(C_a\)</td><td>Reference concentration</td><td>m³/m³</td></tr>
<tr><td>\(P\)</td><td>Rouse parameter</td><td>Dimensionless</td></tr>
</table>

<h2>9.4 Sediment concentration</h2>

<p>Volumetric concentration is defined as:</p>

\[
\boxed{
C=\frac{V_{\mathrm{sediment}}}{V_{\mathrm{mixture}}}
}
\]

<p>For a dilute suspension, the corresponding
dry sediment mass concentration is:</p>

\[
\boxed{C_m=\rho_p C}
\]

<p>where rho-p is the sediment particle density.</p>

<p>For example, if:</p>

\[
C=10^{-4},
\qquad
\rho_p=2650\ \mathrm{kg/m^3},
\]

<p>then:</p>

\[
C_m=2650(10^{-4})
=0.265\ \mathrm{kg/m^3}.
\]

<p>Since one kilogram per cubic metre equals
1000 milligrams per litre:</p>

\[
\boxed{C_m=265\ \mathrm{mg/L}}
\]

<h2>9.5 Governing advection-diffusion equation</h2>

<p>For dilute suspended sediment in an
incompressible two-dimensional flow:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+
\frac{\partial(uC)}{\partial x}
+
\frac{\partial[(w-w_s)C]}{\partial z}
=
\frac{\partial}{\partial x}
\left(
D_x\frac{\partial C}{\partial x}
\right)
+
\frac{\partial}{\partial z}
\left(
D_t\frac{\partial C}{\partial z}
\right)
}
\]

<p>The vertical particle velocity is
approximated by:</p>

\[
w_p=w-w_s.
\]

<p>Settling speed is defined as a positive
quantity, so gravitational settling appears
with a negative sign in the upward coordinate.</p>

<p>The equation assumes a prescribed settling
speed and a gradient-diffusion closure.</p>

<h2>9.6 Assumptions for the Rouse profile</h2>

<p>To derive the equilibrium concentration
profile, assume:</p>

<ol>
<li>Steady sediment concentration.</li>
<li>Streamwise-uniform concentration.</li>
<li>Negligible mean vertical fluid velocity.</li>
<li>Constant particle settling speed.</li>
<li>Dilute suspended sediment.</li>
<li>No net vertical sediment flux.</li>
<li>Suitable turbulent diffusivity closure.</li>
</ol>

<p>Mathematically:</p>

\[
\frac{\partial C}{\partial t}=0,
\qquad
\frac{\partial C}{\partial x}=0,
\qquad
w=0.
\]

<p>The governing equation reduces to:</p>

\[
-w_s\frac{dC}{dz}
=
\frac{d}{dz}
\left(
D_t\frac{dC}{dz}
\right).
\]

<p>The diffusivity remains inside the derivative
because it varies with elevation.</p>

<h2>9.7 Vertical sediment flux balance</h2>

<p>The upward-positive settling flux is:</p>

\[
J_{\mathrm{settling}}=-w_sC.
\]

<p>The turbulent diffusive flux is:</p>

\[
J_{\mathrm{diffusion}}
=-D_t\frac{dC}{dz}.
\]

<p>Total vertical sediment flux:</p>

\[
J_z=-w_sC-D_t\frac{dC}{dz}.
\]

<p>At equilibrium with zero net vertical flux:</p>

\[
J_z=0.
\]

<p>Therefore:</p>

\[
\boxed{
w_sC=-D_t\frac{dC}{dz}
}
\]

<p>This is the fundamental balance used in
the Rouse concentration derivation.</p>

<div class="definition">
<p>Because sediment concentration generally
decreases with elevation, its vertical
gradient is negative.</p>

\[
\frac{dC}{dz}&lt;0.
\]

<p>Consequently, turbulent diffusion produces
an upward sediment flux that balances
downward gravitational settling.</p>
</div>

<h2>9.8 Turbulent momentum diffusivity</h2>

<p>For steady uniform wide-channel flow,
the total shear stress distribution is:</p>

\[
\tau(z)=\rho_wu_*^2
\left(1-\frac zh\right).
\]

<p>Neglecting molecular shear stress in the
turbulent region:</p>

\[
\tau(z)\approx
\rho_w\nu_t\frac{d\overline u}{dz}.
\]

<p>Using the logarithmic velocity gradient:</p>

\[
\frac{d\overline u}{dz}
=
\frac{u_*}{\kappa z}.
\]

<p>Substitute into the stress equation:</p>

\[
\rho_wu_*^2
\left(1-\frac zh\right)
=
\rho_w\nu_t
\frac{u_*}{\kappa z}.
\]

<p>Cancel density and one factor of shear velocity:</p>

\[
u_*
\left(1-\frac zh\right)
=
\frac{\nu_t}{\kappa z}.
\]

<p>Rearranging:</p>

\[
\boxed{
\nu_t=\kappa u_*z
\left(1-\frac zh\right)
}
\]

<p>This is an idealised parabolic eddy-viscosity
distribution.</p>

<h2>9.9 Sediment diffusivity</h2>

<p>In the classical Rouse approximation,
sediment diffusivity is assumed equal
to turbulent momentum diffusivity:</p>

\[
D_t=\nu_t.
\]

<p>Therefore:</p>

\[
\boxed{
D_t=\kappa u_*z
\left(1-\frac zh\right)
}
\]

<p>A more general supplementary formulation
introduces a diffusivity ratio beta:</p>

\[
D_t=\beta\nu_t.
\]

\[
\boxed{
D_t=\beta\kappa u_*z
\left(1-\frac zh\right)
}
\]

<p>The classical course formulation corresponds
to beta equal to one.</p>

<h2>9.10 Maximum turbulent diffusivity</h2>

<p>Differentiate the parabolic diffusivity:</p>

\[
D_t=\beta\kappa u_*
\left(z-\frac{z^2}{h}\right).
\]

\[
\frac{dD_t}{dz}
=
\beta\kappa u_*
\left(1-\frac{2z}{h}\right).
\]

<p>Set the derivative equal to zero:</p>

\[
1-\frac{2z}{h}=0.
\]

\[
\boxed{z_{\max}=\frac h2}
\]

<p>Substituting into the diffusivity equation:</p>

\[
D_{t,\max}
=
\beta\kappa u_*
\frac h2
\left(1-\frac12\right).
\]

\[
\boxed{
D_{t,\max}=\frac{\beta\kappa u_*h}{4}
}
\]

<svg viewBox="0 0 700 330" width="100%">
<path d="M100 30V280H620"
stroke="currentColor" stroke-width="2" fill="none"/>

<path d="M100 280Q1050 155 100 30"
stroke="#0d9488" stroke-width="3" fill="none"/>

<path d="M100 155H575V280"
stroke="currentColor" stroke-dasharray="5 5"
opacity=".5" fill="none"/>

<circle cx="575" cy="155" r="5" fill="#0d9488"/>

<g fill="currentColor" font-size="15">
<text x="65" y="35">h</text>
<text x="50" y="160">h/2</text>
<text x="75" y="285">0</text>
<text x="530" y="305">Dₜ,max</text>
<text x="350" y="325" text-anchor="middle">
Turbulent sediment diffusivity
</text>
<text x="300" y="90">Parabolic diffusivity profile</text>
</g>
</svg>

<p>The idealised diffusivity vanishes at the
bed and free surface and reaches its maximum
at mid-depth.</p>

<h2>9.11 Full derivation of the Rouse equation</h2>

<div class="derivation">

<h3>Step 1: Begin with vertical equilibrium</h3>

\[
w_sC=-D_t\frac{dC}{dz}.
\]

<h3>Step 2: Substitute turbulent diffusivity</h3>

\[
w_sC=
-\beta\kappa u_*z
\left(1-\frac zh\right)
\frac{dC}{dz}.
\]

<h3>Step 3: Separate concentration and elevation</h3>

\[
\frac{dC}{C}
=
-\frac{w_s}{\beta\kappa u_*}
\frac{dz}{z(1-z/h)}.
\]

<h3>Step 4: Define the Rouse parameter</h3>

\[
\boxed{
P=\frac{w_s}{\beta\kappa u_*}
}
\]

<p>For the classical formulation:</p>

\[
\boxed{P=\frac{w_s}{\kappa u_*}}
\]

<h3>Step 5: Simplify the denominator</h3>

\[
z\left(1-\frac zh\right)
=
\frac{z(h-z)}{h}.
\]

<p>Therefore:</p>

\[
\frac{dC}{C}
=
-P\frac{h}{z(h-z)}dz.
\]

<h3>Step 6: Apply partial fractions</h3>

<p>Observe that:</p>

\[
\frac1z+\frac1{h-z}
=
\frac{h-z+z}{z(h-z)}.
\]

\[
\frac1z+\frac1{h-z}
=
\frac{h}{z(h-z)}.
\]

<p>Thus:</p>

\[
\frac{dC}{C}
=
-P\left(
\frac1z+\frac1{h-z}
\right)dz.
\]

<h3>Step 7: Integrate</h3>

\[
\int\frac{dC}{C}
=
-P\int
\left(
\frac1z+\frac1{h-z}
\right)dz.
\]

<p>Recall:</p>

\[
\int\frac{dz}{z}=\ln z.
\]

<p>Also:</p>

\[
\int\frac{dz}{h-z}=-\ln(h-z).
\]

<p>Therefore:</p>

\[
\ln C
=
-P[\ln z-\ln(h-z)]+K.
\]

<p>Using logarithmic identities:</p>

\[
\ln C=
P\ln\left(\frac{h-z}{z}\right)+K.
\]

<h3>Step 8: Remove the logarithm</h3>

\[
C=
A\left(\frac{h-z}{z}\right)^P.
\]

<h3>Step 9: Apply reference concentration</h3>

<p>At reference elevation za:</p>

\[
C(z_a)=C_a.
\]

<p>Hence:</p>

\[
C_a=
A\left(\frac{h-z_a}{z_a}\right)^P.
\]

<p>Solving for A:</p>

\[
A=C_a
\left(\frac{z_a}{h-z_a}\right)^P.
\]

<h3>Step 10: Final Rouse concentration profile</h3>

\[
\boxed{
C(z)=C_a
\left[
\frac{z_a}{z}
\frac{h-z}{h-z_a}
\right]^P
}
\]

<p>Equivalently:</p>

\[
\boxed{
\frac{C(z)}{C_a}
=
\left[
\frac{h-z}{z}
\frac{z_a}{h-z_a}
\right]^P
}
\]

</div>

<h2>9.12 Mathematical verification</h2>

<h3>At the reference elevation</h3>

<p>Set z equal to za:</p>

\[
C(z_a)=C_a
\left[
\frac{z_a}{z_a}
\frac{h-z_a}{h-z_a}
\right]^P.
\]

\[
\boxed{C(z_a)=C_a}
\]

<h3>At the free surface</h3>

<p>For a positive Rouse parameter:</p>

\[
\lim_{z\to h}C(z)=0.
\]

<p>This is a prediction of the idealised model,
not a universal property of natural rivers.</p>

<h3>Near the bed</h3>

<p>For positive P:</p>

\[
\lim_{z\to0^+}C(z)=\infty.
\]

<p>This singularity is physically unrealistic.</p>

<div class="warning">
<p>The Rouse profile should be applied from
a positive reference elevation above the bed.</p>

\[
\boxed{0&lt;z_a\le z\le h}
\]

<p>Do not evaluate the formula at z = 0.</p>
</div>

<h2>9.13 Physical meaning of the Rouse parameter</h2>

\[
P=\frac{w_s}{\beta\kappa u_*}.
\]

<p>The numerator represents gravitational
settling speed.</p>

<p>The denominator represents a characteristic
turbulent mixing velocity scale.</p>

<h3>Small Rouse parameter</h3>

<p>Turbulent mixing dominates settling.</p>

<p>Sediment is distributed more widely
through the water column.</p>

<h3>Large Rouse parameter</h3>

<p>Gravitational settling dominates mixing.</p>

<p>Sediment concentration becomes strongly
concentrated near the bed.</p>

<table>
<tr><th>Change</th><th>Effect on P</th><th>Physical consequence</th></tr>
<tr><td>Increase settling speed</td><td>Increases</td><td>Stronger near-bed concentration.</td></tr>
<tr><td>Increase shear velocity</td><td>Decreases</td><td>Greater relative suspension.</td></tr>
<tr><td>Increase sediment diffusivity ratio</td><td>Decreases</td><td>More effective vertical mixing.</td></tr>
</table>

<h2>9.14 Approximate sediment transport regimes</h2>

<p>The following ranges are supplementary
engineering guidelines rather than exact
universal transport boundaries.</p>

<table>
<tr><th>Rouse parameter</th><th>Typical interpretation</th></tr>
<tr><td>Above 2.5</td><td>Predominantly near-bed transport.</td></tr>
<tr><td>1.2 to 2.5</td><td>Strongly bottom-concentrated suspension.</td></tr>
<tr><td>0.8 to 1.2</td><td>Substantial suspended transport.</td></tr>
<tr><td>Below 0.8</td><td>Relatively well-distributed suspension.</td></tr>
</table>

<p>Wash load also depends on sediment supply
and whether the material is represented
in the bed sediment distribution.</p>

<p>It cannot be identified from the Rouse
parameter alone.</p>

<h2>9.15 Reference elevation</h2>

<p>The Rouse profile determines the shape
of the concentration distribution.</p>

<p>It does not independently determine
the absolute concentration.</p>

<p>A reference elevation and corresponding
concentration must be specified.</p>

<p>The Zyserman-Fredsoe formulation presented
in the course uses:</p>

\[
\boxed{z_a=2d_{50}}
\]

<p>This reference height is an empirical
modelling choice.</p>

<p>Other reference concentration models
may use different reference elevations.</p>

<h2>9.16 Reference sediment concentration</h2>

<p>Define the excess Shields parameter:</p>

\[
\theta_e=
\max(\theta-\theta_{\mathrm{crit}},0).
\]

<p>The Zyserman-Fredsoe reference concentration
correlation is:</p>

\[
\boxed{
C_a=
\frac{
0.331\theta_e^{1.75}
}{
1+0.72\theta_e^{1.75}
}
}
\]

<p>The concentration is expressed as a
volumetric solid fraction.</p>

<p>The empirical correlation gives zero
reference concentration below its
selected threshold of sediment movement.</p>

<p>This does not imply that externally
supplied sediment cannot remain suspended
above a locally stable bed.</p>

<h2>9.17 Worked example from Lecture 8</h2>

<div class="worked-example">

<h3>Given information</h3>

\[
u_*=0.023\ \mathrm{m/s},
\]

\[
h=0.8\ \mathrm m,
\]

\[
w_s=0.005\ \mathrm{m/s},
\]

\[
d_{50}=0.32\ \mathrm{mm}.
\]

<p>Determine the Rouse parameter and sediment
concentration at elevation:</p>

\[
z=0.25\ \mathrm m.
\]

<h3>Step 1: Convert grain diameter</h3>

\[
d_{50}=0.32\times10^{-3}\ \mathrm m.
\]

<h3>Step 2: Calculate the Rouse parameter</h3>

\[
P=\frac{w_s}{\kappa u_*}.
\]

\[
P=
\frac{0.005}{0.41(0.023)}.
\]

\[
\boxed{P\approx0.5302}
\]

<h3>Step 3: Calculate reference elevation</h3>

\[
z_a=2d_{50}.
\]

\[
z_a=2(0.32\times10^{-3}).
\]

\[
\boxed{z_a=6.4\times10^{-4}\ \mathrm m}
\]

<h3>Step 4: Calculate Shields parameter</h3>

<p>Assume quartz sediment with relative
density 2.65.</p>

\[
\theta=
\frac{u_*^2}{(s-1)gd_{50}}.
\]

\[
\theta=
\frac{0.023^2}
{1.65(9.81)(0.00032)}.
\]

\[
\boxed{\theta\approx0.1021}
\]

<h3>Step 5: Reference concentration</h3>

<p>The lecture's worked example obtains:</p>

\[
\boxed{C_a=2.68\times10^{-3}}
\]

<p>This reference concentration is retained
for consistency with the lecture solution.</p>

<h3>Step 6: Calculate the geometric ratio</h3>

\[
R_z=
\frac{z_a}{z}
\frac{h-z}{h-z_a}.
\]

\[
R_z=
\frac{0.00064}{0.25}
\frac{0.8-0.25}{0.8-0.00064}.
\]

\[
\boxed{R_z\approx0.0017614}
\]

<h3>Step 7: Calculate concentration</h3>

\[
C=C_aR_z^P.
\]

\[
C=
2.68\times10^{-3}
(0.0017614)^{0.5302}.
\]

\[
\boxed{C\approx9.3\times10^{-5}}
\]

<h3>Step 8: Convert to mass concentration</h3>

\[
C_m=2650(9.3\times10^{-5}).
\]

\[
C_m\approx0.246\ \mathrm{kg/m^3}.
\]

\[
\boxed{C_m\approx246\ \mathrm{mg/L}}
\]

<p>The result is a local concentration at
the specified elevation, not the depth-averaged
concentration.</p>

</div>

<h2>9.18 Concentration gradient</h2>

<p>The equilibrium flux balance gives:</p>

\[
\frac{dC}{dz}
=
-\frac{w_sC}{D_t}.
\]

<p>Substituting the parabolic diffusivity:</p>

\[
\boxed{
\frac{dC}{dz}
=
-\frac{PC}{z(1-z/h)}
}
\]

<p>For positive concentration and positive P,
the gradient is negative throughout
the interior of the water column.</p>

<h2>9.19 Estimating settling velocity from measurements</h2>

<p>Suppose concentrations are measured at
two elevations z1 and z2.</p>

\[
C_1=A
\left(\frac{h-z_1}{z_1}\right)^P,
\]

\[
C_2=A
\left(\frac{h-z_2}{z_2}\right)^P.
\]

<p>Divide the two expressions:</p>

\[
\frac{C_2}{C_1}
=
\left[
\frac{(h-z_2)z_1}
{(h-z_1)z_2}
\right]^P.
\]

<p>Taking natural logarithms:</p>

\[
\ln(C_2/C_1)
=
P\ln\left[
\frac{(h-z_2)z_1}
{(h-z_1)z_2}
\right].
\]

<p>Solving:</p>

\[
\boxed{
P=
\frac{\ln(C_2/C_1)}
{\ln\left[
\frac{(h-z_2)z_1}
{(h-z_1)z_2}
\right]}
}
\]

<p>Then:</p>

\[
\boxed{
w_s=P\beta\kappa u_*
}
\]

<p>This inverse calculation requires the
equilibrium Rouse assumptions to be
approximately satisfied.</p>

<h2>9.20 Depth-averaged suspended concentration</h2>

<p>Define the mean concentration over
the suspended transport region:</p>

\[
\boxed{
\overline C_s=
\frac1{h-z_a}
\int_{z_a}^{h}C(z)\,dz
}
\]

<p>This differs from the reference concentration
and the concentration measured at a
single elevation.</p>

<p>The integral can be evaluated numerically.</p>

<h2>9.21 Suspended sediment transport rate</h2>

<p>Consider a horizontal layer of thickness dz
and unit channel width.</p>

<p>The volume of water crossing the layer
per unit time is approximately:</p>

\[
dQ=\overline u(z)\,dz.
\]

<p>The corresponding solid sediment volume
transport rate is:</p>

\[
dq_s=\overline u(z)C(z)\,dz.
\]

<p>Integrating through the suspended region:</p>

\[
\boxed{
q_s=
\int_{z_a}^{h}
\overline u(z)C(z)\,dz
}
\]

<p>Units:</p>

\[
[q_s]
=
(\mathrm{m/s})(1)(\mathrm m).
\]

\[
\boxed{[q_s]=\mathrm{m^2/s}}
\]

<p>The calculation approximates the mean
horizontal sediment velocity by the mean
fluid velocity and neglects additional
streamwise turbulent sediment flux.</p>

<h2>9.22 Combining velocity and concentration profiles</h2>

<p>For a fully rough logarithmic velocity
profile:</p>

\[
\overline u(z)=
u_*
\left[
\frac1\kappa\ln(z/k_s)+B
\right].
\]

<p>For the Rouse concentration profile:</p>

\[
C(z)=
C_a
\left[
\frac{z_a(h-z)}
{z(h-z_a)}
\right]^P.
\]

<p>Therefore:</p>

\[
\boxed{
q_s=
u_*C_a
\int_{z_a}^{h}
\left[
\frac1\kappa\ln(z/k_s)+B
\right]
\left[
\frac{z_a(h-z)}
{z(h-z_a)}
\right]^P
dz
}
\]

<p>This integral is normally evaluated
numerically for engineering calculations.</p>

<p>The chosen velocity law must be suitable
for the roughness regime and elevations
being considered.</p>

<svg viewBox="0 0 720 310" width="100%">

<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M40 30V250H200"/>
<path d="M280 30V250H440"/>
<path d="M520 30V250H680"/>
</g>

<path d="M55 245Q150 215 180 30"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path d="M430 245Q290 215 280 30"
stroke="#b45309" stroke-width="3" fill="none"/>

<path d="M550 245Q670 220 615 150Q535 70 520 30"
stroke="#0d9488" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14">
<text x="120" y="275" text-anchor="middle">Velocity u(z)</text>
<text x="360" y="275" text-anchor="middle">Concentration C(z)</text>
<text x="600" y="275" text-anchor="middle">Flux u(z)C(z)</text>
<text x="235" y="145" font-size="25">×</text>
<text x="475" y="145" font-size="25">=</text>
<text x="10" y="35">h</text>
<text x="10" y="250">zₐ</text>
<text x="360" y="305" text-anchor="middle">
Conceptual suspended transport profiles
</text>
</g>
</svg>

<h2>9.23 Total sediment transport</h2>

<p>The total unit-width sediment transport
rate is:</p>

\[
\boxed{q_t=q_b+q_s}
\]

<p>For uniform transport across width b:</p>

\[
\boxed{Q_t=b(q_b+q_s)}
\]

<p>The dry sediment mass transport rate is:</p>

\[
\boxed{
\dot M_t=\rho_pb(q_b+q_s)
}
\]

<p>Ensure that bedload and suspended-load
regions are defined consistently to
avoid double-counting sediment transport.</p>

<h2>9.24 Numerical integration</h2>

<p>Divide the suspended region into N
vertical intervals.</p>

\[
\Delta z=\frac{h-z_a}{N}.
\]

<p>Define the sediment flux profile:</p>

\[
f(z)=\overline u(z)C(z).
\]

<p>The trapezoidal approximation is:</p>

\[
\boxed{
q_s\approx
\sum_{i=0}^{N-1}
\frac{f(z_i)+f(z_{i+1})}{2}
(z_{i+1}-z_i)
}
\]

<p>The concentration gradient may be steep
near the reference elevation.</p>

<p>A geometrically spaced vertical grid
can improve near-bed resolution.</p>

<h2>9.25 Interactive Rouse profile laboratory</h2>

<div class="worked-example">

<label>Water depth (m)</label>
<input id="rouseH" type="number" value="0.8" step="0.1">

<label>Shear velocity (m/s)</label>
<input id="rouseUs" type="number" value="0.023" step="0.001">

<label>Settling velocity (m/s)</label>
<input id="rouseWs" type="number" value="0.005" step="0.001">

<label>Grain diameter (mm)</label>
<input id="rouseD" type="number" value="0.32" step="0.01">

<label>Reference concentration</label>
<input id="rouseCa" type="number" value="0.00268" step="0.0001">

<label>Evaluation elevation (m)</label>
<input id="rouseZ" type="number" value="0.25" step="0.01">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const h=get('rouseH');
const us=get('rouseUs');
const ws=get('rouseWs');
const d=get('rouseD')/1000;
const Ca=get('rouseCa');
const z=get('rouseZ');
const za=2*d;
const out=document.getElementById('rouseResult');

if(!(h&gt;za &amp;&amp; za&gt;0 &amp;&amp; us&gt;0
&amp;&amp; ws&gt;0 &amp;&amp; Ca&gt;0 &amp;&amp; Ca&lt;=1
&amp;&amp; z&gt;=za &amp;&amp; z&lt;=h)){
out.textContent='Enter valid parameters with za ≤ z ≤ h.';
return;
}

const P=ws/(0.41*us);
const concentration=y=>Ca*Math.pow(
za/y*(h-y)/(h-za),P
);

const C=concentration(z);

out.textContent=[
'Rouse parameter: '+P.toFixed(6),
'Reference elevation: '+za.toExponential(5)+' m',
'Local concentration: '+C.toExponential(6),
'Mass concentration (quartz): '+(2650*C*1000).toFixed(4)+' mg/L',
'Maximum diffusivity: '+(0.41*us*h/4).toExponential(5)+' m²/s'
].join('\n');

const points=[];

for(let i=0;i&lt;=400;i++){
const y=za*Math.pow(h/za,i/400);
const c=concentration(Math.min(y,h));
const X=70+560*c/Ca;
const Y=280-240*y/h;
points.push(X.toFixed(3)+','+Y.toFixed(3));
}

document.getElementById('rouseCurve')
.setAttribute('points',points.join(' '));

document.getElementById('rousePoint')
.setAttribute('cx',70+560*C/Ca);

document.getElementById('rousePoint')
.setAttribute('cy',280-240*z/h);
">Calculate and plot concentration</button>

<pre id="rouseResult">Results appear here.</pre>

<svg viewBox="0 0 700 330" width="100%">

<g stroke="currentColor" opacity=".12">
<path d="M70 40H630 M70 100H630
M70 160H630 M70 220H630 M70 280H630"/>
<path d="M70 40V280 M210 40V280
M350 40V280 M490 40V280 M630 40V280"/>
</g>

<path d="M70 40V280H630"
stroke="currentColor" stroke-width="2" fill="none"/>

<polyline id="rouseCurve" points=""
stroke="#2563eb" stroke-width="3" fill="none"/>

<circle id="rousePoint" cx="70" cy="280"
r="5" fill="#dc2626"/>

<g fill="currentColor" font-size="13">
<text x="30" y="45">1.0</text>
<text x="30" y="105">0.75</text>
<text x="30" y="165">0.50</text>
<text x="30" y="225">0.25</text>
<text x="40" y="285">0</text>

<text x="70" y="300" text-anchor="middle">0</text>
<text x="210" y="300" text-anchor="middle">0.25</text>
<text x="350" y="300" text-anchor="middle">0.50</text>
<text x="490" y="300" text-anchor="middle">0.75</text>
<text x="630" y="300" text-anchor="middle">1.0</text>

<text x="350" y="325" text-anchor="middle">
Normalised concentration C/Cₐ
</text>

<text x="15" y="20">z/h</text>
</g>
</svg>

<p>Change settling velocity or shear velocity
to investigate the resulting concentration
distribution.</p>

</div>

<h2>9.26 Python: reusable Rouse profile</h2>

<p>This implementation makes water depth
an explicit function argument rather than
a global variable.</p>

<pre><code class="language-python">
import numpy as np


def rouse_number(
    ws,
    u_star,
    kappa=0.41,
    beta=1.0
):

    if min(ws, u_star, kappa, beta) &lt;= 0:
        raise ValueError("Positive parameters required")

    return ws/(beta*kappa*u_star)


def rouse_profile(z, h, za, Ca, P):
    if not np.all(np.isfinite([h, za, Ca, P])):
        raise ValueError("Non-finite profile parameters")

    if not np.all(np.isfinite(z)):
        raise ValueError("Invalid elevation values")


    if not 0 &lt; za &lt; h:
        raise ValueError("Require 0 &lt; za &lt; h")

    if not 0 &lt;= Ca &lt;= 1:
        raise ValueError("Invalid concentration")

    if P &lt;= 0:
        raise ValueError("Positive Rouse number required")

    z = np.asarray(z, dtype=float)

    if np.any((z &lt; za) | (z &gt; h)):
        raise ValueError("Elevation outside profile domain")

    ratio = (za/z)*(h-z)/(h-za)

    return Ca*ratio**P


h = 0.8
za = 6.4e-4
Ca = 2.68e-3

P = rouse_number(
    ws=0.005,
    u_star=0.023
)

C = rouse_profile(
    0.25, h, za, Ca, P
)

print("Rouse number:", P)
print("Concentration:", C)
print("Mass concentration:", 2650*C*1000, "mg/L")

assert np.isclose(
    rouse_profile(za, h, za, Ca, P),
    Ca
)

assert rouse_profile(
    h, h, za, Ca, P
) == 0
</code></pre>

<h2>9.27 Python: comparison of Rouse profiles</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

h = 0.8
za = 6.4e-4
Ca = 0.00268

z = np.geomspace(za, h, 2000)

for P in [0.2, 0.53, 1.0, 2.0, 4.0]:

    C = Ca*(
        (za/z)*(h-z)/(h-za)
    )**P

    plt.plot(
        C/Ca,
        z/h,
        label=f"P = {P}"
    )

plt.xlabel("Normalised concentration C/Ca")
plt.ylabel("Normalised elevation z/h")
plt.title("Effect of the Rouse parameter")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>9.28 Python: reference concentration model</h2>

<pre><code class="language-python">
import numpy as np


def reference_concentration(theta, theta_c):

    if theta_c &lt; 0:
        raise ValueError("Invalid critical stress")

    theta = np.asarray(theta, dtype=float)

    if np.any(theta &lt; 0):
        raise ValueError("Nonnegative stress required")

    excess = np.maximum(
        theta-theta_c,
        0
    )

    power = excess**1.75

    return (
        0.331*power
        /(1+0.72*power)
    )


theta = 0.1021

# Illustrative threshold.
# Use the prescribed threshold in an examination.

theta_c = 0.038

Ca = reference_concentration(
    theta, theta_c
)

print("Reference concentration:", Ca)

assert reference_concentration(
    0.01, 0.038
) == 0
</code></pre>

<h2>9.29 Python: suspended sediment discharge</h2>

<pre><code class="language-python">
import numpy as np
from scipy.integrate import quad

h = 0.8
za = 6.4e-4
Ca = 2.68e-3

us = 0.023
ws = 0.005

kappa = 0.41
P = ws/(kappa*us)

# Supplementary illustrative velocity model.
# This regularised profile is not a calibrated
# velocity law for the lecture example.

z0 = 2.5e-5


def velocity(z):

    return us/kappa*np.log1p(z/z0)


def concentration(z):

    return Ca*(
        za/z*(h-z)/(h-za)
    )**P


def sediment_flux(z):

    return velocity(z)*concentration(z)


qs, error = quad(
    sediment_flux,
    za,
    h,
    epsabs=1e-12,
    epsrel=1e-9
)

C_integral, _ = quad(
    concentration,
    za,
    h
)

C_mean = C_integral/(h-za)

width = 20.0
rho_p = 2650

Qs = width*qs
mass_rate = rho_p*Qs

print("Unit-width suspended load:", qs, "m²/s")
print("Mean concentration:", C_mean)
print("Total suspended load:", Qs, "m³/s")
print("Dry mass transport:", mass_rate, "kg/s")
print("Estimated integration error:", error)
</code></pre>

<h2>9.30 Python: integration convergence</h2>

<pre><code class="language-python">
import numpy as np

h = 0.8
za = 6.4e-4
Ca = 2.68e-3

us = 0.023
P = 0.005/(0.41*us)

z0 = 2.5e-5

for N in [50, 100, 200, 500, 1000, 5000]:

    z = np.geomspace(za, h, N)

    C = Ca*(
        za/z*(h-z)/(h-za)
    )**P

    u = us/0.41*np.log1p(z/z0)

    qs = np.trapezoid(u*C, z)

    print(N, qs)
</code></pre>

<p>Check that the predicted suspended
transport rate approaches a stable value
as vertical resolution increases.</p>

<h2>9.31 Limitations of the Rouse model</h2>

<ul>
<li>It assumes approximate vertical equilibrium.</li>
<li>It does not resolve individual turbulent eddies.</li>
<li>It assumes an idealised diffusivity distribution.</li>
<li>It requires a reference concentration closure.</li>
<li>It neglects strong sediment feedback on turbulence.</li>
<li>It is not valid at the bed singularity.</li>
<li>It may be unsuitable for cohesive or flocculating sediment.</li>
<li>It does not independently predict sediment supply.</li>
</ul>

<p>High sediment concentrations can modify
settling velocity, mixture density and
turbulent mixing.</p>

<p>Such conditions require more advanced
multiphase or concentration-dependent models.</p>

<h2>9.32 Examination practice</h2>

<details>
<summary>Question 1: Derive the Rouse concentration
profile from the vertical flux balance.</summary>

<p>Start with:</p>

\[
w_sC=-D_t\frac{dC}{dz}.
\]

<p>Substitute:</p>

\[
D_t=\kappa u_*z(1-z/h).
\]

<p>Separate variables, apply partial fractions,
integrate and impose C(za) = Ca.</p>

\[
\boxed{
C=C_a
\left[
\frac{z_a(h-z)}
{z(h-z_a)}
\right]^P
}
\]

</details>

<details>
<summary>Question 2: Calculate P for settling
velocity 0.02 m/s and shear velocity 0.05 m/s.</summary>

\[
P=\frac{0.02}{0.41(0.05)}.
\]

\[
\boxed{P=0.9756}
\]

</details>

<details>
<summary>Question 3: What happens to P if
shear velocity doubles?</summary>

\[
P=\frac{w_s}{\kappa u_*}.
\]

<p>For constant settling velocity, the
Rouse parameter decreases by a factor of two.</p>

</details>

<details>
<summary>Question 4: Why is the reference
concentration required?</summary>

<p>The governing equilibrium equation
determines the relative concentration
distribution but contains an integration
constant.</p>

<p>The reference concentration supplies
the boundary condition needed to determine
the absolute concentration.</p>

</details>

<details>
<summary>Question 5: Derive the elevation
of maximum turbulent diffusivity.</summary>

\[
D_t=\kappa u_*z(1-z/h).
\]

\[
\frac{dD_t}{dz}
=\kappa u_*(1-2z/h).
\]

\[
\boxed{z=h/2}
\]

</details>

<details>
<summary>Question 6: Why should suspended
transport not generally be calculated using
a single concentration measurement?</summary>

<p>Both velocity and concentration vary
vertically. Their product must be integrated
through the suspended transport region.</p>

\[
q_s=\int_{z_a}^{h}u(z)C(z)\,dz.
\]

</details>

<div class="chapter-summary">

\[
w_sC=-D_t\frac{dC}{dz}
\]

\[
D_t=\kappa u_*z(1-z/h)
\]

\[
P=\frac{w_s}{\kappa u_*}
\]

\[
C=C_a
\left[
\frac{z_a(h-z)}
{z(h-z_a)}
\right]^P
\]

\[
z_a=2d_{50}
\]

\[
C_a=
\frac{0.331\theta_e^{1.75}}
{1+0.72\theta_e^{1.75}}
\]

\[
q_s=\int_{z_a}^{h}u(z)C(z)\,dz
\]

\[
q_t=q_b+q_s
\]

\[
Q_t=bq_t
\]

</div>

`);
registerLesson(
"Sediment Transport · CIVE70075",
"Morphodynamics",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand morphological evolution of sedimentary systems.</li>
<li>Explain feedback between hydrodynamics and sediment transport.</li>
<li>Identify erosion, deposition and sediment equilibrium.</li>
<li>Understand bedforms and their migration.</li>
<li>Derive the Exner equation from sediment conservation.</li>
<li>Predict bed-level changes from sediment flux gradients.</li>
<li>Apply morphodynamic theory to rivers and coastal environments.</li>
<li>Implement a conservative numerical bed-evolution model.</li>
<li>Understand limitations of engineering morphodynamic models.</li>
</ul>
</div>

<h2>10.1 Introduction to morphodynamics</h2>

<p>Morphodynamics describes the evolution
of sedimentary environments through
interactions between fluid motion,
sediment transport and movable boundaries.</p>

<p>Examples include:</p>

<ul>
<li>River channel evolution.</li>
<li>Coastal erosion and accretion.</li>
<li>Estuarine sedimentation.</li>
<li>Seabed evolution.</li>
<li>Scour around offshore structures.</li>
<li>Migration of sediment bedforms.</li>
<li>Reservoir sedimentation.</li>
</ul>

<p>Unlike flow over a rigid boundary,
flow over a movable sediment bed can
change the geometry of its own domain.</p>

<h2>10.2 Morphodynamic feedback</h2>

<p>Hydrodynamic forces mobilise sediment.</p>

<p>Sediment transport changes bed elevation.</p>

<p>The modified bed geometry changes
water depth, velocity, turbulence and
bed shear stress.</p>

<p>These modified hydraulic conditions
produce further changes in sediment transport.</p>

<svg viewBox="0 0 700 400" width="100%">

<rect x="220" y="25" width="260" height="65"
rx="12" fill="#2563eb" fill-opacity=".12"
stroke="#2563eb"/>

<rect x="435" y="165" width="240" height="65"
rx="12" fill="#0d9488" fill-opacity=".12"
stroke="#0d9488"/>

<rect x="220" y="305" width="260" height="65"
rx="12" fill="#b45309" fill-opacity=".12"
stroke="#b45309"/>

<rect x="25" y="165" width="240" height="65"
rx="12" fill="#7c3aed" fill-opacity=".12"
stroke="#7c3aed"/>

<g stroke="currentColor" stroke-width="2.5" fill="none">

<path d="M480 57Q555 57 555 165
L548 153M555 165L562 153"/>

<path d="M555 230Q555 337 480 337
L492 330M480 337L492 344"/>

<path d="M220 337Q145 337 145 230
L138 242M145 230L152 242"/>

<path d="M145 165Q145 57 220 57
L208 50M220 57L208 64"/>

</g>

<g fill="currentColor" font-size="16" text-anchor="middle">

<text x="350" y="52">Hydrodynamics</text>
<text x="350" y="73" font-size="12">Velocity, depth and shear stress</text>

<text x="555" y="192">Sediment transport</text>
<text x="555" y="213" font-size="12">Bedload and suspended load</text>

<text x="350" y="332">Bed evolution</text>
<text x="350" y="353" font-size="12">Erosion and deposition</text>

<text x="145" y="192">Modified geometry</text>
<text x="145" y="213" font-size="12">Changing flow boundaries</text>

<text x="350" y="190" font-size="19">Morphodynamic</text>
<text x="350" y="215" font-size="19">feedback</text>

</g>

</svg>

<p>This feedback is fundamental to
river and coastal engineering.</p>

<h2>10.3 Hydrodynamics versus morphodynamics</h2>

<table>
<tr><th>Hydrodynamics</th><th>Morphodynamics</th></tr>
<tr>
<td>Studies fluid motion and forces.</td>
<td>Studies evolving sedimentary geometry.</td>
</tr>
<tr>
<td>May assume a fixed bed.</td>
<td>Requires a movable sediment bed.</td>
</tr>
<tr>
<td>Solves fluid conservation equations.</td>
<td>Combines fluid and sediment conservation.</td>
</tr>
<tr>
<td>Often involves shorter flow timescales.</td>
<td>Can involve longer bed-evolution timescales.</td>
</tr>
</table>

<p>The timescale separation is useful in
many engineering problems, but rapid scour
and extreme events can produce significant
bed changes over short periods.</p>

<h2>10.4 Erosion, deposition and equilibrium</h2>

<h3>Erosion</h3>

<p>Erosion occurs when sediment is removed
from the bed faster than it is deposited.</p>

<p>The bed elevation decreases.</p>

\[
\frac{\partial z_b}{\partial t}&lt;0.
\]

<h3>Deposition</h3>

<p>Deposition occurs when sediment accumulates
within the bed.</p>

<p>The bed elevation increases.</p>

\[
\frac{\partial z_b}{\partial t}&gt;0.
\]

<h3>Morphological equilibrium</h3>

<p>Under local morphological equilibrium,
there is no net bed elevation change.</p>

\[
\frac{\partial z_b}{\partial t}=0.
\]

<div class="definition">
<p>Morphological equilibrium does not
necessarily mean that sediment is stationary.</p>

<p>A river can transport substantial quantities
of sediment without changing its bed elevation
if incoming and outgoing sediment fluxes
are balanced.</p>
</div>

<h2>10.5 Sediment transport divergence</h2>

<p>Consider a river reach receiving
sediment transport from upstream.</p>

<p>Define:</p>

\[
q_{\mathrm{in}}=
\text{incoming unit-width sediment flux},
\]

\[
q_{\mathrm{out}}=
\text{outgoing unit-width sediment flux}.
\]

<p>If incoming transport exceeds outgoing
transport, sediment accumulates within
the reach, provided changes in suspended
storage are negligible.</p>

<p>If outgoing transport exceeds incoming
transport, sediment must be supplied
from local storage, potentially causing erosion.</p>

<svg viewBox="0 0 700 330" width="100%">

<rect x="20" y="20" width="320" height="280"
rx="10" fill="#0d9488" fill-opacity=".05"
stroke="#0d9488" stroke-opacity=".4"/>

<rect x="360" y="20" width="320" height="280"
rx="10" fill="#dc2626" fill-opacity=".05"
stroke="#dc2626" stroke-opacity=".4"/>

<path d="M40 210H320M380 210H660"
stroke="currentColor" stroke-dasharray="6 5"
opacity=".6"/>

<path d="M40 210Q180 120 320 210V260H40Z"
fill="#a68b6a" fill-opacity=".5"/>

<path d="M380 210Q520 280 660 210V280H380Z"
fill="#a68b6a" fill-opacity=".5"/>

<g fill="none" stroke="#2563eb" stroke-width="3">

<path d="M40 90H160L150 84M160 90L150 96"/>

<path d="M250 90H310L300 84M310 90L300 96"/>

<path d="M380 90H440L430 84M440 90L430 96"/>

<path d="M530 90H650L640 84M650 90L640 96"/>

</g>

<g fill="currentColor" font-size="14" text-anchor="middle">

<text x="180" y="45" fill="#0d9488">Deposition</text>
<text x="520" y="45" fill="#dc2626">Erosion</text>

<text x="100" y="78">Large inflow</text>
<text x="280" y="78">Small outflow</text>

<text x="410" y="78">Small inflow</text>
<text x="590" y="78">Large outflow</text>

<text x="180" y="185">Bed rises</text>
<text x="520" y="195">Bed lowers</text>

<text x="180" y="290">q in &gt; q out</text>
<text x="520" y="290">q out &gt; q in</text>

<text x="350" y="325">Sediment conservation</text>

</g>

</svg>

<h2>10.6 Bed porosity</h2>

<p>A sediment bed contains solid particles
and pore spaces between particles.</p>

<p>The total bulk bed volume is:</p>

\[
V_{\mathrm{bulk}}=V_s+V_v.
\]

<p>Define porosity:</p>

\[
\boxed{
p=\frac{V_v}{V_{\mathrm{bulk}}}
}
\]

<p>The solid volume fraction is:</p>

\[
1-p.
\]

<p>Therefore:</p>

\[
\boxed{
V_s=(1-p)V_{\mathrm{bulk}}
}
\]

<p>For the course's illustrative
sediment bed:</p>

\[
p\approx0.40.
\]

<p>Consequently, approximately 60 percent
of the bulk bed volume consists of
solid sediment.</p>

<p>Actual porosity depends on grain shape,
packing, sediment grading and consolidation.</p>

<h2>10.7 Worked example: solid and bulk volume</h2>

<div class="worked-example">

<p>Suppose 120 cubic metres of solid
sediment is deposited.</p>

\[
V_s=120\ \mathrm{m^3}.
\]

\[
p=0.40.
\]

<p>Bulk deposited volume:</p>

\[
V_{\mathrm{bulk}}
=
\frac{V_s}{1-p}.
\]

\[
V_{\mathrm{bulk}}
=
\frac{120}{0.60}.
\]

\[
\boxed{
V_{\mathrm{bulk}}=200\ \mathrm{m^3}
}
\]

<p>If the deposition is uniform over
an area of 1000 square metres:</p>

\[
\Delta z_b=
\frac{V_{\mathrm{bulk}}}{A}.
\]

\[
\boxed{\Delta z_b=0.20\ \mathrm m}
\]

</div>

<h2>10.8 Coordinate system</h2>

<p>Let x represent the downstream coordinate.</p>

<p>Let z represent the upward vertical coordinate.</p>

<p>Define bed elevation relative to a
fixed vertical datum:</p>

\[
z_b=z_b(x,t).
\]

<p>Define free-surface elevation:</p>

\[
\eta=\eta(x,t).
\]

<p>Local water depth is:</p>

\[
\boxed{h=\eta-z_b}
\]

<p>When the bed rises at a fixed
free-surface elevation, water depth decreases.</p>

<p>However, the free surface may also
respond to changes in bed geometry.</p>

<h2>10.9 Derivation of the Exner equation</h2>

<div class="derivation">

<h3>Step 1: Define a control volume</h3>

<p>Consider a sediment control volume
with streamwise length delta-x and
unit transverse width.</p>

<p>Let total unit-width sediment transport
rate be:</p>

\[
q_t=q_b+q_s.
\]

<p>Its units are:</p>

\[
[q_t]=\mathrm{m^2/s}.
\]

<h3>Step 2: Incoming sediment volume</h3>

<p>Over time interval delta-t:</p>

\[
V_{\mathrm{in}}=q_t(x)\Delta t.
\]

<p>Unit transverse width is implicit.</p>

<h3>Step 3: Outgoing sediment volume</h3>

\[
V_{\mathrm{out}}
=
q_t(x+\Delta x)\Delta t.
\]

<h3>Step 4: Sediment storage change</h3>

<p>Assume bed porosity remains constant
and changes in suspended sediment storage
are negligible.</p>

<p>The bulk bed volume change is:</p>

\[
\Delta V_{\mathrm{bulk}}
=
\Delta x\Delta z_b.
\]

<p>The solid sediment volume change is:</p>

\[
\Delta V_s=
(1-p)\Delta x\Delta z_b.
\]

<h3>Step 5: Apply conservation of sediment</h3>

\[
V_{\mathrm{in}}-V_{\mathrm{out}}
=
\Delta V_s.
\]

<p>Substituting:</p>

\[
q_t(x)\Delta t
-
q_t(x+\Delta x)\Delta t
=
(1-p)\Delta x\Delta z_b.
\]

<h3>Step 6: Rearrange</h3>

\[
(1-p)\Delta x\Delta z_b
+
[q_t(x+\Delta x)-q_t(x)]\Delta t
=0.
\]

<p>Divide by delta-x times delta-t:</p>

\[
(1-p)\frac{\Delta z_b}{\Delta t}
+
\frac{q_t(x+\Delta x)-q_t(x)}
{\Delta x}
=0.
\]

<h3>Step 7: Take the differential limit</h3>

\[
\Delta x\to0,
\qquad
\Delta t\to0.
\]

<p>Therefore:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_t}{\partial x}
=0
}
\]

<p>This is the one-dimensional Exner
sediment conservation equation under
the stated assumptions.</p>

</div>

<h2>10.10 Physical interpretation of Exner</h2>

<p>Rearrange the Exner equation:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}
=
-\frac1{1-p}
\frac{\partial q_t}{\partial x}
}
\]

<table>
<tr><th>Sediment flux gradient</th><th>Bed response</th></tr>
<tr>
<td>\(\partial q_t/\partial x&gt;0\)</td>
<td>Erosion.</td>
</tr>
<tr>
<td>\(\partial q_t/\partial x&lt;0\)</td>
<td>Deposition.</td>
</tr>
<tr>
<td>\(\partial q_t/\partial x=0\)</td>
<td>No local bed-level change.</td>
</tr>
</table>

<div class="exam-tip">
<p>The magnitude of sediment transport alone
does not determine whether erosion or
deposition occurs.</p>

<p>The spatial gradient of sediment transport
determines bed evolution in the simplified
Exner framework.</p>
</div>

<h2>10.11 Dimensional verification</h2>

<p>Consider the bed evolution term:</p>

\[
\left[
(1-p)\frac{\partial z_b}{\partial t}
\right]
=
\mathrm{m/s}.
\]

<p>The sediment flux gradient has units:</p>

\[
\left[
\frac{\partial q_t}{\partial x}
\right]
=
\frac{\mathrm{m^2/s}}{\mathrm m}.
\]

\[
=\mathrm{m/s}.
\]

<p>Both terms are dimensionally consistent.</p>

<h2>10.12 Worked example: deposition</h2>

<div class="worked-example">

<p>Consider a river reach:</p>

\[
L=100\ \mathrm m.
\]

\[
q_{\mathrm{in}}
=
2.0\times10^{-4}\ \mathrm{m^2/s}.
\]

\[
q_{\mathrm{out}}
=
1.0\times10^{-4}\ \mathrm{m^2/s}.
\]

\[
p=0.40.
\]

<p>Determine the average bed elevation
change after 24 hours, assuming constant
sediment fluxes.</p>

<h3>Step 1: Sediment flux gradient</h3>

\[
\frac{\partial q_t}{\partial x}
\approx
\frac{q_{\mathrm{out}}-q_{\mathrm{in}}}{L}.
\]

\[
=
\frac{10^{-4}-2\times10^{-4}}{100}.
\]

\[
\boxed{
\frac{\partial q_t}{\partial x}
=-10^{-6}\ \mathrm{m/s}
}
\]

<h3>Step 2: Bed elevation rate</h3>

\[
\frac{\partial z_b}{\partial t}
=
-\frac{-10^{-6}}{0.60}.
\]

\[
\boxed{
\frac{\partial z_b}{\partial t}
=
1.6667\times10^{-6}\ \mathrm{m/s}
}
\]

<h3>Step 3: Convert time</h3>

\[
\Delta t=24(3600)=86400\ \mathrm s.
\]

<h3>Step 4: Calculate bed elevation change</h3>

\[
\Delta z_b=
1.6667\times10^{-6}(86400).
\]

\[
\boxed{\Delta z_b=0.144\ \mathrm m}
\]

<p>The bed rises by an average of
14.4 centimetres.</p>

<p>This is a constant-flux estimate.
It neglects feedback from the evolving bed.</p>

</div>

<h2>10.13 Worked example: erosion</h2>

<div class="worked-example">

\[
L=200\ \mathrm m,
\]

\[
q_{\mathrm{in}}=3\times10^{-5}\ \mathrm{m^2/s},
\]

\[
q_{\mathrm{out}}=9\times10^{-5}\ \mathrm{m^2/s},
\]

\[
p=0.35.
\]

<p>Determine the average bed change
after six hours.</p>

\[
\frac{\partial q_t}{\partial x}
=
\frac{6\times10^{-5}}{200}.
\]

\[
=3\times10^{-7}\ \mathrm{m/s}.
\]

<p>Using Exner:</p>

\[
\frac{\partial z_b}{\partial t}
=
-\frac{3\times10^{-7}}{0.65}.
\]

\[
=-4.6154\times10^{-7}\ \mathrm{m/s}.
\]

<p>Over six hours:</p>

\[
\Delta z_b=
-4.6154\times10^{-7}(21600).
\]

\[
\boxed{\Delta z_b\approx-0.00997\ \mathrm m}
\]

<p>The bed lowers by approximately
one centimetre.</p>

</div>

<h2>10.14 Effect of porosity on bed evolution</h2>

<p>From Exner:</p>

\[
\frac{\partial z_b}{\partial t}
=
-\frac1{1-p}
\frac{\partial q_t}{\partial x}.
\]

<p>For a prescribed sediment flux gradient,
increasing porosity increases the magnitude
of bed elevation change.</p>

<p>This occurs because a given solid
sediment volume occupies a larger
bulk volume when pore space increases.</p>

<p>Compare two beds:</p>

\[
p_1=0.30,
\qquad
p_2=0.45.
\]

<p>The ratio of bed elevation rates is:</p>

\[
\frac{
|\partial z_{b,2}/\partial t|
}{
|\partial z_{b,1}/\partial t|
}
=
\frac{1-p_1}{1-p_2}.
\]

\[
=\frac{0.70}{0.55}.
\]

\[
\boxed{\text{Ratio}\approx1.273}
\]

<p>The more porous bed experiences
approximately 27.3 percent greater
elevation change for the same solid
sediment flux imbalance.</p>

<h2>10.15 Exner equation using the chain rule</h2>

<p>The lecture introduces sediment transport
as a function of flow velocity:</p>

\[
q_t=q_t(U).
\]

<p>Using the chain rule:</p>

\[
\frac{\partial q_t}{\partial x}
=
\frac{dq_t}{dU}
\frac{\partial U}{\partial x}.
\]

<p>Substituting into Exner:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{dq_t}{dU}
\frac{\partial U}{\partial x}
=0
}
\]

<p>If sediment transport capacity increases
with velocity:</p>

\[
\frac{dq_t}{dU}&gt;0,
\]

<p>then flow acceleration tends to
promote erosion, while flow deceleration
tends to promote deposition.</p>

<p>This conclusion assumes that other
controlling quantities remain fixed
or are represented consistently in
the velocity-dependent transport closure.</p>

<h2>10.16 General transport dependence</h2>

<p>In real sediment transport problems,
the transport rate may depend on
several hydraulic and sediment properties:</p>

\[
q_t=q_t(U,h,d_{50},S,\ldots).
\]

<p>The full spatial derivative can therefore
contain several contributions:</p>

\[
\frac{\partial q_t}{\partial x}
=
\frac{\partial q_t}{\partial U}
\frac{\partial U}{\partial x}
+
\frac{\partial q_t}{\partial h}
\frac{\partial h}{\partial x}
+
\frac{\partial q_t}{\partial d_{50}}
\frac{\partial d_{50}}{\partial x}
+
\cdots.
\]

<p>Velocity alone may not determine
sediment transport gradients.</p>

<h2>10.17 Course example: river widening</h2>

<p>Consider a river that widens and then
returns to its original width.</p>

<p>Assume approximately constant discharge,
similar flow depth and a transport
capacity that increases with mean velocity.</p>

<svg viewBox="0 0 700 380" width="100%">

<path d="M30 90H170
Q230 90 280 45
H440
Q490 45 540 90
H670
V170
H540
Q490 170 440 215
H280
Q230 215 170 170
H30Z"
fill="#3b82f6" fill-opacity=".14"
stroke="#2563eb" stroke-width="2"/>

<g stroke="#2563eb" stroke-width="2.5" fill="none">

<path d="M50 130H145L135 124M145 130L135 136"/>

<path d="M320 130H375L365 124M375 130L365 136"/>

<path d="M550 130H650L640 124M650 130L640 136"/>

</g>

<path d="M30 300H670"
stroke="currentColor" stroke-dasharray="6 5"
opacity=".5"/>

<path d="M30 300H150
Q220 300 280 270
Q360 270 420 285
Q480 335 540 310
Q600 300 670 300
V350H30Z"
fill="#a68b6a" fill-opacity=".45"
stroke="#92734f" stroke-width="2"/>

<g fill="currentColor" font-size="14" text-anchor="middle">

<text x="350" y="20">Plan view</text>

<text x="100" y="75">Narrow</text>
<text x="350" y="35">Wide</text>
<text x="600" y="75">Narrow</text>

<text x="220" y="240" fill="#0d9488">Deceleration</text>
<text x="500" y="240" fill="#dc2626">Acceleration</text>

<text x="280" y="260" fill="#0d9488">Deposition</text>
<text x="490" y="345" fill="#dc2626">Erosion</text>

<text x="350" y="375">Conceptual longitudinal bed response</text>

</g>

</svg>

<h3>Step 1: Apply continuity</h3>

\[
Q=Ubh.
\]

<p>For constant discharge and approximately
constant water depth:</p>

\[
U=\frac Q{bh}.
\]

<p>Therefore:</p>

\[
U\propto\frac1b.
\]

<h3>Step 2: Entering the wider reach</h3>

<p>Channel width increases and mean
velocity decreases.</p>

\[
\frac{\partial U}{\partial x}&lt;0.
\]

<p>Under the lecture's simplified
unit-width transport interpretation:</p>

\[
\frac{dq_t}{dU}&gt;0.
\]

<p>Hence:</p>

\[
\frac{\partial q_t}{\partial x}&lt;0.
\]

<p>Exner predicts:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}&gt;0
}
\]

<p>Deposition is expected.</p>

<h3>Step 3: Uniform wider reach</h3>

<p>If velocity and transport remain
approximately constant:</p>

\[
\frac{\partial q_t}{\partial x}\approx0.
\]

<p>The simplified model predicts little
local bed elevation change.</p>

<h3>Step 4: Leaving the wider reach</h3>

<p>Channel width decreases and flow accelerates.</p>

\[
\frac{\partial U}{\partial x}&gt;0.
\]

<p>The sediment transport capacity increases.</p>

<p>Exner predicts:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}&lt;0
}
\]

<p>Erosion is expected.</p>

<div class="warning">
<p>This is a qualitative illustration.</p>

<p>A quantitative variable-width channel
calculation must conserve total sediment
discharge rather than simply applying
the constant-width equation to unit-width
transport gradients.</p>

<p>Water depth, secondary circulation,
flow separation and sediment supply
may also affect the actual pattern.</p>
</div>

<h2>10.18 Exner equation for variable channel width</h2>

<p>Let channel width be a prescribed,
time-independent function b(x).</p>

<p>Total sediment transport rate is:</p>

\[
Q_t=bq_t.
\]

<p>For laterally uniform bed evolution,
sediment conservation gives:</p>

\[
\boxed{
(1-p)b\frac{\partial z_b}{\partial t}
+
\frac{\partial(bq_t)}{\partial x}
=0
}
\]

<p>Expanding the product derivative:</p>

\[
(1-p)b\frac{\partial z_b}{\partial t}
+
b\frac{\partial q_t}{\partial x}
+
q_t\frac{\partial b}{\partial x}
=0.
\]

<p>Dividing by width:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_t}{\partial x}
+
\frac{q_t}{b}\frac{\partial b}{\partial x}
=0
}
\]

<p>The final term accounts for
the streamwise variation of channel width.</p>

<p>Additional terms may be required when
channel banks migrate or width changes
with time.</p>

<h2>10.19 Two-dimensional Exner equation</h2>

<p>In coastal and river environments,
sediment can move in both horizontal
directions.</p>

<p>Define the sediment transport vector:</p>

\[
\mathbf q_t=
(q_{tx},q_{ty}).
\]

<p>For constant bed porosity and negligible
changes in suspended storage:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\nabla_h\cdot\mathbf q_t=0
}
\]

<p>Expanding the horizontal divergence:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_{tx}}{\partial x}
+
\frac{\partial q_{ty}}{\partial y}
=0
}
\]

<p>This equation forms a basis for
depth-averaged coastal morphodynamic models.</p>

<h2>10.20 Suspended sediment storage</h2>

<p>The simplified Exner equation using
total sediment transport assumes that
changes in suspended sediment storage
are negligible.</p>

<p>Define suspended sediment volume
per unit horizontal area:</p>

\[
M_s=\int_{z_b}^{\eta}C\,dz.
\]

<p>Its units are metres of solid sediment
volume per unit horizontal area.</p>

<p>For a constant-width system without
external sediment sources:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial M_s}{\partial t}
+
\frac{\partial(q_b+q_s)}{\partial x}
=0
}
\]

<p>When suspended storage changes slowly:</p>

\[
\frac{\partial M_s}{\partial t}\approx0,
\]

<p>the simpler total-load Exner equation
is recovered.</p>

<h2>10.21 Erosion and deposition exchange</h2>

<p>Define erosion flux E as the solid
sediment volume transferred from the
bed into suspension per unit area per
unit time.</p>

<p>Define deposition flux D as the reverse
transfer from suspension to the bed.</p>

<p>Both fluxes have units of metres per second.</p>

<p>The bed conservation equation becomes:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_b}{\partial x}
=
D-E
}
\]

<p>The suspended sediment balance is:</p>

\[
\boxed{
\frac{\partial M_s}{\partial t}
+
\frac{\partial q_s}{\partial x}
=
E-D
}
\]

<p>Adding these equations eliminates
the internal exchange terms:</p>

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial M_s}{\partial t}
+
\frac{\partial(q_b+q_s)}{\partial x}
=0.
\]

<p>This verifies conservation of total
sediment within the combined system.</p>

<h2>10.22 Deposition flux</h2>

<p>A simple dilute-suspension deposition
closure is:</p>

\[
\boxed{D=w_sC_b}
\]

<p>Here Cb represents an appropriate
near-bed concentration.</p>

<p>The units are:</p>

\[
[D]=(\mathrm{m/s})(1)=\mathrm{m/s}.
\]

<p>For cohesive sediment, additional
deposition efficiency or stress-dependent
closures may be necessary.</p>

<h2>10.23 Erosion flux</h2>

<p>A supplementary illustrative erosion
closure is:</p>

\[
E=
M_e
\max\left(
\frac{\tau_b}{\tau_{ce}}-1,0
\right).
\]

<p>Here:</p>

<ul>
<li>Me is an empirical volumetric erosion coefficient in m/s.</li>
<li>Tau-b is the applied bed shear stress.</li>
<li>Tau-ce is a critical erosion stress.</li>
</ul>

<p>This is a simplified threshold-based
exchange model, not a universal erosion law.</p>

<p>When using a mass-based erosion coefficient,
convert mass flux to solid volume flux
before combining it with Exner.</p>

<h2>10.24 Bedforms</h2>

<p>Bedforms are spatial variations in
sediment bed elevation produced through
interaction between flow and sediment transport.</p>

<p>Common bedforms include ripples,
dunes, plane beds and antidunes.</p>

<svg viewBox="0 0 700 420" width="100%">

<g fill="#a68b6a" fill-opacity=".35"
stroke="#92734f" stroke-width="2">

<path d="M30 90
Q50 70 70 90
Q90 70 110 90
Q130 70 150 90
Q170 70 190 90
Q210 70 230 90
Q250 70 270 90
Q290 70 310 90
Q330 70 350 90
V120H30Z"/>

<path d="M370 90
Q420 30 460 50
L490 90
Q540 30 580 50
L610 90H670V120H370Z"/>

<path d="M30 270H350V310H30Z"/>

<path d="M370 270
Q410 210 450 270
Q490 330 530 270
Q570 210 610 270
Q640 300 670 270
V330H370Z"/>

</g>

<g stroke="#2563eb" stroke-width="2" fill="none">

<path d="M30 35H350"/>

<path d="M370 20H670"/>

<path d="M30 200H350"/>

<path d="M370 210
Q410 150 450 210
Q490 270 530 210
Q570 150 610 210
Q640 240 670 210"/>

</g>

<g fill="currentColor" font-size="15" text-anchor="middle">

<text x="190" y="145">Ripples</text>
<text x="520" y="145">Dunes</text>

<text x="190" y="350">Plane bed</text>
<text x="520" y="350">Antidunes</text>

<text x="350" y="395">Conceptual bedform geometries</text>
<text x="350" y="415" font-size="12">Not drawn to scale</text>

</g>

</svg>

<h3>Ripples</h3>

<p>Relatively small bed undulations
associated with sediment movement
and near-bed flow interactions.</p>

<h3>Dunes</h3>

<p>Larger bedforms often associated with
subcritical open-channel flow.</p>

<p>Dunes can generate flow separation
and additional form resistance.</p>

<h3>Plane bed</h3>

<p>A comparatively flat sediment bed.</p>

<p>Plane-bed conditions can occur under
different transport intensities.</p>

<h3>Antidunes</h3>

<p>Bedforms associated with strong
free-surface interaction, commonly
under near-critical or supercritical flow.</p>

<p>They can exhibit upstream migration.</p>

<h2>10.25 Froude number and bedforms</h2>

<p>The Froude number is:</p>

\[
\boxed{
Fr=\frac U{\sqrt{gh}}
}
\]

<p>It measures the ratio of mean flow
velocity to shallow-water gravity-wave speed.</p>

<p>For subcritical flow:</p>

\[
Fr&lt;1.
\]

<p>Gravity-wave disturbances can propagate
upstream relative to the bed.</p>

<p>For supercritical flow:</p>

\[
Fr&gt;1.
\]

<p>Small shallow-water disturbances
cannot propagate upstream against
the mean flow.</p>

<p>Bedform classification depends on
Froude number, sediment size, transport
intensity and hydraulic conditions.</p>

<p>Froude number alone is not sufficient
to uniquely identify a bedform regime.</p>

<h2>10.26 Bedform migration</h2>

<p>Consider a travelling bedform:</p>

\[
z_b(x,t)=f(x-c_bt).
\]

<p>Here cb is the bedform migration speed.</p>

<p>Differentiate with respect to time:</p>

\[
\frac{\partial z_b}{\partial t}
=
-c_bf'(x-c_bt).
\]

<p>Differentiate with respect to position:</p>

\[
\frac{\partial z_b}{\partial x}
=
f'(x-c_bt).
\]

<p>Therefore:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}
=
-c_b\frac{\partial z_b}{\partial x}
}
\]

<p>Substitute into Exner:</p>

\[
-(1-p)c_b
\frac{\partial z_b}{\partial x}
+
\frac{\partial q_t}{\partial x}
=0.
\]

<p>Rearranging:</p>

\[
\frac{\partial q_t}{\partial x}
=
(1-p)c_b
\frac{\partial z_b}{\partial x}.
\]

<p>Integrating with respect to x:</p>

\[
\boxed{
q_t=(1-p)c_bz_b+K
}
\]

<p>This relationship applies to an idealised
bedform migrating without changing shape.</p>

<h2>10.27 Estimating bedform migration speed</h2>

<p>For two locations within a steadily
migrating bedform:</p>

\[
q_{t,2}-q_{t,1}
=
(1-p)c_b(z_{b,2}-z_{b,1}).
\]

<p>Solving for migration speed:</p>

\[
\boxed{
c_b=
\frac{q_{t,2}-q_{t,1}}
{(1-p)(z_{b,2}-z_{b,1})}
}
\]

<div class="worked-example">

\[
\Delta q_t=3\times10^{-5}\ \mathrm{m^2/s},
\]

\[
\Delta z_b=0.15\ \mathrm m,
\qquad
p=0.40.
\]

\[
c_b=
\frac{3\times10^{-5}}
{0.60(0.15)}.
\]

\[
\boxed{
c_b=3.333\times10^{-4}\ \mathrm{m/s}
}
\]

<p>Converting to metres per day:</p>

\[
c_b=3.333\times10^{-4}(86400).
\]

\[
\boxed{c_b=28.8\ \mathrm{m/day}}
\]

<p>This is an illustrative calculation
using a prescribed transport difference,
not a general prediction of dune speed.</p>

</div>

<h2>10.28 Bed slope effects</h2>

<p>Gravity tends to promote sediment
movement down a sloping bed.</p>

<p>A simplified supplementary transport
closure can represent this tendency as:</p>

\[
\boxed{
q_t=q_{\mathrm{hyd}}
-K_s\frac{\partial z_b}{\partial x}
}
\]

<p>Here Ks is a positive sediment
slope-transport coefficient with
units of square metres per second.</p>

<p>Substitute into Exner:</p>

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_{\mathrm{hyd}}}{\partial x}
-
K_s\frac{\partial^2z_b}{\partial x^2}
=0.
\]

<p>Assuming Ks is spatially constant:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}
=
-\frac1{1-p}
\frac{\partial q_{\mathrm{hyd}}}{\partial x}
+
\frac{K_s}{1-p}
\frac{\partial^2z_b}{\partial x^2}
}
\]

<p>The final term has the mathematical
form of a diffusion equation.</p>

<p>It tends to smooth sharp bed-elevation
variations in this idealised model.</p>

<h2>10.29 Morphological diffusion</h2>

<p>Define morphological diffusivity:</p>

\[
\boxed{
D_m=\frac{K_s}{1-p}
}
\]

<p>If hydrodynamic sediment transport
is spatially uniform:</p>

\[
\frac{\partial q_{\mathrm{hyd}}}{\partial x}=0.
\]

<p>The simplified bed evolution equation is:</p>

\[
\boxed{
\frac{\partial z_b}{\partial t}
=
D_m\frac{\partial^2z_b}{\partial x^2}
}
\]

<p>This demonstrates how a slope-dependent
transport closure can lead to smoothing
of bed disturbances.</p>

<p>It does not describe every bedform
instability or real sediment transport process.</p>

<h2>10.30 Hydraulic and morphological timescales</h2>

<p>A characteristic hydraulic timescale is:</p>

\[
T_h=\frac LU.
\]

<p>For a representative bed elevation
change Z and sediment flux variation
delta-q:</p>

\[
\frac{Z}{T_m}
\sim
\frac{\Delta q_t}{(1-p)L}.
\]

<p>Therefore:</p>

\[
\boxed{
T_m\sim
\frac{(1-p)LZ}{\Delta q_t}
}
\]

<p>When the morphological timescale is
much greater than the hydraulic timescale,
a quasi-steady hydraulic approximation
may be appropriate.</p>

<p>However, the validity of this assumption
must be assessed for each problem.</p>

<h2>10.31 Numerical discretisation of Exner</h2>

<p>Divide the streamwise domain into
finite-volume cells of width delta-x.</p>

<p>Let the cell-averaged bed elevation be:</p>

\[
z_{b,i}^{n}.
\]

<p>Let sediment fluxes at the left and
right cell faces be:</p>

\[
q_{i-1/2}^{n},
\qquad
q_{i+1/2}^{n}.
\]

<p>Integrate Exner over cell i:</p>

\[
(1-p)\Delta x
\frac{dz_{b,i}}{dt}
+
q_{i+1/2}-q_{i-1/2}
=0.
\]

<p>Using forward Euler time integration:</p>

\[
(1-p)\Delta x
\frac{z_{b,i}^{n+1}-z_{b,i}^{n}}
{\Delta t}
+
q_{i+1/2}^{n}-q_{i-1/2}^{n}
=0.
\]

<p>Rearranging:</p>

\[
\boxed{
z_{b,i}^{n+1}
=
z_{b,i}^{n}
-
\frac{\Delta t}
{(1-p)\Delta x}
\left(
q_{i+1/2}^{n}-q_{i-1/2}^{n}
\right)
}
\]

<p>This conservative finite-volume update
is a fundamental numerical approach
to sediment bed evolution.</p>

<h2>10.32 Discrete sediment conservation</h2>

<p>Multiply the numerical update by
the solid fraction and cell width:</p>

\[
(1-p)\Delta x
(z_{b,i}^{n+1}-z_{b,i}^{n})
=
-\Delta t
(q_{i+1/2}^{n}-q_{i-1/2}^{n}).
\]

<p>Sum over all cells:</p>

\[
(1-p)\Delta x
\sum_i
(z_{b,i}^{n+1}-z_{b,i}^{n})
=
-\Delta t
\sum_i
(q_{i+1/2}^{n}-q_{i-1/2}^{n}).
\]

<p>All internal face fluxes cancel
because neighbouring cells share
the same face flux.</p>

<p>Therefore:</p>

\[
\boxed{
\Delta V_s
=
\Delta t
(q_{\mathrm{in}}-q_{\mathrm{out}})
}
\]

<p>The equation is expressed per unit
transverse width.</p>

<p>Conservation requires using a single
consistent numerical flux at each
shared cell face.</p>

<h2>10.33 Numerical stability</h2>

<p>For the simplified morphological
diffusion equation:</p>

\[
\frac{\partial z_b}{\partial t}
=
D_m\frac{\partial^2z_b}{\partial x^2},
\]

<p>the explicit central-difference scheme
has the diffusion stability parameter:</p>

\[
r=\frac{D_m\Delta t}{\Delta x^2}.
\]

<p>For the standard one-dimensional
explicit diffusion scheme:</p>

\[
\boxed{r\le\frac12}
\]

<p>Therefore:</p>

\[
\boxed{
\Delta t\le
\frac{\Delta x^2}{2D_m}
}
\]

<p>This condition applies to the stated
diffusion model and numerical scheme.</p>

<p>General coupled hydrodynamic and
morphodynamic models require additional
stability considerations.</p>

<h2>10.34 Morphological acceleration factor</h2>

<p>Some morphodynamic simulations use
an acceleration factor to represent
longer bed-evolution periods with
shorter hydraulic simulations.</p>

<p>A simplified accelerated update is:</p>

\[
\frac{\partial z_b}{\partial t}
=
-\frac{M_f}{1-p}
\frac{\partial q_t}{\partial x}.
\]

<p>Here Mf is the morphological factor.</p>

<p>When Mf equals one, no acceleration
is applied.</p>

<p>Larger factors can reduce computational
cost but may distort feedback, stability
and the sequence of physical events.</p>

<div class="warning">
<p>A morphological acceleration factor
must be justified through sensitivity
analysis and physical validation.</p>

<p>It is not simply a universal multiplier
for predicting long-term bed evolution.</p>
</div>

<h2>10.35 Interactive Exner calculator</h2>

<div class="worked-example">

<label>Reach length (m)</label>
<input id="exL" type="number" value="100">

<label>Channel width (m)</label>
<input id="exB" type="number" value="20">

<label>Incoming sediment flux (m²/s)</label>
<input id="exIn" type="number" value="0.0002" step="0.00001">

<label>Outgoing sediment flux (m²/s)</label>
<input id="exOut" type="number" value="0.0001" step="0.00001">

<label>Bed porosity</label>
<input id="exP" type="number" value="0.4" step="0.05">

<label>Duration (hours)</label>
<input id="exT" type="number" value="24">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const L=get('exL');
const b=get('exB');
const qi=get('exIn');
const qo=get('exOut');
const p=get('exP');
const t=get('exT')*3600;
const out=document.getElementById('exResult');

if(!(L&gt;0 &amp;&amp; b&gt;0 &amp;&amp; p&gt;=0
&amp;&amp; p&lt;1 &amp;&amp; t&gt;=0)){
out.textContent='Invalid geometry, duration or porosity.';
return;
}

const gradient=(qo-qi)/L;
const rate=-gradient/(1-p);
const dz=rate*t;
const Vs=(qi-qo)*b*t;
const Vbulk=Vs/(1-p);
const mass=2650*Vs;

const state=dz&gt;0?'Deposition':
dz&lt;0?'Erosion':'No net bed change';

out.textContent=[
'Bed response: '+state,
'Sediment flux gradient: '+gradient.toExponential(6)+' m/s',
'Bed elevation rate: '+rate.toExponential(6)+' m/s',
'Bed elevation change: '+dz.toFixed(6)+' m',
'Solid sediment storage change: '+Vs.toFixed(4)+' m³',
'Bulk bed volume change: '+Vbulk.toFixed(4)+' m³',
'Dry sediment mass change (quartz): '+(mass/1000).toFixed(4)+' tonnes'
].join('\n');

const Y=180-Math.max(-70,Math.min(70,dz*300));

document.getElementById('exBed')
.setAttribute('d','M60 180 Q350 '+(2*Y-180)+' 640 180 V270 H60 Z');

document.getElementById('exState')
.textContent=state+' | Average bed change: '+dz.toFixed(4)+' m';
">Calculate bed evolution</button>

<pre id="exResult">Results appear here.</pre>

<svg viewBox="0 0 700 320" width="100%">

<rect x="60" y="35" width="580" height="235"
fill="#3b82f6" fill-opacity=".10"/>

<path d="M60 35H640"
stroke="#2563eb" stroke-width="2"/>

<path id="exBed"
d="M60 180H640V270H60Z"
fill="#a68b6a" fill-opacity=".5"
stroke="#92734f" stroke-width="2"/>

<path d="M60 180H640"
stroke="currentColor" stroke-width="1.5"
stroke-dasharray="6 5"/>

<g stroke="#2563eb" stroke-width="2.5" fill="none">

<path d="M75 90H200L190 84M200 90L190 96"/>

<path d="M500 90H625L615 84M625 90L615 96"/>

</g>

<g fill="currentColor" font-size="14">

<text x="80" y="75">Incoming sediment</text>
<text x="480" y="75">Outgoing sediment</text>

<text x="350" y="295" text-anchor="middle"
id="exState">Calculate to update bed profile</text>

<text x="350" y="315" text-anchor="middle"
font-size="12">Conceptual bed shape, not a resolved spatial solution</text>

</g>

</svg>

<p>The calculator assumes constant width,
constant porosity and negligible changes
in suspended sediment storage.</p>

</div>

<h2>10.36 Python: reusable Exner update</h2>

<pre><code class="language-python">
import numpy as np


def exner_step(zb, q_faces, dx, dt, porosity):
    if not np.all(np.isfinite([dx, dt, porosity])):
        raise ValueError("Non-finite numerical parameters")


    zb = np.asarray(zb, dtype=float)

    q_faces = np.asarray(
        q_faces,
        dtype=float
    )

    if zb.ndim != 1:
        raise ValueError("Bed must be one-dimensional")

    if q_faces.shape != (len(zb)+1,):
        raise ValueError("N cells require N+1 face fluxes")

    if not 0 &lt;= porosity &lt; 1:
        raise ValueError("Invalid porosity")

    if dx &lt;= 0 or dt &lt; 0:
        raise ValueError("Invalid grid or time step")

    if not np.all(np.isfinite(zb)):
        raise ValueError("Invalid bed elevations")

    if not np.all(np.isfinite(q_faces)):
        raise ValueError("Invalid sediment fluxes")

    divergence = np.diff(q_faces)/dx

    return (
        zb
        -dt*divergence/(1-porosity)
    )


N = 100

L = 100.0
dx = L/N

dt = 3600.0

p = 0.4

zb = np.zeros(N)

q_faces = np.linspace(
    2e-4,
    1e-4,
    N+1
)

zb_new = exner_step(
    zb,
    q_faces,
    dx,
    dt,
    p
)

print("Average bed change:", zb_new.mean())

actual_storage = (
    (1-p)*dx
    *np.sum(zb_new-zb)
)

expected_storage = (
    dt*(q_faces[0]-q_faces[-1])
)

print("Actual storage:", actual_storage)
print("Expected storage:", expected_storage)

assert np.isclose(
    actual_storage,
    expected_storage
)
</code></pre>

<h2>10.37 Python: river widening and narrowing</h2>

<p>This supplementary numerical example
uses variable-width sediment conservation
and a prescribed hydraulic velocity field.</p>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 1000.0
N = 400

dx = L/N

xf = np.linspace(0, L, N+1)
xc = 0.5*(xf[:-1]+xf[1:])

p = 0.4

Q = 120.0
h = 3.0

# Prescribed smooth channel widening.

def width(x):

    return (
        20
        +20*np.exp(
            -((x-500)/160)**2
        )
    )


bf = width(xf)
bc = width(xc)

U = Q/(bf*h)

# Illustrative velocity-dependent
# transport closure.
#
# A has units s²/m for m = 3.

A = 1e-5
m = 3

qt = A*U**m

# Total solid sediment discharge.

Qt = bf*qt

# Variable-width Exner equation.

bed_rate = (
    -np.diff(Qt)
    /((1-p)*bc*dx)
)

duration = 6*3600

zb = duration*bed_rate

# Verify sediment conservation.

storage = np.sum(
    (1-p)*bc*dx*zb
)

boundary_balance = (
    duration*(Qt[0]-Qt[-1])
)

assert np.isclose(
    storage,
    boundary_balance,
    atol=1e-8
)

plt.plot(xf, bf)

plt.xlabel("Distance (m)")
plt.ylabel("Channel width (m)")
plt.title("Prescribed channel geometry")
plt.grid(alpha=0.3)
plt.show()

plt.plot(xf, U)

plt.xlabel("Distance (m)")
plt.ylabel("Mean velocity (m/s)")
plt.title("Flow velocity through widening")
plt.grid(alpha=0.3)
plt.show()

plt.plot(xc, zb)

plt.axhline(0, linestyle="--")

plt.fill_between(
    xc,
    0,
    zb,
    where=zb &gt;= 0,
    alpha=0.25,
    label="Deposition"
)

plt.fill_between(
    xc,
    0,
    zb,
    where=zb &lt; 0,
    alpha=0.25,
    label="Erosion"
)

plt.xlabel("Distance (m)")
plt.ylabel("Bed elevation change (m)")
plt.title("Predicted initial morphological response")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The transport coefficient is illustrative,
not calibrated to a particular river.</p>

<p>The velocity field remains prescribed,
so this is an initial-response model
rather than a fully coupled simulation.</p>

<h2>10.38 Python: morphological diffusion simulation</h2>

<pre><code class="language-python">
import numpy as np
import matplotlib.pyplot as plt

L = 100.0
N = 400

dx = L/N

x = (np.arange(N)+0.5)*dx

p = 0.4

Dm = 0.02

Ks = (1-p)*Dm

# Explicit diffusion stability limit.

dt = 0.4*dx**2/Dm

duration = 1000.0

steps = int(np.ceil(duration/dt))

dt = duration/steps

# Initial sediment mound.

zb = np.exp(
    -((x-50)/5)**2
)

initial = zb.copy()

initial_storage = (
    (1-p)*dx*np.sum(zb)
)

snapshots = [(0, zb.copy())]

for n in range(steps):

    q = np.zeros(N+1)

    # Slope-driven sediment transport.

    q[1:-1] = (
        -Ks*np.diff(zb)/dx
    )

    # Zero sediment flux at boundaries.

    q[0] = 0
    q[-1] = 0

    zb = (
        zb
        -dt*np.diff(q)
        /((1-p)*dx)
    )

    if (n+1) % max(1, steps//4) == 0:

        snapshots.append(
            ((n+1)*dt, zb.copy())
        )

final_storage = (
    (1-p)*dx*np.sum(zb)
)

assert np.isclose(
    initial_storage,
    final_storage,
    rtol=1e-10,
    atol=1e-10
)

print(
    "Storage error:",
    final_storage-initial_storage
)

for t, bed in snapshots:

    plt.plot(
        x,
        bed,
        label=f"t = {t:.0f} s"
    )

plt.xlabel("Distance (m)")
plt.ylabel("Bed elevation (m)")
plt.title("Conservative morphological diffusion")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The sediment mound spreads and becomes
smoother while its total solid volume
is conserved.</p>

<h2>10.39 Python: analytical verification</h2>

<p>For an infinite-domain diffusion equation:</p>

\[
\frac{\partial z_b}{\partial t}
=
D_m\frac{\partial^2z_b}{\partial x^2},
\]

<p>consider an initial Gaussian bed:</p>

\[
z_b(x,0)
=
A_0
\exp\left[
-\frac{(x-x_0)^2}{2\sigma_0^2}
\right].
\]

<p>The analytical solution is:</p>

\[
\sigma^2(t)=\sigma_0^2+2D_mt.
\]

\[
\boxed{
z_b(x,t)=
A_0\frac{\sigma_0}{\sigma(t)}
\exp\left[
-\frac{(x-x_0)^2}{2\sigma^2(t)}
\right]
}
\]

<p>The amplitude decreases while
the width increases.</p>

<p>The integrated sediment mound
volume remains constant.</p>

<pre><code class="language-python">
import numpy as np


def analytical_bed(
    x,
    t,
    A0=1.0,
    x0=50.0,
    sigma0=5/np.sqrt(2),
    Dm=0.02
):

    sigma = np.sqrt(
        sigma0**2+2*Dm*t
    )

    return (
        A0*sigma0/sigma
        *np.exp(
            -(x-x0)**2/(2*sigma**2)
        )
    )


# Run after the numerical simulation
# in the previous section.

exact = analytical_bed(
    x,
    duration
)

rmse = np.sqrt(
    np.mean((zb-exact)**2)
)

print("RMSE:", rmse)

plt.plot(
    x,
    zb,
    label="Numerical solution"
)

plt.plot(
    x,
    exact,
    "--",
    label="Analytical solution"
)

plt.xlabel("Distance (m)")
plt.ylabel("Bed elevation (m)")
plt.title("Morphodynamic solver verification")
plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<p>The analytical solution assumes an
infinite domain, while the numerical
simulation uses finite no-flux boundaries.</p>

<p>Agreement is expected when the boundaries
remain sufficiently far from the spreading
sediment mound.</p>

<h2>10.40 Coupled hydrodynamic-morphodynamic modelling</h2>

<p>A typical coupled modelling procedure is:</p>

<ol>
<li>Define the initial bed geometry.</li>
<li>Generate the computational domain.</li>
<li>Solve the hydrodynamic equations.</li>
<li>Calculate bed shear stress.</li>
<li>Evaluate sediment mobility.</li>
<li>Calculate bedload transport.</li>
<li>Calculate suspended sediment transport.</li>
<li>Evaluate sediment flux divergence.</li>
<li>Update the bed using sediment conservation.</li>
<li>Update the flow domain and repeat.</li>
</ol>

<p>The hydraulic and morphological
solutions must remain physically
and numerically consistent.</p>

<h2>10.41 Connection to shallow-water equations</h2>

<p>For a simplified one-dimensional,
constant-width shallow-water system,
fluid mass conservation is:</p>

\[
\boxed{
\frac{\partial h}{\partial t}
+
\frac{\partial(hU)}{\partial x}
=0
}
\]

<p>A corresponding momentum equation is:</p>

\[
\boxed{
\frac{\partial(hU)}{\partial t}
+
\frac{\partial}{\partial x}
\left(
hU^2+\frac12gh^2
\right)
=
-gh\frac{\partial z_b}{\partial x}
-
\frac{\tau_b}{\rho_w}
}
\]

<p>For the simplified equilibrium
sediment transport framework:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_t}{\partial x}
=0
}
\]

<p>These equations illustrate a coupled
shallow-water and sediment-bed system.</p>

<p>Additional closures are required
for friction, sediment transport and
boundary conditions.</p>

<p>More advanced models can include
non-equilibrium suspended sediment,
multiple grain sizes and sediment
exchange between bed layers.</p>

<h2>10.42 Morphodynamic modelling in CFD</h2>

<p>A CFD-based sediment model may solve
the Navier-Stokes equations together
with a sediment concentration equation.</p>

<p>The fluid equations determine:</p>

<ul>
<li>Velocity distribution.</li>
<li>Pressure distribution.</li>
<li>Near-bed turbulence.</li>
<li>Bed shear stress.</li>
</ul>

<p>The sediment equations determine:</p>

<ul>
<li>Particle entrainment.</li>
<li>Settling and suspension.</li>
<li>Bedload and suspended transport.</li>
<li>Erosion and deposition.</li>
</ul>

<p>Bed geometry can be updated using
moving meshes, remeshing or suitable
immersed-boundary approaches.</p>

<p>Implementing Exner alone does not
produce a complete sediment CFD solver.</p>

<h2>10.43 Local scour around structures</h2>

<p>Structures can modify the surrounding
flow and produce local regions of
enhanced sediment transport.</p>

<p>Examples include:</p>

<ul>
<li>Bridge piers.</li>
<li>Offshore monopiles.</li>
<li>Jacket structure foundations.</li>
<li>Submarine pipelines.</li>
<li>Coastal protection structures.</li>
</ul>

<svg viewBox="0 0 700 340" width="100%">

<rect x="30" y="30" width="640" height="260"
fill="#3b82f6" fill-opacity=".10"/>

<path d="M30 30H670"
stroke="#2563eb" stroke-width="2"/>

<path d="M30 230H220
Q270 230 310 285
H390
Q440 230 480 230
H670V320H30Z"
fill="#a68b6a" fill-opacity=".5"
stroke="#92734f" stroke-width="2"/>

<rect x="310" y="5" width="80" height="315"
fill="#94a3b8" stroke="#64748b"
stroke-width="2"/>

<path d="M30 230H670"
stroke="currentColor" stroke-dasharray="6 5"
opacity=".6"/>

<g stroke="#2563eb" stroke-width="2.5" fill="none">

<path d="M60 80H250L240 74M250 80L240 86"/>

<path d="M60 130H250L240 124M250 130L240 136"/>

<path d="M270 100Q290 160 285 220
L278 208M285 220L292 208"/>

</g>

<path d="M250 245
C210 220 250 195 285 215
C310 240 270 265 250 245"
stroke="#dc2626" stroke-width="2.5" fill="none"/>

<g fill="currentColor" font-size="14">

<text x="80" y="65">Approaching flow</text>
<text x="405" y="50">Structure</text>
<text x="90" y="190">Downflow</text>
<text x="100" y="270" fill="#dc2626">Horseshoe vortex region</text>
<text x="430" y="280">Scour depression</text>
<text x="490" y="220">Original bed level</text>

<text x="350" y="335" text-anchor="middle">
Conceptual local scour mechanism
</text>

</g>

</svg>

<p>Flow acceleration, downflow,
horseshoe vortices and wake turbulence
can increase sediment mobilisation.</p>

<p>Scour changes the local geometry,
which in turn modifies the surrounding flow.</p>

<p>Predicting equilibrium scour depth
requires appropriate empirical,
experimental or numerical models.</p>

<p>The Exner equation provides sediment
conservation but does not independently
determine the scour-generating flow field.</p>

<h2>10.44 Coastal morphological evolution</h2>

<p>Coastal sediment transport can be driven
by waves, tides, currents and gravity.</p>

<p>Define alongshore sediment transport
rate Ql.</p>

<p>If more sediment enters a coastal
segment than leaves it, accumulation
may occur.</p>

<p>If more sediment leaves than enters,
coastal erosion may occur.</p>

<p>A simplified one-line shoreline model
has the form:</p>

\[
\boxed{
(1-p)H_a
\frac{\partial y_s}{\partial t}
+
\frac{\partial Q_l}{\partial x}
=0
}
\]

<p>Here ys is seaward-positive shoreline
position, Ha is an effective active
profile height, and Ql is the alongshore
solid sediment volume transport rate.</p>

<p>This supplementary model assumes
a prescribed active profile shape
and no additional sediment sources.</p>

<h2>10.45 Sediment supply and transport capacity</h2>

<p>Transport capacity describes how much
sediment a flow could transport under
a specified equilibrium closure.</p>

<p>Actual transport also depends on
the availability of mobile sediment.</p>

<p>A sediment-starved flow can have
transport capacity greater than its
incoming sediment supply.</p>

<p>If erodible bed material is available,
the difference may be supplied by erosion.</p>

<p>If the bed is nonerodible, actual
transport may remain below capacity.</p>

<p>This distinction is essential when
modelling rivers downstream of dams,
armoured beds and exposed rock surfaces.</p>

<h2>10.46 Engineering modelling limitations</h2>

<ul>
<li>Empirical transport equations contain calibration uncertainty.</li>
<li>Bed shear stress may be difficult to predict accurately.</li>
<li>Bedforms modify hydraulic resistance.</li>
<li>Graded sediment requires multiple grain-size fractions.</li>
<li>Cohesive sediments require different erosion closures.</li>
<li>Suspended transport may not remain in local equilibrium.</li>
<li>Bed porosity may change through consolidation.</li>
<li>Moving boundaries can introduce numerical difficulties.</li>
<li>Long-term predictions are sensitive to boundary sediment supply.</li>
</ul>

<p>Conservation of sediment is necessary
but does not guarantee that a model
accurately represents natural morphology.</p>

<h2>10.47 Verification and validation checklist</h2>

<table>
<tr><th>Test</th><th>Expected behaviour</th></tr>

<tr>
<td>Uniform sediment flux</td>
<td>No bed elevation change.</td>
</tr>

<tr>
<td>Increasing downstream sediment flux</td>
<td>Erosion under simplified Exner assumptions.</td>
</tr>

<tr>
<td>Decreasing downstream sediment flux</td>
<td>Deposition under simplified Exner assumptions.</td>
</tr>

<tr>
<td>Closed sediment boundaries</td>
<td>Conservation of total solid sediment volume.</td>
</tr>

<tr>
<td>Grid refinement</td>
<td>Convergence towards a consistent numerical solution.</td>
</tr>

<tr>
<td>Time-step refinement</td>
<td>Reduced temporal discretisation error.</td>
</tr>

<tr>
<td>Analytical diffusion benchmark</td>
<td>Agreement within numerical and boundary approximation errors.</td>
</tr>

<tr>
<td>Laboratory or field comparison</td>
<td>Assessment of physical predictive accuracy.</td>
</tr>

</table>

<h2>10.48 Python: basic conservation tests</h2>

<pre><code class="language-python">
import numpy as np

# Run after defining exner_step.

N = 100

dx = 1.0
dt = 10.0

p = 0.4

zb = np.zeros(N)

# Test 1: uniform transport.

q = np.full(N+1, 1e-4)

result = exner_step(
    zb, q, dx, dt, p
)

assert np.allclose(result, zb)

# Test 2: erosion.

q = np.linspace(
    1e-4,
    2e-4,
    N+1
)

result = exner_step(
    zb, q, dx, dt, p
)

assert np.all(result &lt; zb)

# Test 3: deposition.

q = np.linspace(
    2e-4,
    1e-4,
    N+1
)

result = exner_step(
    zb, q, dx, dt, p
)

assert np.all(result &gt; zb)

# Test 4: global conservation.

storage = (
    (1-p)*dx
    *np.sum(result-zb)
)

boundary = (
    dt*(q[0]-q[-1])
)

assert np.isclose(
    storage,
    boundary
)

# Test 5: periodic transport flux.

q = 1e-4*np.sin(
    np.linspace(0, 2*np.pi, N+1)
)

q[-1] = q[0]

result = exner_step(
    zb, q, dx, dt, p
)

assert np.isclose(
    np.sum(result-zb),
    0,
    atol=1e-12
)

print("All five conservation tests passed.")
</code></pre>

<h2>10.49 Examination practice</h2>

<details>
<summary>Question 1: Derive the Exner equation
from sediment conservation.</summary>

<p>Incoming sediment minus outgoing sediment
equals the change in solid bed storage.</p>

\[
q_t(x)\Delta t
-
q_t(x+\Delta x)\Delta t
=
(1-p)\Delta x\Delta z_b.
\]

<p>Divide by delta-x times delta-t
and take the differential limit.</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_t}{\partial x}
=0
}
\]

</details>

<details>
<summary>Question 2: Does a high sediment
transport rate necessarily cause erosion?</summary>

<p>No. Bed evolution depends on the
sediment flux gradient rather than
the transport magnitude alone.</p>

<p>A spatially uniform transport rate
can occur without net bed evolution.</p>

</details>

<details>
<summary>Question 3: Determine bed change
for a sediment flux gradient of
minus 2 times 10 to the power minus 7 m/s,
porosity 0.4 and duration 10 hours.</summary>

\[
\frac{\partial z_b}{\partial t}
=
-\frac{-2\times10^{-7}}{0.6}.
\]

\[
\Delta z_b=
\frac{2\times10^{-7}}{0.6}(36000).
\]

\[
\boxed{\Delta z_b=0.012\ \mathrm m}
\]

<p>Deposition of 1.2 centimetres occurs.</p>

</details>

<details>
<summary>Question 4: Explain the expected
initial response of a river widening.</summary>

<p>Under the simplified assumptions,
flow decelerates when entering the
wider reach and sediment transport
capacity decreases.</p>

<p>Deposition is therefore expected near
the expansion.</p>

<p>Acceleration near the downstream
contraction can promote erosion.</p>

<p>A quantitative solution must account
for the variation in total sediment
discharge and hydraulic conditions.</p>

</details>

<details>
<summary>Question 5: Why is the porosity
factor included in Exner?</summary>

<p>Sediment transport rates represent
solid sediment volume, whereas bed
elevation changes represent bulk
volume containing solids and pores.</p>

<p>The factor 1-p converts bulk bed
volume changes into solid sediment
storage changes.</p>

</details>

<details>
<summary>Question 6: What is the difference
between verification and validation
in a morphodynamic model?</summary>

<p>Verification assesses whether the
numerical implementation correctly
solves the selected equations.</p>

<p>Validation assesses whether the
selected equations and closures
represent the physical system accurately.</p>

</details>

<details>
<summary>Question 7: Calculate the explicit
diffusion time-step limit for grid
spacing 0.5 m and morphological
diffusivity 0.02 m²/s.</summary>

\[
\Delta t_{\max}
=
\frac{\Delta x^2}{2D_m}.
\]

\[
=
\frac{0.5^2}{2(0.02)}.
\]

\[
\boxed{\Delta t_{\max}=6.25\ \mathrm s}
\]

</details>

<details>
<summary>Question 8: Explain the feedback
between sediment transport and bedforms.</summary>

<p>Hydrodynamic forces transport sediment
and modify bed geometry.</p>

<p>The evolving bedforms alter velocity,
turbulence, flow separation and resistance.</p>

<p>These hydraulic changes influence
subsequent sediment transport and
bedform development.</p>

</details>

<div class="chapter-summary">

<h3>Essential equations</h3>

\[
q_t=q_b+q_s
\]

\[
V_s=(1-p)V_{\mathrm{bulk}}
\]

\[
h=\eta-z_b
\]

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_t}{\partial x}=0
\]

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{dq_t}{dU}
\frac{\partial U}{\partial x}=0
\]

\[
(1-p)b\frac{\partial z_b}{\partial t}
+
\frac{\partial(bq_t)}{\partial x}=0
\]

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\nabla_h\cdot\mathbf q_t=0
\]

\[
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_b}{\partial x}
=D-E
\]

\[
D=w_sC_b
\]

\[
z_{b,i}^{n+1}
=
z_{b,i}^{n}
-
\frac{\Delta t}{(1-p)\Delta x}
(q_{i+1/2}-q_{i-1/2})
\]

<h3>Essential physical understanding</h3>

<p>Increasing downstream sediment transport
causes erosion under the simplified
Exner assumptions.</p>

<p>Decreasing downstream sediment transport
causes deposition.</p>

<p>Uniform sediment transport does not
produce local bed elevation change.</p>

<p>Morphodynamics requires consistent
coupling between fluid motion,
sediment transport and bed evolution.</p>

</div>

`);