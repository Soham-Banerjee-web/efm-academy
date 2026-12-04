
registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Governing equations",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical and mathematical foundations of CFD.</li>
<li>Distinguish analytical and numerical solutions.</li>
<li>Understand conservation of mass, momentum and energy.</li>
<li>Derive the general scalar transport equation.</li>
<li>Distinguish conservative and non-conservative formulations.</li>
<li>Understand the governing equations used in OpenFOAM.</li>
</ul>
</div>

<h2>1.1 What is computational fluid dynamics?</h2>

<p>Computational Fluid Dynamics (CFD) is the numerical prediction of fluid motion, heat transfer and associated transport processes using mathematical models and computational algorithms.</p>

<p>Instead of solving the governing differential equations exactly at every point in a continuous domain, CFD approximates them at a finite number of locations or within a finite number of control volumes.</p>

<p>The resulting algebraic equations are solved computationally.</p>

<h2>1.2 The CFD workflow</h2>

<svg viewBox="0 0 700 450" width="100%"
role="img" aria-label="Computational fluid dynamics workflow">

<defs>
<marker id="cfdFlowArrow" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<g fill="#0891b2" fill-opacity=".10"
stroke="#0891b2" stroke-width="2">
<rect x="170" y="15" width="360" height="48" rx="8"/>
<rect x="170" y="85" width="360" height="48" rx="8"/>
<rect x="170" y="155" width="360" height="48" rx="8"/>
<rect x="170" y="225" width="360" height="48" rx="8"/>
<rect x="170" y="295" width="360" height="48" rx="8"/>
<rect x="170" y="365" width="360" height="48" rx="8"/>
</g>

<g stroke="#64748b" stroke-width="2"
marker-end="url(#cfdFlowArrow)">
<path d="M350 63 V83"/>
<path d="M350 133 V153"/>
<path d="M350 203 V223"/>
<path d="M350 273 V293"/>
<path d="M350 343 V363"/>
</g>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="350" y="44">Physical problem and assumptions</text>
<text x="350" y="114">Governing differential equations</text>
<text x="350" y="184">Geometry and computational mesh</text>
<text x="350" y="254">Numerical discretisation</text>
<text x="350" y="324">Algebraic equation solver</text>
<text x="350" y="394">Verification and validation</text>
</g>

</svg>

<h2>1.3 Analytical versus numerical solutions</h2>

<table>
<tr><th>Property</th><th>Analytical</th><th>Numerical</th></tr>
<tr><td>Solution</td><td>Mathematical expression</td><td>Discrete numerical values</td></tr>
<tr><td>Geometry</td><td>Usually simplified</td><td>Potentially complex</td></tr>
<tr><td>Accuracy</td><td>Exact for the mathematical model</td><td>Contains numerical errors</td></tr>
<tr><td>Computational cost</td><td>Usually low once derived</td><td>Depends on mesh and solver</td></tr>
<tr><td>Examples</td><td>Couette flow</td><td>Flow around a bridge deck</td></tr>
</table>

<h2>1.4 Fundamental conservation laws</h2>

<p>Most CFD formulations are based on three fundamental physical principles:</p>

<ul>
<li>Conservation of mass.</li>
<li>Conservation of momentum.</li>
<li>Conservation of energy.</li>
</ul>

<p>Additional transport equations may describe turbulence, salinity, temperature, sediment concentration or chemical species.</p>

<h2>1.5 Conservation of mass</h2>

<div class="derivation">

<h3>Step 1: Write mass conservation for a fixed control volume</h3>

\[
\frac{d}{dt}\int_V\rho\,dV
+
\oint_S\rho\mathbf{u}\cdot\mathbf{n}\,dA
=0
\]

<p>The first term describes accumulation of mass. The second describes net outward mass flux.</p>

<h3>Step 2: Apply the divergence theorem</h3>

\[
\oint_S\rho\mathbf{u}\cdot\mathbf{n}\,dA
=
\int_V\nabla\cdot(\rho\mathbf{u})\,dV
\]

<h3>Step 3: Combine the volume integrals</h3>

\[
\int_V
\left[
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})
\right]dV=0
\]

<h3>Step 4: Obtain the local equation</h3>

<p>Because the control volume is arbitrary:</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})=0
}
\]

<h3>Step 5: Apply constant density</h3>

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

</div>

<h2>1.6 Conservation of momentum</h2>

<p>For a Newtonian fluid, the conservative momentum equation is:</p>

\[
\boxed{
\frac{\partial(\rho\mathbf{u})}{\partial t}
+
\nabla\cdot(\rho\mathbf{u}\otimes\mathbf{u})
=
-\nabla p
+
\nabla\cdot\boldsymbol{\tau}
+
\rho\mathbf{g}
}
\]

<p>The tensor product is defined by:</p>

\[
(\mathbf{u}\otimes\mathbf{u})_{ij}=u_i u_j
\]

<p>For constant-density, constant-viscosity incompressible flow:</p>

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

<table>
<tr><th>Term</th><th>Physical process</th></tr>
<tr><td>\(\partial\mathbf{u}/\partial t\)</td><td>Local acceleration</td></tr>
<tr><td>\((\mathbf{u}\cdot\nabla)\mathbf{u}\)</td><td>Convective momentum transport</td></tr>
<tr><td>\(-\nabla p/\rho\)</td><td>Pressure-driven acceleration</td></tr>
<tr><td>\(\nu\nabla^2\mathbf{u}\)</td><td>Viscous momentum diffusion</td></tr>
<tr><td>\(\mathbf{g}\)</td><td>Body-force acceleration</td></tr>
</table>

<h2>1.7 Conservation of energy</h2>

<p>For an incompressible fluid with constant thermal properties, negligible viscous dissipation and negligible compressive heating, the temperature equation is:</p>

\[
\rho c_p
\left(
\frac{\partial T}{\partial t}
+
\mathbf{u}\cdot\nabla T
\right)
=
k_t\nabla^2T+\dot q_v
\]

<p>Dividing by volumetric heat capacity:</p>

\[
\boxed{
\frac{\partial T}{\partial t}
+
\mathbf{u}\cdot\nabla T
=
\alpha_t\nabla^2T
+
\frac{\dot q_v}{\rho c_p}
}
\]

\[
\alpha_t=\frac{k_t}{\rho c_p}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>SI unit</th></tr>
<tr><td>\(T\)</td><td>Temperature</td><td>K</td></tr>
<tr><td>\(c_p\)</td><td>Specific heat capacity</td><td>J/(kg K)</td></tr>
<tr><td>\(k_t\)</td><td>Thermal conductivity</td><td>W/(m K)</td></tr>
<tr><td>\(\alpha_t\)</td><td>Thermal diffusivity</td><td>m²/s</td></tr>
<tr><td>\(\dot q_v\)</td><td>Volumetric heat source</td><td>W/m³</td></tr>
</table>

<h2>1.8 General scalar transport equation</h2>

<div class="definition">

\[
\boxed{
\frac{\partial(\rho\phi)}{\partial t}
+
\nabla\cdot(\rho\mathbf{u}\phi)
=
\nabla\cdot(\Gamma\nabla\phi)
+
S_\phi
}
\]

<p>This is a general conservative transport equation for a scalar property \(\phi\) per unit mass.</p>

</div>

<table>
<tr><th>Term</th><th>Interpretation</th></tr>
<tr><td>\(\partial(\rho\phi)/\partial t\)</td><td>Accumulation</td></tr>
<tr><td>\(\nabla\cdot(\rho\mathbf{u}\phi)\)</td><td>Convection</td></tr>
<tr><td>\(\nabla\cdot(\Gamma\nabla\phi)\)</td><td>Diffusion</td></tr>
<tr><td>\(S_\phi\)</td><td>Source or sink</td></tr>
</table>

<h3>Examples of transported quantities</h3>

<table>
<tr><th>Quantity</th><th>Transported variable</th></tr>
<tr><td>Mass</td><td>\(\phi=1\)</td></tr>
<tr><td>Momentum</td><td>\(\phi=u_i\)</td></tr>
<tr><td>Thermal transport</td><td>\(\phi=T\), with appropriate coefficients</td></tr>
<tr><td>Salinity</td><td>Salt mass fraction</td></tr>
<tr><td>Pollutant transport</td><td>Species mass fraction</td></tr>
<tr><td>Turbulence</td><td>\(k,\epsilon,\omega\)</td></tr>
</table>

<h2>1.9 Conservative and non-conservative forms</h2>

<div class="derivation">

<p>Expand the transient term:</p>

\[
\frac{\partial(\rho\phi)}{\partial t}
=
\rho\frac{\partial\phi}{\partial t}
+
\phi\frac{\partial\rho}{\partial t}
\]

<p>Expand the convection term:</p>

\[
\nabla\cdot(\rho\mathbf{u}\phi)
=
\rho\mathbf{u}\cdot\nabla\phi
+
\phi\nabla\cdot(\rho\mathbf{u})
\]

<p>Combine:</p>

\[
\begin{aligned}
&\frac{\partial(\rho\phi)}{\partial t}
+\nabla\cdot(\rho\mathbf{u}\phi)\\
&=\rho\left(
\frac{\partial\phi}{\partial t}
+\mathbf{u}\cdot\nabla\phi
\right)\\
&+\phi\left[
\frac{\partial\rho}{\partial t}
+\nabla\cdot(\rho\mathbf{u})
\right]
\end{aligned}
\]

<p>The final bracket is zero by mass conservation.</p>

\[
\boxed{
\rho\frac{D\phi}{Dt}
=
\nabla\cdot(\Gamma\nabla\phi)+S_\phi
}
\]

</div>

<p>Although these formulations are equivalent for sufficiently smooth exact solutions satisfying continuity, their numerical discretisations may behave differently.</p>

<p>Conservative formulations are especially important when preserving flux balances or modelling discontinuities.</p>

<h2>1.10 Advection and diffusion</h2>

<p>Advection transports a quantity with the bulk fluid motion. Diffusion transports it in response to spatial gradients.</p>

<p>For one-dimensional constant-coefficient transport:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+
U\frac{\partial C}{\partial x}
=
D\frac{\partial^2C}{\partial x^2}
}
\]

<p>Here \(D\) is diffusivity in m²/s.</p>

<svg viewBox="0 0 700 280" width="100%"
role="img" aria-label="Advection and diffusion of a concentration pulse">

<g stroke="#64748b" stroke-width="2">
<path d="M50 35 V230 H660"/>
</g>

<path d="M60 230 Q140 230 170 200
Q200 20 230 200 Q260 230 340 230"
stroke="#64748b" stroke-width="3"
stroke-dasharray="6 5" fill="none"/>

<path d="M230 230 Q310 230 340 200
Q370 20 400 200 Q430 230 510 230"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path d="M240 230 Q310 225 350 170
Q400 90 450 170 Q490 225 560 230"
stroke="#059669" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14">
<text x="10" y="25">C</text>
<text x="650" y="255">x</text>
<text x="95" y="60">Initial pulse</text>
<text x="400" y="55">Advection</text>
<text x="465" y="130">Advection + diffusion</text>
</g>

</svg>

<h2>1.11 Péclet number</h2>

<p>The Péclet number compares advective and diffusive transport.</p>

\[
\boxed{Pe=\frac{UL}{D}}
\]

<ul>
<li>\(Pe\ll1\): diffusion dominates.</li>
<li>\(Pe\gg1\): advection dominates.</li>
<li>\(Pe\approx1\): both processes are important.</li>
</ul>

<div class="worked-example">

<h3>Example: Pollutant transport in a river</h3>

<p>Assume:</p>

\[
U=0.5\ \mathrm{m/s}
\]

\[
L=100\ \mathrm{m}
\]

\[
D=0.02\ \mathrm{m^2/s}
\]

<p>The characteristic advection timescale is:</p>

\[
t_a=\frac{L}{U}
=\frac{100}{0.5}=200\ \mathrm{s}
\]

<p>The characteristic diffusion timescale is:</p>

\[
t_d=\frac{L^2}{D}
=\frac{100^2}{0.02}
=500000\ \mathrm{s}
\]

\[
Pe=\frac{t_d}{t_a}
\]

\[
\boxed{Pe=2500}
\]

<p>Advection dominates at the selected length scale.</p>

</div>

<h2>1.12 Interactive transport-regime calculator</h2>

<div class="engineering-application">

<p>Assume a characteristic length of 1 m.</p>

<label>Velocity (m/s)
<input id="cfd-pe-u" type="number"
min="0" step="0.1" value="1">
</label>

<label>Diffusivity (m²/s)
<input id="cfd-pe-d" type="number"
min="0.000001" step="0.001" value="0.01">
</label>

<button onclick="
var u=Number(document.getElementById('cfd-pe-u').value);
var d=Number(document.getElementById('cfd-pe-d').value);
var out=document.getElementById('cfd-pe-result');
if(!Number.isFinite(u)||!Number.isFinite(d)||u&lt;0||d&lt;=0){
out.textContent='Enter non-negative velocity and positive diffusivity.';
}else{
var pe=u/d;
out.textContent='Pe = '+pe.toFixed(3)+' | '+(pe&gt;10?'Advection dominated':pe&lt;0.1?'Diffusion dominated':'Intermediate regime');
}
">Calculate Péclet number</button>

<p id="cfd-pe-result">Pe = 100</p>

<p>The regime thresholds used here are illustrative rather than universal.</p>

</div>

<h2>1.13 Classification of differential equations</h2>

<table>
<tr><th>Type</th><th>Example</th><th>Behaviour</th></tr>
<tr>
<td>Elliptic</td>
<td>\(\nabla^2\phi=0\)</td>
<td>Boundary-value behaviour</td>
</tr>
<tr>
<td>Parabolic</td>
<td>\(\phi_t=D\phi_{xx}\)</td>
<td>Diffusive time evolution</td>
</tr>
<tr>
<td>Hyperbolic</td>
<td>\(\phi_{tt}=c^2\phi_{xx}\)</td>
<td>Wave propagation</td>
</tr>
</table>

<p>Complete fluid-flow systems can exhibit coupled or mixed mathematical behaviour. The classification of individual simplified equations helps guide numerical method selection.</p>

<h2>1.14 Connection with OpenFOAM</h2>

<p>OpenFOAM expresses many governing equations using finite-volume differential operators.</p>

<pre><code class="language-cpp">fvm::ddt(U)
+ fvm::div(phi, U)
- fvm::laplacian(nu, U)
==
- fvc::grad(p)
</code></pre>

<table>
<tr><th>Operator</th><th>Meaning</th></tr>
<tr><td>ddt</td><td>Temporal derivative</td></tr>
<tr><td>div</td><td>Divergence or convective flux</td></tr>
<tr><td>laplacian</td><td>Diffusion operator</td></tr>
<tr><td>grad</td><td>Gradient operator</td></tr>
<tr><td>fvm</td><td>Implicit finite-volume operator</td></tr>
<tr><td>fvc</td><td>Explicit finite-volume calculation</td></tr>
</table>

<p>This is an illustrative incompressible momentum-equation fragment, not a complete executable solver. Here p represents kinematic pressure and phi represents volumetric face flux.</p>

<h2>1.15 Python implementation</h2>

<pre><code class="language-python">def transport_parameters(U, L, D):
    if U &lt;= 0 or L &lt;= 0 or D &lt;= 0:
        raise ValueError("Inputs must be positive")

    return {
        "peclet": U * L / D,
        "advection_timescale": L / U,
        "diffusion_timescale": L**2 / D,
    }


result = transport_parameters(
    U=0.5,
    L=100,
    D=0.02
)

for key, value in result.items():
    print(key, value)
</code></pre>

<h2>1.16 Practice questions</h2>

<h3>Question 1</h3>

<p>Determine whether the velocity field satisfies incompressible continuity:</p>

\[
u=2x,\quad v=-2y,\quad w=0
\]

<details>
<summary>Reveal solution</summary>

\[
\nabla\cdot\mathbf{u}=2-2+0=0
\]

<p>The field satisfies incompressible continuity.</p>
</details>

<h3>Question 2</h3>

<p>Calculate the Péclet number for U = 2 m/s, L = 0.1 m and D = 0.001 m²/s.</p>

<details>
<summary>Reveal solution</summary>

\[
Pe=\frac{2(0.1)}{0.001}
\]

\[
\boxed{Pe=200}
\]

</details>

<h3>Question 3</h3>

<p>Explain why satisfying the momentum equations alone does not guarantee a physically correct incompressible flow solution.</p>

<details>
<summary>Reveal solution</summary>

<p>The velocity field must also satisfy mass conservation, appropriate boundary conditions and any applicable initial conditions. Pressure and velocity must be coupled consistently.</p>

</details>

<div class="chapter-summary">

<h3>Essential equations</h3>

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\frac{D\mathbf{u}}{Dt}
=
-\frac{\nabla p}{\rho}
+\nu\nabla^2\mathbf{u}+\mathbf{g}
\]

\[
\frac{\partial(\rho\phi)}{\partial t}
+\nabla\cdot(\rho\mathbf{u}\phi)
=
\nabla\cdot(\Gamma\nabla\phi)+S_\phi
\]

