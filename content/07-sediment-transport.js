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
\boxed{w_s\approx0.271\ \mathrm{m/s}}
\]

<p>The corresponding Reynolds number is
approximately 136, within the transitional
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
velocity is approximately 0.27 m/s under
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

const cd=re=>re&lt;1000
?24/re*(1+0.15*re**0.687)
:0.44;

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

    if Re &lt; 1000:
        return 24/Re*(1+0.15*Re**0.687)

    return 0.44


def settling_velocity(
    diameter,
    rho_p=2650,
    rho_w=1000,
    nu=1e-6,
    g=9.81
):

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

        if residual(upper) &gt;= 0:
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

    while discharge(upper) &lt; Q:
        upper *= 2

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