\[
Pe=\frac{UL}{D}
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Finite differences",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand spatial and temporal discretisation.</li>
<li>Derive finite-difference approximations using Taylor series.</li>
<li>Understand forward, backward and central differences.</li>
<li>Calculate truncation errors and orders of accuracy.</li>
<li>Discretise first-order and second-order differential equations.</li>
<li>Implement numerical differentiation and diffusion in Python.</li>
</ul>
</div>

<h2>2.1 From continuous to discrete mathematics</h2>

<p>A continuous function is defined at infinitely many locations. A numerical method represents that function using a finite set of values.</p>

\[
x_i=x_0+i\Delta x
\]

\[
f_i=f(x_i)
\]

<p>For a uniform mesh:</p>

\[
\Delta x=\frac{L}{N}
\]

<p>Here N is the number of intervals, giving N+1 grid points.</p>

<svg viewBox="0 0 700 200" width="100%"
role="img" aria-label="Finite difference computational grid">

<path d="M50 100 H650"
stroke="#64748b" stroke-width="2"/>

<g fill="#64748b">
<circle cx="100" cy="100" r="6"/>
<circle cx="225" cy="100" r="6"/>
<circle cx="475" cy="100" r="6"/>
<circle cx="600" cy="100" r="6"/>
</g>

<circle cx="350" cy="100" r="9" fill="#0891b2"/>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="100" y="75">i-2</text>
<text x="225" y="75">i-1</text>
<text x="350" y="75">i</text>
<text x="475" y="75">i+1</text>
<text x="600" y="75">i+2</text>
<text x="287" y="145">Delta x</text>
<text x="412" y="145">Delta x</text>
<text x="350" y="180">Computational nodes</text>
</g>

<g stroke="#0891b2" stroke-width="2">
<path d="M225 120 V130 H350 V120"/>
<path d="M350 120 V130 H475 V120"/>
</g>

</svg>

<h2>2.2 Taylor series expansion</h2>

<p>Taylor series represent the value of a sufficiently smooth function near a known location using its derivatives.</p>

\[
f(x+h)=
f(x)+hf'(x)
+\frac{h^2}{2!}f''(x)
+\frac{h^3}{3!}f'''(x)+\cdots
\]

<p>For a neighbouring computational node:</p>

\[
f_{i+1}
=
f_i+\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i
+\frac{\Delta x^3}{6}f'''_i+\cdots
\]

<p>For the previous node:</p>

\[
f_{i-1}
=
f_i-\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i
-\frac{\Delta x^3}{6}f'''_i+\cdots
\]

<p>These two expansions are the basis of many finite-difference schemes.</p>

<h2>2.3 Forward difference</h2>

<div class="derivation">

<p>Start with the forward Taylor expansion:</p>

\[
f_{i+1}=f_i+\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i+\cdots
\]

<p>Subtract the central value:</p>

\[
f_{i+1}-f_i=
\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i+\cdots
\]

<p>Divide by grid spacing:</p>

\[
\frac{f_{i+1}-f_i}{\Delta x}
=
f'_i+\frac{\Delta x}{2}f''_i+\cdots
\]

<p>Neglect the higher-order terms:</p>

\[
\boxed{
f'_i\approx
\frac{f_{i+1}-f_i}{\Delta x}
}
\]

<p>The leading truncation error is proportional to grid spacing.</p>

\[
\text{Error}=O(\Delta x)
\]

</div>

<h2>2.4 Backward difference</h2>

<div class="derivation">

\[
f_{i-1}=f_i-\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i+\cdots
\]

<p>Rearrange:</p>

\[
f_i-f_{i-1}
=
\Delta x f'_i
-\frac{\Delta x^2}{2}f''_i+\cdots
\]

<p>Divide by grid spacing:</p>

\[
\boxed{
f'_i\approx
\frac{f_i-f_{i-1}}{\Delta x}
}
\]

\[
\text{Error}=O(\Delta x)
\]

</div>

<h2>2.5 Central difference</h2>

<div class="derivation">

<p>Subtract the backward Taylor expansion from the forward expansion.</p>

\[
f_{i+1}-f_{i-1}
=
2\Delta x f'_i
+\frac{\Delta x^3}{3}f'''_i+\cdots
\]

<p>Notice that the even-order derivative terms cancel.</p>

<p>Divide by twice the grid spacing:</p>

\[
\frac{f_{i+1}-f_{i-1}}{2\Delta x}
=
f'_i+\frac{\Delta x^2}{6}f'''_i+\cdots
\]

\[
\boxed{
f'_i\approx
\frac{f_{i+1}-f_{i-1}}{2\Delta x}
}
\]

\[
\text{Error}=O(\Delta x^2)
\]

<p>The central difference is second-order accurate on a uniform grid for sufficiently smooth functions.</p>

</div>

<h2>2.6 Second derivative approximation</h2>

<div class="derivation">

<p>Add the forward and backward Taylor expansions.</p>

\[
f_{i+1}+f_{i-1}
=
2f_i+\Delta x^2 f''_i
+\frac{\Delta x^4}{12}f^{(4)}_i+\cdots
\]

<p>Subtract twice the central value:</p>

\[
f_{i+1}-2f_i+f_{i-1}
=
\Delta x^2f''_i
+\frac{\Delta x^4}{12}f^{(4)}_i+\cdots
\]

<p>Divide by squared grid spacing:</p>

\[
\boxed{
f''_i\approx
\frac{f_{i+1}-2f_i+f_{i-1}}
{\Delta x^2}
}
\]

\[
\text{Error}=O(\Delta x^2)
\]

</div>

<h2>2.7 Comparison of schemes</h2>

<table>
<tr><th>Scheme</th><th>Approximation</th><th>Order</th></tr>
<tr>
<td>Forward</td>
<td>\((f_{i+1}-f_i)/\Delta x\)</td>
<td>First</td>
</tr>
<tr>
<td>Backward</td>
<td>\((f_i-f_{i-1})/\Delta x\)</td>
<td>First</td>
</tr>
<tr>
<td>Central</td>
<td>\((f_{i+1}-f_{i-1})/(2\Delta x)\)</td>
<td>Second</td>
</tr>
<tr>
<td>Second derivative</td>
<td>\((f_{i+1}-2f_i+f_{i-1})/\Delta x^2\)</td>
<td>Second</td>
</tr>
</table>

<h2>2.8 Worked example: Numerical differentiation</h2>

<div class="worked-example">

<p>Consider the function:</p>

\[
f(x)=x^3
\]

<p>Calculate its derivative at x = 2 using a grid spacing of 0.1.</p>

<h3>Exact derivative</h3>

\[
f'(x)=3x^2
\]

\[
f'(2)=12
\]

<h3>Calculate neighbouring values</h3>

\[
f(1.9)=6.859
\]

\[
f(2)=8
\]

\[
f(2.1)=9.261
\]

<h3>Forward difference</h3>

\[
f'_F=\frac{9.261-8}{0.1}
\]

\[
f'_F=12.61
\]

<h3>Backward difference</h3>

\[
f'_B=\frac{8-6.859}{0.1}
\]

\[
f'_B=11.41
\]

<h3>Central difference</h3>

\[
f'_C=\frac{9.261-6.859}{0.2}
\]

\[
f'_C=12.01
\]

<h3>Compare absolute errors</h3>

<table>
<tr><th>Method</th><th>Derivative</th><th>Absolute error</th></tr>
<tr><td>Exact</td><td>12.00</td><td>0</td></tr>
<tr><td>Forward</td><td>12.61</td><td>0.61</td></tr>
<tr><td>Backward</td><td>11.41</td><td>0.59</td></tr>
<tr><td>Central</td><td>12.01</td><td>0.01</td></tr>
</table>

</div>

<h2>2.9 Interactive numerical differentiation</h2>

<div class="engineering-application">

<p>Investigate how reducing the grid spacing changes the derivative approximation for f(x) = x³ at x = 2.</p>

<label>Grid spacing

<input type="range"
min="0.01" max="1" step="0.01" value="0.1"
oninput="
var h=Number(this.value);
var x=2;
var f=function(x){return x*x*x;};
var a=(f(x+h)-f(x))/h;
var b=(f(x)-f(x-h))/h;
var c=(f(x+h)-f(x-h))/(2*h);
document.getElementById('fd-h').textContent=h.toFixed(2);
document.getElementById('fd-f').textContent=a.toFixed(6);
document.getElementById('fd-b').textContent=b.toFixed(6);
document.getElementById('fd-c').textContent=c.toFixed(6);
document.getElementById('fd-ef').textContent=Math.abs(a-12).toFixed(6);
document.getElementById('fd-eb').textContent=Math.abs(b-12).toFixed(6);
document.getElementById('fd-ec').textContent=Math.abs(c-12).toFixed(6);
">
</label>

<p>Grid spacing: <strong id="fd-h">0.10</strong></p>

<table>
<tr><th>Method</th><th>Approximation</th><th>Error</th></tr>
<tr>
<td>Forward</td>
<td id="fd-f">12.610000</td>
<td id="fd-ef">0.610000</td>
</tr>
<tr>
<td>Backward</td>
<td id="fd-b">11.410000</td>
<td id="fd-eb">0.590000</td>
</tr>
<tr>
<td>Central</td>
<td id="fd-c">12.010000</td>
<td id="fd-ec">0.010000</td>
</tr>
</table>

<p>Exact derivative: 12.</p>

</div>

<h2>2.10 Order of accuracy</h2>

<p>If the leading numerical error behaves as:</p>

\[
E\approx Ch^p
\]

<p>then p is the order of accuracy.</p>

<p>When grid spacing is halved:</p>

\[
\frac{E(h)}{E(h/2)}\approx2^p
\]

<table>
<tr><th>Order</th><th>Approximate error reduction</th></tr>
<tr><td>First</td><td>2 times</td></tr>
<tr><td>Second</td><td>4 times</td></tr>
<tr><td>Third</td><td>8 times</td></tr>
<tr><td>Fourth</td><td>16 times</td></tr>
</table>

<p>The observed order can be estimated using:</p>

\[
\boxed{
p=
\frac{\ln(E_1/E_2)}
{\ln(h_1/h_2)}
}
\]

<p>This relationship assumes that the calculations are within the asymptotic convergence range.</p>

<h2>2.11 Truncation error and round-off error</h2>

<p>Truncation error results from neglecting higher-order mathematical terms.</p>

<p>Round-off error results from finite-precision computer arithmetic.</p>

\[
E_{\mathrm{total}}
\lesssim
E_{\mathrm{truncation}}+
E_{\mathrm{roundoff}}
\]

<p>For numerical differentiation, excessively small grid spacing can amplify cancellation and round-off errors.</p>

<div class="warning">
<p>A smaller grid spacing does not guarantee unlimited improvement in numerical accuracy.</p>
</div>

<h2>2.12 Discretising the diffusion equation</h2>

<p>Consider one-dimensional diffusion:</p>

\[
\frac{\partial C}{\partial t}
=
D\frac{\partial^2C}{\partial x^2}
\]

<p>Let \(C_i^n\) represent concentration at spatial node i and time level n.</p>

<div class="derivation">

<h3>Step 1: Forward difference in time</h3>

\[
\frac{\partial C}{\partial t}
\approx
\frac{C_i^{n+1}-C_i^n}{\Delta t}
\]

<h3>Step 2: Central difference in space</h3>

\[
\frac{\partial^2C}{\partial x^2}
\approx
\frac{C_{i+1}^n-2C_i^n+C_{i-1}^n}
{\Delta x^2}
\]

<h3>Step 3: Substitute</h3>

\[
\frac{C_i^{n+1}-C_i^n}{\Delta t}
=
D\frac{C_{i+1}^n-2C_i^n+C_{i-1}^n}
{\Delta x^2}
\]

<h3>Step 4: Rearrange for the new time level</h3>

\[
\boxed{
C_i^{n+1}
=
C_i^n+
r(C_{i+1}^n-2C_i^n+C_{i-1}^n)
}
\]

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

</div>

<p>This method is called Forward-Time Central-Space (FTCS).</p>

<h2>2.13 Stability of explicit diffusion</h2>

<p>For the standard one-dimensional FTCS diffusion scheme with constant positive diffusivity on a uniform grid:</p>

\[
\boxed{0\leq r\leq\frac12}
\]

<p>Therefore:</p>

\[
\boxed{
\Delta t\leq\frac{\Delta x^2}{2D}
}
\]

<div class="worked-example">

<h3>Example</h3>

\[
D=0.01\ \mathrm{m^2/s}
\]

\[
\Delta x=0.05\ \mathrm{m}
\]

\[
\Delta t_{\max}
=
\frac{0.05^2}{2(0.01)}
\]

\[
\boxed{\Delta t_{\max}=0.125\ \mathrm{s}}
\]

<p>If grid spacing is halved, the maximum stable time step becomes four times smaller.</p>

</div>

<h2>2.14 Discretising linear advection</h2>

<p>Consider constant positive velocity U:</p>

\[
\frac{\partial C}{\partial t}
+
U\frac{\partial C}{\partial x}=0
\]

<p>Use forward time and backward space:</p>

\[
\frac{C_i^{n+1}-C_i^n}{\Delta t}
+
U\frac{C_i^n-C_{i-1}^n}{\Delta x}=0
\]

\[
\boxed{
C_i^{n+1}
=
C_i^n-
Co(C_i^n-C_{i-1}^n)
}
\]

\[
Co=\frac{U\Delta t}{\Delta x}
\]

<p>This is the first-order explicit upwind scheme for positive velocity.</p>

<p>Its standard stability condition is:</p>

\[
0\leq Co\leq1
\]

<p>For negative velocity, the spatial upwind direction must be reversed.</p>

<h2>2.15 Python: Numerical differentiation</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

def f(x):
    return x**3

x = 2.0
exact = 3 * x**2

h = np.logspace(-5, -1, 100)

forward = (f(x+h)-f(x))/h
backward = (f(x)-f(x-h))/h
central = (f(x+h)-f(x-h))/(2*h)

plt.loglog(h, abs(forward-exact),
           label="Forward")

plt.loglog(h, abs(backward-exact),
           label="Backward")

plt.loglog(h, abs(central-exact),
           label="Central")

plt.xlabel("Grid spacing")
plt.ylabel("Absolute error")
plt.title("Finite-difference convergence")
plt.legend()
plt.grid(True, which="both")
plt.show()
</code></pre>

<h2>2.16 Python: First diffusion solver</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

L = 1.0
N = 100
D = 0.01

x = np.linspace(0, L, N+1)
dx = x[1] - x[0]

dt = 0.4 * dx**2 / D
r = D * dt / dx**2

# Initial concentration distribution
C = np.exp(-200 * (x-0.5)**2)

# Fixed zero-concentration boundaries
C[0] = C[-1] = 0.0

plt.plot(x, C, label="Initial")

for n in range(1000):
    old = C.copy()

    C[1:-1] = (
        old[1:-1]
        + r * (
            old[2:]
            - 2*old[1:-1]
            + old[:-2]
        )
    )

    C[0] = C[-1] = 0.0

    if (n+1) % 250 == 0:
        time = (n+1)*dt
        plt.plot(x, C, label=f"t={time:.3f}s")

plt.xlabel("Position (m)")
plt.ylabel("Concentration")
plt.title("One-dimensional diffusion")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>The concentration pulse spreads and its maximum value decreases. Mass may leave through the fixed-concentration boundaries, so total domain concentration need not remain constant.</p>

<h2>2.17 Practice questions</h2>

<h3>Question 1</h3>

<p>Use central differences to approximate the derivative of f(x) = x² at x = 3 with h = 0.2.</p>

<details>
<summary>Reveal solution</summary>

\[
f'(3)\approx
\frac{3.2^2-2.8^2}{0.4}
\]

\[
=\frac{10.24-7.84}{0.4}
\]

\[
\boxed{f'(3)=6}
\]

<p>Central differentiation is exact for this quadratic function in exact arithmetic.</p>

</details>

<h3>Question 2</h3>

<p>A second-order method produces an error of 0.04. Estimate the error after halving the grid spacing.</p>

<details>
<summary>Reveal solution</summary>

\[
E_{\mathrm{new}}\approx\frac{0.04}{2^2}
\]

\[
\boxed{E_{\mathrm{new}}\approx0.01}
\]

</details>

<h3>Question 3</h3>

<p>For D = 0.02 m²/s and dx = 0.1 m, calculate the maximum stable FTCS time step.</p>

<details>
<summary>Reveal solution</summary>

\[
\Delta t_{\max}
=\frac{0.1^2}{2(0.02)}
\]

\[
\boxed{\Delta t_{\max}=0.25\ \mathrm{s}}
\]

</details>

<div class="exam-tip">
<h3>Examination strategy</h3>
<ol>
<li>Write the original differential equation.</li>
<li>Identify the grid points and time levels.</li>
<li>Choose the required derivative approximation.</li>
<li>Substitute and rearrange.</li>
<li>State the order of accuracy.</li>
<li>Check the applicable stability condition.</li>
</ol>
</div>

<div class="chapter-summary">

\[
f'_i\approx
\frac{f_{i+1}-f_{i-1}}{2\Delta x}
\]

\[
f''_i\approx
\frac{f_{i+1}-2f_i+f_{i-1}}{\Delta x^2}
\]

\[
Co=\frac{|U|\Delta t}{\Delta x}
\]

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Finite volumes",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand control-volume discretisation.</li>
<li>Apply the divergence theorem to transport equations.</li>
<li>Understand cell centres, faces and face fluxes.</li>
<li>Derive the finite-volume diffusion equation.</li>
<li>Understand central and upwind interpolation.</li>
<li>Assemble algebraic systems of equations.</li>
<li>Build a one-dimensional finite-volume solver.</li>
</ul>
</div>

<h2>3.1 Why use the finite-volume method?</h2>

<p>The finite-volume method (FVM) divides the computational domain into discrete control volumes and applies conservation laws to each volume.</p>

<p>Instead of approximating derivatives only at individual points, FVM integrates governing equations over cells and calculates fluxes across their faces.</p>

<p>A shared face flux leaves one cell and enters its neighbour. When implemented consistently, this gives discrete conservation.</p>

<h2>3.2 Computational control volume</h2>

<svg viewBox="0 0 700 260" width="100%"
role="img" aria-label="One-dimensional finite-volume cells">

<g stroke="#64748b" stroke-width="2"
fill="#0891b2" fill-opacity=".05">
<rect x="80" y="70" width="180" height="120"/>
<rect x="260" y="70" width="180" height="120"
fill-opacity=".18" stroke="#0891b2"/>
<rect x="440" y="70" width="180" height="120"/>
</g>

<g fill="#64748b">
<circle cx="170" cy="130" r="6"/>
<circle cx="530" cy="130" r="6"/>
</g>

<circle cx="350" cy="130" r="8" fill="#0891b2"/>

<g fill="currentColor" font-size="17"
text-anchor="middle">
<text x="170" y="115">W</text>
<text x="350" y="115">P</text>
<text x="530" y="115">E</text>
<text x="260" y="55">w</text>
<text x="440" y="55">e</text>
<text x="350" y="220">Control volume P</text>
</g>

<g stroke="#0891b2" stroke-width="3">
<path d="M220 150 H290"/>
<path d="M410 150 H480"/>
<path d="M280 144 L290 150 L280 156"/>
<path d="M470 144 L480 150 L470 156"/>
</g>

</svg>

<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>P</td><td>Current cell centre</td></tr>
<tr><td>W</td><td>West neighbouring cell</td></tr>
<tr><td>E</td><td>East neighbouring cell</td></tr>
<tr><td>w</td><td>West face</td></tr>
<tr><td>e</td><td>East face</td></tr>
</table>

<h2>3.3 Integral transport equation</h2>

<p>Start with the general scalar transport equation:</p>

\[
\frac{\partial(\rho\phi)}{\partial t}
+
\nabla\cdot(\rho\mathbf{u}\phi)
=
\nabla\cdot(\Gamma\nabla\phi)+S_\phi
\]

<div class="derivation">

<h3>Step 1: Integrate over the cell volume</h3>

\[
\begin{aligned}
&\int_V
\frac{\partial(\rho\phi)}{\partial t}dV\\
&+\int_V\nabla\cdot(\rho\mathbf{u}\phi)dV\\
&=\int_V\nabla\cdot(\Gamma\nabla\phi)dV
+\int_V S_\phi dV
\end{aligned}
\]

<h3>Step 2: Apply the divergence theorem</h3>

\[
\int_V\nabla\cdot\mathbf{F}\,dV
=
\oint_S\mathbf{F}\cdot\mathbf{n}\,dA
\]

<h3>Step 3: Convert divergence terms to surface fluxes</h3>

\[
\begin{aligned}
&\frac{d}{dt}\int_V\rho\phi\,dV\\
&+\oint_S\rho\mathbf{u}\phi\cdot\mathbf{n}\,dA\\
&=\oint_S\Gamma\nabla\phi\cdot\mathbf{n}\,dA
+\int_VS_\phi\,dV
\end{aligned}
\]

<h3>Step 4: Approximate integrals numerically</h3>

\[
\boxed{
\frac{d(\rho_P\phi_PV_P)}{dt}
+
\sum_f F_f\phi_f
=
\sum_f\Gamma_f(\nabla\phi)_f
\cdot\mathbf{S}_f
+
S_{\phi,P}V_P
}
\]

\[
F_f=\rho_f\mathbf{u}_f\cdot\mathbf{S}_f
\]

\[
\mathbf{S}_f=A_f\mathbf{n}_f
\]

</div>

<p>The summation extends over all faces of the current cell.</p>

<h2>3.4 Face fluxes</h2>

<p>The outward mass flux through a face is:</p>

\[
F_f=\rho_f(\mathbf{u}_f\cdot\mathbf{n}_f)A_f
\]

<p>Positive flux represents mass leaving the cell. Negative flux represents mass entering the cell.</p>

<p>For steady incompressible flow:</p>

\[
\boxed{\sum_f F_f=0}
\]

<p>When two cells share a face:</p>

\[
F_{P,f}=-F_{N,f}
\]

<p>This equal-and-opposite relationship is the foundation of local and global finite-volume conservation.</p>

<h2>3.5 One-dimensional steady diffusion</h2>

<p>Consider the equation:</p>

\[
\frac{d}{dx}
\left(
\Gamma\frac{d\phi}{dx}
\right)+S_\phi=0
\]

<div class="derivation">

<h3>Step 1: Integrate over the control volume</h3>

\[
\int_w^e
\frac{d}{dx}
\left(
\Gamma A\frac{d\phi}{dx}
\right)dx
+
\int_VS_\phi\,dV=0
\]

<h3>Step 2: Evaluate the face contributions</h3>

\[
\left(
\Gamma A\frac{d\phi}{dx}
\right)_e
-
\left(
\Gamma A\frac{d\phi}{dx}
\right)_w
+
S_\phi V=0
\]

<h3>Step 3: Approximate face gradients</h3>

\[
\left(\frac{d\phi}{dx}\right)_e
\approx
\frac{\phi_E-\phi_P}{\delta x_e}
\]

\[
\left(\frac{d\phi}{dx}\right)_w
\approx
\frac{\phi_P-\phi_W}{\delta x_w}
\]

<h3>Step 4: Substitute</h3>

\[
\frac{\Gamma_e A_e}{\delta x_e}
(\phi_E-\phi_P)
-
\frac{\Gamma_w A_w}{\delta x_w}
(\phi_P-\phi_W)
+
S_\phi V=0
\]

<h3>Step 5: Define diffusion conductances</h3>

\[
D_e=\frac{\Gamma_eA_e}{\delta x_e}
\]

\[
D_w=\frac{\Gamma_wA_w}{\delta x_w}
\]

<h3>Step 6: Collect cell-centre terms</h3>

\[
\boxed{
a_P\phi_P=a_W\phi_W+a_E\phi_E+b
}
\]

\[
a_W=D_w,\quad a_E=D_e
\]

\[
a_P=D_w+D_e
\]

\[
b=S_\phi V
\]

</div>

<p>For a linearised source \(S_\phi=S_u+S_P\phi_P\), the central coefficient becomes:</p>

\[
a_P=a_W+a_E-S_PV
\]

\[
b=S_uV
\]

<h2>3.6 Worked example: Steady heat conduction</h2>

<div class="worked-example">

<p>A rod of length 1 m has fixed boundary temperatures of 100°C and 20°C. Assume constant thermal conductivity, no internal heat generation and three equal cell-centred control volumes.</p>

\[
\Delta x=\frac13\ \mathrm{m}
\]

<p>The cell centres are:</p>

\[
x_1=\frac16,\quad
x_2=\frac12,\quad
x_3=\frac56
\]

<p>For constant conductivity and area, divide all equations by the interior face conductance.</p>

<h3>Cell 1</h3>

<p>The left boundary is half a cell width from the first centre, so its conductance is twice the interior conductance.</p>

\[
3T_1-T_2=2(100)
\]

<h3>Cell 2</h3>

\[
-T_1+2T_2-T_3=0
\]

<h3>Cell 3</h3>

\[
-T_2+3T_3=2(20)
\]

<h3>Matrix system</h3>

\[
\begin{bmatrix}
3&-1&0\\
-1&2&-1\\
0&-1&3
\end{bmatrix}
\begin{bmatrix}
T_1\\T_2\\T_3
\end{bmatrix}
=
\begin{bmatrix}
200\\0\\40
\end{bmatrix}
\]

<h3>Solution</h3>

\[
\boxed{
T_1=86.667^\circ\mathrm{C}
}
\]

\[
\boxed{
T_2=60^\circ\mathrm{C}
}
\]

\[
\boxed{
T_3=33.333^\circ\mathrm{C}
}
\]

<p>The analytical solution is:</p>

\[
T(x)=100-80x
\]

<p>Evaluating it at the cell centres produces the same temperatures.</p>

</div>

<h2>3.7 Face interpolation</h2>

<p>Cell-centred methods store primary variables at cell centres. Flux calculations require their values at faces.</p>

<h3>Central interpolation</h3>

<p>For a uniform grid:</p>

\[
\boxed{
\phi_e=\frac{\phi_P+\phi_E}{2}
}
\]

<p>For a face between two cell centres on a non-uniform one-dimensional grid:</p>

\[
\phi_e=
(1-\lambda)\phi_P+\lambda\phi_E
\]

\[
\lambda=\frac{x_e-x_P}{x_E-x_P}
\]

<h3>Upwind interpolation</h3>

<p>The face value is taken from the upstream cell.</p>

\[
\phi_e=
\begin{cases}
\phi_P,&F_e\geq0\\
\phi_E,&F_e&lt;0
\end{cases}
\]

<p>Here positive east-face flux is directed from P toward E.</p>

<h2>3.8 Interactive face interpolation</h2>

<div class="engineering-application">

<p>Assume the scalar value in cell P is 100 and the value in cell E is 20.</p>

<label>Flow direction

<select onchange="
var value=this.value==='positive'?100:20;
document.getElementById('fvm-upwind').textContent=value;
document.getElementById('fvm-direction').textContent=this.value==='positive'?'P to E':'E to P';
">

<option value="positive">P to E</option>
<option value="negative">E to P</option>

</select>
</label>

<p>Flow direction: <strong id="fvm-direction">P to E</strong></p>

<p>Central interpolation: 60</p>

<p>Upwind interpolation: <strong id="fvm-upwind">100</strong></p>

</div>

<h2>3.9 Convection-diffusion discretisation</h2>

<p>For steady one-dimensional transport with no source:</p>

\[
\frac{d}{dx}(\rho U\phi)
=
\frac{d}{dx}
\left(
\Gamma\frac{d\phi}{dx}
\right)
\]

<p>Integrate over the control volume:</p>

\[
F_e\phi_e-F_w\phi_w
=
D_e(\phi_E-\phi_P)
-
D_w(\phi_P-\phi_W)
\]

<p>In this one-dimensional expression, both F values are defined positive in the positive x-direction.</p>

<h3>Central differencing coefficients</h3>

<p>For uniform spacing:</p>

\[
a_W=D_w+\frac{F_w}{2}
\]

\[
a_E=D_e-\frac{F_e}{2}
\]

\[
a_P=a_W+a_E+(F_e-F_w)
\]

<h3>Upwind coefficients</h3>

\[
a_W=D_w+\max(F_w,0)
\]

\[
a_E=D_e+\max(-F_e,0)
\]

\[
a_P=a_W+a_E+(F_e-F_w)
\]

<p>For steady constant-area incompressible flow, \(F_e=F_w\).</p>

<h2>3.10 Cell Péclet number</h2>

\[
\boxed{
Pe_{\mathrm{cell}}=\frac{F}{D}
}
\]

<p>For constant properties and uniform spacing:</p>

\[
Pe_{\mathrm{cell}}
=
\frac{\rho U\Delta x}{\Gamma}
\]

<p>For the standard one-dimensional central convection-diffusion scheme, positive neighbour coefficients require:</p>

\[
|Pe_{\mathrm{cell}}|\leq2
\]

<p>Beyond this range, the central scheme may produce nonphysical oscillations.</p>

<p>First-order upwind generally provides better boundedness for this problem, but introduces numerical diffusion.</p>

<h2>3.11 Numerical diffusion</h2>

<p>Numerical diffusion is artificial smoothing introduced by the discretisation rather than by physical molecular or turbulent transport.</p>

<p>For positive constant velocity, expand the backward derivative:</p>

\[
\frac{\phi_i-\phi_{i-1}}{\Delta x}
=
\phi_x-\frac{\Delta x}{2}\phi_{xx}
+\cdots
\]

<p>Substitute into the semi-discrete advection equation:</p>

\[
\phi_t+
U\left(
\phi_x-\frac{\Delta x}{2}\phi_{xx}
\right)
\approx0
\]

\[
\phi_t+U\phi_x
\approx
\frac{U\Delta x}{2}\phi_{xx}
\]

<p>The leading spatial numerical diffusivity is therefore:</p>

\[
D_{\mathrm{num}}\approx\frac{U\Delta x}{2}
\]

<p>This expression describes the leading spatial truncation effect. A fully discrete scheme also has time-discretisation contributions.</p>

<h2>3.12 Matrix assembly</h2>

<p>Each control volume contributes an algebraic equation.</p>

\[
a_P\phi_P-\sum_Na_N\phi_N=b_P
\]

<p>Collecting all cell equations produces:</p>

\[
\boxed{\mathbf{A}\boldsymbol{\phi}=\mathbf{b}}
\]

<p>For large CFD meshes, A is generally sparse because each cell interacts directly with a relatively small number of neighbours.</p>

<p>Common algebraic solution approaches include:</p>

<ul>
<li>Gauss-Seidel iteration.</li>
<li>Conjugate gradient for suitable symmetric positive-definite systems.</li>
<li>BiCGStab for general non-symmetric systems.</li>
<li>Multigrid methods.</li>
</ul>

<h2>3.13 Python: Cell-centred finite-volume solver</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

def solve_diffusion(N, L, left, right):
    if N &lt; 2 or L &lt;= 0:
        raise ValueError("Invalid mesh")

    dx = L / N

    x = (np.arange(N) + 0.5) * dx

    A = np.zeros((N, N))
    b = np.zeros(N)

    for i in range(N):
        if i == 0:
            A[i, i] = 3.0
            A[i, i+1] = -1.0
            b[i] = 2.0 * left

        elif i == N-1:
            A[i, i] = 3.0
            A[i, i-1] = -1.0
            b[i] = 2.0 * right

        else:
            A[i, i] = 2.0
            A[i, i-1] = -1.0
            A[i, i+1] = -1.0

    phi = np.linalg.solve(A, b)

    return x, phi, A, b


x, T, A, b = solve_diffusion(
    N=20,
    L=1.0,
    left=100,
    right=20
)

exact = 100 - 80*x

error = np.max(np.abs(T-exact))
residual = np.linalg.norm(A@T-b)

print("Maximum error:", error)
print("Residual norm:", residual)

plt.plot(x, exact, label="Analytical")
plt.scatter(x, T, label="Finite volume")
plt.xlabel("Position (m)")
plt.ylabel("Temperature")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>This educational solver uses a dense matrix. Production CFD solvers use sparse storage and scalable iterative algorithms.</p>

<h2>3.14 Finite difference versus finite volume</h2>

<table>
<tr><th>Property</th><th>Finite difference</th><th>Finite volume</th></tr>
<tr><td>Starting point</td><td>Differential equation</td><td>Integral conservation law</td></tr>
<tr><td>Representation</td><td>Grid-point values</td><td>Control-volume values</td></tr>
<tr><td>Conservation</td><td>Depends on formulation</td><td>Natural flux conservation</td></tr>
<tr><td>Complex meshes</td><td>Often less convenient</td><td>Well suited</td></tr>
<tr><td>Typical applications</td><td>Structured-grid solvers</td><td>OpenFOAM and industrial CFD</td></tr>
</table>

<h2>3.15 Practice questions</h2>

<h3>Question 1</h3>

<p>Explain why internal face fluxes cancel when the finite-volume equations are summed over the entire domain.</p>

<details>
<summary>Reveal solution</summary>
<p>Each shared face has opposite outward normals for its adjacent cells. A consistently evaluated flux therefore enters one cell and leaves the other with equal magnitude.</p>
</details>

<h3>Question 2</h3>

<p>Calculate the central and upwind face values when phi_P = 40, phi_E = 80 and flow is from E to P.</p>

<details>
<summary>Reveal solution</summary>

\[
\phi_{\mathrm{central}}=\frac{40+80}{2}=60
\]

\[
\boxed{\phi_{\mathrm{upwind}}=80}
\]

</details>

<h3>Question 3</h3>

<p>Calculate the cell Péclet number for U = 2 m/s, dx = 0.01 m and diffusivity 0.001 m²/s.</p>

<details>
<summary>Reveal solution</summary>

\[
Pe_{\mathrm{cell}}
=
\frac{2(0.01)}{0.001}
\]

\[
\boxed{Pe_{\mathrm{cell}}=20}
\]

<p>The standard central convection-diffusion scheme may lose boundedness at this cell Péclet number.</p>

</details>

<div class="chapter-summary">

\[
\frac{d(\rho_P\phi_PV_P)}{dt}
+
\sum_fF_f\phi_f
=
\sum_f\Gamma_f(\nabla\phi)_f\cdot\mathbf{S}_f
+
S_{\phi,P}V_P
\]

\[
a_P\phi_P=\sum_Na_N\phi_N+b
\]

\[
\mathbf{A}\boldsymbol{\phi}=\mathbf{b}
\]

</div>

`);


registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Mesh generation",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand computational mesh topology.</li>
<li>Distinguish structured and unstructured meshes.</li>
<li>Understand cell size, aspect ratio, skewness and non-orthogonality.</li>
<li>Design local refinement regions.</li>
<li>Understand boundary-layer mesh requirements.</li>
<li>Calculate first-cell height using y-plus.</li>
<li>Generate a basic OpenFOAM mesh.</li>
</ul>
</div>

<h2>4.1 What is a computational mesh?</h2>

<p>A computational mesh divides a continuous physical domain into discrete cells where numerical conservation equations are applied.</p>

<p>Mesh design directly influences solution accuracy, numerical stability, memory requirements and computational time.</p>

<h2>4.2 Mesh topology</h2>

<svg viewBox="0 0 720 260" width="100%"
role="img" aria-label="Structured quadrilateral and unstructured triangular meshes">

<g stroke="#64748b" stroke-width="1.3"
fill="none">

<rect x="25" y="30" width="310" height="180"/>

<path d="M25 60 H335 M25 90 H335
M25 120 H335 M25 150 H335 M25 180 H335"/>

<path d="M76.7 30 V210 M128.3 30 V210
M180 30 V210 M231.7 30 V210
M283.3 30 V210"/>

<rect x="385" y="30" width="310" height="180"/>

<path d="M385 30 L460 75 L510 30
L550 95 L620 30 L650 85 L695 30"/>

<path d="M385 110 L460 75 L480 145
L550 95 L590 155 L650 85 L695 120"/>

<path d="M385 210 L430 165 L480 145
L510 210 L590 155 L630 210
L695 120 L695 210"/>

<path d="M385 110 L430 165 L385 210
M430 165 L460 75
M460 75 L550 95
M480 145 L590 155
M550 95 L650 85
M590 155 L695 120
M430 165 L510 210"/>

</g>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="180" y="240">Structured mesh</text>
<text x="540" y="240">Unstructured mesh</text>
</g>

</svg>

<h3>Structured meshes</h3>

<p>Cells follow a regular indexing pattern, such as i, j and k.</p>

<ul>
<li>Efficient storage and indexing.</li>
<li>Predictable connectivity.</li>
<li>Convenient for simple geometries.</li>
<li>May require complex block decomposition for irregular shapes.</li>
</ul>

<h3>Unstructured meshes</h3>

<p>Cell connectivity is stored explicitly rather than through a single regular indexing pattern.</p>

<ul>
<li>Flexible representation of complex geometries.</li>
<li>Convenient local refinement.</li>
<li>Additional connectivity storage.</li>
<li>Mesh quality can vary significantly between cells.</li>
</ul>

<h2>4.3 Common cell types</h2>

<svg viewBox="0 0 700 240" width="100%"
role="img" aria-label="Common two-dimensional and three-dimensional mesh cell types">

<g stroke="#0891b2" stroke-width="2.5"
fill="#0891b2" fill-opacity=".10">

<path d="M35 160 L90 45 L145 160 Z"/>

<rect x="195" y="60" width="110" height="100"/>

<path d="M365 85 L445 45 L510 80
L510 165 L430 205 L365 165 Z"/>

<path d="M365 85 L430 120 L510 80
M430 120 V205" fill="none"/>

<path d="M560 165 L610 45 L675 165 Z"/>

<path d="M560 165 L620 190 L675 165
M610 45 L620 190" fill="none"/>

</g>

<g fill="currentColor" font-size="14"
text-anchor="middle">
<text x="90" y="220">Triangle</text>
<text x="250" y="220">Quadrilateral</text>
<text x="435" y="230">Hexahedron</text>
<text x="620" y="220">Tetrahedron</text>
</g>

</svg>

<table>
<tr><th>Cell</th><th>Dimension</th><th>Typical application</th></tr>
<tr><td>Triangle</td><td>2D</td><td>Complex planar geometry</td></tr>
<tr><td>Quadrilateral</td><td>2D</td><td>Structured domains</td></tr>
<tr><td>Tetrahedron</td><td>3D</td><td>Complex solid geometry</td></tr>
<tr><td>Hexahedron</td><td>3D</td><td>Structured and hex-dominant meshes</td></tr>
<tr><td>Prism</td><td>3D</td><td>Boundary-layer cells</td></tr>
<tr><td>Polyhedron</td><td>3D</td><td>General unstructured domains</td></tr>
</table>

<h2>4.4 Spatial resolution</h2>

<p>For a uniform Cartesian mesh:</p>

\[
\Delta x=\frac{L_x}{N_x}
\]

\[
\Delta y=\frac{L_y}{N_y}
\]

\[
\Delta z=\frac{L_z}{N_z}
\]

<p>The total cell count is:</p>

\[
\boxed{N=N_xN_yN_z}
\]

<div class="worked-example">

<h3>Example: Three-dimensional domain</h3>

\[
L_x=10\ \mathrm{m},\quad
L_y=5\ \mathrm{m},\quad
L_z=2\ \mathrm{m}
\]

<p>Assume uniform cell dimensions of 0.1 m.</p>

\[
N_x=100,\quad N_y=50,\quad N_z=20
\]

\[
\boxed{N=100000}
\]

<p>Halving all three cell dimensions gives:</p>

\[
N_{\mathrm{fine}}=200(100)(40)
\]

\[
\boxed{N_{\mathrm{fine}}=800000}
\]

<p>Uniform refinement by a factor of two increases the cell count by eight in three dimensions.</p>

</div>

<h2>4.5 Interactive mesh refinement calculator</h2>

<div class="engineering-application">

<p>Domain dimensions: 10 m × 5 m × 2 m.</p>

<label>Target cell size (m)

<input type="range" min="0.025" max="0.5"
step="0.025" value="0.1"
oninput="
var h=Number(this.value);
var nx=Math.ceil(10/h);
var ny=Math.ceil(5/h);
var nz=Math.ceil(2/h);
document.getElementById('mesh-h').textContent=h.toFixed(3);
document.getElementById('mesh-nx').textContent=nx;
document.getElementById('mesh-ny').textContent=ny;
document.getElementById('mesh-nz').textContent=nz;
document.getElementById('mesh-total').textContent=(nx*ny*nz).toLocaleString();
">
</label>

<p>Target cell size: <strong id="mesh-h">0.100</strong> m</p>

<table>
<tr><th>Direction</th><th>Cells</th></tr>
<tr><td>X</td><td id="mesh-nx">100</td></tr>
<tr><td>Y</td><td id="mesh-ny">50</td></tr>
<tr><td>Z</td><td id="mesh-nz">20</td></tr>
</table>

<h3>Total cells: <span id="mesh-total">100,000</span></h3>

<p>Cell counts are rounded upward to fit the complete domain.</p>

</div>

<h2>4.6 Mesh aspect ratio</h2>

<p>For a rectangular cell, aspect ratio can be represented as:</p>

\[
AR=
\frac{\text{Longest side}}
{\text{Shortest side}}
\]

<p>A square cell has an aspect ratio of one.</p>

<p>For a rectangular cell with dimensions 0.1 m and 0.001 m:</p>

\[
AR=\frac{0.1}{0.001}=100
\]

<p>High aspect ratio is not automatically unacceptable. Boundary-layer meshes often deliberately contain elongated cells aligned with the flow.</p>

<p>However, high aspect ratio combined with poor alignment or strong gradients along the long direction may reduce accuracy.</p>

<h2>4.7 Non-orthogonality</h2>

<p>For two adjacent cells, define:</p>

\[
\mathbf{d}=\mathbf{x}_N-\mathbf{x}_P
\]

<p>Let \(\mathbf{S}_f\) be the face area vector directed from the owner cell toward the neighbour.</p>

\[
\boxed{
\theta=
\cos^{-1}
\left(
\frac{\mathbf{d}\cdot\mathbf{S}_f}
{|\mathbf{d}||\mathbf{S}_f|}
\right)
}
\]

<svg viewBox="0 0 700 300" width="100%"
role="img" aria-label="Mesh non-orthogonality">

<path d="M100 40 H350 V250 H100 Z"
fill="#0891b2" fill-opacity=".08"
stroke="#64748b" stroke-width="2"/>

<path d="M350 40 L600 85 V280 L350 250 Z"
fill="#0891b2" fill-opacity=".08"
stroke="#64748b" stroke-width="2"/>

<circle cx="220" cy="120" r="7" fill="#64748b"/>
<circle cx="480" cy="190" r="7" fill="#64748b"/>

<path d="M220 120 L480 190"
stroke="#2563eb" stroke-width="3"/>

<path d="M350 155 H475"
stroke="#059669" stroke-width="3"/>

<path d="M465 149 L475 155 L465 161"
stroke="#059669" stroke-width="3" fill="none"/>

<path d="M400 155 A50 50 0 0 1 398 168"
stroke="#dc2626" stroke-width="2" fill="none"/>

<g fill="currentColor" font-size="15">
<text x="200" y="105">P</text>
<text x="490" y="210">N</text>
<text x="380" y="140">Face normal</text>
<text x="390" y="195">Angle</text>
<text x="150" y="285">Owner cell</text>
<text x="490" y="295">Neighbour</text>
</g>

</svg>

<p>For an orthogonal mesh, the centre-to-centre vector is parallel to the face normal.</p>

\[
\theta=0^\circ
\]

<p>Increasing non-orthogonality complicates face-normal gradient approximations and may require numerical corrections.</p>

<h2>4.8 Skewness</h2>

<p>Face skewness measures the displacement between the actual face centre and an appropriate intersection point of the line connecting adjacent cell centres with the face plane.</p>

<p>A conceptual skewness vector is:</p>

\[
\mathbf{s}=\mathbf{x}_f-\mathbf{x}_{intersection}
\]

<p>Different CFD packages use different normalisation and reporting conventions.</p>

<p>High skewness can reduce interpolation accuracy and introduce numerical errors.</p>

<h2>4.9 Mesh quality guidelines</h2>

<table>
<tr><th>Metric</th><th>Preferred behaviour</th></tr>
<tr><td>Cell volume</td><td>Strictly positive</td></tr>
<tr><td>Non-orthogonality</td><td>As low as reasonably practical</td></tr>
<tr><td>Skewness</td><td>Low</td></tr>
<tr><td>Aspect ratio</td><td>Appropriate to local flow gradients</td></tr>
<tr><td>Growth rate</td><td>Smooth changes in cell size</td></tr>
<tr><td>Boundary resolution</td><td>Consistent with turbulence treatment</td></tr>
</table>

<p>Non-orthogonality below approximately 65 degrees is a common practical OpenFOAM mesh-generation target, not a universal guarantee of solution accuracy or stability.</p>

<h2>4.10 Local mesh refinement</h2>

<p>Uniformly refining the entire domain is often unnecessarily expensive.</p>

<p>Refinement should target regions containing:</p>

<ul>
<li>Boundary layers.</li>
<li>Large pressure gradients.</li>
<li>Separated shear layers.</li>
<li>Vortex shedding.</li>
<li>Wakes behind structures.</li>
<li>Free surfaces and material interfaces.</li>
</ul>

<svg viewBox="0 0 720 300" width="100%"
role="img" aria-label="Local mesh refinement around a cylinder and its wake">

<defs>
<pattern id="meshCoarse" width="45" height="45"
patternUnits="userSpaceOnUse">
<path d="M45 0 H0 V45"
fill="none" stroke="#94a3b8" stroke-width="1"/>
</pattern>

<pattern id="meshFine" width="12" height="12"
patternUnits="userSpaceOnUse">
<path d="M12 0 H0 V12"
fill="none" stroke="#0891b2" stroke-width=".7"/>
</pattern>
</defs>

<rect x="20" y="35" width="680" height="230"
fill="url(#meshCoarse)" stroke="#64748b"/>

<rect x="150" y="75" width="510" height="150"
fill="url(#meshFine)" stroke="#0891b2"/>

<circle cx="240" cy="150" r="48"
fill="#64748b" stroke="#334155" stroke-width="2"/>

<path d="M290 150 Q370 85 440 150
T590 150" fill="none"
stroke="#dc2626" stroke-width="2"/>

<path d="M290 150 Q370 215 440 150
T590 150" fill="none"
stroke="#2563eb" stroke-width="2"/>

<g fill="currentColor" font-size="14">
<text x="30" y="25">Incoming flow</text>
<text x="400" y="65">Refined wake region</text>
<text x="195" y="290">Cylinder</text>
<text x="510" y="290">Downstream wake</text>
</g>

</svg>

<p>This schematic illustrates refinement regions, rather than an actual body-fitted computational mesh.</p>

<h2>4.11 Boundary-layer mesh</h2>

<p>Near a solid wall, velocity changes rapidly from the wall velocity to the outer-flow velocity.</p>

<p>Accurately resolving this region is important for predicting skin friction, flow separation, turbulence and structural forces.</p>

<svg viewBox="0 0 700 280" width="100%"
role="img" aria-label="Boundary-layer mesh with gradually expanding cells">

<rect x="50" y="25" width="600" height="220"
fill="#0891b2" fill-opacity=".05"
stroke="#64748b"/>

<g stroke="#64748b" stroke-width="1">
<path d="M50 235 H650"/>
<path d="M50 222 H650"/>
<path d="M50 205 H650"/>
<path d="M50 183 H650"/>
<path d="M50 154 H650"/>
<path d="M50 116 H650"/>
<path d="M50 66 H650"/>

<path d="M150 25 V245"/>
<path d="M250 25 V245"/>
<path d="M350 25 V245"/>
<path d="M450 25 V245"/>
<path d="M550 25 V245"/>
</g>

<path d="M50 245 H650"
stroke="#334155" stroke-width="7"/>

<g fill="currentColor" font-size="14">
<text x="75" y="15">Outer mesh</text>
<text x="75" y="270">Solid wall</text>
<text x="465" y="213">Fine near-wall cells</text>
</g>

</svg>

<h2>4.12 Wall shear stress and friction velocity</h2>

<p>For a stationary no-slip wall and Newtonian fluid:</p>

\[
\tau_w=
\mu\left.
\frac{\partial u_t}{\partial n}
\right|_w
\]

<p>The friction velocity is defined using the magnitude of wall shear stress:</p>

\[
\boxed{
u_\tau=\sqrt{\frac{|\tau_w|}{\rho}}
}
\]

<p>Although it has units of velocity, friction velocity is a wall-shear scaling quantity.</p>

<h2>4.13 Dimensionless wall distance: y-plus</h2>

<div class="definition">

\[
\boxed{
y^+=\frac{u_\tau y}{\nu}
}
\]

<p>Here y is the distance from the wall to the relevant first cell centre.</p>

</div>

<table>
<tr><th>Region</th><th>Approximate y-plus range</th></tr>
<tr><td>Viscous sublayer</td><td>0–5</td></tr>
<tr><td>Buffer layer</td><td>5–30</td></tr>
<tr><td>Logarithmic region</td><td>Typically above 30, within its validity range</td></tr>
</table>

<p>Wall-resolved low-Reynolds-number treatments commonly target y-plus near or below one.</p>

<p>Traditional equilibrium wall functions commonly require the first cell centre in the logarithmic region. Specific requirements depend on the turbulence model and wall-function implementation.</p>

<h2>4.14 Estimating first-cell height</h2>

<div class="derivation">

<h3>Step 1: Calculate Reynolds number</h3>

\[
Re_L=\frac{UL}{\nu}
\]

<h3>Step 2: Estimate skin-friction coefficient</h3>

<p>For an illustrative turbulent smooth flat-plate estimate, use the local correlation:</p>

\[
C_{f,x}\approx0.0592Re_x^{-1/5}
\]

<p>This correlation assumes an approximately zero-pressure-gradient turbulent boundary layer and is not a universal correlation for separated flow.</p>

<h3>Step 3: Calculate wall shear stress</h3>

\[
\tau_w=\frac12\rho U^2C_f
\]

<h3>Step 4: Calculate friction velocity</h3>

\[
u_\tau=U\sqrt{\frac{C_f}{2}}
\]

<h3>Step 5: Rearrange y-plus</h3>

\[
\boxed{
y=\frac{y^+\nu}{u_\tau}
}
\]

<p>For an approximately orthogonal first prism cell with its centre halfway through the cell:</p>

\[
\boxed{\Delta y_1\approx2y}
\]

</div>

<h2>4.15 Worked example: Bridge deck near-wall resolution</h2>

<div class="worked-example">

<p>Consider an illustrative airflow case with:</p>

\[
U=25\ \mathrm{m/s}
\]

\[
L=1\ \mathrm{m}
\]

\[
\nu=1.5\times10^{-5}\ \mathrm{m^2/s}
\]

<h3>Reynolds number</h3>

\[
Re_L=
\frac{25(1)}{1.5\times10^{-5}}
\]

\[
Re_L=1.667\times10^6
\]

<h3>Estimate local skin friction</h3>

\[
C_f=0.0592(1.667\times10^6)^{-1/5}
\]

\[
C_f\approx0.00337
\]

<h3>Friction velocity</h3>

\[
u_\tau=
25\sqrt{\frac{0.00337}{2}}
\]

\[
u_\tau\approx1.03\ \mathrm{m/s}
\]

<h3>For target y-plus equal to one</h3>

\[
y=\frac{1.5\times10^{-5}}{1.03}
\]

\[
\boxed{y\approx14.6\ \mathrm{\mu m}}
\]

<h3>Estimated first full-cell thickness</h3>

\[
\boxed{\Delta y_1\approx29.2\ \mathrm{\mu m}}
\]

<h3>For target y-plus equal to 30</h3>

\[
y\approx30(14.6)
\]

\[
\boxed{y\approx0.438\ \mathrm{mm}}
\]

\[
\Delta y_1\approx0.876\ \mathrm{mm}
\]

<p>These are preliminary mesh-design estimates. Actual y-plus must be evaluated from the computed wall shear stress because bridge deck separation and pressure gradients invalidate a simple flat-plate description in many regions.</p>

</div>

<h2>4.16 Interactive y-plus calculator</h2>

<div class="engineering-application">

<label>Freestream velocity (m/s)
<input id="mesh-y-u" type="number"
min="0.001" step="1" value="25">
</label>

<label>Characteristic length (m)
<input id="mesh-y-l" type="number"
min="0.001" step="0.1" value="1">
</label>

<label>Kinematic viscosity (m²/s)
<input id="mesh-y-nu" type="number"
min="0.00000001" step="0.000001"
value="0.000015">
</label>

<label>Target y-plus
<input id="mesh-y-target" type="number"
min="0.1" step="1" value="1">
</label>

<button onclick="
var U=Number(document.getElementById('mesh-y-u').value);
var L=Number(document.getElementById('mesh-y-l').value);
var nu=Number(document.getElementById('mesh-y-nu').value);
var yp=Number(document.getElementById('mesh-y-target').value);
var out=document.getElementById('mesh-y-result');
if([U,L,nu,yp].some(function(v){return !Number.isFinite(v)||v&lt;=0;})){
out.textContent='All inputs must be positive.';
}else{
var Re=U*L/nu;
var cf=0.0592*Math.pow(Re,-0.2);
var ut=U*Math.sqrt(cf/2);
var y=yp*nu/ut;
out.textContent='Re = '+Re.toExponential(3)+' | Cf = '+cf.toFixed(6)+' | Wall distance = '+(y*1000).toFixed(5)+' mm | First cell thickness = '+(2*y*1000).toFixed(5)+' mm';
}
">Calculate first-cell height</button>

<p id="mesh-y-result">Enter parameters and calculate.</p>

<p>Uses the illustrative turbulent flat-plate correlation. Confirm its applicability before using the result in a real simulation.</p>

</div>

<h2>4.17 Boundary-layer growth ratio</h2>

<p>Let the first layer thickness be \(\Delta y_1\) and the geometric growth ratio be r.</p>

\[
\Delta y_n=\Delta y_1r^{n-1}
\]

<p>The total thickness of N layers is:</p>

\[
H_N=\sum_{n=1}^N\Delta y_1r^{n-1}
\]

<p>Using the geometric-series formula:</p>

\[
\boxed{
H_N=\Delta y_1
\frac{r^N-1}{r-1}
}
\]

<p>For r = 1:</p>

\[
H_N=N\Delta y_1
\]

<div class="worked-example">

<h3>Example</h3>

\[
\Delta y_1=0.1\ \mathrm{mm}
\]

\[
r=1.2,\quad N=15
\]

\[
H_N=
0.1\frac{1.2^{15}-1}{1.2-1}
\]

\[
\boxed{H_N\approx7.20\ \mathrm{mm}}
\]

</div>

<h2>4.18 OpenFOAM mesh-generation tools</h2>

<table>
<tr><th>Tool</th><th>Purpose</th></tr>
<tr><td>blockMesh</td><td>Block-structured mesh generation</td></tr>
<tr><td>snappyHexMesh</td><td>Geometry-based hex-dominant meshing</td></tr>
<tr><td>surfaceFeatureExtract</td><td>Extract geometry feature edges</td></tr>
<tr><td>checkMesh</td><td>Evaluate mesh topology and quality</td></tr>
<tr><td>topoSet</td><td>Select mesh cells, faces or points</td></tr>
<tr><td>refineMesh</td><td>Refine selected mesh regions</td></tr>
</table>

<h2>4.19 Practical blockMesh example</h2>

<p>The following blockMeshDict defines a rectangular quasi-two-dimensional domain of length 10 m, height 2 m and thickness 0.1 m.</p>

<p>Save it as system/blockMeshDict inside a suitable OpenFOAM case.</p>

<pre><code class="language-cpp">FoamFile
{
    version     2.0;
    format      ascii;
    class       dictionary;
    object      blockMeshDict;
}

convertToMeters 1;

vertices
(
    (0  0  0)
    (10 0  0)
    (10 2  0)
    (0  2  0)

    (0  0  0.1)
    (10 0  0.1)
    (10 2  0.1)
    (0  2  0.1)
);

blocks
(
    hex (0 1 2 3 4 5 6 7)
    (100 20 1)
    simpleGrading (1 1 1)
);

edges
(
);

boundary
(
    inlet
    {
        type patch;
        faces
        (
            (0 4 7 3)
        );
    }

    outlet
    {
        type patch;
        faces
        (
            (1 2 6 5)
        );
    }

    bottom
    {
        type wall;
        faces
        (
            (0 1 5 4)
        );
    }

    top
    {
        type wall;
        faces
        (
            (3 7 6 2)
        );
    }

    frontAndBack
    {
        type empty;
        faces
        (
            (0 3 2 1)
            (4 5 6 7)
        );
    }
);

mergePatchPairs
(
);
</code></pre>

<p>The empty boundary condition indicates that the front and back directions are not resolved as physical three-dimensional flow directions.</p>

<h3>Generate and inspect the mesh</h3>

<pre><code class="language-bash">blockMesh

checkMesh

checkMesh -allGeometry -allTopology

paraFoam
</code></pre>

<p>Expected cell count for this dictionary:</p>

\[
N=100(20)(1)=2000
\]

<p>This dictionary defines only the mesh. A complete simulation additionally requires appropriate field files, physical properties, numerical schemes and solver controls.</p>

<h2>4.20 Python: Boundary-layer mesh calculator</h2>

<pre><code class="language-python">import numpy as np

def first_cell_height(U, L, nu, y_plus=1.0):
    if min(U, L, nu, y_plus) &lt;= 0:
        raise ValueError("Inputs must be positive")

    Re = U * L / nu

    cf = 0.0592 * Re**(-0.2)

    u_tau = U * np.sqrt(cf / 2)

    wall_distance = y_plus * nu / u_tau

    return {
        "Re": Re,
        "Cf": cf,
        "friction_velocity": u_tau,
        "wall_distance": wall_distance,
        "first_cell_thickness": 2*wall_distance,
    }


def layer_thicknesses(first, ratio, n):
    if first &lt;= 0 or ratio &lt;= 0 or n &lt; 1:
        raise ValueError("Invalid layer parameters")

    layers = first * ratio**np.arange(n)

    return layers, layers.sum()


result = first_cell_height(
    U=25,
    L=1,
    nu=1.5e-5,
    y_plus=1
)

for key, value in result.items():
    print(key, value)

layers, total = layer_thicknesses(
    first=result["first_cell_thickness"],
    ratio=1.2,
    n=20
)

print("Total layer thickness:", total)
</code></pre>

<h2>4.21 Mesh independence</h2>

<p>A mesh passing quality checks is not necessarily sufficiently resolved.</p>

<p>Mesh independence is investigated by comparing important output quantities across systematically refined meshes.</p>

<p>For structural CFD, relevant quantities may include:</p>

<ul>
<li>Mean drag coefficient.</li>
<li>Mean and fluctuating lift coefficient.</li>
<li>Pressure distribution.</li>
<li>Vortex shedding frequency.</li>
<li>Recirculation length.</li>
<li>Wall shear stress.</li>
</ul>

<p>Formal grid-convergence methods will be covered in Chapter 11.</p>

<h2>4.22 Practice questions</h2>

<h3>Question 1</h3>

<p>A mesh contains 200,000 cells. Estimate the number of cells after halving cell dimensions uniformly in all three directions.</p>

<details>
<summary>Reveal solution</summary>

\[
N_{\mathrm{fine}}=2^3(200000)
\]

\[
\boxed{N_{\mathrm{fine}}=1600000}
\]

</details>

<h3>Question 2</h3>

<p>Calculate the wall-to-cell-centre distance required for y-plus = 1, friction velocity = 0.5 m/s and kinematic viscosity = 1e-6 m²/s.</p>

<details>
<summary>Reveal solution</summary>

\[
y=\frac{1(10^{-6})}{0.5}
\]

\[
\boxed{y=2\times10^{-6}\ \mathrm{m}}
\]

<p>Wall distance is 2 micrometres. For a centred orthogonal first cell, the approximate full thickness is 4 micrometres.</p>

</details>

<h3>Question 3</h3>

<p>Explain why high mesh resolution is particularly important behind a bluff body.</p>

<details>
<summary>Reveal solution</summary>

<p>The wake contains separated shear layers, velocity gradients, recirculation and potentially unsteady vortex shedding. Excessively coarse cells can introduce numerical diffusion and distort the predicted forces and shedding frequency.</p>

</details>

<div class="exam-tip">

<h3>Practical mesh-design checklist</h3>

<ol>
<li>Identify the relevant physical length scales.</li>
<li>Select the appropriate computational domain.</li>
<li>Choose suitable cell topology.</li>
<li>Estimate near-wall resolution.</li>
<li>Refine important flow regions.</li>
<li>Check topology and cell quality.</li>
<li>Run a preliminary simulation.</li>
<li>Evaluate actual y-plus and flow gradients.</li>
<li>Perform systematic grid convergence.</li>
</ol>

</div>

<div class="chapter-summary">

\[
N=N_xN_yN_z
\]

\[
u_\tau=\sqrt{\frac{|\tau_w|}{\rho}}
\]

\[
y^+=\frac{u_\tau y}{\nu}
\]

\[
y=\frac{y^+\nu}{u_\tau}
\]

\[
H_N=\Delta y_1\frac{r^N-1}{r-1}
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Boundary conditions",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand why governing equations require boundary conditions.</li>
<li>Distinguish initial and boundary conditions.</li>
<li>Derive Dirichlet, Neumann and Robin conditions.</li>
<li>Understand physical inlet, outlet and wall conditions.</li>
<li>Implement boundary conditions using ghost cells.</li>
<li>Configure OpenFOAM boundary conditions.</li>
<li>Identify inappropriate or over-constrained boundaries.</li>
</ul>
</div>

<h2>5.1 Why are boundary conditions necessary?</h2>

<p>A governing differential equation describes the behaviour of a physical quantity inside a domain. However, the equation alone generally does not determine a unique solution.</p>

<p>Boundary conditions specify how the computational domain interacts with its surroundings.</p>

<p>Consider the steady one-dimensional diffusion equation:</p>

\[
\frac{d^2T}{dx^2}=0
\]

<div class="derivation">

<p>Integrate once:</p>

\[
\frac{dT}{dx}=C_1
\]

<p>Integrate again:</p>

\[
T(x)=C_1x+C_2
\]

<p>There are infinitely many solutions because the integration constants remain unknown.</p>

<p>Suppose the boundary temperatures are:</p>

\[
T(0)=100,\qquad T(2)=20
\]

<p>At the left boundary:</p>

\[
100=C_2
\]

<p>At the right boundary:</p>

\[
20=2C_1+100
\]

\[
C_1=-40
\]

<p>The unique solution is therefore:</p>

\[
\boxed{T(x)=100-40x}
\]

</div>

<h2>5.2 Initial versus boundary conditions</h2>

<table>
<tr><th>Condition</th><th>Purpose</th><th>Example</th></tr>
<tr><td>Initial condition</td><td>Defines the starting state throughout the domain</td><td>Velocity at t = 0</td></tr>
<tr><td>Boundary condition</td><td>Defines behaviour at the domain boundaries</td><td>Inlet velocity</td></tr>
</table>

<p>For transient problems, both initial and boundary conditions are generally required.</p>

\[
\phi(x,0)=\phi_0(x)
\]

<p>This is an initial condition.</p>

\[
\phi(0,t)=\phi_b(t)
\]

<p>This is a boundary condition.</p>

<h2>5.3 Mathematical classification</h2>

<h3>Dirichlet boundary condition</h3>

<div class="definition">

<p>The value of the dependent variable is prescribed.</p>

\[
\boxed{\phi=\phi_b}
\]

</div>

<p>Examples include:</p>

<ul>
<li>Specified inlet velocity.</li>
<li>Fixed wall temperature.</li>
<li>Specified concentration.</li>
<li>Prescribed outlet pressure.</li>
</ul>

<h3>Neumann boundary condition</h3>

<div class="definition">

<p>The normal derivative of the variable is prescribed.</p>

\[
\boxed{
\frac{\partial\phi}{\partial n}=g_b
}
\]

</div>

<p>The special case of zero normal gradient is:</p>

\[
\frac{\partial\phi}{\partial n}=0
\]

<p>For temperature conduction, Fourier's law gives:</p>

\[
q_n=-k_t\frac{\partial T}{\partial n}
\]

<p>Therefore, a prescribed heat flux is a Neumann condition.</p>

<p>An insulated wall has:</p>

\[
q_n=0
\]

\[
\frac{\partial T}{\partial n}=0
\]

<h3>Robin boundary condition</h3>

<div class="definition">

<p>A linear combination of the variable and its normal derivative is prescribed.</p>

\[
\boxed{
a\phi+b\frac{\partial\phi}{\partial n}=c
}
\]

</div>

<p>Convective heat transfer at a wall provides an important example:</p>

\[
-k_t\frac{\partial T}{\partial n}
=
h_c(T-T_\infty)
\]

<p>Rearranging:</p>

\[
\boxed{
h_cT+k_t\frac{\partial T}{\partial n}
=
h_cT_\infty
}
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(h_c\)</td><td>Convective heat transfer coefficient</td><td>W/(m² K)</td></tr>
<tr><td>\(k_t\)</td><td>Thermal conductivity</td><td>W/(m K)</td></tr>
<tr><td>\(T_\infty\)</td><td>Ambient temperature</td><td>K</td></tr>
</table>

<h2>5.4 Physical CFD boundary conditions</h2>

<svg viewBox="0 0 720 340" width="100%"
role="img" aria-label="Boundary conditions for external flow around a cylinder">

<defs>
<marker id="bcArrow" markerWidth="8" markerHeight="8"
refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<rect x="100" y="60" width="520" height="220"
fill="#0891b2" fill-opacity=".06"
stroke="#64748b" stroke-width="2"/>

<circle cx="290" cy="170" r="45"
fill="#64748b" stroke="#334155" stroke-width="2"/>

<g stroke="#0891b2" stroke-width="2.5"
marker-end="url(#bcArrow)">
<path d="M20 100 H150"/>
<path d="M20 145 H150"/>
<path d="M20 190 H150"/>
<path d="M20 235 H150"/>
<path d="M580 100 H690"/>
<path d="M580 145 H690"/>
<path d="M580 190 H690"/>
<path d="M580 235 H690"/>
</g>

<g fill="currentColor" font-size="14">
<text x="25" y="45">Velocity inlet</text>
<text x="555" y="45">Pressure outlet</text>
<text x="265" y="40">Far-field boundary</text>
<text x="260" y="175" fill="white">Wall</text>
<text x="250" y="310">Far-field boundary</text>
</g>

<g stroke="#dc2626" fill="none"
stroke-width="2" stroke-dasharray="5 4">
<path d="M335 170 Q390 115 445 170 T565 170"/>
<path d="M335 170 Q390 225 445 170 T565 170"/>
</g>

</svg>

<h3>Velocity inlet</h3>

<p>The incoming velocity field is prescribed.</p>

\[
\mathbf{u}=\mathbf{u}_{in}
\]

<p>For uniform flow in the x-direction:</p>

\[
\mathbf{u}_{in}=(U_\infty,0,0)
\]

<p>For turbulent simulations, additional inlet quantities such as turbulent kinetic energy and dissipation rate may be required.</p>

<h3>Pressure outlet</h3>

<p>The static pressure or an appropriate pressure reference is prescribed at the outlet.</p>

\[
p=p_{\mathrm{out}}
\]

<p>A common velocity treatment for outward flow is:</p>

\[
\frac{\partial\mathbf{u}}{\partial n}=0
\]

<p>However, reverse flow requires suitable inlet-outlet treatment rather than blindly imposing zero gradient.</p>

<h3>No-slip wall</h3>

<p>For a stationary viscous solid wall:</p>

\[
\boxed{\mathbf{u}=0}
\]

<p>For a moving wall:</p>

\[
\mathbf{u}=\mathbf{u}_{wall}
\]

<p>The fluid velocity equals the local wall velocity.</p>

<h3>Slip wall</h3>

<p>The normal velocity vanishes while tangential motion is permitted.</p>

\[
\mathbf{u}\cdot\mathbf{n}=0
\]

<p>For an ideal free-slip wall, tangential viscous traction also vanishes.</p>

<h3>Symmetry boundary</h3>

<p>A symmetry plane imposes zero normal velocity and zero normal gradients of appropriate tangential and scalar quantities.</p>

\[
u_n=0
\]

\[
\frac{\partial u_t}{\partial n}=0
\]

\[
\frac{\partial\phi}{\partial n}=0
\]

<div class="warning">
<p>A symmetry boundary should not be used where the actual flow develops important asymmetric structures, such as alternating vortex shedding behind a cylinder.</p>
</div>

<h3>Periodic boundary</h3>

<p>Opposite boundaries are connected so that the solution repeats across them.</p>

\[
\phi(x+L)=\phi(x)
\]

<p>Periodic boundaries are useful for fully developed flows, repeating geometries and idealised turbulence simulations.</p>

<p>Pressure-driven periodic flows may require an imposed pressure jump or equivalent body force.</p>

<h2>5.5 Visual comparison of wall conditions</h2>

<svg viewBox="0 0 700 280" width="100%"
role="img" aria-label="No-slip and free-slip velocity profiles">

<g stroke="#64748b" stroke-width="5">
<path d="M30 230 H310"/>
<path d="M390 230 H670"/>
</g>

<g stroke="#0891b2" stroke-width="2.5"
marker-end="url(#bcArrow)">
<path d="M65 210 H85"/>
<path d="M65 180 H125"/>
<path d="M65 150 H170"/>
<path d="M65 120 H210"/>
<path d="M65 90 H240"/>
<path d="M65 60 H250"/>

<path d="M420 210 H610"/>
<path d="M420 180 H610"/>
<path d="M420 150 H610"/>
<path d="M420 120 H610"/>
<path d="M420 90 H610"/>
<path d="M420 60 H610"/>
</g>

<path d="M65 230 Q190 120 250 60"
stroke="#2563eb" stroke-width="2"
stroke-dasharray="5 4" fill="none"/>

<path d="M610 230 V60"
stroke="#2563eb" stroke-width="2"
stroke-dasharray="5 4"/>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="170" y="20">No-slip wall</text>
<text x="530" y="20">Free-slip example</text>
<text x="170" y="260">Zero wall velocity</text>
<text x="530" y="260">Tangential motion allowed</text>
</g>

</svg>

<h2>5.6 Ghost-cell implementation</h2>

<p>Ghost cells are fictitious computational cells located outside the physical domain. Their values are selected to enforce the required boundary condition.</p>

<svg viewBox="0 0 700 190" width="100%"
role="img" aria-label="Ghost cell and physical boundary">

<rect x="70" y="45" width="180" height="100"
fill="#64748b" fill-opacity=".1"
stroke="#64748b" stroke-dasharray="6 4"/>

<rect x="250" y="45" width="180" height="100"
fill="#0891b2" fill-opacity=".12"
stroke="#0891b2"/>

<rect x="430" y="45" width="180" height="100"
fill="#0891b2" fill-opacity=".06"
stroke="#64748b"/>

<path d="M250 20 V170"
stroke="#dc2626" stroke-width="3"/>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="160" y="85">Ghost cell G</text>
<text x="340" y="85">Physical cell P</text>
<text x="520" y="85">Neighbour E</text>
<text x="250" y="15">Boundary</text>
</g>

<g fill="#0891b2">
<circle cx="160" cy="110" r="5"/>
<circle cx="340" cy="110" r="5"/>
<circle cx="520" cy="110" r="5"/>
</g>

</svg>

<h3>Dirichlet condition</h3>

<p>Assume the boundary lies halfway between the ghost-cell centre and the first physical-cell centre.</p>

\[
\phi_b=\frac{\phi_G+\phi_P}{2}
\]

<p>Multiply by two:</p>

\[
2\phi_b=\phi_G+\phi_P
\]

<p>Rearrange:</p>

\[
\boxed{\phi_G=2\phi_b-\phi_P}
\]

<h3>Neumann condition</h3>

<p>At the left boundary, the outward normal points in the negative x-direction.</p>

<p>Using the centre-to-centre distance:</p>

\[
\frac{\partial\phi}{\partial n}
\approx
\frac{\phi_G-\phi_P}{\Delta x}
\]

<p>For prescribed outward gradient g:</p>

\[
\boxed{\phi_G=\phi_P+g\Delta x}
\]

<p>For zero gradient:</p>

\[
\boxed{\phi_G=\phi_P}
\]

<h2>5.7 Interactive ghost-cell calculator</h2>

<div class="engineering-application">

<label>Physical cell value
<input id="bc-physical" type="number" value="60">
</label>

<label>Boundary value
<input id="bc-value" type="number" value="100">
</label>

<label>Outward gradient
<input id="bc-gradient" type="number" value="0">
</label>

<label>Grid spacing
<input id="bc-spacing" type="number"
min="0.001" step="0.01" value="0.1">
</label>

<label>Boundary type
<select id="bc-type">
<option value="dirichlet">Dirichlet</option>
<option value="neumann">Neumann</option>
</select>
</label>

<button onclick="
var p=Number(document.getElementById('bc-physical').value);
var b=Number(document.getElementById('bc-value').value);
var g=Number(document.getElementById('bc-gradient').value);
var dx=Number(document.getElementById('bc-spacing').value);
var type=document.getElementById('bc-type').value;
var out=document.getElementById('bc-result');
if(!Number.isFinite(dx)||dx&lt;=0){
out.textContent='Grid spacing must be positive.';
}else{
var ghost=type==='dirichlet'?2*b-p:p+g*dx;
out.textContent='Ghost-cell value = '+ghost.toFixed(4);
}
">Calculate ghost cell</button>

<p id="bc-result">Ghost-cell value = 140</p>

</div>

<h2>5.8 Worked example: Mixed thermal boundary conditions</h2>

<div class="worked-example">

<p>A rod has length 2 m and thermal conductivity 10 W/(m K).</p>

<p>The left boundary is maintained at 100°C. The right boundary loses heat by convection to air at 20°C with a heat transfer coefficient of 5 W/(m² K).</p>

<p>Assume steady one-dimensional conduction, constant properties and no internal heat generation.</p>

\[
\frac{d^2T}{dx^2}=0
\]

<p>General solution:</p>

\[
T=C_1x+C_2
\]

<p>Left boundary:</p>

\[
T(0)=100
\]

\[
C_2=100
\]

<p>Right boundary:</p>

\[
-k_tT'(L)=h_c[T(L)-T_\infty]
\]

<p>Substitute:</p>

\[
-10C_1=5(2C_1+100-20)
\]

\[
-10C_1=10C_1+400
\]

\[
C_1=-20
\]

<p>Temperature distribution:</p>

\[
\boxed{T(x)=100-20x}
\]

<p>Right boundary temperature:</p>

\[
T(2)=60^\circ\mathrm{C}
\]

<p>Conductive heat flux:</p>

\[
q=-10(-20)
\]

\[
\boxed{q=200\ \mathrm{W/m^2}}
\]

<p>Check convective heat flux:</p>

\[
q=5(60-20)=200\ \mathrm{W/m^2}
\]

<p>The conductive and convective heat fluxes agree.</p>

</div>

<h2>5.9 Pressure boundary conditions</h2>

<p>In incompressible CFD, pressure acts as a constraint that enforces mass conservation.</p>

<p>Pressure gradients influence velocity, but adding a spatially uniform constant to pressure does not change the velocity solution.</p>

\[
\nabla(p+C)=\nabla p
\]

<p>If all pressure boundaries prescribe gradients, an additional pressure reference is generally necessary to remove this constant-pressure ambiguity.</p>

<p>Prescribing both pressure and velocity independently at every boundary may over-constrain the problem.</p>

<h2>5.10 OpenFOAM boundary-condition types</h2>

<table>
<tr><th>OpenFOAM type</th><th>Typical interpretation</th></tr>
<tr><td>fixedValue</td><td>Dirichlet condition</td></tr>
<tr><td>zeroGradient</td><td>Zero normal derivative</td></tr>
<tr><td>fixedGradient</td><td>Specified normal derivative</td></tr>
<tr><td>mixed</td><td>Combination of value and gradient</td></tr>
<tr><td>noSlip</td><td>Stationary no-slip velocity</td></tr>
<tr><td>slip</td><td>Slip condition</td></tr>
<tr><td>inletOutlet</td><td>Switches treatment according to flow direction</td></tr>
<tr><td>symmetryPlane</td><td>Planar symmetry</td></tr>
<tr><td>cyclic</td><td>Periodic connection</td></tr>
<tr><td>empty</td><td>Unresolved direction in reduced-dimensional cases</td></tr>
</table>

<h2>5.11 OpenFOAM velocity field</h2>

<p>Example velocity field for an incompressible external airflow simulation.</p>

<p>Save as 0/U in an appropriate case with matching mesh patches.</p>

<pre><code class="language-cpp">FoamFile
{
    version 2.0;
    format ascii;
    class volVectorField;
    object U;
}

dimensions [0 1 -1 0 0 0 0];

internalField uniform (25 0 0);

boundaryField
{
    inlet
    {
        type fixedValue;
        value uniform (25 0 0);
    }

    outlet
    {
        type inletOutlet;
        inletValue uniform (0 0 0);
        value uniform (25 0 0);
    }

    bridge
    {
        type noSlip;
    }

    top
    {
        type slip;
    }

    bottom
    {
        type slip;
    }

    frontAndBack
    {
        type empty;
    }
}
</code></pre>

<h2>5.12 OpenFOAM pressure field</h2>

<p>Example kinematic pressure field for a compatible incompressible solver.</p>

<pre><code class="language-cpp">FoamFile
{
    version 2.0;
    format ascii;
    class volScalarField;
    object p;
}

dimensions [0 2 -2 0 0 0 0];

internalField uniform 0;

boundaryField
{
    inlet
    {
        type zeroGradient;
    }

    outlet
    {
        type fixedValue;
        value uniform 0;
    }

    bridge
    {
        type zeroGradient;
    }

    top
    {
        type zeroGradient;
    }

    bottom
    {
        type zeroGradient;
    }

    frontAndBack
    {
        type empty;
    }
}
</code></pre>

<div class="warning">

<p>These are illustrative field dictionaries, not a complete CFD case. Pressure treatment depends on the solver, body forces and pressure formulation. Solvers using p_rgh or dynamic pressure require different dimensions or boundary conditions.</p>

<p>Every field boundary name must match a patch in constant/polyMesh/boundary.</p>

</div>

<h2>5.13 Python: Mixed-boundary diffusion solver</h2>

<p>Solve steady diffusion with a prescribed left boundary value and prescribed right boundary gradient.</p>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

L = 2.0
N = 101

x = np.linspace(0, L, N)
dx = x[1] - x[0]

left_value = 100.0
right_gradient = -20.0

A = np.zeros((N, N))
b = np.zeros(N)

# Left Dirichlet boundary
A[0, 0] = 1.0
b[0] = left_value

# Interior diffusion equation
for i in range(1, N-1):
    A[i, i-1] = 1.0
    A[i, i] = -2.0
    A[i, i+1] = 1.0

# Right Neumann boundary
# Second-order backward derivative
A[-1, -1] = 3.0
A[-1, -2] = -4.0
A[-1, -3] = 1.0

b[-1] = 2*dx*right_gradient

T = np.linalg.solve(A, b)

exact = left_value + right_gradient*x

print("Maximum error:",
      np.max(np.abs(T-exact)))

plt.plot(x, exact, label="Analytical")
plt.scatter(x, T, s=8, label="Numerical")
plt.xlabel("Position (m)")
plt.ylabel("Temperature")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>5.14 Common boundary-condition mistakes</h2>

<table>
<tr><th>Mistake</th><th>Possible consequence</th></tr>
<tr><td>Outlet too close to a bluff body</td><td>Wake distortion and artificial pressure effects</td></tr>
<tr><td>Incorrect pressure dimensions</td><td>Solver errors or inconsistent physical formulation</td></tr>
<tr><td>Inappropriate symmetry plane</td><td>Suppression of asymmetric flow structures</td></tr>
<tr><td>Incorrect wall treatment</td><td>Unreliable drag and separation predictions</td></tr>
<tr><td>Missing pressure reference</td><td>Singular pressure system</td></tr>
<tr><td>Incompatible inlet and outlet fluxes</td><td>Mass-conservation problems</td></tr>
</table>

<h2>5.15 Practice questions</h2>

<h3>Question 1</h3>

<p>A physical cell has temperature 80°C. The boundary temperature is 100°C. Determine the ghost-cell temperature.</p>

<details>
<summary>Reveal solution</summary>

\[
T_G=2T_b-T_P
\]

\[
T_G=200-80
\]

\[
\boxed{T_G=120^\circ\mathrm{C}}
\]

</details>

<h3>Question 2</h3>

<p>Explain the difference between a stationary no-slip wall and a slip wall.</p>

<details>
<summary>Reveal solution</summary>

<p>A stationary no-slip wall imposes zero normal and tangential velocity. A slip wall prevents normal penetration but permits tangential fluid motion.</p>

</details>

<h3>Question 3</h3>

<p>Why can an inappropriate symmetry condition affect the predicted lift force on a cylinder?</p>

<details>
<summary>Reveal solution</summary>

<p>Alternating vortex shedding produces asymmetric pressure distributions and fluctuating lift. An imposed symmetry plane can suppress these physical structures.</p>

</details>

<div class="chapter-summary">

\[
\text{Dirichlet:}\quad \phi=\phi_b
\]

\[
\text{Neumann:}\quad
\frac{\partial\phi}{\partial n}=g_b
\]

\[
\text{Robin:}\quad
a\phi+b\frac{\partial\phi}{\partial n}=c
\]

\[
\phi_G=2\phi_b-\phi_P
\]

\[
\phi_G=\phi_P+g_b\Delta x
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Pressure–velocity coupling",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the pressure–velocity coupling problem.</li>
<li>Derive the incompressible pressure Poisson equation.</li>
<li>Understand fractional-step projection methods.</li>
<li>Derive the SIMPLE pressure-correction equation.</li>
<li>Understand SIMPLE, PISO and PIMPLE algorithms.</li>
<li>Understand collocated and staggered grids.</li>
<li>Explain pressure checkerboarding and Rhie-Chow interpolation.</li>
</ul>
</div>

<h2>6.1 The fundamental coupling problem</h2>

<p>For incompressible flow, the governing equations are:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
-\frac{1}{\rho}\nabla p
+
\nu\nabla^2\mathbf{u}
+
\mathbf{g}
\]

<p>In three dimensions, the unknown quantities are:</p>

\[
u,\quad v,\quad w,\quad p
\]

<p>There are three momentum equations and one continuity equation.</p>

<p>Unlike velocity, incompressible pressure does not have an independent time-evolution equation in this formulation.</p>

<p>Instead, pressure adjusts the velocity field so that mass conservation is satisfied.</p>

<div class="definition">

<p>Pressure–velocity coupling is the numerical process of obtaining pressure and velocity fields that simultaneously satisfy momentum conservation and continuity.</p>

</div>

<h2>6.2 Physical interpretation</h2>

<p>Imagine a computational cell where the incoming volume flow rate exceeds the outgoing volume flow rate.</p>

<p>For an incompressible fluid in a fixed cell, this imbalance cannot persist.</p>

<p>The pressure field must adjust to modify the face velocities until:</p>

\[
\boxed{\sum_f\mathbf{u}_f\cdot\mathbf{S}_f=0}
\]

<svg viewBox="0 0 700 260" width="100%"
role="img" aria-label="Pressure correction balances cell fluxes">

<defs>
<marker id="pcArrow" markerWidth="8" markerHeight="8"
refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<g stroke="#64748b" stroke-width="2"
fill="#0891b2" fill-opacity=".08">
<rect x="100" y="65" width="150" height="125"/>
<rect x="450" y="65" width="150" height="125"/>
</g>

<g stroke="#0891b2" marker-end="url(#pcArrow)">
<path d="M20 125 H95" stroke-width="6"/>
<path d="M255 125 H320" stroke-width="3"/>
<path d="M370 125 H445" stroke-width="5"/>
<path d="M605 125 H680" stroke-width="5"/>
</g>

<g fill="currentColor" font-size="14"
text-anchor="middle">
<text x="175" y="35">Before correction</text>
<text x="525" y="35">After correction</text>
<text x="175" y="115">Flux imbalance</text>
<text x="175" y="140">Pressure adjusts</text>
<text x="525" y="115">Mass conserved</text>
<text x="525" y="140">Corrected fluxes</text>
<text x="60" y="215">5 m³/s</text>
<text x="285" y="215">3 m³/s</text>
<text x="410" y="215">4 m³/s</text>
<text x="640" y="215">4 m³/s</text>
</g>

</svg>

<h2>6.3 Derivation of the pressure Poisson equation</h2>

<div class="derivation">

<h3>Step 1: Start with incompressible momentum</h3>

\[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
-\frac{1}{\rho}\nabla p
+
\nu\nabla^2\mathbf{u}
+
\mathbf{g}
\]

<h3>Step 2: Take the divergence</h3>

\[
\begin{aligned}
&\nabla\cdot\frac{\partial\mathbf{u}}{\partial t}
+\nabla\cdot[(\mathbf{u}\cdot\nabla)\mathbf{u}]\\
&=-\frac{1}{\rho}\nabla^2p
+\nu\nabla\cdot(\nabla^2\mathbf{u})
+\nabla\cdot\mathbf{g}
\end{aligned}
\]

<h3>Step 3: Apply incompressibility</h3>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>For sufficiently smooth fields and constant viscosity:</p>

\[
\nabla\cdot\frac{\partial\mathbf{u}}{\partial t}=0
\]

\[
\nabla\cdot(\nabla^2\mathbf{u})=0
\]

<h3>Step 4: Rearrange</h3>

\[
\boxed{
\nabla^2p=
-\rho\nabla\cdot[
(\mathbf{u}\cdot\nabla)\mathbf{u}]
+\rho\nabla\cdot\mathbf{g}
}
\]

<p>For spatially uniform gravity:</p>

\[
\nabla\cdot\mathbf{g}=0
\]

\[
\boxed{
\nabla^2p=
-\rho\nabla\cdot[
(\mathbf{u}\cdot\nabla)\mathbf{u}]
}
\]

</div>

<p>This elliptic equation demonstrates the global nature of pressure coupling in incompressible flow.</p>

<h2>6.4 Worked example: Solid-body rotation</h2>

<div class="worked-example">

<p>Consider the two-dimensional velocity field:</p>

\[
u=-\Omega y,\qquad v=\Omega x
\]

<p>Check continuity:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
=0
\]

<p>Calculate x-direction convective acceleration:</p>

\[
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
\]

\[
=(-\Omega y)(0)+(\Omega x)(-\Omega)
\]

\[
=-\Omega^2x
\]

<p>Similarly:</p>

\[
a_y=-\Omega^2y
\]

<p>Neglect gravity in the plane. The viscous Laplacian is zero for this linear velocity field.</p>

\[
-\Omega^2x=-\frac{1}{\rho}p_x
\]

\[
p_x=\rho\Omega^2x
\]

\[
p_y=\rho\Omega^2y
\]

<p>Integrating:</p>

\[
\boxed{
p=p_0+\frac12\rho\Omega^2(x^2+y^2)
}
\]

<p>Pressure increases radially outward to provide the required inward centripetal acceleration.</p>

<p>Check the pressure Poisson equation:</p>

\[
\nabla^2p=2\rho\Omega^2
\]

</div>

<h2>6.5 Fractional-step projection method</h2>

<p>A projection method separates the velocity update into a predictor and a pressure correction.</p>

<div class="derivation">

<h3>Step 1: Predict velocity without the new pressure</h3>

\[
\mathbf{u}^*
=
\mathbf{u}^n+
\Delta t
\left[
-(\mathbf{u}^n\cdot\nabla)\mathbf{u}^n
+\nu\nabla^2\mathbf{u}^n
+\mathbf{g}
\right]
\]

<p>The predicted velocity generally does not satisfy continuity.</p>

\[
\nabla\cdot\mathbf{u}^*\neq0
\]

<h3>Step 2: Correct velocity using pressure</h3>

\[
\mathbf{u}^{n+1}
=
\mathbf{u}^*
-
\frac{\Delta t}{\rho}\nabla p^{n+1}
\]

<h3>Step 3: Apply continuity</h3>

\[
\nabla\cdot\mathbf{u}^{n+1}=0
\]

\[
0=
\nabla\cdot\mathbf{u}^*
-
\frac{\Delta t}{\rho}\nabla^2p^{n+1}
\]

<h3>Step 4: Obtain the pressure equation</h3>

\[
\boxed{
\nabla^2p^{n+1}
=
\frac{\rho}{\Delta t}
\nabla\cdot\mathbf{u}^*
}
\]

<h3>Step 5: Correct the velocity</h3>

\[
\boxed{
\mathbf{u}^{n+1}
=
\mathbf{u}^*
-
\frac{\Delta t}{\rho}\nabla p^{n+1}
}
\]

</div>

<p>The discrete gradient, divergence and pressure operators must be compatible for the correction to enforce discrete continuity accurately.</p>

<h2>6.6 Staggered and collocated grids</h2>

<svg viewBox="0 0 720 290" width="100%"
role="img" aria-label="Staggered and collocated variable arrangement">

<g stroke="#94a3b8" fill="none">
<rect x="40" y="35" width="270" height="210"/>
<path d="M130 35 V245 M220 35 V245
M40 105 H310 M40 175 H310"/>

<rect x="410" y="35" width="270" height="210"/>
<path d="M500 35 V245 M590 35 V245
M410 105 H680 M410 175 H680"/>
</g>

<g fill="#2563eb">
<circle cx="85" cy="70" r="5"/>
<circle cx="175" cy="70" r="5"/>
<circle cx="265" cy="70" r="5"/>
<circle cx="85" cy="140" r="5"/>
<circle cx="175" cy="140" r="5"/>
<circle cx="265" cy="140" r="5"/>
<circle cx="85" cy="210" r="5"/>
<circle cx="175" cy="210" r="5"/>
<circle cx="265" cy="210" r="5"/>
</g>

<g fill="#dc2626">
<circle cx="130" cy="70" r="4"/>
<circle cx="220" cy="70" r="4"/>
<circle cx="130" cy="140" r="4"/>
<circle cx="220" cy="140" r="4"/>
<circle cx="130" cy="210" r="4"/>
<circle cx="220" cy="210" r="4"/>
</g>

<g fill="#059669">
<circle cx="85" cy="105" r="4"/>
<circle cx="175" cy="105" r="4"/>
<circle cx="265" cy="105" r="4"/>
<circle cx="85" cy="175" r="4"/>
<circle cx="175" cy="175" r="4"/>
<circle cx="265" cy="175" r="4"/>
</g>

<g fill="#0891b2">
<circle cx="455" cy="70" r="7"/>
<circle cx="545" cy="70" r="7"/>
<circle cx="635" cy="70" r="7"/>
<circle cx="455" cy="140" r="7"/>
<circle cx="545" cy="140" r="7"/>
<circle cx="635" cy="140" r="7"/>
<circle cx="455" cy="210" r="7"/>
<circle cx="545" cy="210" r="7"/>
<circle cx="635" cy="210" r="7"/>
</g>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="175" y="20">Staggered grid</text>
<text x="545" y="20">Collocated grid</text>
<text x="175" y="270">Pressure and velocity separated</text>
<text x="545" y="270">Variables at cell centres</text>
</g>

</svg>

<h3>Staggered grid</h3>

<ul>
<li>Pressure is stored at cell centres.</li>
<li>Velocity components are stored at corresponding faces.</li>
<li>Pressure differences naturally influence face velocities.</li>
</ul>

<h3>Collocated grid</h3>

<ul>
<li>Pressure and velocity are stored at cell centres.</li>
<li>Face velocities must be reconstructed.</li>
<li>Convenient for general unstructured meshes.</li>
<li>Requires careful pressure-flux coupling.</li>
</ul>

<p>OpenFOAM predominantly uses collocated finite-volume arrangements.</p>

<h2>6.7 Pressure checkerboarding</h2>

<p>Consider an alternating discrete pressure field:</p>

\[
p_i=(-1)^iP_0
\]

<p>Using a central cell-centred pressure gradient:</p>

\[
\left(\frac{dp}{dx}\right)_i
\approx
\frac{p_{i+1}-p_{i-1}}{2\Delta x}
\]

<p>Because the two neighbouring pressures are equal:</p>

\[
p_{i+1}=p_{i-1}
\]

\[
\boxed{
\left(\frac{dp}{dx}\right)_i=0
}
\]

<p>The numerical gradient fails to detect the alternating pressure field.</p>

<svg viewBox="0 0 700 240" width="100%"
role="img" aria-label="Checkerboard pressure field">

<g>
<rect x="210" y="20" width="70" height="45" fill="#2563eb"/>
<rect x="280" y="20" width="70" height="45" fill="#dc2626"/>
<rect x="350" y="20" width="70" height="45" fill="#2563eb"/>
<rect x="420" y="20" width="70" height="45" fill="#dc2626"/>

<rect x="210" y="65" width="70" height="45" fill="#dc2626"/>
<rect x="280" y="65" width="70" height="45" fill="#2563eb"/>
<rect x="350" y="65" width="70" height="45" fill="#dc2626"/>
<rect x="420" y="65" width="70" height="45" fill="#2563eb"/>

<rect x="210" y="110" width="70" height="45" fill="#2563eb"/>
<rect x="280" y="110" width="70" height="45" fill="#dc2626"/>
<rect x="350" y="110" width="70" height="45" fill="#2563eb"/>
<rect x="420" y="110" width="70" height="45" fill="#dc2626"/>

<rect x="210" y="155" width="70" height="45" fill="#dc2626"/>
<rect x="280" y="155" width="70" height="45" fill="#2563eb"/>
<rect x="350" y="155" width="70" height="45" fill="#dc2626"/>
<rect x="420" y="155" width="70" height="45" fill="#2563eb"/>
</g>

<text x="350" y="225" text-anchor="middle"
fill="currentColor" font-size="15">
Nonphysical alternating pressure pattern
</text>

</svg>

<p>Rhie-Chow-type momentum interpolation addresses this issue by incorporating pressure differences directly into the face-flux calculation in a manner consistent with the momentum equation.</p>

<p>This suppresses spurious pressure–velocity decoupling.</p>

<h2>6.8 SIMPLE algorithm</h2>

<p>SIMPLE stands for Semi-Implicit Method for Pressure-Linked Equations.</p>

<p>It is widely used for iterative steady incompressible flow calculations.</p>

<div class="derivation">

<h3>Step 1: Discretise the momentum equation</h3>

<p>Write the x-momentum equation in algebraic form:</p>

\[
a_Pu_P=\sum_Na_Nu_N+b_P-V_Pp_x
\]

<h3>Step 2: Use a guessed pressure field</h3>

\[
a_Pu_P^*
=
\sum_Na_Nu_N^*+b_P-V_Pp_x^*
\]

<h3>Step 3: Introduce corrections</h3>

\[
p=p^*+p'
\]

\[
u=u^*+u'
\]

<h3>Step 4: Subtract the predicted momentum equation</h3>

\[
a_Pu_P'
=
\sum_Na_Nu_N'
-
V_P\frac{\partial p'}{\partial x}
\]

<h3>Step 5: Apply the SIMPLE approximation</h3>

<p>Neglect the neighbouring velocity-correction contributions in this correction equation.</p>

\[
a_Pu_P'
\approx
-V_P\frac{\partial p'}{\partial x}
\]

\[
u_P'\approx
-\frac{V_P}{a_P}
\frac{\partial p'}{\partial x}
\]

<p>Define:</p>

\[
d_P=\frac{V_P}{a_P}
\]

\[
\boxed{
\mathbf{u}'\approx-d_P\nabla p'
}
\]

<p>This compact vector expression assumes a common scalar momentum diagonal coefficient.</p>

<h3>Step 6: Apply continuity</h3>

\[
\nabla\cdot(\mathbf{u}^*+\mathbf{u}')=0
\]

\[
\nabla\cdot\mathbf{u}^*
-
\nabla\cdot(d_P\nabla p')=0
\]

\[
\boxed{
\nabla\cdot(d_P\nabla p')
=
\nabla\cdot\mathbf{u}^*
}
\]

<h3>Step 7: Update pressure and velocity</h3>

\[
p^{new}=p^*+\alpha_pp'
\]

\[
\mathbf{u}^{new}
=
\mathbf{u}^*+\mathbf{u}'
\]

<p>The corresponding face fluxes must also be corrected consistently.</p>

</div>

<h2>6.9 SIMPLE algorithm flowchart</h2>

<svg viewBox="0 0 700 520" width="100%"
role="img" aria-label="SIMPLE pressure velocity coupling algorithm">

<defs>
<marker id="simpleArrow" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<g fill="#0891b2" fill-opacity=".09"
stroke="#0891b2" stroke-width="2">
<rect x="180" y="15" width="340" height="48" rx="7"/>
<rect x="180" y="85" width="340" height="48" rx="7"/>
<rect x="180" y="155" width="340" height="48" rx="7"/>
<rect x="180" y="225" width="340" height="48" rx="7"/>
<rect x="180" y="295" width="340" height="48" rx="7"/>
<path d="M350 365 L490 410 L350 455 L210 410 Z"/>
<rect x="250" y="475" width="200" height="35" rx="7"/>
</g>

<g stroke="#64748b" stroke-width="2"
fill="none" marker-end="url(#simpleArrow)">
<path d="M350 63 V83"/>
<path d="M350 133 V153"/>
<path d="M350 203 V223"/>
<path d="M350 273 V293"/>
<path d="M350 343 V363"/>
<path d="M350 455 V473"/>
<path d="M490 410 H620 V109 H522"/>
</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="350" y="44">Initial pressure and velocity</text>
<text x="350" y="114">Solve momentum predictor</text>
<text x="350" y="184">Calculate predicted face fluxes</text>
<text x="350" y="254">Solve pressure correction</text>
<text x="350" y="324">Correct pressure, velocity and fluxes</text>
<text x="350" y="415">Converged?</text>
<text x="350" y="497">Final solution</text>
<text x="390" y="470">Yes</text>
<text x="580" y="400">No</text>
</g>

</svg>

<h2>6.10 Under-relaxation</h2>

<p>Updating a variable too aggressively during an iterative steady calculation may produce oscillations or divergence.</p>

<p>Field under-relaxation limits the change between successive iterations.</p>

\[
\boxed{
\phi^{new}
=
\phi^{old}
+
\alpha(\phi^*-\phi^{old})
}
\]

<p>Typically:</p>

\[
0&lt;\alpha\leq1
\]

<p>When alpha equals one, the full calculated correction is applied.</p>

<p>When alpha is smaller, the update is more conservative.</p>

<div class="worked-example">

<p>Old velocity = 10 m/s.</p>

<p>Predicted velocity = 18 m/s.</p>

<p>Relaxation factor = 0.3.</p>

\[
u^{new}=10+0.3(18-10)
\]

\[
\boxed{u^{new}=12.4\ \mathrm{m/s}}
\]

</div>

<h2>6.11 Interactive under-relaxation laboratory</h2>

<div class="engineering-application">

<p>Old value = 10. Predicted value = 18.</p>

<label>Relaxation factor

<input type="range" min="0.05" max="1"
step="0.05" value="0.3"

oninput="
var a=Number(this.value);
var v=10+a*(18-10);
document.getElementById('relax-alpha').textContent=a.toFixed(2);
document.getElementById('relax-value').textContent=v.toFixed(3);
document.getElementById('relax-bar').style.width=(v/18*100)+'%';
">
</label>

<p>Relaxation factor:
<strong id="relax-alpha">0.30</strong></p>

<p>Updated value:
<strong id="relax-value">12.400</strong></p>

<div style="background:#94a3b833;border-radius:5px;height:18px;">
<div id="relax-bar"
style="background:#0891b2;width:68.89%;height:18px;border-radius:5px;">
</div>
</div>

<p>Lower relaxation factors may improve iterative robustness but can increase the number of iterations required.</p>

</div>

<h2>6.12 PISO algorithm</h2>

<p>PISO stands for Pressure-Implicit with Splitting of Operators.</p>

<p>It is commonly associated with transient flow calculations.</p>

<p>Instead of relying on a single pressure correction followed by many outer steady iterations, PISO performs additional pressure–velocity corrections within a time step.</p>

<ol>
<li>Advance to the next time level.</li>
<li>Solve the momentum predictor.</li>
<li>Solve the first pressure correction.</li>
<li>Correct velocity and face fluxes.</li>
<li>Perform additional pressure corrections.</li>
<li>Complete the time step.</li>
</ol>

<p>Additional corrections improve pressure–velocity coupling, but do not eliminate temporal discretisation error.</p>

<h2>6.13 PIMPLE algorithm</h2>

<p>PIMPLE combines aspects of SIMPLE and PISO.</p>

<p>It introduces outer coupling iterations within each time step and inner pressure-correction loops.</p>

<svg viewBox="0 0 700 410" width="100%"
role="img" aria-label="Nested PIMPLE algorithm loops">

<rect x="25" y="25" width="650" height="355"
rx="10" fill="#64748b" fill-opacity=".05"
stroke="#64748b" stroke-width="2"/>

<rect x="75" y="80" width="550" height="260"
rx="10" fill="#2563eb" fill-opacity=".06"
stroke="#2563eb" stroke-width="2"/>

<rect x="140" y="165" width="420" height="130"
rx="10" fill="#0891b2" fill-opacity=".10"
stroke="#0891b2" stroke-width="2"/>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="350" y="52">Time-step loop</text>
<text x="350" y="107">Outer PIMPLE correctors</text>
<text x="350" y="142">Momentum predictor</text>
<text x="350" y="193">Inner pressure correctors</text>
<text x="350" y="230">Solve pressure equation</text>
<text x="350" y="263">Correct velocity and face fluxes</text>
<text x="350" y="325">Update coupled fields</text>
<text x="350" y="365">Advance simulation time</text>
</g>

</svg>

<table>
<tr><th>Algorithm</th><th>Typical application</th><th>Coupling strategy</th></tr>
<tr><td>SIMPLE</td><td>Steady flow</td><td>Outer iterative corrections</td></tr>
<tr><td>PISO</td><td>Transient flow</td><td>Multiple corrections within a time step</td></tr>
<tr><td>PIMPLE</td><td>Transient and strongly coupled flow</td><td>Outer and inner correction loops</td></tr>
</table>

<h2>6.14 OpenFOAM fvSolution settings</h2>

<p>Illustrative SIMPLE controls:</p>

<pre><code class="language-cpp">SIMPLE
{
    nNonOrthogonalCorrectors 1;
}

relaxationFactors
{
    fields
    {
        p 0.3;
    }

    equations
    {
        U 0.7;
    }
}
</code></pre>

<p>Illustrative PIMPLE controls:</p>

<pre><code class="language-cpp">PIMPLE
{
    momentumPredictor yes;

    nOuterCorrectors 3;

    nCorrectors 2;

    nNonOrthogonalCorrectors 1;
}
</code></pre>

<table>
<tr><th>Parameter</th><th>Purpose</th></tr>
<tr><td>momentumPredictor</td><td>Controls the momentum predictor solve</td></tr>
<tr><td>nOuterCorrectors</td><td>Number of outer coupling iterations</td></tr>
<tr><td>nCorrectors</td><td>Number of pressure correctors per outer iteration</td></tr>
<tr><td>nNonOrthogonalCorrectors</td><td>Additional pressure corrections for mesh non-orthogonality</td></tr>
</table>

<p>These are example settings, not universally optimal values. Solver implementation, mesh quality and flow physics determine suitable controls.</p>

<h2>6.15 Python: Fourier-space velocity projection</h2>

<p>The following educational example demonstrates how a non-divergence-free periodic velocity field can be projected onto a divergence-free field.</p>

<p>It uses a spectral projection rather than a finite-volume SIMPLE implementation.</p>

<pre><code class="language-python">import numpy as np

N = 64
L = 2*np.pi

x = np.arange(N)*L/N
y = np.arange(N)*L/N

X, Y = np.meshgrid(x, y, indexing="ij")

# Predicted velocity field
u_star = np.sin(X) + np.cos(Y)
v_star = np.sin(Y)

# Fourier wavenumbers
k = 2*np.pi*np.fft.fftfreq(N, d=L/N)

KX, KY = np.meshgrid(k, k, indexing="ij")

K2 = KX**2 + KY**2

U = np.fft.fft2(u_star)
V = np.fft.fft2(v_star)

div_before = 1j*(KX*U + KY*V)

# Avoid division by zero at the mean mode
mask = K2 &gt; 0

correction = np.zeros_like(U)

correction[mask] = (
    (KX[mask]*U[mask] + KY[mask]*V[mask])
    / K2[mask]
)

# Divergence-free projection
U_new = U - KX*correction
V_new = V - KY*correction

div_after = 1j*(KX*U_new + KY*V_new)

u_new = np.fft.ifft2(U_new).real
v_new = np.fft.ifft2(V_new).real

print("Before projection:",
      np.max(np.abs(
          np.fft.ifft2(div_before)
      )))

print("After projection:",
      np.max(np.abs(
          np.fft.ifft2(div_after)
      )))
</code></pre>

<p>The projection removes the longitudinal Fourier component of the velocity field, leaving a divergence-free field up to numerical round-off.</p>

<h2>6.16 Residuals and convergence</h2>

<p>For an algebraic system:</p>

\[
\mathbf{A}\mathbf{x}=\mathbf{b}
\]

<p>The residual vector is:</p>

\[
\boxed{
\mathbf{r}=\mathbf{b}-\mathbf{A}\mathbf{x}
}
\]

<p>Residuals measure how closely the current numerical solution satisfies the discrete equations.</p>

<p>A small residual alone does not guarantee physical accuracy.</p>

<p>Additional convergence checks include:</p>

<ul>
<li>Global and local mass conservation.</li>
<li>Stable force coefficients.</li>
<li>Consistent pressure distributions.</li>
<li>Grid and time-step convergence.</li>
<li>Comparison with analytical or experimental results.</li>
</ul>

<h2>6.17 Practice questions</h2>

<h3>Question 1</h3>

<p>Why is a pressure equation required in incompressible CFD?</p>

<details>
<summary>Reveal solution</summary>

<p>Pressure is required to adjust the momentum-derived velocity field so that it satisfies the incompressible continuity equation.</p>

</details>

<h3>Question 2</h3>

<p>The old pressure is 100 Pa and the calculated pressure correction is 50 Pa. Calculate the relaxed pressure for alpha = 0.3.</p>

<details>
<summary>Reveal solution</summary>

\[
p^{new}=100+0.3(50)
\]

\[
\boxed{p^{new}=115\ \mathrm{Pa}}
\]

</details>

<h3>Question 3</h3>

<p>Explain why PIMPLE may be useful for an unsteady bridge deck simulation.</p>

<details>
<summary>Reveal solution</summary>

<p>PIMPLE allows repeated coupling of pressure, velocity and other fields within each time step. This can improve robustness for complex transient flows involving separation and vortex shedding.</p>

<p>However, adequate time resolution remains necessary to capture the physical shedding frequency.</p>

</details>

<div class="chapter-summary">

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\nabla^2p=
\frac{\rho}{\Delta t}\nabla\cdot\mathbf{u}^*
\]

\[
\mathbf{u}^{n+1}
=
\mathbf{u}^*-\frac{\Delta t}{\rho}\nabla p
\]

\[
\nabla\cdot(d_P\nabla p')
=
\nabla\cdot\mathbf{u}^*
\]

\[
\phi^{new}
=
\phi^{old}+\alpha(\phi^*-\phi^{old})
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Time stepping",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand temporal discretisation.</li>
<li>Derive forward and backward Euler schemes.</li>
<li>Derive the Crank-Nicolson method.</li>
<li>Understand second-order backward differentiation.</li>
<li>Understand explicit and implicit numerical methods.</li>
<li>Calculate suitable time steps for transient CFD.</li>
<li>Implement temporal schemes in Python.</li>
</ul>
</div>

<h2>7.1 Physical time and numerical time</h2>

<p>Transient CFD predicts how fluid properties evolve over physical time.</p>

<p>The continuous time coordinate is replaced by discrete time levels:</p>

\[
t_n=n\Delta t
\]

\[
\phi^n=\phi(t_n)
\]

<p>The numerical solver advances the solution from time level n to time level n+1.</p>

<svg viewBox="0 0 700 190" width="100%"
role="img" aria-label="Discrete simulation time levels">

<path d="M40 100 H660"
stroke="#64748b" stroke-width="2"/>

<g fill="#64748b">
<circle cx="100" cy="100" r="6"/>
<circle cx="225" cy="100" r="6"/>
<circle cx="600" cy="100" r="6"/>
</g>

<circle cx="350" cy="100" r="8" fill="#2563eb"/>
<circle cx="475" cy="100" r="8" fill="#059669"/>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="100" y="75">n-2</text>
<text x="225" y="75">n-1</text>
<text x="350" y="75">n</text>
<text x="475" y="75">n+1</text>
<text x="600" y="75">n+2</text>
<text x="350" y="135">Current state</text>
<text x="475" y="160">Next state</text>
<text x="412" y="40">Time step</text>
</g>

<path d="M350 50 V45 H475 V50"
stroke="#0891b2" stroke-width="2" fill="none"/>

</svg>

<h2>7.2 General time-dependent equation</h2>

<p>Consider a system of ordinary differential equations obtained after spatial discretisation:</p>

\[
\frac{d\boldsymbol{\phi}}{dt}
=
\mathbf{F}(\boldsymbol{\phi},t)
\]

<p>Time stepping approximates the evolution of this system.</p>

<p>Different schemes evaluate the right-hand side at different time levels.</p>

<h2>7.3 Forward Euler method</h2>

<div class="derivation">

<p>Expand the solution using Taylor series:</p>

\[
\phi^{n+1}
=
\phi^n
+
\Delta t\left.\frac{d\phi}{dt}\right|_n
+
\frac{\Delta t^2}{2}
\left.\frac{d^2\phi}{dt^2}\right|_n
+\cdots
\]

<p>Neglect terms of second order and higher:</p>

\[
\phi^{n+1}
\approx
\phi^n+\Delta tF(\phi^n,t_n)
\]

\[
\boxed{
\phi^{n+1}
=
\phi^n+\Delta tF(\phi^n,t_n)
}
\]

</div>

<p>This method is explicit because the new solution is calculated using known quantities at the old time level.</p>

<p>The local one-step solution error is of order:</p>

\[
O(\Delta t^2)
\]

<p>The accumulated global temporal error is generally:</p>

\[
O(\Delta t)
\]

<h2>7.4 Backward Euler method</h2>

<p>Evaluate the derivative at the new time level:</p>

\[
\frac{\phi^{n+1}-\phi^n}{\Delta t}
=
F(\phi^{n+1},t_{n+1})
\]

\[
\boxed{
\phi^{n+1}
=
\phi^n+\Delta tF(\phi^{n+1},t_{n+1})
}
\]

<p>This method is implicit because the unknown future solution appears on both sides of the equation.</p>

<p>For coupled CFD equations, this generally requires solving an algebraic system.</p>

<p>Backward Euler is first-order accurate in time and A-stable for the standard linear test equation.</p>

<h2>7.5 Crank-Nicolson method</h2>

<p>Integrate the governing equation over one time step:</p>

\[
\phi^{n+1}-\phi^n
=
\int_{t_n}^{t_{n+1}}F(\phi,t)\,dt
\]

<p>Approximate the integral using the trapezoidal rule:</p>

\[
\int_{t_n}^{t_{n+1}}F\,dt
\approx
\frac{\Delta t}{2}
(F^n+F^{n+1})
\]

\[
\boxed{
\phi^{n+1}
=
\phi^n+
\frac{\Delta t}{2}
\left[
F(\phi^n,t_n)
+
F(\phi^{n+1},t_{n+1})
\right]
}
\]

<p>Crank-Nicolson is implicit and second-order accurate for sufficiently smooth solutions.</p>

<p>It is A-stable for the linear test equation but may produce oscillatory numerical solutions for stiff modes when the time step is large.</p>

<h2>7.6 General theta method</h2>

<p>The previous schemes can be expressed using a single formulation:</p>

\[
\boxed{
\frac{\phi^{n+1}-\phi^n}{\Delta t}
=
(1-\theta)F^n+\theta F^{n+1}
}
\]

<table>
<tr><th>Theta</th><th>Method</th></tr>
<tr><td>0</td><td>Forward Euler</td></tr>
<tr><td>0.5</td><td>Crank-Nicolson</td></tr>
<tr><td>1</td><td>Backward Euler</td></tr>
</table>

<h2>7.7 Worked example: Exponential decay</h2>

<div class="worked-example">

<p>Consider the equation:</p>

\[
\frac{dC}{dt}=-kC
\]

<p>Initial condition:</p>

\[
C(0)=100
\]

<p>Let:</p>

\[
k=2\ \mathrm{s^{-1}}
\]

\[
\Delta t=0.2\ \mathrm{s}
\]

<h3>Analytical solution</h3>

\[
C(t)=100e^{-2t}
\]

\[
C(0.2)=100e^{-0.4}
\]

\[
\boxed{C(0.2)=67.032}
\]

<h3>Forward Euler</h3>

\[
C^{n+1}=C^n-k\Delta tC^n
\]

\[
C^{n+1}=(1-k\Delta t)C^n
\]

\[
C^1=(1-0.4)(100)
\]

\[
\boxed{C^1=60}
\]

<h3>Backward Euler</h3>

\[
C^{n+1}=C^n-k\Delta tC^{n+1}
\]

\[
C^{n+1}(1+k\Delta t)=C^n
\]

\[
C^{n+1}=\frac{C^n}{1+k\Delta t}
\]

\[
\boxed{C^1=71.429}
\]

<h3>Crank-Nicolson</h3>

\[
C^{n+1}
=
C^n-\frac{k\Delta t}{2}
(C^n+C^{n+1})
\]

\[
\left(1+\frac{k\Delta t}{2}\right)C^{n+1}
=
\left(1-\frac{k\Delta t}{2}\right)C^n
\]

\[
C^{n+1}
=
\frac{1-k\Delta t/2}
{1+k\Delta t/2}C^n
\]

\[
C^1=\frac{0.8}{1.2}(100)
\]

\[
\boxed{C^1=66.667}
\]

<table>
<tr><th>Method</th><th>Result</th><th>Absolute error</th></tr>
<tr><td>Analytical</td><td>67.032</td><td>0</td></tr>
<tr><td>Forward Euler</td><td>60.000</td><td>7.032</td></tr>
<tr><td>Backward Euler</td><td>71.429</td><td>4.397</td></tr>
<tr><td>Crank-Nicolson</td><td>66.667</td><td>0.365</td></tr>
</table>

</div>

<h2>7.8 Interactive time-integration laboratory</h2>

<div class="engineering-application">

<p>Investigate the numerical solution of dC/dt = -2C with C(0) = 100.</p>

<label>Time step (s)

<input type="range" min="0.05" max="1.5"
step="0.05" value="0.2"

oninput="
var dt=Number(this.value);
var z=2*dt;
var exact=100*Math.exp(-z);
var fe=100*(1-z);
var be=100/(1+z);
var cn=100*(1-z/2)/(1+z/2);

document.getElementById('ts-dt').textContent=dt.toFixed(2);
document.getElementById('ts-exact').textContent=exact.toFixed(4);
document.getElementById('ts-fe').textContent=fe.toFixed(4);
document.getElementById('ts-be').textContent=be.toFixed(4);
document.getElementById('ts-cn').textContent=cn.toFixed(4);

document.getElementById('ts-status').textContent=
z&gt;2?'Forward Euler is unstable for this decay equation.':
z===2?'Forward Euler is at the marginal stability limit.':
z&gt;1?'Forward Euler is stable in magnitude but changes sign.':
'Forward Euler gives a non-negative decaying solution.';
">
</label>

<p>Time step: <strong id="ts-dt">0.20</strong> s</p>

<table>
<tr><th>Method</th><th>Value after one step</th></tr>
<tr><td>Exact</td><td id="ts-exact">67.0320</td></tr>
<tr><td>Forward Euler</td><td id="ts-fe">60.0000</td></tr>
<tr><td>Backward Euler</td><td id="ts-be">71.4286</td></tr>
<tr><td>Crank-Nicolson</td><td id="ts-cn">66.6667</td></tr>
</table>

<p id="ts-status">Forward Euler gives a non-negative decaying solution.</p>

</div>

<h2>7.9 Explicit diffusion</h2>

<p>Consider the one-dimensional diffusion equation:</p>

\[
\frac{\partial T}{\partial t}
=
\alpha_t\frac{\partial^2T}{\partial x^2}
\]

<p>Using forward Euler in time and central differences in space:</p>

\[
\frac{T_i^{n+1}-T_i^n}{\Delta t}
=
\alpha_t
\frac{T_{i+1}^n-2T_i^n+T_{i-1}^n}
{\Delta x^2}
\]

<p>Define the diffusion number:</p>

\[
r=\frac{\alpha_t\Delta t}{\Delta x^2}
\]

\[
\boxed{
T_i^{n+1}
=
rT_{i-1}^n+(1-2r)T_i^n+rT_{i+1}^n
}
\]

<p>For the standard uniform-grid one-dimensional scheme:</p>

\[
0\leq r\leq\frac12
\]

<h2>7.10 Implicit diffusion</h2>

<p>Evaluate the spatial diffusion term at the new time level:</p>

\[
\frac{T_i^{n+1}-T_i^n}{\Delta t}
=
\alpha_t
\frac{T_{i+1}^{n+1}-2T_i^{n+1}
+T_{i-1}^{n+1}}{\Delta x^2}
\]

<p>Collect the unknown new-time quantities:</p>

\[
\boxed{
-rT_{i-1}^{n+1}
+
(1+2r)T_i^{n+1}
-rT_{i+1}^{n+1}
=
T_i^n
}
\]

<p>This produces a tridiagonal algebraic system.</p>

\[
\mathbf{A}\mathbf{T}^{n+1}
=
\mathbf{T}^n
\]

<p>Backward Euler is unconditionally stable for the standard linear diffusion problem, although large time steps still reduce temporal accuracy.</p>

<h2>7.11 Crank-Nicolson diffusion</h2>

<p>Average the spatial diffusion operator at the old and new time levels.</p>

\[
\begin{aligned}
\frac{T_i^{n+1}-T_i^n}{\Delta t}
=&\frac{\alpha_t}{2\Delta x^2}
(T_{i+1}^{n+1}-2T_i^{n+1}+T_{i-1}^{n+1})\\
&+\frac{\alpha_t}{2\Delta x^2}
(T_{i+1}^{n}-2T_i^{n}+T_{i-1}^{n})
\end{aligned}
\]

<p>Rearrange:</p>

\[
\begin{aligned}
&-\frac r2T_{i-1}^{n+1}
+(1+r)T_i^{n+1}
-\frac r2T_{i+1}^{n+1}\\
&=\frac r2T_{i-1}^{n}
+(1-r)T_i^{n}
+\frac r2T_{i+1}^{n}
\end{aligned}
\]

<p>In matrix form:</p>

\[
\boxed{
\mathbf{A}\mathbf{T}^{n+1}
=
\mathbf{B}\mathbf{T}^{n}
}
\]

<h2>7.12 Second-order backward differentiation</h2>

<p>The BDF2 method uses the current and two preceding time levels when approximating the derivative at the newest time.</p>

<p>For constant time-step size:</p>

\[
\boxed{
\left.\frac{d\phi}{dt}\right|_{n+1}
\approx
\frac{3\phi^{n+1}-4\phi^n+\phi^{n-1}}
{2\Delta t}
}
\]

<p>Substituting into the evolution equation:</p>

\[
\frac{3\phi^{n+1}-4\phi^n+\phi^{n-1}}
{2\Delta t}
=
F^{n+1}
\]

<p>BDF2 is an implicit second-order method. It requires an additional starting procedure because two previous solution levels are needed.</p>

<p>Variable time steps require modified coefficients.</p>

<h2>7.13 Runge-Kutta methods</h2>

<p>Runge-Kutta methods improve temporal accuracy by evaluating the governing equation at intermediate stages within a time step.</p>

<p>The classical fourth-order explicit Runge-Kutta method is:</p>

\[
k_1=F(t_n,\phi^n)
\]

\[
k_2=F\left(
t_n+\frac{\Delta t}{2},
\phi^n+\frac{\Delta t}{2}k_1
\right)
\]

\[
k_3=F\left(
t_n+\frac{\Delta t}{2},
\phi^n+\frac{\Delta t}{2}k_2
\right)
\]

\[
k_4=F(t_n+\Delta t,\phi^n+\Delta tk_3)
\]

\[
\boxed{
\phi^{n+1}
=
\phi^n+\frac{\Delta t}{6}
(k_1+2k_2+2k_3+k_4)
}
\]

<p>RK4 is fourth-order accurate for sufficiently smooth ordinary differential equations, but remains subject to explicit stability restrictions.</p>

<h2>7.14 Comparison of time-stepping methods</h2>

<table>
<tr><th>Method</th><th>Order</th><th>Type</th></tr>
<tr><td>Forward Euler</td><td>1</td><td>Explicit</td></tr>
<tr><td>Backward Euler</td><td>1</td><td>Implicit</td></tr>
<tr><td>Crank-Nicolson</td><td>2</td><td>Implicit</td></tr>
<tr><td>BDF2</td><td>2</td><td>Implicit multistep</td></tr>
<tr><td>Classical RK4</td><td>4</td><td>Explicit multistage</td></tr>
</table>

<h2>7.15 Choosing a CFD time step</h2>

<p>A time step must be selected using both numerical and physical considerations.</p>

<h3>Courant-number restriction</h3>

\[
Co=\frac{U\Delta t}{\Delta x}
\]

\[
\Delta t=\frac{Co_{\mathrm{target}}\Delta x}{U}
\]

<h3>Physical frequency resolution</h3>

<p>If a flow oscillates at frequency f, its period is:</p>

\[
T=\frac1f
\]

<p>To obtain N samples per period:</p>

\[
\Delta t\leq\frac{T}{N}
\]

<p>This is a resolution guideline, not a guarantee of temporal convergence.</p>

<div class="worked-example">

<h3>Example: Vortex shedding behind a bluff body</h3>

\[
U=25\ \mathrm{m/s}
\]

\[
D=1\ \mathrm{m}
\]

\[
St=0.2
\]

<p>Using the Strouhal relationship:</p>

\[
St=\frac{fD}{U}
\]

\[
f=\frac{StU}{D}
\]

\[
f=5\ \mathrm{Hz}
\]

\[
T=0.2\ \mathrm{s}
\]

<p>For 100 time steps per shedding period:</p>

\[
\Delta t\leq0.002\ \mathrm{s}
\]

<p>Suppose the relevant local mesh spacing is 0.005 m and the target Courant number is 0.5.</p>

\[
\Delta t_{\mathrm{Co}}
=
\frac{0.5(0.005)}{25}
\]

\[
\boxed{
\Delta t_{\mathrm{Co}}=0.0001\ \mathrm{s}
}
\]

<p>The Courant-number requirement is more restrictive in this example.</p>

<p>Actual shedding frequency and local velocity must be checked from the simulation.</p>

</div>

<h2>7.16 OpenFOAM time discretisation</h2>

<p>Time discretisation is selected in system/fvSchemes.</p>

<pre><code class="language-cpp">ddtSchemes
{
    default Euler;
}
</code></pre>

<p>OpenFOAM's Euler time scheme is generally implicit backward Euler, despite its short name.</p>

<p>Second-order backward differentiation:</p>

<pre><code class="language-cpp">ddtSchemes
{
    default backward;
}
</code></pre>

<p>Off-centred Crank-Nicolson example:</p>

<pre><code class="language-cpp">ddtSchemes
{
    default CrankNicolson 0.9;
}
</code></pre>

<p>The coefficient controls blending with Euler according to the OpenFOAM implementation. Pure Crank-Nicolson corresponds to coefficient one.</p>

<p>For steady calculations:</p>

<pre><code class="language-cpp">ddtSchemes
{
    default steadyState;
}
</code></pre>

<h2>7.17 Adaptive time stepping</h2>

<p>Illustrative system/controlDict settings:</p>

<pre><code class="language-cpp">startTime       0;

endTime         10;

deltaT          0.0001;

adjustTimeStep  yes;

maxCo           0.5;

maxDeltaT       0.001;

writeControl    adjustableRunTime;

writeInterval   0.05;
</code></pre>

<p>Adaptive time stepping adjusts the time increment according to the solver's Courant-number control and other applicable restrictions.</p>

<p>The output interval is different from the numerical time step.</p>

<p>For force-spectrum analysis, ensure the force sampling interval is sufficiently small and account for non-uniform sampling if necessary.</p>

<h2>7.18 Python: Comparing temporal schemes</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

k = 2.0
dt = 0.2
steps = 20

t = np.arange(steps+1)*dt

forward = np.zeros(steps+1)
backward = np.zeros(steps+1)
cn = np.zeros(steps+1)
rk4 = np.zeros(steps+1)

forward[0] = 100
backward[0] = 100
cn[0] = 100
rk4[0] = 100

def f(c):
    return -k*c

for n in range(steps):
    forward[n+1] = (
        forward[n]*(1-k*dt)
    )

    backward[n+1] = (
        backward[n]/(1+k*dt)
    )

    cn[n+1] = (
        cn[n]*(1-k*dt/2)/(1+k*dt/2)
    )

    c = rk4[n]

    k1 = f(c)
    k2 = f(c+dt*k1/2)
    k3 = f(c+dt*k2/2)
    k4 = f(c+dt*k3)

    rk4[n+1] = c + dt*(
        k1+2*k2+2*k3+k4
    )/6

exact = 100*np.exp(-k*t)

plt.plot(t, exact, "k-", label="Exact")
plt.plot(t, forward, "o-", label="Forward Euler")
plt.plot(t, backward, "s-", label="Backward Euler")
plt.plot(t, cn, "^-", label="Crank-Nicolson")
plt.plot(t, rk4, "--", label="RK4")

plt.xlabel("Time (s)")
plt.ylabel("Concentration")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>7.19 Python: Implicit diffusion solver</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

L = 1.0
N = 51
D = 0.01

x = np.linspace(0, L, N)
dx = x[1] - x[0]

dt = 0.1
r = D*dt/dx**2

C = np.sin(np.pi*x/L)
C[0] = C[-1] = 0

# Matrix for interior points
M = N-2

A = (
    np.diag(np.full(M, 1+2*r))
    + np.diag(np.full(M-1, -r), 1)
    + np.diag(np.full(M-1, -r), -1)
)

plt.plot(x, C, label="Initial")

steps = 100

for n in range(steps):
    C[1:-1] = np.linalg.solve(A, C[1:-1])

    if (n+1) % 25 == 0:
        plt.plot(
            x, C,
            label=f"t={(n+1)*dt:.1f}s"
        )

t_final = steps*dt

exact = (
    np.sin(np.pi*x/L)
    * np.exp(-D*(np.pi/L)**2*t_final)
)

plt.plot(x, exact, "k--",
         label="Analytical final")

print("Maximum final error:",
      np.max(np.abs(C-exact)))

plt.xlabel("Position (m)")
plt.ylabel("Concentration")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>Although the diffusion number exceeds the explicit FTCS stability limit, backward Euler remains stable for this linear diffusion problem.</p>

<h2>7.20 Practice questions</h2>

<h3>Question 1</h3>

<p>For dC/dt = -3C, initial concentration 10 and time step 0.1 s, calculate the first forward Euler update.</p>

<details>
<summary>Reveal solution</summary>

\[
C^1=(1-3(0.1))(10)
\]

\[
\boxed{C^1=7}
\]

</details>

<h3>Question 2</h3>

<p>Calculate the maximum time step for a target Courant number of 0.5, velocity of 10 m/s and grid spacing of 0.02 m.</p>

<details>
<summary>Reveal solution</summary>

\[
\Delta t=\frac{0.5(0.02)}{10}
\]

\[
\boxed{\Delta t=0.001\ \mathrm{s}}
\]

</details>

<h3>Question 3</h3>

<p>Does unconditional numerical stability imply that an arbitrarily large time step produces an accurate transient solution?</p>

<details>
<summary>Reveal solution</summary>

<p>No. Stability controls the growth of numerical disturbances. Accuracy determines how closely the numerical solution represents the physical evolution. Large time steps may suppress or distort important transient behaviour.</p>

</details>

<div class="chapter-summary">

\[
\text{Forward Euler:}\quad
\phi^{n+1}=\phi^n+\Delta tF^n
\]

\[
\text{Backward Euler:}\quad
\phi^{n+1}=\phi^n+\Delta tF^{n+1}
\]

\[
\text{Crank-Nicolson:}\quad
\phi^{n+1}
=
\phi^n+\frac{\Delta t}{2}(F^n+F^{n+1})
\]

\[
Co=\frac{U\Delta t}{\Delta x}
\]

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Numerical stability",
String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish consistency, stability and convergence.</li>
<li>Understand numerical amplification factors.</li>
<li>Derive the Courant-Friedrichs-Lewy condition.</li>
<li>Perform von Neumann stability analysis.</li>
<li>Derive stability limits for advection and diffusion schemes.</li>
<li>Understand numerical diffusion and dispersion.</li>
<li>Diagnose unstable CFD simulations.</li>
</ul>
</div>

<h2>8.1 What is numerical stability?</h2>

<p>Every numerical simulation contains small errors arising from discretisation, round-off, interpolation and iterative solution procedures.</p>

<p>A stable numerical method prevents these disturbances from growing uncontrollably under its applicable stability conditions.</p>

<p>An unstable method may produce increasingly large oscillations, nonphysical field values or complete solver failure.</p>

<h2>8.2 Consistency, stability and convergence</h2>

<div class="definition">

<h3>Consistency</h3>

<p>A numerical approximation is consistent if its local truncation error tends to zero as the spatial and temporal discretisation scales approach zero.</p>

\[
\tau(\Delta x,\Delta t)\rightarrow0
\]

<h3>Stability</h3>

<p>Numerical disturbances remain appropriately bounded over the interval of interest as the discretisation is refined.</p>

<h3>Convergence</h3>

<p>The numerical solution approaches the exact solution of the governing mathematical problem as the discretisation is refined.</p>

\[
\|\phi_{\mathrm{numerical}}
-\phi_{\mathrm{exact}}\|\rightarrow0
\]

</div>

<p>The Lax equivalence theorem states that, for a well-posed linear initial-value problem and a consistent linear finite-difference approximation, stability is equivalent to convergence.</p>

<p>This theorem should not be applied without qualification to arbitrary nonlinear CFD systems.</p>

<h2>8.3 Error amplification</h2>

<p>Suppose a numerical disturbance evolves according to:</p>

\[
\epsilon^{n+1}=G\epsilon^n
\]

<p>After two time steps:</p>

\[
\epsilon^{n+2}=G^2\epsilon^n
\]

<p>After n steps:</p>

\[
\boxed{\epsilon^n=G^n\epsilon^0}
\]

<p>G is the amplification factor.</p>

<table>
<tr><th>Amplification factor</th><th>Behaviour</th></tr>
<tr><td>\(|G|&lt;1\)</td><td>Disturbance decays</td></tr>
<tr><td>\(|G|=1\)</td><td>Disturbance magnitude remains constant</td></tr>
<tr><td>\(|G|&gt;1\)</td><td>Disturbance grows</td></tr>
</table>

<p>For the scalar Fourier-mode analyses considered below, the usual non-amplification condition is:</p>

\[
\boxed{|G|\leq1}
\]

<h2>8.4 Interactive error-amplification laboratory</h2>

<div class="engineering-application">

<p>Initial disturbance magnitude = 0.01.</p>

<label>Amplification factor

<input type="range" min="-1.5" max="1.5"
step="0.05" value="0.8"

oninput="
var g=Number(this.value);
var e=0.01*Math.pow(g,20);
document.getElementById('stab-g').textContent=g.toFixed(2);
document.getElementById('stab-error').textContent=e.toExponential(5);
document.getElementById('stab-state').textContent=
Math.abs(g)&gt;1?'Growing disturbance':
Math.abs(g)===1?'Neutral magnitude':
'Decaying disturbance';

var points=[];
var scale=Math.max(0.01,Math.abs(e));
for(var n=0;n&lt;=20;n++){
var x=35+n*30;
var y=120-90*(0.01*Math.pow(g,n))/scale;
points.push(x+','+y);
}
document.getElementById('stab-curve').setAttribute(
'points',points.join(' '));
">
</label>

<p>G = <strong id="stab-g">0.80</strong></p>

<p>Disturbance after 20 steps:
<strong id="stab-error">1.15292e-4</strong></p>

<p id="stab-state">Decaying disturbance</p>

<svg viewBox="0 0 670 260" width="100%"
role="img" aria-label="Numerical error amplification graph">

<path d="M35 15 V225 H645"
stroke="#64748b" fill="none"/>

<path d="M35 120 H645"
stroke="#94a3b8" stroke-dasharray="5 4"/>

<polyline id="stab-curve"
points="35,30 65,48 95,62.4 125,73.92 155,83.136 185,90.509 215,96.407 245,101.126 275,104.901 305,107.920 335,110.336 365,112.269 395,113.815 425,115.052 455,116.042 485,116.833 515,117.467 545,117.973 575,118.379 605,118.703 635,118.962"
stroke="#0891b2" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="40" y="12">Scaled disturbance</text>
<text x="600" y="250">Step 20</text>
<text x="35" y="250">Step 0</text>
<text x="12" y="125">0</text>
</g>

</svg>

<p>The vertical scale adjusts automatically to show the disturbance evolution. The numerical value above gives its actual magnitude.</p>

</div>

<h2>8.5 Courant-Friedrichs-Lewy condition</h2>

<p>Consider one-dimensional linear advection:</p>

\[
\frac{\partial C}{\partial t}
+
U\frac{\partial C}{\partial x}=0
\]

<p>During one time step, physical information travels a distance:</p>

\[
d=|U|\Delta t
\]

<p>Compare this distance with the computational grid spacing:</p>

\[
\boxed{
Co=\frac{|U|\Delta t}{\Delta x}
}
\]

<p>Co is the Courant number.</p>

<svg viewBox="0 0 700 280" width="100%"
role="img" aria-label="Courant number physical interpretation">

<g stroke="#64748b" stroke-width="1.5">
<path d="M50 90 H650 M50 200 H650"/>
<path d="M50 60 V120 M200 60 V120
M350 60 V120 M500 60 V120 M650 60 V120"/>
<path d="M50 170 V230 M200 170 V230
M350 170 V230 M500 170 V230 M650 170 V230"/>
</g>

<g stroke-width="4" fill="none">
<path d="M200 90 H300" stroke="#059669"/>
<path d="M290 83 L300 90 L290 97" stroke="#059669"/>

<path d="M200 200 H425" stroke="#dc2626"/>
<path d="M415 193 L425 200 L415 207" stroke="#dc2626"/>
</g>

<g fill="currentColor" font-size="15">
<text x="50" y="35">Co = 0.67: less than one cell</text>
<text x="50" y="155">Co = 1.5: more than one cell</text>
<text x="200" y="260">Grid spacing = distance between nodes</text>
</g>

</svg>

<p>The CFL principle requires that the numerical domain of dependence contain the physical domain of dependence for convergence of the relevant hyperbolic problem.</p>

<p>For the standard first-order explicit upwind scheme in one dimension:</p>

\[
\boxed{Co\leq1}
\]

<p>This is not a universal stability limit for every CFD method.</p>

<h2>8.6 Von Neumann stability analysis</h2>

<p>Von Neumann analysis examines how Fourier components of numerical errors evolve under a linear difference scheme.</p>

<p>Assume a Fourier error mode:</p>

\[
\epsilon_j^n=G^ne^{ij\theta}
\]

<p>Here:</p>

\[
\theta=k\Delta x
\]

<p>Neighbouring values become:</p>

\[
\epsilon_{j+1}^n
=
\epsilon_j^ne^{i\theta}
\]

\[
\epsilon_{j-1}^n
=
\epsilon_j^ne^{-i\theta}
\]

<p>The new time level becomes:</p>

\[
\epsilon_j^{n+1}=G\epsilon_j^n
\]

<p>Substituting these expressions into the numerical scheme gives its amplification factor.</p>

<h2>8.7 Stability of FTCS diffusion</h2>

<div class="derivation">

<h3>Step 1: Write the numerical scheme</h3>

\[
C_j^{n+1}
=
C_j^n+
r(C_{j+1}^n-2C_j^n+C_{j-1}^n)
\]

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

<h3>Step 2: Substitute a Fourier mode</h3>

\[
G=
1+r(e^{i\theta}-2+e^{-i\theta})
\]

<h3>Step 3: Apply Euler's identity</h3>

\[
e^{i\theta}+e^{-i\theta}=2\cos\theta
\]

\[
G=1+2r(\cos\theta-1)
\]

<h3>Step 4: Use the trigonometric identity</h3>

\[
\cos\theta-1=-2\sin^2(\theta/2)
\]

\[
\boxed{
G=1-4r\sin^2(\theta/2)
}
\]

<h3>Step 5: Apply the stability condition</h3>

\[
-1\leq G\leq1
\]

<p>The most restrictive Fourier mode has:</p>

\[
\sin^2(\theta/2)=1
\]

\[
-1\leq1-4r
\]

\[
4r\leq2
\]

\[
\boxed{r\leq\frac12}
\]

<h3>Final condition</h3>

\[
\boxed{
\Delta t\leq\frac{\Delta x^2}{2D}
}
\]

</div>

<h2>8.8 Stability of multidimensional diffusion</h2>

<p>For standard explicit central diffusion on a uniform Cartesian grid in two dimensions:</p>

\[
r_x=\frac{D\Delta t}{\Delta x^2}
\]

\[
r_y=\frac{D\Delta t}{\Delta y^2}
\]

<p>The stability condition is:</p>

\[
\boxed{r_x+r_y\leq\frac12}
\]

<p>For equal grid spacing:</p>

\[
\boxed{
\Delta t\leq\frac{\Delta x^2}{4D}
}
\]

<p>In three dimensions:</p>

\[
r_x+r_y+r_z\leq\frac12
\]

<p>For equal grid spacing:</p>

\[
\boxed{
\Delta t\leq\frac{\Delta x^2}{6D}
}
\]

<h2>8.9 Instability of FTCS advection</h2>

<p>Consider linear advection with constant velocity U.</p>

\[
C_t+UC_x=0
\]

<p>Apply forward time and central space:</p>

\[
C_j^{n+1}
=
C_j^n
-
\frac{Co}{2}
(C_{j+1}^n-C_{j-1}^n)
\]

<p>Here Co is the signed Courant number.</p>

<div class="derivation">

<p>Substitute a Fourier mode:</p>

\[
G=
1-\frac{Co}{2}
(e^{i\theta}-e^{-i\theta})
\]

<p>Use Euler's identity:</p>

\[
e^{i\theta}-e^{-i\theta}=2i\sin\theta
\]

\[
G=1-iCo\sin\theta
\]

<p>Calculate the squared magnitude:</p>

\[
|G|^2=
(1)^2+(Co\sin\theta)^2
\]

\[
\boxed{
|G|^2=1+Co^2\sin^2\theta
}
\]

<p>For nonzero Courant number, some Fourier modes satisfy:</p>

\[
|G|&gt;1
\]

<p>Therefore, the standard FTCS scheme is unstable for pure linear advection.</p>

</div>

<h2>8.10 Stability of first-order upwind</h2>

<p>For positive constant velocity:</p>

\[
C_j^{n+1}
=
C_j^n-Co(C_j^n-C_{j-1}^n)
\]

<div class="derivation">

<p>Substitute the Fourier mode:</p>

\[
G=1-Co+Coe^{-i\theta}
\]

<p>Separate real and imaginary parts:</p>

\[
G=
1-Co+Co\cos\theta-iCo\sin\theta
\]

<p>Calculate the squared magnitude:</p>

\[
|G|^2=
(1-Co+Co\cos\theta)^2
+
Co^2\sin^2\theta
\]

<p>Expand and simplify:</p>

\[
|G|^2=
1-2Co(1-Co)(1-\cos\theta)
\]

\[
\boxed{
|G|^2=
1-4Co(1-Co)\sin^2(\theta/2)
}
\]

<p>For all Fourier modes to remain non-amplifying:</p>

\[
\boxed{0\leq Co\leq1}
\]

</div>

<h2>8.11 Stability of backward Euler diffusion</h2>

<p>The implicit diffusion scheme is:</p>

\[
-rC_{j-1}^{n+1}
+
(1+2r)C_j^{n+1}
-rC_{j+1}^{n+1}
=
C_j^n
\]

<p>Substitute a Fourier mode:</p>

\[
G[1+2r-r(e^{i\theta}+e^{-i\theta})]=1
\]

\[
G[1+2r(1-\cos\theta)]=1
\]

\[
\boxed{
G=
\frac{1}{1+4r\sin^2(\theta/2)}
}
\]

<p>For all non-negative r:</p>

\[
0&lt;G\leq1
\]

<p>Therefore, backward Euler is unconditionally stable for this linear diffusion problem.</p>

<h2>8.12 Stability of Crank-Nicolson diffusion</h2>

<p>Applying Fourier analysis to the Crank-Nicolson diffusion scheme gives:</p>

\[
\boxed{
G=
\frac{1-2r\sin^2(\theta/2)}
{1+2r\sin^2(\theta/2)}
}
\]

<p>For non-negative r:</p>

\[
|G|\leq1
\]

<p>However, when:</p>

\[
2r\sin^2(\theta/2)&gt;1
\]

<p>the amplification factor becomes negative.</p>

<p>This means the numerical mode changes sign between successive time steps, potentially producing oscillations even though its magnitude does not grow.</p>

<h2>8.13 Interactive von Neumann laboratory</h2>

<div class="engineering-application">

<label>Numerical scheme

<select id="vn-scheme">
<option value="diffusion">Explicit diffusion</option>
<option value="upwind">Upwind advection</option>
<option value="central">FTCS advection</option>
<option value="implicit">Implicit diffusion</option>
<option value="cn">Crank-Nicolson diffusion</option>
</select>

</label>

<label>Courant or diffusion number
<input id="vn-number" type="number"
min="0" step="0.1" value="0.5">
</label>

<button onclick="
var scheme=document.getElementById('vn-scheme').value;
var a=Number(document.getElementById('vn-number').value);
var out=document.getElementById('vn-result');

if(!Number.isFinite(a)||a&lt;0){
out.textContent='Enter a non-negative number.';
return;
}

var points=[];
var maximum=0;
var values=[];

for(var j=0;j&lt;=180;j++){
var theta=Math.PI*j/180;
var s=Math.pow(Math.sin(theta/2),2);
var g=0;

if(scheme==='diffusion'){
g=Math.abs(1-4*a*s);
}else if(scheme==='upwind'){
g=Math.sqrt(Math.max(0,1-4*a*(1-a)*s));
}else if(scheme==='central'){
g=Math.sqrt(1+a*a*Math.pow(Math.sin(theta),2));
}else if(scheme==='implicit'){
g=1/(1+4*a*s);
}else{
g=Math.abs((1-2*a*s)/(1+2*a*s));
}

values.push(g);
maximum=Math.max(maximum,g);
}

var scale=Math.max(1.5,maximum*1.1);

for(var j=0;j&lt;=180;j++){
points.push(
(40+j*3.3)+','+(220-190*values[j]/scale)
);
}

document.getElementById('vn-curve').setAttribute(
'points',points.join(' '));

var line=document.getElementById('vn-limit');
line.setAttribute('y1',220-190/scale);
line.setAttribute('y2',220-190/scale);

document.getElementById('vn-scale').textContent=
'Vertical maximum: '+scale.toFixed(3);

out.textContent=
'Maximum |G| = '+maximum.toFixed(6)+' | '+
(maximum&gt;1.00000001?'Amplifying Fourier modes':'No amplifying Fourier modes');
">Analyse stability</button>

<p id="vn-result">Maximum |G| = 1.000000</p>

<svg viewBox="0 0 680 270" width="100%"
role="img" aria-label="Fourier amplification factor graph">

<path d="M40 30 V220 H640"
stroke="#64748b" fill="none"/>

<line id="vn-limit" x1="40" x2="640"
y1="93.33" y2="93.33"
stroke="#dc2626" stroke-width="2"
stroke-dasharray="6 4"/>

<polyline id="vn-curve"
points="40,93.33 139,110.30 238,156.67 337,220 436,156.67 535,110.30 634,93.33"
stroke="#0891b2" stroke-width="3"
fill="none"/>

<g fill="currentColor" font-size="14">
<text x="15" y="20">|G|</text>
<text x="35" y="245">0</text>
<text x="325" y="245">pi/2</text>
<text x="625" y="245">pi</text>
</g>

</svg>

<p id="vn-scale">Vertical maximum: 1.500</p>

<p>The dashed line represents the stability threshold |G| = 1.</p>

</div>

<h2>8.14 Numerical diffusion and dispersion</h2>

<h3>Numerical diffusion</h3>

<p>Numerical diffusion artificially smooths the solution and reduces the amplitude of spatial variations.</p>

<p>For the fully discrete first-order upwind scheme with positive constant velocity, the leading modified-equation term is:</p>

\[
C_t+UC_x
\approx
D_{\mathrm{num}}C_{xx}
\]

\[
\boxed{
D_{\mathrm{num}}
=
\frac{U\Delta x}{2}(1-Co)
}
\]

<p>For stable Courant numbers between zero and one, this artificial diffusion coefficient is non-negative.</p>

<h3>Numerical dispersion</h3>

<p>Numerical dispersion occurs when different Fourier components propagate at incorrect numerical phase speeds.</p>

<p>This can distort waveforms and produce oscillations near sharp gradients.</p>

<p>Numerical dispersion is especially relevant to wave propagation, free-surface CFD and advection-dominated transport.</p>

<svg viewBox="0 0 700 260" width="100%"
role="img" aria-label="Numerical diffusion and dispersion">

<path d="M35 20 V220 H665"
stroke="#64748b" fill="none"/>

<path d="M40 220 H170 V55 H330 V220 H660"
stroke="#64748b" stroke-width="2"
stroke-dasharray="6 4" fill="none"/>

<path d="M40 220 H90 Q160 220 200 130
Q250 45 300 130 Q340 220 420 220 H660"
stroke="#0891b2" stroke-width="3" fill="none"/>

<path d="M40 220 H120 Q140 240 155 220
Q165 15 190 40 Q220 80 240 55
Q265 35 285 55 Q315 30 330 70
Q340 250 365 235 Q385 200 410 220 H660"
stroke="#d97706" stroke-width="2.5" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="420" y="40">Exact sharp pulse</text>
<text x="420" y="65" fill="#0891b2">Numerical diffusion</text>
<text x="420" y="90" fill="#d97706">Dispersive oscillations</text>
<text x="645" y="245">x</text>
</g>

</svg>

<p>The curves are schematic illustrations, not results from a particular CFD simulation.</p>

<h2>8.15 Stability versus boundedness</h2>

<p>A numerically stable solution may still contain nonphysical overshoots or undershoots.</p>

<p>For a passive concentration initially between zero and one, a bounded numerical scheme should preserve appropriate physical bounds in the absence of sources or boundary conditions that change them.</p>

\[
0\leq C\leq1
\]

<p>High-order schemes can produce oscillations near discontinuities. Flux limiters and bounded convection schemes are designed to balance accuracy and boundedness.</p>

<p>Examples include:</p>

<ul>
<li>Total variation diminishing schemes.</li>
<li>Limited linear interpolation.</li>
<li>Van Leer-type flux limiters.</li>
<li>Monotonised central limiters.</li>
</ul>

<h2>8.16 OpenFOAM Courant number</h2>

<p>For a fixed finite-volume cell using volumetric face fluxes, a commonly used local Courant-number definition is:</p>

\[
\boxed{
Co_P=
\frac{\Delta t}{2V_P}
\sum_f|\Phi_f|
}
\]

\[
\Phi_f=\mathbf{u}_f\cdot\mathbf{S}_f
\]

<p>The factor of one-half accounts for the face-flux summation convention.</p>

<p>For a uniform one-dimensional incompressible flow, this reduces to:</p>

\[
Co=\frac{|U|\Delta t}{\Delta x}
\]

<p>Compressible and multiphase solvers may use additional or modified Courant-number definitions.</p>

<h2>8.17 Worked example: Combined time-step constraints</h2>

<div class="worked-example">

<p>Consider one-dimensional transport with:</p>

\[
U=2\ \mathrm{m/s}
\]

\[
D=0.01\ \mathrm{m^2/s}
\]

\[
\Delta x=0.02\ \mathrm{m}
\]

<p>For explicit upwind advection alone:</p>

\[
\Delta t_{\mathrm{adv}}
\leq\frac{\Delta x}{U}
\]

\[
\Delta t_{\mathrm{adv}}\leq0.01\ \mathrm{s}
\]

<p>For explicit central diffusion alone:</p>

\[
\Delta t_{\mathrm{diff}}
\leq\frac{\Delta x^2}{2D}
\]

\[
\Delta t_{\mathrm{diff}}\leq0.02\ \mathrm{s}
\]

<p>For the combined forward-Euler, upwind-advection and central-diffusion scheme:</p>

\[
C_i^{n+1}
=
(Co+r)C_{i-1}^n
+
(1-Co-2r)C_i^n
+
rC_{i+1}^n
\]

<p>A sufficient monotonicity and stability condition is:</p>

\[
Co+2r\leq1
\]

\[
\Delta t
\left(
\frac{U}{\Delta x}
+
\frac{2D}{\Delta x^2}
\right)
\leq1
\]

\[
\Delta t(100+50)\leq1
\]

\[
\boxed{
\Delta t\leq0.006667\ \mathrm{s}
}
\]

<p>The combined restriction is more demanding than either separate restriction.</p>

</div>

<h2>8.18 Python: Stability comparison</h2>

<p>Compare explicit central advection with explicit upwind advection using periodic boundaries.</p>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

N = 200
L = 1.0
U = 1.0

x = np.arange(N)*L/N
dx = L/N

Co = 0.5
dt = Co*dx/U

initial = np.exp(-300*(x-0.4)**2)

central = initial.copy()
upwind = initial.copy()

steps = 400

for n in range(steps):
    old = central.copy()

    central = old - Co/2*(
        np.roll(old, -1)
        - np.roll(old, 1)
    )

    old = upwind.copy()

    upwind = old - Co*(
        old - np.roll(old, 1)
    )

t = steps*dt

exact = np.exp(
    -300*((x-U*t) % L-0.4)**2
)

plt.plot(x, exact, label="Exact")
plt.plot(x, upwind, label="Upwind")
plt.xlabel("Position (m)")
plt.ylabel("Concentration")
plt.title("Stable advection solution")
plt.legend()
plt.grid(alpha=0.3)
plt.show()

plt.plot(x, central,
         label="FTCS central advection")

plt.xlabel("Position (m)")
plt.ylabel("Concentration")
plt.title("Unstable advection solution")
plt.legend()
plt.grid(alpha=0.3)
plt.show()

print("Upwind maximum:",
      np.max(np.abs(upwind)))

print("Central maximum:",
      np.max(np.abs(central)))
</code></pre>

<p>The upwind scheme remains stable but smooths the concentration pulse. The FTCS advection scheme amplifies numerical disturbances.</p>

<h2>8.19 Python: Von Neumann amplification factors</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

theta = np.linspace(0, np.pi, 500)

r = 0.6
Co = 0.8

s = np.sin(theta/2)**2

G_diff = abs(1-4*r*s)

G_upwind = np.sqrt(
    1-4*Co*(1-Co)*s
)

G_central = np.sqrt(
    1+Co**2*np.sin(theta)**2
)

G_implicit = 1/(1+4*r*s)

G_cn = abs(
    (1-2*r*s)/(1+2*r*s)
)

plt.plot(theta, G_diff,
         label="Explicit diffusion")

plt.plot(theta, G_upwind,
         label="Upwind advection")

plt.plot(theta, G_central,
         label="Central advection")

plt.plot(theta, G_implicit,
         label="Implicit diffusion")

plt.plot(theta, G_cn,
         label="Crank-Nicolson")

plt.axhline(1, linestyle="--",
            label="Stability threshold")

plt.xlabel("Dimensionless wavenumber")
plt.ylabel("Amplification magnitude")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>8.20 Diagnosing an unstable CFD simulation</h2>

<table>
<tr><th>Symptom</th><th>Possible cause</th><th>Investigation</th></tr>
<tr><td>Rapidly increasing Courant number</td><td>Excessive time step or velocity growth</td><td>Inspect local velocity and reduce time step if appropriate</td></tr>
<tr><td>Pressure residual divergence</td><td>Poor coupling or boundary conditions</td><td>Check pressure reference and flux balance</td></tr>
<tr><td>Negative turbulence quantities</td><td>Unbounded discretisation or inconsistent fields</td><td>Check turbulence boundary conditions and schemes</td></tr>
<tr><td>Localised extreme velocity</td><td>Poor mesh quality</td><td>Locate distorted cells and inspect geometry</td></tr>
<tr><td>Force oscillations</td><td>Physical shedding or numerical instability</td><td>Check flow fields and grid/time-step sensitivity</td></tr>
<tr><td>Floating-point exception</td><td>Invalid arithmetic or severe divergence</td><td>Inspect the earliest abnormal field values</td></tr>
</table>

<div class="warning">

<p>Reducing the time step is not a universal solution. Incorrect boundary conditions, unsuitable turbulence models, invalid geometry or inconsistent physical properties may remain unresolved.</p>

<p>Physical unsteadiness must also be distinguished from numerical instability.</p>

</div>

<h2>8.21 Practical OpenFOAM investigation</h2>

<pre><code class="language-bash">checkMesh -allGeometry -allTopology
</code></pre>

<p>Inspect the solver log for Courant numbers and continuity errors:</p>

<pre><code class="language-bash">grep "Courant Number" log.pimpleFoam

grep "continuity errors" log.pimpleFoam

grep "Solving for" log.pimpleFoam
</code></pre>

<p>These commands assume that the solver output has been saved under the filename log.pimpleFoam.</p>

<p>For example, an available solver executable can be launched with:</p>

<pre><code class="language-bash">pimpleFoam 2&gt;&amp;1 | tee log.pimpleFoam
</code></pre>

<p>Exact executable names and controls depend on the installed OpenFOAM distribution and release.</p>

<h2>8.22 Practice questions</h2>

<h3>Question 1</h3>

<p>For explicit diffusion, D = 0.05 m²/s and grid spacing = 0.1 m. Calculate the maximum stable time step in one dimension.</p>

<details>
<summary>Reveal solution</summary>

\[
\Delta t_{\max}
=
\frac{0.1^2}{2(0.05)}
\]

\[
\boxed{\Delta t_{\max}=0.1\ \mathrm{s}}
\]

</details>

<h3>Question 2</h3>

<p>An explicit upwind scheme has U = 5 m/s, dx = 0.02 m and dt = 0.005 s. Determine its Courant number and stability.</p>

<details>
<summary>Reveal solution</summary>

\[
Co=\frac{5(0.005)}{0.02}
\]

\[
Co=1.25
\]

<p>The standard explicit first-order upwind scheme exceeds its stability limit.</p>

</details>

<h3>Question 3</h3>

<p>A numerical error has amplification factor G = -0.8. Explain its behaviour.</p>

<details>
<summary>Reveal solution</summary>

<p>The magnitude decreases because |G| is less than one. However, the negative sign causes the disturbance to alternate in sign between successive time steps.</p>

</details>

<h3>Question 4</h3>

<p>Why does first-order upwind often underestimate sharp concentration gradients?</p>

<details>
<summary>Reveal solution</summary>

<p>The leading truncation error behaves like artificial diffusion. This smooths the concentration distribution and reduces sharp gradients.</p>

</details>

<h3>Question 5</h3>

<p>Why should force-coefficient convergence be investigated in addition to residual convergence?</p>

<details>
<summary>Reveal solution</summary>

<p>Residuals measure satisfaction of the discrete algebraic equations. Force coefficients are physical quantities of interest and may remain sensitive to mesh resolution, time step, sampling duration or modelling assumptions even when residuals are small.</p>

</details>

<div class="chapter-summary">

\[
Co=\frac{|U|\Delta t}{\Delta x}
\]

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

\[
|G|\leq1
\]

\[
G_{\mathrm{FTCS,diff}}
=
1-4r\sin^2(\theta/2)
\]

\[
G_{\mathrm{FTCS,adv}}
=
1-iCo\sin\theta
\]

\[
G_{\mathrm{upwind}}
=
1-Co+Coe^{-i\theta}
\]

\[
G_{\mathrm{implicit,diff}}
=
\frac{1}{1+4r\sin^2(\theta/2)}
\]

\[
D_{\mathrm{num}}
=
\frac{U\Delta x}{2}(1-Co)
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Turbulence models",
String.raw`

<h2>Chapter 9 — Computational Turbulence Modelling</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the turbulence closure problem.</li>
<li>Distinguish DNS, LES, RANS and URANS.</li>
<li>Derive the Reynolds-averaged momentum equations.</li>
<li>Understand k-epsilon, k-omega and SST models.</li>
<li>Select appropriate near-wall treatment.</li>
<li>Evaluate turbulence models for engineering simulations.</li>
</ul>
</div>

<h2>9.1 Why turbulence requires modelling</h2>

<p>Turbulent flows contain irregular velocity fluctuations over a wide range of spatial and temporal scales. Resolving every scale becomes computationally expensive at high Reynolds numbers.</p>

\[
Re=\frac{UL}{\nu}
\]

<p>The Kolmogorov length scale is:</p>

\[
\eta=\left(\frac{\nu^3}{\varepsilon}\right)^{1/4}
\]

<p>Using the approximate high-Reynolds-number scaling:</p>

\[
\varepsilon\sim\frac{U^3}{L}
\]

<p>Substitution gives:</p>

\[
\eta\sim
\left(\frac{\nu^3L}{U^3}\right)^{1/4}
\]

\[
\boxed{\frac{L}{\eta}\sim Re^{3/4}}
\]

<p>For a three-dimensional domain, the approximate number of spatial degrees of freedom required to resolve the smallest scales therefore scales as:</p>

\[
N\sim\left(\frac{L}{\eta}\right)^3
\]

\[
\boxed{N\sim Re^{9/4}}
\]

<p>This is an idealised scaling estimate rather than an exact mesh requirement for every turbulent flow.</p>

<h2>9.2 DNS, LES and RANS</h2>

<svg viewBox="0 0 700 320" width="100%"
role="img" aria-label="Comparison of turbulence modelling approaches">

<g fill="currentColor" font-size="16">
<text x="20" y="45">DNS</text>
<text x="20" y="125">LES</text>
<text x="20" y="205">RANS</text>
</g>

<rect x="100" y="20" width="560" height="40"
rx="5" fill="#0891b2"/>

<rect x="100" y="100" width="350" height="40"
rx="5" fill="#0891b2"/>

<rect x="450" y="100" width="210" height="40"
rx="5" fill="#94a3b8"/>

<rect x="100" y="180" width="560" height="40"
rx="5" fill="#94a3b8"/>

<g fill="currentColor" font-size="14">
<text x="100" y="250">Large turbulent scales</text>
<text x="510" y="250">Small scales</text>
<text x="130" y="295">Resolved turbulence</text>
<text x="420" y="295">Modelled turbulence</text>
</g>

<rect x="100" y="280" width="20" height="20"
fill="#0891b2"/>

<rect x="390" y="280" width="20" height="20"
fill="#94a3b8"/>

</svg>

<table>
<tr><th>Method</th><th>Approach</th><th>Relative cost</th></tr>
<tr><td>DNS</td><td>Resolve all dynamically relevant turbulent scales</td><td>Very high</td></tr>
<tr><td>LES</td><td>Resolve large turbulent structures and model subgrid scales</td><td>High</td></tr>
<tr><td>RANS</td><td>Model the effects of turbulent fluctuations on mean flow</td><td>Lower</td></tr>
<tr><td>URANS</td><td>Time-dependent Reynolds-averaged modelling</td><td>Moderate</td></tr>
<tr><td>Hybrid RANS-LES</td><td>Combine averaged and scale-resolving approaches</td><td>Moderate to high</td></tr>
</table>

<h2>9.3 Reynolds decomposition</h2>

<p>Decompose instantaneous velocity and pressure into mean and fluctuating components:</p>

\[
u_i=\overline{u_i}+u_i'
\]

\[
p=\overline p+p'
\]

<p>By definition:</p>

\[
\overline{u_i'}=0
\]

<p>However, the mean product of fluctuations is generally nonzero:</p>

\[
\overline{u_i'u_j'}\neq0
\]

<h2>9.4 Derivation of the RANS equations</h2>

<div class="derivation">

<p>Start with incompressible momentum conservation:</p>

\[
\frac{\partial u_i}{\partial t}
+
u_j\frac{\partial u_i}{\partial x_j}
=
-\frac1\rho\frac{\partial p}{\partial x_i}
+
\nu\frac{\partial^2u_i}{\partial x_j^2}
\]

<p>Apply Reynolds decomposition and averaging.</p>

<p>The nonlinear convective term becomes:</p>

\[
\overline{u_iu_j}
=
\overline{u_i}\,\overline{u_j}
+
\overline{u_i'u_j'}
\]

<p>Using incompressibility, the averaged momentum equation becomes:</p>

\[
\boxed{
\frac{\partial\overline{u_i}}{\partial t}
+
\overline{u_j}
\frac{\partial\overline{u_i}}{\partial x_j}
=
-\frac1\rho
\frac{\partial\overline p}{\partial x_i}
+
\nu\nabla^2\overline{u_i}
-
\frac{\partial\overline{u_i'u_j'}}{\partial x_j}
}
\]

<p>The additional unknown tensor is the Reynolds stress tensor:</p>

\[
\boxed{
\tau_{ij}^{R}
=
-\rho\overline{u_i'u_j'}
}
\]

</div>

<p>The averaging process introduces new unknowns. This is the turbulence closure problem.</p>

<h2>9.5 Turbulent kinetic energy</h2>

\[
\boxed{
k=\frac12
\left(
\overline{u'^2}
+
\overline{v'^2}
+
\overline{w'^2}
\right)
}
\]

<p>Its units are square metres per square second.</p>

<p>The dissipation rate represents the conversion of turbulent kinetic energy into internal energy through viscosity:</p>

\[
\varepsilon=2\nu\overline{s_{ij}'s_{ij}'}
\]

<p>Its units are square metres per cubic second.</p>

<h2>9.6 Boussinesq eddy-viscosity hypothesis</h2>

<p>The Reynolds stresses are related to the mean strain-rate tensor:</p>

\[
-\overline{u_i'u_j'}
=
2\nu_tS_{ij}
-\frac23k\delta_{ij}
\]

\[
S_{ij}
=
\frac12
\left(
\frac{\partial\overline{u_i}}{\partial x_j}
+
\frac{\partial\overline{u_j}}{\partial x_i}
\right)
\]

<p>The turbulent viscosity is a modelled quantity, not a molecular fluid property.</p>

\[
\nu_{\mathrm{eff}}=\nu+\nu_t
\]

<div class="warning">
<p>The linear eddy-viscosity assumption may perform poorly for strongly anisotropic turbulence, streamline curvature, rotation and complex separated flows.</p>
</div>

<h2>9.7 Standard k-epsilon model</h2>

<p>The model solves transport equations for turbulent kinetic energy and its dissipation rate.</p>

\[
\frac{Dk}{Dt}
=
P_k-\varepsilon+
\nabla\cdot
\left[
\left(\nu+\frac{\nu_t}{\sigma_k}\right)
\nabla k
\right]
\]

\[
\frac{D\varepsilon}{Dt}
=
C_{\varepsilon1}\frac{\varepsilon}{k}P_k
-
C_{\varepsilon2}\frac{\varepsilon^2}{k}
+
\nabla\cdot
\left[
\left(\nu+\frac{\nu_t}{\sigma_\varepsilon}\right)
\nabla\varepsilon
\right]
\]

<p>For the standard model:</p>

\[
\boxed{\nu_t=C_\mu\frac{k^2}{\varepsilon}}
\]

<table>
<tr><th>Constant</th><th>Typical standard value</th></tr>
<tr><td>C_mu</td><td>0.09</td></tr>
<tr><td>C_epsilon1</td><td>1.44</td></tr>
<tr><td>C_epsilon2</td><td>1.92</td></tr>
<tr><td>sigma_k</td><td>1.0</td></tr>
<tr><td>sigma_epsilon</td><td>1.3</td></tr>
</table>

<p>These equations represent the basic constant-density model without additional buoyancy or compressibility corrections.</p>

<h2>9.8 Standard k-omega model</h2>

<p>The specific dissipation rate has dimensions of inverse time.</p>

\[
[\omega]=\mathrm{s^{-1}}
\]

<p>A basic k-omega eddy-viscosity relationship is:</p>

\[
\boxed{\nu_t=\frac{k}{\omega}}
\]

<p>The approximate relationship with dissipation is:</p>

\[
\varepsilon=\beta^*k\omega
\]

<p>The model is useful for near-wall flow but can be sensitive to free-stream omega values.</p>

<h2>9.9 SST k-omega model</h2>

<p>The shear-stress transport model combines k-omega behaviour near walls with transformed k-epsilon behaviour away from walls.</p>

<p>Blending functions control the transition between formulations.</p>

<p>A common SST turbulent-viscosity formulation is:</p>

\[
\boxed{
\nu_t=
\frac{a_1k}
{\max(a_1\omega,SF_2)}
}
\]

<p>The limiter restricts excessive turbulent shear stress and can improve predictions of adverse pressure gradients and separation.</p>

<p>Exact coefficients and implementation details depend on the SST formulation.</p>

<h2>9.10 Model selection</h2>

<table>
<tr><th>Flow</th><th>Possible starting model</th><th>Important limitation</th></tr>
<tr><td>Fully developed pipe flow</td><td>k-epsilon or SST</td><td>Wall treatment</td></tr>
<tr><td>External aerodynamic flow</td><td>SST</td><td>Transition and separation</td></tr>
<tr><td>Bridge deck vortex shedding</td><td>URANS SST</td><td>Three-dimensional wake physics</td></tr>
<tr><td>Complex anisotropic flow</td><td>Reynolds stress model</td><td>Higher cost and closure uncertainty</td></tr>
<tr><td>Detailed transient wake</td><td>LES or hybrid RANS-LES</td><td>Mesh and sampling requirements</td></tr>
</table>

<p>No turbulence model is universally superior. Selection must be supported by validation for the relevant quantities of interest.</p>

<h2>9.11 Near-wall modelling</h2>

<p>Define friction velocity:</p>

\[
u_\tau=\sqrt{\frac{\tau_w}{\rho}}
\]

<p>The dimensionless wall distance is:</p>

\[
\boxed{y^+=\frac{u_\tau y}{\nu}}
\]

<p>The dimensionless velocity is:</p>

\[
u^+=\frac{u}{u_\tau}
\]

<p>In the viscous sublayer:</p>

\[
u^+=y^+
\]

<p>In an idealised logarithmic region:</p>

\[
u^+=\frac1\kappa\ln(y^+)+B
\]

<p>Typical values for smooth-wall equilibrium flow are kappa approximately 0.41 and B approximately 5.</p>

<table>
<tr><th>Wall region</th><th>Approximate y+</th></tr>
<tr><td>Viscous sublayer</td><td>Below 5</td></tr>
<tr><td>Buffer layer</td><td>5–30</td></tr>
<tr><td>Logarithmic region</td><td>Above 30, subject to flow conditions</td></tr>
</table>

<p>Wall-resolved RANS commonly targets first-cell-centre y+ near one. Traditional high-Reynolds-number wall functions generally require the first cell centre in the logarithmic region.</p>

<h2>9.12 Worked example: Turbulence inlet conditions</h2>

<div class="worked-example">

<p>Consider airflow approaching a bridge deck:</p>

\[
U=25\ \mathrm{m/s}
\]

\[
I=0.05,\qquad \ell=0.07\ \mathrm{m}
\]

<p>Assuming approximately isotropic inlet turbulence:</p>

\[
k=\frac32(UI)^2
\]

\[
k=\frac32(25\times0.05)^2
\]

\[
\boxed{k=2.34375\ \mathrm{m^2/s^2}}
\]

<p>Estimate the dissipation rate:</p>

\[
\varepsilon=C_\mu^{3/4}
\frac{k^{3/2}}{\ell}
\]

\[
\boxed{\varepsilon\approx8.42\ \mathrm{m^2/s^3}}
\]

<p>Estimate the specific dissipation rate:</p>

\[
\omega=
\frac{\sqrt{k}}{C_\mu^{1/4}\ell}
\]

\[
\boxed{\omega\approx39.93\ \mathrm{s^{-1}}}
\]

<p>These are illustrative inlet estimates. Actual turbulence intensity and length scale should reflect the experimental or atmospheric conditions being simulated.</p>

</div>

<h2>9.13 Interactive turbulence inlet calculator</h2>

<div class="engineering-application">

<label>Velocity (m/s)
<input id="tm-u" type="number" value="25" min="0">
</label>

<label>Turbulence intensity (%)
<input id="tm-i" type="number" value="5" min="0">
</label>

<label>Length scale (m)
<input id="tm-l" type="number" value="0.07"
min="0.0001" step="0.01">
</label>

<button onclick="
var u=Number(document.getElementById('tm-u').value);
var i=Number(document.getElementById('tm-i').value)/100;
var l=Number(document.getElementById('tm-l').value);
var out=document.getElementById('tm-result');
if(!Number.isFinite(u+i+l)||u&lt;=0||i&lt;=0||l&lt;=0){
out.textContent='Enter positive finite inputs.';
return;
}
var k=1.5*Math.pow(u*i,2);
var e=Math.pow(0.09,0.75)*Math.pow(k,1.5)/l;
var w=Math.sqrt(k)/(Math.pow(0.09,0.25)*l);
out.textContent='k = '+k.toFixed(5)+' m²/s² | epsilon = '+e.toFixed(5)+' m²/s³ | omega = '+w.toFixed(5)+' 1/s';
">Calculate turbulence quantities</button>

<p id="tm-result">Enter conditions and calculate.</p>

</div>

<h2>9.14 Large eddy simulation</h2>

<p>LES applies a spatial filter to the governing equations:</p>

\[
u_i=\widetilde u_i+u_i^{sgs}
\]

<p>The filtered momentum equation contains the subgrid-scale stress:</p>

\[
\tau_{ij}^{sgs}
=
\widetilde{u_iu_j}
-
\widetilde u_i\widetilde u_j
\]

<p>The Smagorinsky model estimates subgrid viscosity using:</p>

\[
\boxed{
\nu_{sgs}=(C_s\Delta)^2|\widetilde S|
}
\]

\[
|\widetilde S|=
\sqrt{2\widetilde S_{ij}\widetilde S_{ij}}
\]

<p>A common filter-width estimate is:</p>

\[
\Delta=V_{\mathrm{cell}}^{1/3}
\]

<p>LES accuracy depends on mesh resolution, numerical dissipation, inlet turbulence and adequate statistical sampling.</p>

<h2>9.15 Python: Turbulence inlet and wall spacing</h2>

<pre><code class="language-python">import math

U = 25.0
I = 0.05
length_scale = 0.07
nu = 1.5e-5
C_mu = 0.09

k = 1.5*(U*I)**2

epsilon = (
    C_mu**0.75
    * k**1.5
    / length_scale
)

omega = (
    math.sqrt(k)
    / (C_mu**0.25*length_scale)
)

nu_t = C_mu*k*k/epsilon

# Illustrative skin-friction estimate
Cf = 0.003

u_tau = U*math.sqrt(Cf/2)

for target_yplus in [1, 30, 100]:
    y = target_yplus*nu/u_tau

    print("Target y+:", target_yplus)
    print("Cell-centre distance:", y, "m")

print("k:", k)
print("epsilon:", epsilon)
print("omega:", omega)
print("Eddy viscosity:", nu_t)
print("Viscosity ratio:", nu_t/nu)
</code></pre>

<p>For a simple orthogonal first layer, the full first-layer thickness is approximately twice the cell-centre distance. Verify the actual y+ distribution after solving.</p>

<h2>9.16 Practice questions</h2>

<h3>Question 1</h3>

<p>Why does RANS require a turbulence model?</p>

<details>
<summary>Reveal solution</summary>
<p>Averaging the nonlinear momentum equations introduces unknown Reynolds stresses. Additional closure relationships are required to determine them.</p>
</details>

<h3>Question 2</h3>

<p>Calculate k for U = 10 m/s and turbulence intensity of 10%.</p>

<details>
<summary>Reveal solution</summary>

\[
k=\frac32(10\times0.1)^2
\]

\[
\boxed{k=1.5\ \mathrm{m^2/s^2}}
\]

</details>

<h3>Question 3</h3>

<p>Calculate turbulent viscosity for k = 2 and epsilon = 4 using the standard k-epsilon model.</p>

<details>
<summary>Reveal solution</summary>

\[
\nu_t=0.09\frac{2^2}{4}
\]

\[
\boxed{\nu_t=0.09\ \mathrm{m^2/s}}
\]

</details>

<h3>Question 4</h3>

<p>Why might a two-dimensional URANS calculation produce different fluctuating lift coefficients from a three-dimensional simulation?</p>

<details>
<summary>Reveal solution</summary>
<p>Two-dimensional simulations cannot represent spanwise turbulent structures, three-dimensional instabilities or spatial decorrelation of fluctuating forces. These omissions can affect wake dynamics and integrated loading.</p>
</details>

<div class="chapter-summary">

\[
k=\frac12\overline{u_i'u_i'}
\]

\[
\nu_t=C_\mu\frac{k^2}{\varepsilon}
\]

\[
\nu_t=\frac{k}{\omega}
\quad\text{(basic k-omega model)}
\]

\[
y^+=\frac{u_\tau y}{\nu}
\]

\[
k=\frac32(UI)^2
\]

\[
\varepsilon=C_\mu^{3/4}\frac{k^{3/2}}{\ell}
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"OpenFOAM",
String.raw`

<h2>Chapter 10 — Practical Computational Fluid Dynamics with OpenFOAM</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the OpenFOAM case structure.</li>
<li>Translate governing equations into numerical operators.</li>
<li>Create a computational mesh.</li>
<li>Configure numerical schemes and linear solvers.</li>
<li>Run steady and transient simulations.</li>
<li>Extract engineering forces and coefficients.</li>
<li>Understand reproducible CFD workflows.</li>
</ul>
</div>

<h2>10.1 What is OpenFOAM?</h2>

<p>OpenFOAM is an open-source computational continuum mechanics framework. It provides finite-volume discretisation, mesh utilities, field operations, linear solvers, turbulence models and post-processing tools.</p>

<p>Unlike a purely graphical CFD package, OpenFOAM exposes much of the numerical configuration through editable dictionaries and source code.</p>

<h2>10.2 CFD workflow</h2>

<svg viewBox="0 0 700 590" width="100%"
role="img" aria-label="OpenFOAM simulation workflow">

<defs>
<marker id="foamArrow" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<g fill="#0891b2" fill-opacity=".08"
stroke="#0891b2" stroke-width="2">

<rect x="160" y="10" width="380" height="55" rx="8"/>
<rect x="160" y="95" width="380" height="55" rx="8"/>
<rect x="160" y="180" width="380" height="55" rx="8"/>
<rect x="160" y="265" width="380" height="55" rx="8"/>
<rect x="160" y="350" width="380" height="55" rx="8"/>
<rect x="160" y="435" width="380" height="55" rx="8"/>
<rect x="160" y="520" width="380" height="55" rx="8"/>

</g>

<g stroke="#64748b" stroke-width="2"
marker-end="url(#foamArrow)">
<path d="M350 65 V93"/>
<path d="M350 150 V178"/>
<path d="M350 235 V263"/>
<path d="M350 320 V348"/>
<path d="M350 405 V433"/>
<path d="M350 490 V518"/>
</g>

<g fill="currentColor" font-size="16"
text-anchor="middle">
<text x="350" y="43">Define physical problem</text>
<text x="350" y="128">Create geometry and mesh</text>
<text x="350" y="213">Set material properties and fields</text>
<text x="350" y="298">Select numerical schemes</text>
<text x="350" y="383">Run CFD solver</text>
<text x="350" y="468">Post-process engineering quantities</text>
<text x="350" y="553">Verify and validate results</text>
</g>

</svg>

<h2>10.3 Standard case directory</h2>

<pre><code>myCase/
|
|-- 0/
|   |-- U
|   |-- p
|   |-- k
|   |-- omega
|   |-- nut
|
|-- constant/
|   |-- polyMesh/
|   |-- physicalProperties
|   |-- momentumTransport
|
|-- system/
|   |-- blockMeshDict
|   |-- controlDict
|   |-- fvSchemes
|   |-- fvSolution
|   |-- decomposeParDict
|
|-- postProcessing/
</code></pre>

<p>The exact property dictionary names depend on the OpenFOAM distribution and release. Some versions use transportProperties and turbulenceProperties instead.</p>

<table>
<tr><th>Directory</th><th>Purpose</th></tr>
<tr><td>0</td><td>Initial and boundary conditions</td></tr>
<tr><td>constant</td><td>Mesh, physical properties and model configuration</td></tr>
<tr><td>system</td><td>Numerical schemes and simulation controls</td></tr>
<tr><td>Time directories</td><td>Computed solution fields</td></tr>
<tr><td>postProcessing</td><td>Extracted forces, probes and other results</td></tr>
</table>

<h2>10.4 OpenFOAM dimensional system</h2>

<p>OpenFOAM checks dimensional consistency using seven base-dimension exponents.</p>

<table>
<tr><th>Position</th><th>Dimension</th></tr>
<tr><td>1</td><td>Mass</td></tr>
<tr><td>2</td><td>Length</td></tr>
<tr><td>3</td><td>Time</td></tr>
<tr><td>4</td><td>Temperature</td></tr>
<tr><td>5</td><td>Amount of substance</td></tr>
<tr><td>6</td><td>Electric current</td></tr>
<tr><td>7</td><td>Luminous intensity</td></tr>
</table>

<table>
<tr><th>Quantity</th><th>Dimensions</th></tr>
<tr><td>Velocity</td><td>[0 1 -1 0 0 0 0]</td></tr>
<tr><td>Dynamic pressure</td><td>[1 -1 -2 0 0 0 0]</td></tr>
<tr><td>Kinematic pressure</td><td>[0 2 -2 0 0 0 0]</td></tr>
<tr><td>Density</td><td>[1 -3 0 0 0 0 0]</td></tr>
<tr><td>Kinematic viscosity</td><td>[0 2 -1 0 0 0 0]</td></tr>
<tr><td>Turbulent kinetic energy</td><td>[0 2 -2 0 0 0 0]</td></tr>
<tr><td>Dissipation rate</td><td>[0 2 -3 0 0 0 0]</td></tr>
<tr><td>Specific dissipation rate</td><td>[0 0 -1 0 0 0 0]</td></tr>
</table>

<div class="warning">
<p>Many incompressible OpenFOAM solvers use kinematic pressure p/rho rather than pressure in pascals. Always inspect the field dimensions before calculating physical forces or pressure coefficients.</p>
</div>

<h2>10.5 Mesh generation using blockMesh</h2>

<p>Consider a rectangular domain of length 2 m, height 1 m and thickness 0.1 m.</p>

<pre><code class="language-cpp">FoamFile
{
    version 2.0;
    format ascii;
    class dictionary;
    object blockMeshDict;
}

convertToMeters 1;

vertices
(
    (0 0 0)
    (2 0 0)
    (2 1 0)
    (0 1 0)
    (0 0 0.1)
    (2 0 0.1)
    (2 1 0.1)
    (0 1 0.1)
);

blocks
(
    hex (0 1 2 3 4 5 6 7)
    (100 50 1)
    simpleGrading (1 1 1)
);

edges
(
);

boundary
(
    inlet
    {
        type patch;
        faces ((0 4 7 3));
    }

    outlet
    {
        type patch;
        faces ((1 2 6 5));
    }

    bottom
    {
        type wall;
        faces ((0 1 5 4));
    }

    top
    {
        type wall;
        faces ((3 7 6 2));
    }

    frontAndBack
    {
        type empty;
        faces
        (
            (0 3 2 1)
            (4 5 6 7)
        );
    }
);

mergePatchPairs
(
);
</code></pre>

<p>The mesh contains:</p>

\[
N=100\times50\times1
\]

\[
\boxed{N=5000\text{ cells}}
\]

<p>The in-plane cell dimensions are:</p>

\[
\Delta x=\frac2{100}=0.02\ \mathrm m
\]

\[
\Delta y=\frac1{50}=0.02\ \mathrm m
\]

<p>Generate and inspect the mesh:</p>

<pre><code class="language-bash">blockMesh
checkMesh
</code></pre>

<h2>10.6 Mesh quality</h2>

<p>Important mesh-quality indicators include:</p>

<ul>
<li>Cell volume and negative-volume detection.</li>
<li>Non-orthogonality.</li>
<li>Face skewness.</li>
<li>Aspect ratio.</li>
<li>Cell determinant and topology.</li>
<li>Near-wall resolution.</li>
</ul>

<p>High aspect ratios can be appropriate in aligned boundary-layer meshes. Mesh quality must be assessed in relation to flow direction and numerical schemes.</p>

<pre><code class="language-bash">checkMesh -allGeometry -allTopology
</code></pre>

<h2>10.7 Finite-volume operators</h2>

<p>Consider incompressible momentum with kinematic pressure:</p>

\[
\frac{\partial\mathbf U}{\partial t}
+
\nabla\cdot(\mathbf U\mathbf U)
-
\nu\nabla^2\mathbf U
=
-\nabla p
\]

<p>A simplified OpenFOAM-style momentum equation can be written as:</p>

<pre><code class="language-cpp">fvVectorMatrix UEqn
(
    fvm::ddt(U)
  + fvm::div(phi, U)
  - fvm::laplacian(nu, U)
);

solve(UEqn == -fvc::grad(p));
</code></pre>

<table>
<tr><th>Operator</th><th>Mathematical meaning</th></tr>
<tr><td>fvm::ddt</td><td>Implicit time derivative</td></tr>
<tr><td>fvm::div</td><td>Implicit divergence term</td></tr>
<tr><td>fvm::laplacian</td><td>Implicit diffusion operator</td></tr>
<tr><td>fvc::grad</td><td>Explicit gradient evaluation</td></tr>
<tr><td>fvc::div</td><td>Explicit divergence evaluation</td></tr>
</table>

<p>This is a conceptual code fragment, not a standalone solver. Pressure correction, boundary conditions and flux consistency are also required.</p>

<h2>10.8 Numerical schemes: fvSchemes</h2>

<pre><code class="language-cpp">ddtSchemes
{
    default backward;
}

gradSchemes
{
    default Gauss linear;
}

divSchemes
{
    default none;

    div(phi,U) Gauss linearUpwind grad(U);

    div(phi,k) Gauss upwind;

    div(phi,omega) Gauss upwind;
}

laplacianSchemes
{
    default Gauss linear corrected;
}

interpolationSchemes
{
    default linear;
}

snGradSchemes
{
    default corrected;
}
</code></pre>

<p>This is an illustrative transient configuration. A complete solver-specific dictionary may require additional divergence and stress terms.</p>

<p>Upwind interpolation generally improves robustness but introduces numerical diffusion. Higher-order schemes may improve accuracy but require appropriate boundedness and mesh quality.</p>

<h2>10.9 Linear solvers: fvSolution</h2>

<pre><code class="language-cpp">solvers
{
    p
    {
        solver GAMG;
        tolerance 1e-7;
        relTol 0.01;
        smoother GaussSeidel;
    }

    pFinal
    {
        $p;
        relTol 0;
    }

    U
    {
        solver smoothSolver;
        smoother symGaussSeidel;
        tolerance 1e-8;
        relTol 0.1;
    }

    UFinal
    {
        $U;
        relTol 0;
    }

    "(k|omega)"
    {
        solver smoothSolver;
        smoother symGaussSeidel;
        tolerance 1e-8;
        relTol 0.1;
    }
}

PIMPLE
{
    momentumPredictor yes;
    nOuterCorrectors 3;
    nCorrectors 2;
    nNonOrthogonalCorrectors 1;
}
</code></pre>

<p>Linear-solver tolerances control algebraic convergence, not the total discretisation error.</p>

<h2>10.10 Solver selection</h2>

<table>
<tr><th>Application</th><th>Traditional solver example</th></tr>
<tr><td>Steady incompressible flow</td><td>simpleFoam</td></tr>
<tr><td>Transient incompressible flow</td><td>pimpleFoam</td></tr>
<tr><td>Incompressible laminar flow</td><td>icoFoam</td></tr>
<tr><td>Two-phase free-surface flow</td><td>interFoam</td></tr>
<tr><td>Compressible transient flow</td><td>rhoPimpleFoam</td></tr>
</table>

<p>Solver names and invocation methods differ between OpenFOAM distributions and releases. Newer releases may use modular solver applications.</p>

<h2>10.11 Engineering force calculations</h2>

<p>The fluid force acting on a solid body is obtained by integrating pressure and viscous traction over its surface.</p>

<p>Let the normal point outward from the solid into the fluid.</p>

\[
\boxed{
\mathbf F
=
\int_S
(-p\mathbf n+\boldsymbol{\tau}\cdot\mathbf n)
\,dS
}
\]

<p>The moment about reference point O is:</p>

\[
\boxed{
\mathbf M_O=
\int_S
(\mathbf r-\mathbf r_O)
\times d\mathbf F
}
\]

<p>Drag and lift coefficients are:</p>

\[
C_D=
\frac{F_D}{\frac12\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
\]

\[
C_L=
\frac{F_L}{\frac12\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
\]

<p>The moment coefficient is:</p>

\[
C_M=
\frac{M}{\frac12\rho U_{\mathrm{ref}}^2
A_{\mathrm{ref}}L_{\mathrm{ref}}}
\]

<h2>10.12 OpenFOAM force coefficients</h2>

<p>Example function object for an external bridge-deck calculation with drag in x and lift in z.</p>

<pre><code class="language-cpp">functions
{
    bridgeCoefficients
    {
        type forceCoeffs;

        libs ("libforces.so");

        patches (bridge);

        rho rhoInf;
        rhoInf 1.23;

        CofR (0 0 0);

        dragDir (1 0 0);
        liftDir (0 0 1);
        pitchAxis (0 1 0);

        magUInf 25;

        lRef 1;
        Aref 1;

        writeControl timeStep;
        writeInterval 1;
    }
}
</code></pre>

<div class="warning">

<p>The reference area and length above are illustrative. Replace them with the agreed engineering reference dimensions.</p>

<p>For a two-dimensional bridge section, the reference area must account for the actual computational span. A one-metre reference span must not be confused with a mesh extrusion thickness of 0.1 m.</p>

<p>The patch name, coordinate directions and density configuration must match the actual case.</p>

</div>

<h2>10.13 Worked example: Drag and lift coefficients</h2>

<div class="worked-example">

\[
\rho=1.23\ \mathrm{kg/m^3}
\]

\[
U=25\ \mathrm{m/s}
\]

\[
A_{\mathrm{ref}}=1\ \mathrm{m^2}
\]

\[
F_D=450\ \mathrm N,\qquad F_L=120\ \mathrm N
\]

<p>Calculate the reference dynamic pressure:</p>

\[
q=\frac12(1.23)(25)^2
\]

\[
q=384.375\ \mathrm{Pa}
\]

<p>Drag coefficient:</p>

\[
C_D=\frac{450}{384.375}
\]

\[
\boxed{C_D=1.171}
\]

<p>Lift coefficient:</p>

\[
C_L=\frac{120}{384.375}
\]

\[
\boxed{C_L=0.312}
\]

</div>

<h2>10.14 Interactive force coefficient calculator</h2>

<div class="engineering-application">

<label>Density (kg/m³)
<input id="foam-rho" type="number" value="1.23" step="0.01">
</label>

<label>Reference velocity (m/s)
<input id="foam-u" type="number" value="25">
</label>

<label>Reference area (m²)
<input id="foam-a" type="number" value="1" step="0.1">
</label>

<label>Drag force (N)
<input id="foam-d" type="number" value="450">
</label>

<label>Lift force (N)
<input id="foam-l" type="number" value="120">
</label>

<button onclick="
var r=Number(document.getElementById('foam-rho').value);
var u=Number(document.getElementById('foam-u').value);
var a=Number(document.getElementById('foam-a').value);
var d=Number(document.getElementById('foam-d').value);
var l=Number(document.getElementById('foam-l').value);
var out=document.getElementById('foam-result');
if(!Number.isFinite(r+u+a+d+l)||r&lt;=0||u&lt;=0||a&lt;=0){
out.textContent='Density, velocity and area must be positive.';
return;
}
var q=0.5*r*u*u;
out.textContent='Dynamic pressure = '+q.toFixed(3)+' Pa | Cd = '+(d/(q*a)).toFixed(5)+' | Cl = '+(l/(q*a)).toFixed(5);
">Calculate coefficients</button>

<p id="foam-result">Cd = 1.171 | Cl = 0.312</p>

</div>

<h2>10.15 Running simulations</h2>

<p>Inspect the installed environment:</p>

<pre><code class="language-bash">foamVersion

echo "$WM_PROJECT_DIR"

which blockMesh

which pimpleFoam
</code></pre>

<p>For a complete compatible transient case:</p>

<pre><code class="language-bash">blockMesh

checkMesh

pimpleFoam 2&gt;&amp;1 | tee log.pimpleFoam
</code></pre>

<p>Open the results using ParaView:</p>

<pre><code class="language-bash">paraFoam
</code></pre>

<h2>10.16 Parallel processing</h2>

<p>OpenFOAM supports domain decomposition for distributed-memory calculations.</p>

<p>Example decomposeParDict:</p>

<pre><code class="language-cpp">numberOfSubdomains 4;

method scotch;
</code></pre>

<pre><code class="language-bash">decomposePar

mpirun -np 4 pimpleFoam -parallel

reconstructPar
</code></pre>

<p>Parallel performance depends on cell count, decomposition quality, processor communication and memory bandwidth.</p>

<h2>10.17 Post-processing unsteady forces</h2>

<p>For a statistically stationary sampling interval:</p>

\[
\overline{C_D}
=
\frac1{t_2-t_1}
\int_{t_1}^{t_2}C_D(t)\,dt
\]

<p>The fluctuating lift RMS is:</p>

\[
C_{L,\mathrm{rms}}
=
\sqrt{
\frac1{t_2-t_1}
\int_{t_1}^{t_2}
(C_L-\overline{C_L})^2dt
}
\]

<p>The Strouhal number is:</p>

\[
St=\frac{f_sD}{U}
\]

<p>The dominant shedding frequency can be estimated from the lift-coefficient spectrum.</p>

<h2>10.18 Python: Force coefficient analysis</h2>

<p>Prepare a CSV file with columns time, Cd and Cl. Remove startup transients before statistical analysis.</p>

<pre><code class="language-python">import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from scipy.signal import welch

data = pd.read_csv("force_coefficients.csv")

start_time = 2.0

data = data.loc[
    data["time"] &gt;= start_time
].sort_values("time")

t = data["time"].to_numpy()
cd = data["Cd"].to_numpy()
cl = data["Cl"].to_numpy()

if len(t) &lt; 8:
    raise ValueError("Insufficient samples")

if np.any(np.diff(t) &lt;= 0):
    raise ValueError("Time must increase")

duration = t[-1]-t[0]

mean_cd = np.trapezoid(cd,t)/duration
mean_cl = np.trapezoid(cl,t)/duration

rms_cl = np.sqrt(
    np.trapezoid(
        (cl-mean_cl)**2,t
    )/duration
)

# Welch analysis requires uniform sampling.
dt = np.median(np.diff(t))

tu = np.linspace(
    t[0],t[-1],
    int(duration/dt)+1
)

clu = np.interp(tu,t,cl)

fs = 1/(tu[1]-tu[0])

frequency, psd = welch(
    clu-np.mean(clu),
    fs=fs,
    nperseg=min(1024,len(clu))
)

peak = np.argmax(psd[1:])+1

f_s = frequency[peak]

U = 25.0
D = 1.0

St = f_s*D/U

print("Mean Cd:",mean_cd)
print("Mean Cl:",mean_cl)
print("Lift RMS:",rms_cl)
print("Peak frequency:",f_s)
print("Strouhal number:",St)

plt.plot(t,cd,label="Cd")
plt.plot(t,cl,label="Cl")
plt.xlabel("Time (s)")
plt.ylabel("Force coefficient")
plt.legend()
plt.grid(alpha=0.3)
plt.show()

plt.semilogy(frequency[1:],psd[1:])
plt.xlabel("Frequency (Hz)")
plt.ylabel("Power spectral density")
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>Interpolation does not recover frequencies lost through insufficient sampling. Check sampling uniformity, frequency resolution and statistical convergence before interpreting the spectrum.</p>

<h2>10.19 Reproducible CFD workflow</h2>

<ul>
<li>Record solver distribution and version.</li>
<li>Preserve geometry and mesh-generation scripts.</li>
<li>Version-control initial conditions and dictionaries.</li>
<li>Document physical properties and reference quantities.</li>
<li>Retain solver logs and convergence histories.</li>
<li>Automate post-processing using Python.</li>
<li>Record grid and time-step sensitivity studies.</li>
<li>Document modelling limitations.</li>
</ul>

<h2>10.20 Practice questions</h2>

<h3>Question 1</h3>

<p>What is the difference between fvm and fvc operators?</p>

<details>
<summary>Reveal solution</summary>
<p>fvm operators construct implicit matrix contributions. fvc operators explicitly evaluate field quantities from available values.</p>
</details>

<h3>Question 2</h3>

<p>Why must the reference area remain consistent between CFD cases?</p>

<details>
<summary>Reveal solution</summary>
<p>Force coefficients depend directly on reference area. Changing the normalisation can create apparent coefficient differences even when physical forces remain unchanged.</p>
</details>

<h3>Question 3</h3>

<p>Why is a low pressure residual insufficient to demonstrate accurate drag prediction?</p>

<details>
<summary>Reveal solution</summary>
<p>Residual convergence only indicates approximate satisfaction of the discrete equations. Drag may still contain spatial, temporal, turbulence-modelling and boundary-condition errors.</p>
</details>

<div class="chapter-summary">
<p>A reliable OpenFOAM calculation requires consistent physical assumptions, appropriate mesh resolution, correct boundary conditions, suitable numerical schemes, converged solutions and independent verification and validation.</p>
</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Grid convergence",
String.raw`

<h2>Chapter 11 — Grid Convergence and Discretisation Uncertainty</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand spatial discretisation error.</li>
<li>Calculate mesh refinement ratios.</li>
<li>Determine observed order of convergence.</li>
<li>Apply Richardson extrapolation.</li>
<li>Calculate the Grid Convergence Index.</li>
<li>Design a defensible mesh sensitivity study.</li>
</ul>
</div>

<h2>11.1 Why mesh refinement matters</h2>

<p>CFD replaces a continuous physical domain with a finite collection of computational cells.</p>

<p>Consequently, numerical predictions depend on the discretisation scale.</p>

\[
\phi_h=\phi_{\mathrm{exact}}+E_h
\]

<p>For a sufficiently smooth solution in the asymptotic convergence range:</p>

\[
E_h=Ch^p+O(h^{p+1})
\]

<p>Here h is a representative mesh spacing, p is the leading convergence order and C is an approximately constant coefficient.</p>

<h2>11.2 Mesh refinement</h2>

<svg viewBox="0 0 720 250" width="100%"
role="img" aria-label="Coarse medium and fine meshes">

<g stroke="#64748b" fill="#0891b2" fill-opacity=".05">

<rect x="20" y="30" width="200" height="160"/>
<path d="M70 30 V190 M120 30 V190 M170 30 V190
M20 70 H220 M20 110 H220 M20 150 H220"/>

<rect x="260" y="30" width="200" height="160"/>
<path d="M285 30 V190 M310 30 V190 M335 30 V190
M360 30 V190 M385 30 V190 M410 30 V190 M435 30 V190
M260 50 H460 M260 70 H460 M260 90 H460
M260 110 H460 M260 130 H460 M260 150 H460 M260 170 H460"/>

<rect x="500" y="30" width="200" height="160"/>
<path d="M512.5 30 V190 M525 30 V190 M537.5 30 V190
M550 30 V190 M562.5 30 V190 M575 30 V190
M587.5 30 V190 M600 30 V190 M612.5 30 V190
M625 30 V190 M637.5 30 V190 M650 30 V190
M662.5 30 V190 M675 30 V190 M687.5 30 V190
M500 40 H700 M500 50 H700 M500 60 H700
M500 70 H700 M500 80 H700 M500 90 H700
M500 100 H700 M500 110 H700 M500 120 H700
M500 130 H700 M500 140 H700 M500 150 H700
M500 160 H700 M500 170 H700 M500 180 H700"/>

</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="120" y="220">Coarse</text>
<text x="360" y="220">Medium</text>
<text x="600" y="220">Fine</text>
</g>

</svg>

<p>Use the indexing convention:</p>

\[
h_1&lt;h_2&lt;h_3
\]

<p>Mesh 1 is the finest, mesh 2 is medium and mesh 3 is the coarsest.</p>

<h2>11.3 Representative mesh spacing</h2>

<p>For a uniform two-dimensional mesh:</p>

\[
h=\sqrt{\frac{A}{N}}
\]

<p>For a three-dimensional mesh:</p>

\[
h=\left(\frac{V}{N}\right)^{1/3}
\]

<p>For systematically refined meshes:</p>

\[
r_{21}=\frac{h_2}{h_1}
\]

\[
r_{32}=\frac{h_3}{h_2}
\]

<p>For constant domain volume and uniform three-dimensional refinement:</p>

\[
r_{21}=
\left(\frac{N_1}{N_2}\right)^{1/3}
\]

<p>These global estimates may not adequately describe strongly anisotropic or locally refined meshes.</p>

<h2>11.4 Formal versus observed convergence order</h2>

<p>A numerical scheme may be formally second-order accurate:</p>

\[
E_h\sim Ch^2
\]

<p>However, the observed convergence order can differ because of boundary conditions, mesh distortion, limiters, nonsmooth solutions, incomplete iterative convergence and temporal error.</p>

<h2>11.5 Derivation of observed order</h2>

<div class="derivation">

<p>Assume three systematically refined grids with a constant refinement ratio r.</p>

\[
h_2=rh_1
\]

\[
h_3=r^2h_1
\]

<p>Assume the leading-order error model:</p>

\[
\phi_1=\phi_0+Ch_1^p
\]

\[
\phi_2=\phi_0+Cr^ph_1^p
\]

\[
\phi_3=\phi_0+Cr^{2p}h_1^p
\]

<p>Subtract the fine result from the medium result:</p>

\[
\phi_2-\phi_1
=
Ch_1^p(r^p-1)
\]

<p>Subtract the medium result from the coarse result:</p>

\[
\phi_3-\phi_2
=
Ch_1^pr^p(r^p-1)
\]

<p>Divide the differences:</p>

\[
\frac{\phi_3-\phi_2}
{\phi_2-\phi_1}=r^p
\]

<p>Take natural logarithms:</p>

\[
\ln\left|
\frac{\phi_3-\phi_2}
{\phi_2-\phi_1}
\right|
=p\ln r
\]

\[
\boxed{
p=
\frac{
\ln\left|
\frac{\phi_3-\phi_2}
{\phi_2-\phi_1}
\right|
}{\ln r}
}
\]

</div>

<p>This simplified expression assumes equal refinement ratios and meaningful asymptotic convergence. Oscillatory convergence requires additional treatment.</p>

<h2>11.6 Richardson extrapolation</h2>

<div class="derivation">

<p>Using the fine and medium solutions:</p>

\[
\phi_1=\phi_0+Ch_1^p
\]

\[
\phi_2=\phi_0+Cr^ph_1^p
\]

<p>Multiply the first equation by r to the power p:</p>

\[
r^p\phi_1=r^p\phi_0+Cr^ph_1^p
\]

<p>Subtract the second equation:</p>

\[
r^p\phi_1-\phi_2=(r^p-1)\phi_0
\]

<p>Rearrange:</p>

\[
\boxed{
\phi_{\mathrm{ext}}
=
\frac{r^p\phi_1-\phi_2}{r^p-1}
}
\]

<p>An equivalent expression is:</p>

\[
\boxed{
\phi_{\mathrm{ext}}
=
\phi_1+
\frac{\phi_1-\phi_2}{r^p-1}
}
\]

</div>

<p>The extrapolated value estimates the zero-grid-spacing solution of the mathematical model. It is not necessarily the true physical result.</p>

<h2>11.7 Grid Convergence Index</h2>

<p>The approximate relative difference between fine and medium grids is:</p>

\[
e_a^{21}
=
\left|
\frac{\phi_1-\phi_2}{\phi_1}
\right|
\]

<p>The fine-grid GCI is:</p>

\[
\boxed{
GCI_{21}
=
F_s\frac{e_a^{21}}{r_{21}^p-1}
\times100\%
}
\]

<p>A commonly used safety factor for a suitable three-grid study is:</p>

\[
F_s=1.25
\]

<p>GCI estimates discretisation uncertainty under the assumptions of the method. It is not a statistical confidence interval.</p>

<h2>11.8 Worked example: Bridge deck drag</h2>

<div class="worked-example">

<p>Consider three hypothetical systematically refined two-dimensional meshes.</p>

<table>
<tr><th>Mesh</th><th>Cells</th><th>Mean Cd</th></tr>
<tr><td>Coarse</td><td>25000</td><td>1.30</td></tr>
<tr><td>Medium</td><td>100000</td><td>1.18</td></tr>
<tr><td>Fine</td><td>400000</td><td>1.15</td></tr>
</table>

<h3>Step 1: Refinement ratio</h3>

\[
r=\sqrt{\frac{400000}{100000}}=2
\]

<h3>Step 2: Solution differences</h3>

\[
\varepsilon_{32}=1.30-1.18=0.12
\]

\[
\varepsilon_{21}=1.18-1.15=0.03
\]

<h3>Step 3: Observed order</h3>

\[
p=\frac{\ln(0.12/0.03)}{\ln2}
\]

\[
\boxed{p=2}
\]

<h3>Step 4: Richardson extrapolation</h3>

\[
C_{D,\mathrm{ext}}
=
1.15+\frac{1.15-1.18}{2^2-1}
\]

\[
\boxed{C_{D,\mathrm{ext}}=1.14}
\]

<h3>Step 5: Approximate relative error</h3>

\[
e_a=\frac{|1.15-1.18|}{1.15}
\]

\[
e_a=0.026087
\]

<h3>Step 6: Fine-grid GCI</h3>

\[
GCI_{21}
=
1.25\frac{0.026087}{4-1}\times100
\]

\[
\boxed{GCI_{21}=1.087\%}
\]

<p>The corresponding absolute discretisation uncertainty estimate is:</p>

\[
U_{\mathrm{grid}}
=
1.15\frac{1.087}{100}
\]

\[
\boxed{U_{\mathrm{grid}}\approx0.0125}
\]

<p>The result can therefore be reported as a fine-grid drag coefficient of 1.15 with an estimated spatial discretisation uncertainty of 0.0125, subject to the convergence assumptions.</p>

</div>

<h2>11.9 Interactive grid convergence calculator</h2>

<div class="engineering-application">

<label>Fine-grid result
<input id="gci-f" type="number" value="1.15" step="0.01">
</label>

<label>Medium-grid result
<input id="gci-m" type="number" value="1.18" step="0.01">
</label>

<label>Coarse-grid result
<input id="gci-c" type="number" value="1.30" step="0.01">
</label>

<label>Constant refinement ratio
<input id="gci-r" type="number" value="2" min="1.01" step="0.1">
</label>

<button onclick="
var f=Number(document.getElementById('gci-f').value);
var m=Number(document.getElementById('gci-m').value);
var c=Number(document.getElementById('gci-c').value);
var r=Number(document.getElementById('gci-r').value);
var out=document.getElementById('gci-result');
var a=m-f;
var b=c-m;
if(!Number.isFinite(f+m+c+r)||r&lt;=1||f===0||a===0||b===0){
out.textContent='Invalid or degenerate convergence inputs.';
return;
}
if(a*b&lt;=0){
out.textContent='Oscillatory convergence: simplified monotonic GCI method is inappropriate.';
return;
}
var p=Math.log(Math.abs(b/a))/Math.log(r);
if(p&lt;=0){
out.textContent='Positive asymptotic convergence order not demonstrated.';
return;
}
var den=Math.pow(r,p)-1;
var ext=f+(f-m)/den;
var gci=125*Math.abs((f-m)/f)/den;
out.textContent='Observed order = '+p.toFixed(4)+' | Extrapolated value = '+ext.toFixed(5)+' | Fine-grid GCI = '+gci.toFixed(4)+'%';
">Calculate convergence</button>

<p id="gci-result">Observed order = 2 | Extrapolated Cd = 1.14 | GCI = 1.087%</p>

</div>

<h2>11.10 Asymptotic convergence check</h2>

<p>For a constant refinement ratio, the relationship:</p>

\[
\frac{GCI_{32}}{r^pGCI_{21}}\approx1
\]

<p>is commonly used as an indicator of asymptotic convergence.</p>

<p>Because relative GCI values use different reference solutions, this ratio is approximate. The results should also be inspected for monotonicity and consistency with the numerical method.</p>

<h2>11.11 Convergence behaviour</h2>

<p>Define the convergence ratio:</p>

\[
R=
\frac{\phi_2-\phi_1}
{\phi_3-\phi_2}
\]

<table>
<tr><th>Range</th><th>Interpretation</th></tr>
<tr><td>0 &lt; R &lt; 1</td><td>Monotonic convergence</td></tr>
<tr><td>-1 &lt; R &lt; 0</td><td>Oscillatory convergence</td></tr>
<tr><td>R &gt; 1</td><td>Monotonic divergence indicator</td></tr>
<tr><td>R &lt; -1</td><td>Oscillatory divergence indicator</td></tr>
</table>

<p>Three results alone do not prove that the asymptotic regime has been reached.</p>

<h2>11.12 Python: Richardson extrapolation and GCI</h2>

<pre><code class="language-python">import math

def grid_convergence(
    fine,
    medium,
    coarse,
    refinement_ratio,
    safety_factor=1.25
):
    values = [
        fine, medium, coarse,
        refinement_ratio, safety_factor
    ]

    if not all(math.isfinite(x) for x in values):
        raise ValueError("Inputs must be finite")

    r = refinement_ratio

    if r &lt;= 1 or safety_factor &lt;= 0:
        raise ValueError("Invalid refinement parameters")

    e21 = medium-fine
    e32 = coarse-medium

    if fine == 0 or medium == 0:
        raise ValueError("Relative GCI undefined")

    if e21 == 0 or e32 == 0:
        raise ValueError("Degenerate differences")

    if e21*e32 &lt;= 0:
        raise ValueError("Non-monotonic convergence")

    p = math.log(abs(e32/e21))/math.log(r)

    if p &lt;= 0:
        raise ValueError("Positive order not demonstrated")

    denominator = r**p-1

    extrapolated = fine+(fine-medium)/denominator

    gci21 = (
        safety_factor
        * abs(e21/fine)
        / denominator
    )

    gci32 = (
        safety_factor
        * abs(e32/medium)
        / denominator
    )

    return {
        "observed_order": p,
        "extrapolated": extrapolated,
        "fine_gci_percent": 100*gci21,
        "medium_gci_percent": 100*gci32,
        "absolute_grid_uncertainty": abs(fine)*gci21,
        "asymptotic_ratio": gci32/(r**p*gci21)
    }

result = grid_convergence(
    fine=1.15,
    medium=1.18,
    coarse=1.30,
    refinement_ratio=2.0
)

for key,value in result.items():
    print(key,round(value,6))

assert math.isclose(
    result["observed_order"],2.0,
    rel_tol=1e-9
)

assert math.isclose(
    result["extrapolated"],1.14,
    rel_tol=1e-9
)
</code></pre>

<h2>11.13 Visualising grid convergence</h2>

<svg viewBox="0 0 700 340" width="100%"
role="img" aria-label="Drag coefficient versus squared mesh spacing">

<g stroke="#94a3b8" stroke-opacity=".3">
<path d="M70 60 H650 M70 120 H650
M70 180 H650 M70 240 H650"/>
</g>

<path d="M70 25 V270 H650"
stroke="#64748b" stroke-width="2" fill="none"/>

<path d="M70 250 L650 50"
stroke="#0891b2" stroke-width="2.5" fill="none"/>

<g fill="#2563eb">
<circle cx="106.25" cy="237.5" r="6"/>
<circle cx="215" cy="200" r="6"/>
<circle cx="650" cy="50" r="6"/>
</g>

<circle cx="70" cy="250" r="6" fill="#059669"/>

<g fill="currentColor" font-size="14">
<text x="118" y="230">Fine: 1.15</text>
<text x="225" y="190">Medium: 1.18</text>
<text x="530" y="35">Coarse: 1.30</text>
<text x="82" y="265">Extrapolated: 1.14</text>
<text x="350" y="315" text-anchor="middle">Squared mesh spacing</text>
<text x="20" y="20">Cd</text>
<text x="65" y="290">0</text>
</g>

</svg>

<p>For second-order convergence, plotting the quantity against squared mesh spacing should approximately produce a straight line in the asymptotic range.</p>

<h2>11.14 Time-step convergence</h2>

<p>The same leading-order error concept can be applied to temporal refinement:</p>

\[
\phi_{\Delta t}
=
\phi_0+C_t\Delta t^q
\]

<p>Here q is the observed temporal convergence order.</p>

<p>Use three time steps on the same sufficiently resolved spatial mesh. Keep physical simulation duration and statistical sampling conditions consistent.</p>

<p>Spatial and temporal errors can interact, so a grid study should not be interpreted independently of time-step sensitivity.</p>

<h2>11.15 Engineering mesh study procedure</h2>

<ol>
<li>Define the quantities of interest.</li>
<li>Generate at least three systematically refined meshes.</li>
<li>Keep geometry, boundary conditions and turbulence modelling consistent.</li>
<li>Check near-wall resolution and mesh quality.</li>
<li>Reduce iterative and temporal errors sufficiently.</li>
<li>Run each simulation for adequate physical duration.</li>
<li>Calculate mean and fluctuating engineering quantities.</li>
<li>Evaluate convergence behaviour and discretisation uncertainty.</li>
<li>Document computational cost and modelling limitations.</li>
</ol>

<h2>11.16 Practice questions</h2>

<h3>Question 1</h3>

<p>A three-dimensional coarse mesh has 125000 cells. A refined mesh has 1000000 cells. Calculate the representative refinement ratio.</p>

<details>
<summary>Reveal solution</summary>

\[
r=\left(\frac{1000000}{125000}\right)^{1/3}
\]

\[
\boxed{r=2}
\]

</details>

<h3>Question 2</h3>

<p>Fine, medium and coarse solutions are 2.01, 2.04 and 2.16. The refinement ratio is 2. Determine the observed order.</p>

<details>
<summary>Reveal solution</summary>

\[
p=\frac{\ln(0.12/0.03)}{\ln2}
\]

\[
\boxed{p=2}
\]

</details>

<h3>Question 3</h3>

<p>Using the previous results, determine the Richardson extrapolated solution.</p>

<details>
<summary>Reveal solution</summary>

\[
\phi_{\mathrm{ext}}
=
2.01+\frac{2.01-2.04}{4-1}
\]

\[
\boxed{\phi_{\mathrm{ext}}=2.00}
\]

</details>

<h3>Question 4</h3>

<p>Does a grid-converged CFD result necessarily agree with experimental measurements?</p>

<details>
<summary>Reveal solution</summary>
<p>No. Grid convergence addresses numerical discretisation error. Physical modelling errors, uncertain inputs and experimental uncertainty may still produce disagreement.</p>
</details>

<div class="chapter-summary">

\[
r=\frac{h_{\mathrm{coarse}}}{h_{\mathrm{fine}}}
\]

\[
p=
\frac{\ln|\varepsilon_{32}/\varepsilon_{21}|}{\ln r}
\]

\[
\phi_{\mathrm{ext}}
=
\phi_1+\frac{\phi_1-\phi_2}{r^p-1}
\]

\[
GCI_{21}
=
F_s\frac{|(\phi_1-\phi_2)/\phi_1|}{r^p-1}
\times100\%
\]

</div>

`);

registerLesson(
"Computational Fluid Dynamics · CIVE70074",
"Verification and validation",
String.raw`

<h2>Chapter 12 — Verification, Validation and Uncertainty Quantification</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish verification from validation.</li>
<li>Identify major sources of CFD uncertainty.</li>
<li>Calculate numerical error norms.</li>
<li>Understand the method of manufactured solutions.</li>
<li>Compare CFD predictions against experimental data.</li>
<li>Quantify validation uncertainty.</li>
<li>Prepare credible engineering CFD reports.</li>
</ul>
</div>

<h2>12.1 Verification versus validation</h2>

<div class="definition">

<h3>Verification</h3>

<p>Determining whether the mathematical model has been implemented and solved correctly.</p>

<h3>Validation</h3>

<p>Determining how adequately the mathematical model represents the real physical system for its intended application.</p>

</div>

<table>
<tr><th>Verification</th><th>Validation</th></tr>
<tr><td>Mathematical correctness</td><td>Physical adequacy</td></tr>
<tr><td>Analytical solutions</td><td>Experimental measurements</td></tr>
<tr><td>Manufactured solutions</td><td>Physical benchmark experiments</td></tr>
<tr><td>Grid and time-step convergence</td><td>Agreement within relevant uncertainty</td></tr>
</table>

<h2>12.2 Sources of error</h2>

<svg viewBox="0 0 720 350" width="100%"
role="img" aria-label="Sources of CFD prediction uncertainty">

<g fill="#0891b2" fill-opacity=".08"
stroke="#0891b2" stroke-width="2">

<rect x="235" y="15" width="250" height="55" rx="8"/>

<rect x="10" y="125" width="220" height="70" rx="8"/>
<rect x="250" y="125" width="220" height="70" rx="8"/>
<rect x="490" y="125" width="220" height="70" rx="8"/>

</g>

<g stroke="#64748b" stroke-width="2" fill="none">
<path d="M360 70 V95 H120 V125"/>
<path d="M360 95 V125"/>
<path d="M360 95 H600 V125"/>
</g>

<g fill="currentColor" font-size="15" text-anchor="middle">
<text x="360" y="48">Prediction uncertainty</text>
<text x="120" y="155">Numerical error</text>
<text x="360" y="155">Model-form error</text>
<text x="600" y="155">Input uncertainty</text>

<text x="120" y="230">Spatial discretisation</text>
<text x="120" y="255">Temporal discretisation</text>
<text x="120" y="280">Iterative convergence</text>
<text x="120" y="305">Sampling error</text>

<text x="360" y="230">Turbulence closure</text>
<text x="360" y="255">Physical assumptions</text>
<text x="360" y="280">Simplified geometry</text>

<text x="600" y="230">Boundary conditions</text>
<text x="600" y="255">Material properties</text>
<text x="600" y="280">Experimental conditions</text>
</g>

</svg>

<p>These categories interact. Reducing one source of error does not automatically eliminate the others.</p>

<h2>12.3 Code verification</h2>

<p>Code verification investigates whether the implemented numerical algorithm correctly represents the intended mathematical equations.</p>

<p>Typical methods include:</p>

<ul>
<li>Unit tests.</li>
<li>Analytical benchmark solutions.</li>
<li>Manufactured solutions.</li>
<li>Observed-order-of-accuracy studies.</li>
<li>Regression tests.</li>
<li>Conservation tests.</li>
</ul>

<h2>12.4 Solution verification</h2>

<p>Solution verification estimates numerical error in a particular simulation.</p>

<p>Important components include:</p>

<ul>
<li>Spatial discretisation uncertainty.</li>
<li>Temporal discretisation uncertainty.</li>
<li>Iterative solution error.</li>
<li>Statistical sampling uncertainty for unsteady flows.</li>
</ul>

<h2>12.5 Error norms</h2>

<p>For numerical and exact values at N locations:</p>

\[
e_i=\phi_i^{num}-\phi_i^{exact}
\]

<h3>Mean absolute error</h3>

\[
\boxed{
MAE=\frac1N\sum_{i=1}^{N}|e_i|
}
\]

<h3>Root mean square error</h3>

\[
\boxed{
RMSE=
\sqrt{\frac1N\sum_{i=1}^{N}e_i^2}
}
\]

<h3>Maximum absolute error</h3>

\[
\boxed{
L_\infty=\max_i|e_i|
}
\]

<h3>Relative L2 error</h3>

\[
\boxed{
E_{L_2}
=
\sqrt{
\frac{\sum_i
(\phi_i^{num}-\phi_i^{exact})^2}
{\sum_i(\phi_i^{exact})^2}
}
}
\]

<p>For nonuniform finite-volume meshes, volume-weighted norms may be more appropriate.</p>

\[
E_{L_2,V}
=
\sqrt{
\frac{\sum_iV_ie_i^2}
{\sum_iV_i(\phi_i^{exact})^2}
}
\]

<h2>12.6 Analytical benchmark: Plane Poiseuille flow</h2>

<div class="derivation">

<p>Consider steady, incompressible, fully developed laminar flow between stationary parallel plates at y = 0 and y = H.</p>

<p>The x-momentum equation reduces to:</p>

\[
0=-\frac{dp}{dx}
+\mu\frac{d^2u}{dy^2}
\]

<p>Define a positive pressure-gradient magnitude:</p>

\[
G=-\frac{dp}{dx}
\]

\[
\frac{d^2u}{dy^2}=-\frac G\mu
\]

<p>Integrate:</p>

\[
\frac{du}{dy}=-\frac G\mu y+C_1
\]

\[
u=-\frac{G}{2\mu}y^2+C_1y+C_2
\]

<p>Apply no-slip at the lower wall:</p>

\[
u(0)=0\Rightarrow C_2=0
\]

<p>Apply no-slip at the upper wall:</p>

\[
u(H)=0
\]

\[
C_1=\frac{GH}{2\mu}
\]

<p>The analytical solution is:</p>

\[
\boxed{
u(y)=\frac G{2\mu}y(H-y)
}
\]

<p>The maximum velocity occurs at the centre:</p>

\[
u_{\max}=\frac{GH^2}{8\mu}
\]

<p>The mean velocity is:</p>

\[
\overline u=
\frac1H\int_0^Hu(y)\,dy
\]

\[
\boxed{
\overline u=\frac{GH^2}{12\mu}
}
\]

</div>

<p>This solution can be used to verify velocity profiles, pressure-gradient treatment and wall shear stress.</p>

<h2>12.7 Method of manufactured solutions</h2>

<p>Instead of searching for an analytical solution to an existing physical problem, the method of manufactured solutions constructs a known smooth solution and derives the source term needed to make it satisfy the governing equation.</p>

<p>Consider:</p>

\[
-D\frac{d^2\phi}{dx^2}=S(x)
\]

<p>Choose:</p>

\[
\phi_{\mathrm{exact}}(x)
=
\sin\left(\frac{\pi x}{L}\right)
\]

<p>Differentiate:</p>

\[
\frac{d\phi}{dx}
=
\frac{\pi}{L}
\cos\left(\frac{\pi x}{L}\right)
\]

\[
\frac{d^2\phi}{dx^2}
=
-\frac{\pi^2}{L^2}
\sin\left(\frac{\pi x}{L}\right)
\]

<p>The required source term is:</p>

\[
\boxed{
S(x)=
D\frac{\pi^2}{L^2}
\sin\left(\frac{\pi x}{L}\right)
}
\]

<p>Boundary conditions are taken directly from the manufactured solution:</p>

\[
\phi(0)=\phi(L)=0
\]

<p>Solving the modified equation numerically allows the error to be calculated exactly at every mesh point.</p>

<h2>12.8 Python: Manufactured solution verification</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

from scipy.sparse import diags
from scipy.sparse.linalg import spsolve

L = 1.0
D = 0.1

def solve_diffusion(N):

    x = np.linspace(0,L,N)

    dx = x[1]-x[0]

    exact = np.sin(np.pi*x/L)

    source = (
        D*(np.pi/L)**2
        * np.sin(np.pi*x[1:-1]/L)
    )

    M = N-2

    A = diags(
        [
            -D/dx**2*np.ones(M-1),
            2*D/dx**2*np.ones(M),
            -D/dx**2*np.ones(M-1)
        ],
        [-1,0,1],
        format="csr"
    )

    numerical = np.zeros(N)

    numerical[1:-1] = spsolve(A,source)

    error = np.sqrt(
        np.mean((numerical-exact)**2)
    )

    return dx,error

sizes = [21,41,81,161,321]

h = []
errors = []

for N in sizes:
    dx,error = solve_diffusion(N)

    h.append(dx)
    errors.append(error)

    print(N,dx,error)

h = np.array(h)
errors = np.array(errors)

orders = np.log(
    errors[:-1]/errors[1:]
)/np.log(
    h[:-1]/h[1:]
)

print("Observed orders:",orders)

plt.loglog(
    h,errors,"o-",
    label="Numerical error"
)

plt.loglog(
    h,
    errors[0]*(h/h[0])**2,
    "--",
    label="Second-order reference"
)

plt.xlabel("Grid spacing")
plt.ylabel("RMSE")
plt.legend()
plt.grid(True,which="both",alpha=0.3)
plt.show()
</code></pre>

<p>The observed order should approach two for the standard central-difference discretisation as the mesh is refined, before round-off or other errors dominate.</p>

<h2>12.9 Conservation verification</h2>

<p>For steady incompressible flow without mass sources:</p>

\[
\sum_f\dot m_f=0
\]

<p>Define a global mass imbalance:</p>

\[
\boxed{
E_m=
\frac{|\dot m_{\mathrm{in}}-\dot m_{\mathrm{out}}|}
{|\dot m_{\mathrm{in}}|}
\times100\%
}
\]

<p>This expression assumes a nonzero total inlet mass flow rate and consistent treatment of all boundaries.</p>

<div class="worked-example">

\[
\dot m_{\mathrm{in}}=10.00\ \mathrm{kg/s}
\]

\[
\dot m_{\mathrm{out}}=9.98\ \mathrm{kg/s}
\]

\[
E_m=
\frac{|10-9.98|}{10}\times100
\]

\[
\boxed{E_m=0.2\%}
\]

</div>

<p>Global conservation can hide local errors, so local continuity residuals should also be investigated.</p>

<h2>12.10 Experimental validation</h2>

<p>Validation compares CFD predictions against measurements obtained under sufficiently similar physical conditions.</p>

<p>Relevant conditions may include:</p>

<ul>
<li>Reynolds number.</li>
<li>Geometry and blockage ratio.</li>
<li>Surface roughness.</li>
<li>Inlet turbulence intensity.</li>
<li>Fluid properties.</li>
<li>Measurement location.</li>
<li>Sampling duration.</li>
<li>Force reference area and length.</li>
</ul>

<p>Agreement obtained by adjusting model parameters to the same dataset is calibration. Independent data are preferable for assessing predictive capability.</p>

<h2>12.11 Validation comparison error</h2>

<p>Let S denote the simulation prediction and D the experimental measurement.</p>

\[
\boxed{E=S-D}
\]

<p>A relative comparison error is:</p>

\[
E_{\mathrm{rel}}
=
\frac{S-D}{D}\times100\%
\]

<p>This relative measure is unsuitable when the experimental reference value is zero or very close to zero.</p>

<h2>12.12 Validation uncertainty</h2>

<p>For independent uncertainty components expressed on a consistent basis, a combined validation uncertainty can be estimated using:</p>

\[
\boxed{
U_{\mathrm{val}}
=
\sqrt{
U_{\mathrm{num}}^2+
U_{\mathrm{exp}}^2+
U_{\mathrm{input}}^2
}
}
\]

<p>Where:</p>

<table>
<tr><th>Symbol</th><th>Meaning</th></tr>
<tr><td>U_num</td><td>Numerical uncertainty</td></tr>
<tr><td>U_exp</td><td>Experimental uncertainty</td></tr>
<tr><td>U_input</td><td>Uncertainty propagated from model inputs</td></tr>
</table>

<p>Correlated uncertainties require covariance terms. Different uncertainty definitions or coverage factors must be reconciled before combination.</p>

<p>A comparison for which the discrepancy magnitude is below the combined uncertainty is consistent with the uncertainty estimate. This does not prove the model is universally valid.</p>

<h2>12.13 Worked example: Validation of drag coefficient</h2>

<div class="worked-example">

<p>Consider hypothetical simulation and experimental results:</p>

\[
C_{D,\mathrm{CFD}}=1.15
\]

\[
C_{D,\mathrm{exp}}=1.12
\]

\[
U_{\mathrm{num}}=0.0125
\]

\[
U_{\mathrm{exp}}=0.025
\]

\[
U_{\mathrm{input}}=0.010
\]

<p>Assume these uncertainty estimates are independent and expressed on a compatible basis.</p>

<h3>Step 1: Comparison error</h3>

\[
E=1.15-1.12
\]

\[
E=0.03
\]

<h3>Step 2: Relative difference</h3>

\[
E_{\mathrm{rel}}
=
\frac{0.03}{1.12}\times100
\]

\[
\boxed{E_{\mathrm{rel}}=2.68\%}
\]

<h3>Step 3: Combined uncertainty</h3>

\[
U_{\mathrm{val}}
=
\sqrt{0.0125^2+0.025^2+0.010^2}
\]

\[
\boxed{U_{\mathrm{val}}\approx0.0297}
\]

<h3>Step 4: Interpretation</h3>

\[
|E|=0.0300
\]

\[
U_{\mathrm{val}}=0.0297
\]

<p>The discrepancy slightly exceeds the combined uncertainty estimate. Further investigation is appropriate, but the difference is marginal and should not be overinterpreted given the precision of the input estimates.</p>

</div>

<h2>12.14 Interactive validation calculator</h2>

<div class="engineering-application">

<label>CFD prediction
<input id="vv-s" type="number" value="1.15" step="0.01">
</label>

<label>Experimental result
<input id="vv-d" type="number" value="1.12" step="0.01">
</label>

<label>Numerical uncertainty
<input id="vv-n" type="number" value="0.0125" step="0.001">
</label>

<label>Experimental uncertainty
<input id="vv-e" type="number" value="0.025" step="0.001">
</label>

<label>Input uncertainty
<input id="vv-i" type="number" value="0.010" step="0.001">
</label>

<button onclick="
var s=Number(document.getElementById('vv-s').value);
var d=Number(document.getElementById('vv-d').value);
var n=Number(document.getElementById('vv-n').value);
var e=Number(document.getElementById('vv-e').value);
var i=Number(document.getElementById('vv-i').value);
var out=document.getElementById('vv-result');
if(!Number.isFinite(s+d+n+e+i)||n&lt;0||e&lt;0||i&lt;0){
out.textContent='Enter finite values and non-negative uncertainties.';
return;
}
var error=s-d;
var uncertainty=Math.sqrt(n*n+e*e+i*i);
out.textContent='Comparison error = '+error.toFixed(5)+' | Combined uncertainty = '+uncertainty.toFixed(5)+' | '+(Math.abs(error)&lt;=uncertainty?'Discrepancy within estimated uncertainty':'Discrepancy exceeds estimated uncertainty');
">Evaluate validation comparison</button>

<p id="vv-result">Enter compatible uncertainty estimates and calculate.</p>

</div>

<h2>12.15 Statistical convergence</h2>

<p>For an unsteady CFD simulation, a finite sampling duration introduces uncertainty in calculated mean quantities.</p>

<p>The sample mean is:</p>

\[
\overline x=\frac1N\sum_{i=1}^Nx_i
\]

<p>For independent samples, the standard error is:</p>

\[
SE=\frac{s}{\sqrt N}
\]

<p>However, successive CFD time samples are usually correlated.</p>

<p>An approximate effective sample count for a stationary correlated process is:</p>

\[
N_{\mathrm{eff}}
\approx
\frac{N}
{1+2\sum_{k=1}^{K}\rho_k}
\]

<p>Here rho represents the lagged autocorrelation and K is a suitably selected truncation lag.</p>

\[
SE\approx\frac{s}{\sqrt{N_{\mathrm{eff}}}}
\]

<p>Block averaging and autocorrelation analysis can help assess whether the sampling duration is sufficient.</p>

<h2>12.16 Python: Validation error metrics</h2>

<pre><code class="language-python">import numpy as np

experimental = np.array([
    1.10,1.12,1.14,1.13,1.15
])

simulation = np.array([
    1.13,1.15,1.16,1.14,1.17
])

error = simulation-experimental

bias = np.mean(error)

mae = np.mean(np.abs(error))

rmse = np.sqrt(np.mean(error**2))

maximum_error = np.max(np.abs(error))

relative_l2 = (
    np.linalg.norm(error)
    / np.linalg.norm(experimental)
)

print("Bias:",bias)
print("MAE:",mae)
print("RMSE:",rmse)
print("Maximum error:",maximum_error)
print("Relative L2 error:",relative_l2)

u_num = 0.0125
u_exp = 0.025
u_input = 0.010

u_validation = np.sqrt(
    u_num**2+u_exp**2+u_input**2
)

print("Combined uncertainty:",u_validation)
</code></pre>

<h2>12.17 CFD benchmark hierarchy</h2>

<table>
<tr><th>Level</th><th>Benchmark</th><th>Purpose</th></tr>
<tr><td>1</td><td>Manufactured diffusion solution</td><td>Numerical order verification</td></tr>
<tr><td>2</td><td>Plane Poiseuille flow</td><td>Momentum and wall treatment</td></tr>
<tr><td>3</td><td>Lid-driven cavity</td><td>Pressure-velocity coupling</td></tr>
<tr><td>4</td><td>Flow around a circular cylinder</td><td>Separation and vortex shedding</td></tr>
<tr><td>5</td><td>Bridge deck or offshore structure</td><td>Application-specific validation</td></tr>
</table>

<p>Use published benchmark conditions rather than comparing results from unrelated Reynolds numbers or geometries.</p>

<h2>12.18 Recommended engineering report structure</h2>

<ol>
<li>Engineering objective and quantities of interest.</li>
<li>Physical assumptions and governing equations.</li>
<li>Geometry and computational domain.</li>
<li>Mesh generation and quality assessment.</li>
<li>Boundary and initial conditions.</li>
<li>Turbulence model and wall treatment.</li>
<li>Numerical schemes and solver controls.</li>
<li>Iterative convergence and conservation.</li>
<li>Grid and time-step convergence.</li>
<li>Experimental or analytical comparison.</li>
<li>Uncertainty assessment.</li>
<li>Engineering interpretation and limitations.</li>
</ol>

<h2>12.19 Further reading</h2>

<ul>
<li>ASME V&amp;V 20: Standard for Verification and Validation in Computational Fluid Dynamics and Heat Transfer.</li>
<li>Celik et al. (2008): Procedure for Estimation and Reporting of Uncertainty Due to Discretization in CFD Applications.</li>
<li>Roache: Verification and Validation in Computational Science and Engineering.</li>
<li>Versteeg and Malalasekera: An Introduction to Computational Fluid Dynamics.</li>
<li>Ferziger, Peric and Street: Computational Methods for Fluid Dynamics.</li>
</ul>

<h2>12.20 Practice questions</h2>

<h3>Question 1</h3>

<p>Explain the difference between code verification and solution verification.</p>

<details>
<summary>Reveal solution</summary>
<p>Code verification evaluates the correctness of the implemented numerical algorithms. Solution verification estimates numerical error in a particular computed solution.</p>
</details>

<h3>Question 2</h3>

<p>A CFD result is 50 N and an experimental measurement is 48 N. Calculate the relative comparison error.</p>

<details>
<summary>Reveal solution</summary>

\[
E_{\mathrm{rel}}
=
\frac{50-48}{48}\times100
\]

\[
\boxed{E_{\mathrm{rel}}=4.17\%}
\]

</details>

<h3>Question 3</h3>

<p>Independent numerical and experimental uncertainty estimates are 3 N and 4 N. Calculate their combined uncertainty.</p>

<details>
<summary>Reveal solution</summary>

\[
U=\sqrt{3^2+4^2}
\]

\[
\boxed{U=5\ \mathrm N}
\]

</details>

<h3>Question 4</h3>

<p>Why should an unsteady CFD simulation be run beyond its initial startup transient?</p>

<details>
<summary>Reveal solution</summary>
<p>Initial conditions may introduce artificial transient behaviour. Statistical quantities should generally be calculated over a representative stationary interval after startup effects have sufficiently decayed.</p>
</details>

<h3>Question 5</h3>

<p>Can a CFD model be verified but not validated?</p>

<details>
<summary>Reveal solution</summary>
<p>Yes. The numerical implementation may correctly solve the mathematical equations while those equations or their modelling assumptions remain inadequate for the physical application.</p>
</details>

<div class="chapter-summary">

\[
E=S-D
\]

\[
RMSE=
\sqrt{\frac1N\sum_i e_i^2}
\]

\[
U_{\mathrm{val}}
=
\sqrt{
U_{\mathrm{num}}^2+
U_{\mathrm{exp}}^2+
U_{\mathrm{input}}^2
}
\]

<p>Numerical convergence, physical validation and transparent uncertainty reporting are complementary requirements for credible engineering CFD.</p>

</div>

`);
