
registerLesson(
"Wave Mechanics · CIVE70076",
"Wave description",
String.raw`

<h2>Chapter 1 — Introduction to Water Waves</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of a progressive water wave.</li>
<li>Define amplitude, wavelength, period and frequency.</li>
<li>Understand the still water level coordinate system.</li>
<li>Describe wave propagation mathematically.</li>
<li>Derive phase velocity from constant phase.</li>
<li>Distinguish wave propagation from fluid particle motion.</li>
<li>Understand relative water depth and wave steepness.</li>
</ul>
</div>

<h2>1.1 What is a water wave?</h2>

<p>A surface gravity wave is a disturbance of the water surface for which gravity provides the principal restoring force.</p>

<p>When water is displaced vertically, gravity acts to restore the surface towards equilibrium. Fluid inertia allows the motion to continue beyond equilibrium, producing oscillation.</p>

<p>The disturbance can propagate horizontally even though individual fluid particles mainly oscillate around their mean positions.</p>

<div class="definition">
<p>A progressive wave transports energy through the fluid. Its propagation speed is generally different from the instantaneous velocity of the water particles.</p>
</div>

<h2>1.2 Physical wave geometry</h2>

<svg viewBox="0 0 760 380" width="100%"
role="img" aria-label="Water wave geometry">

<defs>
<marker id="wmArrow1" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#64748b"/>
</marker>
</defs>

<path d="M30 140
C80 140 100 70 180 70
S280 210 330 210
S430 70 480 70
S580 210 630 210
S700 140 730 140
L730 330 L30 330 Z"
fill="#0891b2" fill-opacity=".15"/>

<path d="M30 140
C80 140 100 70 180 70
S280 210 330 210
S430 70 480 70
S580 210 630 210
S700 140 730 140"
fill="none" stroke="#0891b2" stroke-width="3"/>

<path d="M20 140 H740"
stroke="#64748b" stroke-dasharray="7 5"/>

<path d="M20 330 H740"
stroke="#a16207" stroke-width="4"/>

<g stroke="#64748b" stroke-width="1.8"
marker-end="url(#wmArrow1)">
<path d="M180 140 V73"/>
<path d="M330 140 V207"/>
<path d="M180 35 H477"/>
<path d="M710 145 V327"/>
<path d="M70 140 V25"/>
<path d="M70 140 H150"/>
<path d="M530 35 H690"/>
</g>

<g fill="currentColor" font-size="15">
<text x="190" y="110">a</text>
<text x="340" y="185">a</text>
<text x="315" y="25">Wavelength λ</text>
<text x="535" y="25">Propagation c</text>
<text x="75" y="25">z</text>
<text x="155" y="135">x</text>
<text x="690" y="240">d</text>
<text x="30" y="355">Seabed: z = −d</text>
<text x="390" y="130">Still water level</text>
<text x="145" y="60">Crest</text>
<text x="300" y="235">Trough</text>
</g>

</svg>

<table>
<tr><th>Symbol</th><th>Physical meaning</th><th>Unit</th></tr>
<tr><td>a</td><td>Wave amplitude</td><td>m</td></tr>
<tr><td>H</td><td>Crest-to-trough wave height</td><td>m</td></tr>
<tr><td>λ</td><td>Wavelength</td><td>m</td></tr>
<tr><td>T</td><td>Wave period</td><td>s</td></tr>
<tr><td>f</td><td>Ordinary frequency</td><td>Hz</td></tr>
<tr><td>ω</td><td>Angular frequency</td><td>rad/s</td></tr>
<tr><td>k</td><td>Wave number</td><td>rad/m</td></tr>
<tr><td>d</td><td>Still water depth</td><td>m</td></tr>
<tr><td>η</td><td>Instantaneous surface elevation</td><td>m</td></tr>
<tr><td>c</td><td>Phase velocity</td><td>m/s</td></tr>
</table>

<p>For a symmetric sinusoidal wave:</p>

\[
\boxed{H=2a}
\]

<h2>1.3 Coordinate system</h2>

<p>The coordinate system used throughout this module is:</p>

<ul>
<li>x: horizontal coordinate, positive in the propagation direction.</li>
<li>z: vertical coordinate, positive upwards.</li>
<li>z = 0: still water level.</li>
<li>z = −d: horizontal seabed.</li>
<li>z = η(x,t): instantaneous free surface.</li>
</ul>

<p>The instantaneous local water depth is:</p>

\[
h(x,t)=d+\eta(x,t)
\]

<p>Do not confuse the constant still water depth d with the instantaneous total depth h.</p>

<h2>1.4 Frequency and angular frequency</h2>

<p>The period is the time required for one complete oscillation.</p>

\[
f=\frac1T
\]

<p>One complete oscillation corresponds to a phase change of two pi radians.</p>

\[
\boxed{\omega=2\pi f=\frac{2\pi}{T}}
\]

<p>For example, a wave with a period of 10 seconds has:</p>

\[
f=0.1\ \mathrm{Hz}
\]

\[
\omega=\frac{2\pi}{10}
=0.6283\ \mathrm{rad/s}
\]

<h2>1.5 Wavelength and wave number</h2>

<p>The wavelength is the horizontal distance between successive points of identical phase.</p>

<p>Because one wavelength corresponds to a phase change of two pi:</p>

\[
k\lambda=2\pi
\]

\[
\boxed{k=\frac{2\pi}{\lambda}}
\]

<p>Large wave numbers correspond to short waves. Small wave numbers correspond to long waves.</p>

<h2>1.6 Mathematical description of a progressive wave</h2>

<p>Define the wave phase:</p>

\[
\boxed{\psi=\omega t-kx}
\]

<p>The course phase convention gives:</p>

\[
\boxed{\eta(x,t)=a\sin\psi}
\]

<p>At the origin and initial time:</p>

\[
\eta(0,0)=0
\]

<p>At a fixed position x = 0:</p>

\[
\eta(0,t)=a\sin(\omega t)
\]

<p>This describes the surface oscillating vertically as the wave passes a stationary observer.</p>

<p>At a fixed time t = 0:</p>

\[
\eta(x,0)=-a\sin(kx)
\]

<p>This describes the spatial wave profile at that instant.</p>

<h2>1.7 Phase and important positions</h2>

<table>
<tr><th>Phase</th><th>Surface elevation</th><th>Condition</th></tr>
<tr><td>0</td><td>0</td><td>Rising zero crossing at fixed x</td></tr>
<tr><td>π/2</td><td>+a</td><td>Crest</td></tr>
<tr><td>π</td><td>0</td><td>Falling zero crossing at fixed x</td></tr>
<tr><td>3π/2</td><td>−a</td><td>Trough</td></tr>
<tr><td>2π</td><td>0</td><td>Beginning of next cycle</td></tr>
</table>

<h2>1.8 Derivation of phase velocity</h2>

<div class="derivation">

<p>Consider following a wave crest as it travels.</p>

<p>At the crest:</p>

\[
\psi=\frac{\pi}{2}+2n\pi
\]

<p>Its phase does not change during propagation.</p>

\[
d\psi=0
\]

<p>Differentiate the phase expression:</p>

\[
d\psi=\omega\,dt-k\,dx
\]

<p>Set the phase change to zero:</p>

\[
\omega\,dt-k\,dx=0
\]

<p>Rearrange:</p>

\[
k\,dx=\omega\,dt
\]

\[
\frac{dx}{dt}=\frac{\omega}{k}
\]

<p>Therefore:</p>

\[
\boxed{c=\frac{\omega}{k}}
\]

<p>Substitute the definitions of angular frequency and wave number:</p>

\[
c=
\frac{2\pi/T}{2\pi/\lambda}
\]

\[
\boxed{c=\frac{\lambda}{T}}
\]

</div>

<div class="exam-tip">
<p>When asked to derive phase speed, begin with constant phase. Do not simply quote wavelength divided by period.</p>
</div>

<h2>1.9 Direction of propagation</h2>

<p>For a wave described by:</p>

\[
\eta=a\sin(\omega t-kx)
\]

<p>Constant phase gives:</p>

\[
\frac{dx}{dt}=+\frac{\omega}{k}
\]

<p>The wave propagates in the positive x direction.</p>

<p>For the alternative expression:</p>

\[
\eta=a\sin(\omega t+kx)
\]

<p>Constant phase gives:</p>

\[
\frac{dx}{dt}=-\frac{\omega}{k}
\]

<p>The wave propagates in the negative x direction.</p>

<h2>1.10 Changing the coordinate origin</h2>

<p>The general sinusoidal expression includes an initial phase:</p>

\[
\eta=a\sin(\omega t-kx+\psi_0)
\]

<p>If the origin is placed directly beneath the initial crest:</p>

\[
\psi_0=\frac{\pi}{2}
\]

<p>Using the trigonometric identity:</p>

\[
\sin\left(\theta+\frac{\pi}{2}\right)=\cos\theta
\]

<p>We obtain:</p>

\[
\boxed{\eta=a\cos(\omega t-kx)}
\]

<p>If the origin is instead placed at the opposite zero crossing:</p>

\[
\psi_0=\pi
\]

\[
\boxed{\eta=a\sin(kx-\omega t)}
\]

<p>These expressions describe equivalent sinusoidal waves with different choices of origin.</p>

<h2>1.11 Wave steepness</h2>

<p>The dimensionless amplitude-based wave steepness is:</p>

\[
\boxed{ak=\frac{2\pi a}{\lambda}}
\]

<p>Since H = 2a:</p>

\[
ak=\frac{\pi H}{\lambda}
\]

<p>Different references may define steepness as H divided by wavelength. Always check the convention.</p>

<p>Linear wave theory assumes that the wave steepness is sufficiently small:</p>

\[
ak\ll1
\]

<p>In shallow water, the additional requirement that amplitude is small relative to water depth becomes important.</p>

\[
\frac ad\ll1
\]

<h2>1.12 Relative water depth</h2>

<p>Relative depth determines how strongly the seabed influences the wave motion.</p>

\[
kd=\frac{2\pi d}{\lambda}
\]

<table>
<tr><th>Regime</th><th>Conventional depth ratio</th><th>Approximate kd</th></tr>
<tr><td>Deep water</td><td>d/λ ≥ 1/2</td><td>kd ≥ π</td></tr>
<tr><td>Intermediate water</td><td>1/20 &lt; d/λ &lt; 1/2</td><td>π/10 &lt; kd &lt; π</td></tr>
<tr><td>Shallow water</td><td>d/λ ≤ 1/20</td><td>kd ≤ π/10</td></tr>
</table>

<p>These are conventional approximation thresholds, not abrupt physical transitions.</p>

<h2>1.13 Interactive progressive wave</h2>

<div class="engineering-application">

<p>Change the phase to observe a rightward-propagating sinusoidal wave.</p>

<svg viewBox="0 0 700 280" width="100%">

<path d="M20 120 H680"
stroke="#64748b" stroke-dasharray="5 5"/>

<path d="M20 250 H680"
stroke="#a16207" stroke-width="3"/>

<path id="wm-water-fill"
d="M20 120 L680 120 L680 250 L20 250 Z"
fill="#0891b2" fill-opacity=".15"/>

<path id="wm-profile"
d="M20 120 L680 120"
fill="none" stroke="#0891b2" stroke-width="3"/>

<g fill="currentColor" font-size="14">
<text x="25" y="110">SWL</text>
<text x="25" y="270">Seabed</text>
</g>

</svg>

<label>Phase in degrees
<input id="wm-phase" type="range"
min="0" max="360" value="0"
oninput="
var phase=Number(this.value)*Math.PI/180;
var path='';
for(var i=0;i&lt;=660;i+=3){
var x=20+i;
var y=120-45*Math.sin(phase-4*Math.PI*i/660);
path+=(i===0?'M':' L')+x+' '+y;
}
document.getElementById('wm-profile').setAttribute('d',path);
document.getElementById('wm-water-fill').setAttribute('d',path+' L680 250 L20 250 Z');
document.getElementById('wm-phase-label').textContent=this.value+' degrees';
">
</label>

<p id="wm-phase-label">0 degrees</p>

<button onclick="
var s=document.getElementById('wm-phase');
s.value=0;
s.dispatchEvent(new Event('input'));
">Draw / reset wave</button>

</div>

<h2>1.14 Wave motion versus particle motion</h2>

<p>A wave crest propagates continuously in the wave direction.</p>

<p>In contrast, water particles beneath a small-amplitude wave follow approximately closed orbital paths at first order.</p>

<svg viewBox="0 0 700 350" width="100%"
role="img" aria-label="Particle orbits beneath a wave">

<rect x="20" y="55" width="660" height="260"
fill="#0891b2" fill-opacity=".07"/>

<path d="M20 55 H680"
stroke="#0891b2" stroke-width="2"/>

<path d="M20 315 H680"
stroke="#a16207" stroke-width="4"/>

<g stroke="#0891b2" stroke-width="2" fill="none">

<circle cx="130" cy="105" r="35"/>
<circle cx="130" cy="190" r="20"/>
<circle cx="130" cy="265" r="8"/>

<ellipse cx="350" cy="105" rx="43" ry="30"/>
<ellipse cx="350" cy="190" rx="35" ry="17"/>
<ellipse cx="350" cy="265" rx="28" ry="5"/>

<ellipse cx="570" cy="105" rx="48" ry="13"/>
<ellipse cx="570" cy="190" rx="47" ry="8"/>
<ellipse cx="570" cy="265" rx="46" ry="3"/>

</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="130" y="25">Deep water</text>
<text x="350" y="25">Intermediate</text>
<text x="570" y="25">Shallow water</text>
</g>

</svg>

<p>In deep water, particle orbits are approximately circular and decrease exponentially with depth.</p>

<p>In finite depth, the orbits become elliptical. At the impermeable horizontal seabed, vertical motion vanishes.</p>

<p>In shallow water, horizontal oscillatory motion becomes comparatively uniform over depth.</p>

<div class="warning">
<p>Closed particle orbits are a first-order approximation. Higher-order wave theory predicts effects such as Stokes drift.</p>
</div>

<h2>1.15 Worked example</h2>

<div class="worked-example">

<p>A regular wave has:</p>

\[
T=8\ \mathrm{s}
\]

\[
\lambda=100\ \mathrm{m}
\]

\[
H=2\ \mathrm{m}
\]

<p>Calculate the basic wave parameters.</p>

<h3>Amplitude</h3>

\[
a=\frac H2=1\ \mathrm m
\]

<h3>Frequency</h3>

\[
f=\frac18=0.125\ \mathrm{Hz}
\]

<h3>Angular frequency</h3>

\[
\omega=\frac{2\pi}{8}
=0.7854\ \mathrm{rad/s}
\]

<h3>Wave number</h3>

\[
k=\frac{2\pi}{100}
=0.06283\ \mathrm{m^{-1}}
\]

<h3>Phase velocity</h3>

\[
c=\frac{100}{8}
\]

\[
\boxed{c=12.5\ \mathrm{m/s}}
\]

<h3>Wave steepness</h3>

\[
ak=1(0.06283)
\]

\[
\boxed{ak=0.06283}
\]

<p>These parameters are approximately consistent with an eight-second deep-water gravity wave.</p>

</div>

<h2>1.16 Python: Animated progressive wave</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

from matplotlib.animation import FuncAnimation

a = 1.0
T = 8.0
wavelength = 100.0

omega = 2*np.pi/T
k = 2*np.pi/wavelength

x = np.linspace(0,300,800)

fig,ax = plt.subplots()

line, = ax.plot(
    x,
    a*np.sin(-k*x)
)

ax.axhline(0,linestyle="--")

ax.set_xlim(0,300)
ax.set_ylim(-1.5*a,1.5*a)

ax.set_xlabel("Horizontal distance (m)")
ax.set_ylabel("Surface elevation (m)")

def update(frame):

    t = frame*T/100

    eta = a*np.sin(omega*t-k*x)

    line.set_ydata(eta)

    ax.set_title(
        "Time = %.2f s" % t
    )

    return line,

animation = FuncAnimation(
    fig,
    update,
    frames=200,
    interval=40,
    blit=False
)

plt.show()
</code></pre>

<h2>1.17 Practice questions</h2>

<h3>Question 1</h3>

<p>A wave has a period of 12 seconds and wavelength of 180 m. Calculate angular frequency, wave number and phase velocity.</p>

<details>
<summary>Reveal solution</summary>

\[
\omega=\frac{2\pi}{12}
=0.5236\ \mathrm{rad/s}
\]

\[
k=\frac{2\pi}{180}
=0.03491\ \mathrm{m^{-1}}
\]

\[
\boxed{c=15\ \mathrm{m/s}}
\]

</details>

<h3>Question 2</h3>

<p>Determine the direction of propagation of a wave described by a sine function with phase 2t + 0.1x.</p>

<details>
<summary>Reveal solution</summary>

\[
2dt+0.1dx=0
\]

\[
\boxed{\frac{dx}{dt}=-20\ \mathrm{m/s}}
\]

<p>The wave travels in the negative x direction.</p>

</details>

<h3>Question 3</h3>

<p>Explain why the crest speed is not the horizontal water particle velocity.</p>

<details>
<summary>Reveal solution</summary>
<p>The crest is a propagating feature of the wave field. Water particles undergo oscillatory motion, transferring energy through the fluid without travelling continuously at the crest speed.</p>
</details>

<h3>Question 4</h3>

<p>A wave has wavelength 100 m in a water depth of 4 m. Classify the relative depth.</p>

<details>
<summary>Reveal solution</summary>

\[
\frac d\lambda=\frac4{100}=0.04
\]

<p>Since this is below 0.05, the conventional shallow-water approximation is appropriate for consideration.</p>

</details>

<div class="chapter-summary">

\[
H=2a
\]

\[
\omega=\frac{2\pi}{T}
\]

\[
k=\frac{2\pi}{\lambda}
\]

\[
\eta=a\sin(\omega t-kx)
\]

\[
c=\frac{\omega}{k}=\frac{\lambda}{T}
\]

\[
ak=\frac{\pi H}{\lambda}
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Potential flow",
String.raw`

<h2>Chapter 2 — Potential Flow and Governing Equations</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the assumptions of classical potential-flow theory.</li>
<li>Derive the two-dimensional continuity equation.</li>
<li>Understand fluid rotation and irrotationality.</li>
<li>Introduce the velocity potential.</li>
<li>Derive Laplace's equation.</li>
<li>Derive the unsteady Bernoulli equation.</li>
<li>Apply separation of variables to wave motion.</li>
</ul>
</div>

<h2>2.1 Physical assumptions</h2>

<p>Classical linear gravity-wave theory considers an idealised fluid and wave field.</p>

<table>
<tr><th>Assumption</th><th>Physical implication</th></tr>
<tr><td>Incompressible fluid</td><td>Fluid density remains constant following motion.</td></tr>
<tr><td>Homogeneous fluid</td><td>Density is spatially uniform.</td></tr>
<tr><td>Inviscid fluid</td><td>Viscous stresses are neglected in the governing momentum equations.</td></tr>
<tr><td>Irrotational motion</td><td>Fluid vorticity is zero.</td></tr>
<tr><td>Two-dimensional waves</td><td>Motion varies in x and z, but not across the wave crest.</td></tr>
<tr><td>Horizontal impermeable seabed</td><td>Vertical velocity vanishes at the bed.</td></tr>
<tr><td>No background current</td><td>The undisturbed fluid is stationary.</td></tr>
<tr><td>Small-amplitude motion</td><td>Higher-order nonlinear terms can be neglected when deriving linear theory.</td></tr>
</table>

<p>Surface tension is also neglected for gravity-dominated waves, and atmospheric pressure is taken as constant.</p>

<div class="warning">
<p>Inviscid flow is not automatically irrotational. Irrotationality is an additional condition on the motion. Similarly, potential flow itself does not require small wave amplitude; linearisation is a separate approximation.</p>
</div>

<h2>2.2 Velocity components</h2>

<p>For two-dimensional motion:</p>

\[
\mathbf{u}=u(x,z,t)\mathbf{i}
+w(x,z,t)\mathbf{k}
\]

<p>Where:</p>

<ul>
<li>u is horizontal fluid velocity.</li>
<li>w is vertical fluid velocity.</li>
</ul>

<p>Both components may vary with position and time.</p>

<h2>2.3 Derivation of mass continuity</h2>

<svg viewBox="0 0 700 350" width="100%"
role="img" aria-label="Mass flux through a differential fluid element">

<defs>
<marker id="massArrow" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<rect x="250" y="100" width="200" height="150"
fill="#0891b2" fill-opacity=".12"
stroke="#0891b2" stroke-width="2"/>

<g stroke="#0891b2" stroke-width="3"
marker-end="url(#massArrow)">
<path d="M90 175 H245"/>
<path d="M455 175 H620"/>
<path d="M350 325 V255"/>
<path d="M350 95 V20"/>
</g>

<g fill="currentColor" font-size="16">
<text x="90" y="160">ρu dz</text>
<text x="460" y="160">ρ(u + du) dz</text>
<text x="365" y="305">ρw dx</text>
<text x="365" y="45">ρ(w + dw) dx</text>
<text x="320" y="185">dx dz</text>
<text x="320" y="270">dx</text>
<text x="225" y="180">dz</text>
</g>

</svg>

<div class="derivation">

<p>Consider a differential rectangular fluid element of width dx, height dz and unit thickness perpendicular to the page.</p>

<h3>Horizontal mass flux</h3>

<p>Mass entering through the left face per unit time:</p>

\[
\dot m_{\mathrm{left}}=\rho u\,dz
\]

<p>Use a first-order Taylor expansion to describe the velocity at the right face:</p>

\[
u(x+dx,z)
\approx
u(x,z)+\frac{\partial u}{\partial x}dx
\]

<p>Therefore, mass leaving through the right face is:</p>

\[
\dot m_{\mathrm{right}}
=
\rho
\left(
u+\frac{\partial u}{\partial x}dx
\right)dz
\]

<p>Subtract the entering flux from the leaving flux:</p>

\[
\dot m_{\mathrm{net},x}
=
\rho\frac{\partial u}{\partial x}dx\,dz
\]

<h3>Vertical mass flux</h3>

<p>Similarly:</p>

\[
\dot m_{\mathrm{bottom}}=\rho w\,dx
\]

\[
\dot m_{\mathrm{top}}
=
\rho
\left(
w+\frac{\partial w}{\partial z}dz
\right)dx
\]

<p>The net vertical outflow is:</p>

\[
\dot m_{\mathrm{net},z}
=
\rho\frac{\partial w}{\partial z}dx\,dz
\]

<h3>Apply conservation of mass</h3>

<p>For a constant-density fluid occupying a fixed control volume, total net mass outflow must vanish.</p>

\[
\rho\frac{\partial u}{\partial x}dx\,dz
+
\rho\frac{\partial w}{\partial z}dx\,dz
=0
\]

<p>Divide by the nonzero quantity rho dx dz:</p>

\[
\boxed{
\frac{\partial u}{\partial x}
+
\frac{\partial w}{\partial z}=0
}
\]

</div>

<p>This equation states that horizontal expansion of a fluid element must be balanced by vertical contraction, or vice versa.</p>

<h2>2.4 Understanding fluid rotation</h2>

<p>A fluid element can experience three distinct types of motion:</p>

<ul>
<li>Translation: movement of its centre.</li>
<li>Deformation: change in shape.</li>
<li>Rotation: change in its local mean orientation.</li>
</ul>

<p>These effects need not occur together.</p>

<svg viewBox="0 0 700 230" width="100%">

<g stroke="#64748b" stroke-width="2"
fill="none" stroke-dasharray="5 4">
<rect x="55" y="55" width="70" height="70"/>
<rect x="280" y="55" width="70" height="70"/>
<rect x="510" y="55" width="70" height="70"/>
</g>

<g stroke="#0891b2" stroke-width="2.5"
fill="#0891b2" fill-opacity=".15">
<rect x="100" y="80" width="70" height="70"/>
<rect x="260" y="65" width="110" height="44.55"/>
<rect x="510" y="55" width="70" height="70"
transform="rotate(35 545 90)"/>
</g>

<g fill="currentColor" font-size="15"
text-anchor="middle">
<text x="110" y="200">Translation</text>
<text x="315" y="200">Deformation</text>
<text x="545" y="200">Rotation</text>
</g>

</svg>

<h2>2.5 Vorticity and irrotationality</h2>

<p>Vorticity is defined as the curl of velocity:</p>

\[
\boldsymbol{\zeta}=\nabla\times\mathbf{u}
\]

<p>For two-dimensional x-z motion, the only potentially nonzero component is:</p>

\[
\zeta_y=
\frac{\partial u}{\partial z}
-
\frac{\partial w}{\partial x}
\]

<p>Irrotational flow requires:</p>

\[
\boldsymbol{\zeta}=0
\]

<p>Equivalently:</p>

\[
\boxed{
\frac{\partial w}{\partial x}
-
\frac{\partial u}{\partial z}=0
}
\]

<p>The sign convention used for the scalar rotation measure does not affect the zero-vorticity condition.</p>

<h2>2.6 Worked example: Rotational flow</h2>

<div class="worked-example">

<p>Consider the velocity field:</p>

\[
u=Az,\qquad w=0
\]

<p>Check continuity:</p>

\[
\frac{\partial u}{\partial x}=0
\]

\[
\frac{\partial w}{\partial z}=0
\]

<p>The flow is incompressible.</p>

<p>Now check irrotationality:</p>

\[
\frac{\partial w}{\partial x}=0
\]

\[
\frac{\partial u}{\partial z}=A
\]

\[
\frac{\partial w}{\partial x}
-
\frac{\partial u}{\partial z}
=-A
\]

<p>For nonzero A, the flow is rotational.</p>

<p>This demonstrates that incompressibility does not imply irrotationality.</p>

</div>

<h2>2.7 Velocity potential</h2>

<p>In a simply connected irrotational flow domain, a scalar velocity potential can be introduced.</p>

<p>We adopt the convention:</p>

\[
\boxed{\mathbf{u}=\nabla\phi}
\]

<p>Therefore:</p>

\[
\boxed{u=\frac{\partial\phi}{\partial x}}
\]

\[
\boxed{w=\frac{\partial\phi}{\partial z}}
\]

<p>The velocity potential has units:</p>

\[
[\phi]=\mathrm{m^2/s}
\]

<p>The potential is not itself a velocity. Its spatial derivatives produce velocity components.</p>

<h2>2.8 Why potential flow is irrotational</h2>

<div class="derivation">

<p>Start with the irrotationality condition:</p>

\[
\frac{\partial w}{\partial x}
-
\frac{\partial u}{\partial z}=0
\]

<p>Substitute the velocity potential:</p>

\[
\frac{\partial}{\partial x}
\left(\frac{\partial\phi}{\partial z}\right)
-
\frac{\partial}{\partial z}
\left(\frac{\partial\phi}{\partial x}\right)
\]

\[
=
\frac{\partial^2\phi}{\partial x\partial z}
-
\frac{\partial^2\phi}{\partial z\partial x}
\]

<p>For a sufficiently smooth potential, mixed partial derivatives are equal.</p>

\[
\boxed{
\frac{\partial w}{\partial x}
-
\frac{\partial u}{\partial z}=0
}
\]

</div>

<h2>2.9 Derivation of Laplace's equation</h2>

<div class="derivation">

<p>Start with conservation of mass:</p>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial w}{\partial z}=0
\]

<p>Substitute:</p>

\[
u=\phi_x,\qquad w=\phi_z
\]

\[
\frac{\partial}{\partial x}
\left(\frac{\partial\phi}{\partial x}\right)
+
\frac{\partial}{\partial z}
\left(\frac{\partial\phi}{\partial z}\right)
=0
\]

<p>Therefore:</p>

\[
\boxed{
\frac{\partial^2\phi}{\partial x^2}
+
\frac{\partial^2\phi}{\partial z^2}=0
}
\]

<p>In vector notation:</p>

\[
\boxed{\nabla^2\phi=0}
\]

</div>

<p>Laplace's equation is the governing spatial equation for incompressible potential flow.</p>

<p>It contains no explicit time derivative. Time dependence enters through the potential and the boundary conditions.</p>

<h2>2.10 Separation of variables</h2>

<p>We seek a wave-like solution with sinusoidal variation in x and t.</p>

\[
\phi(x,z,t)=F(z)\cos(\omega t-kx)
\]

<p>Define:</p>

\[
\psi=\omega t-kx
\]

<p>Differentiate with respect to x:</p>

\[
\phi_x=kF(z)\sin\psi
\]

<p>Differentiate again:</p>

\[
\phi_{xx}=-k^2F(z)\cos\psi
\]

<p>The vertical derivatives are:</p>

\[
\phi_z=F'(z)\cos\psi
\]

\[
\phi_{zz}=F''(z)\cos\psi
\]

<p>Substitute into Laplace's equation:</p>

\[
-k^2F\cos\psi+F''\cos\psi=0
\]

<p>For the nontrivial wave solution:</p>

\[
\boxed{F''-k^2F=0}
\]

<h2>2.11 Solving the vertical ordinary differential equation</h2>

<p>Assume:</p>

\[
F=e^{rz}
\]

<p>Substitution gives:</p>

\[
r^2e^{rz}-k^2e^{rz}=0
\]

\[
r^2-k^2=0
\]

\[
r=\pm k
\]

<p>The general solution is:</p>

\[
F(z)=Ae^{kz}+Be^{-kz}
\]

<p>Using hyperbolic functions:</p>

\[
\cosh q=\frac{e^q+e^{-q}}2
\]

\[
\sinh q=\frac{e^q-e^{-q}}2
\]

<p>The same general solution can be written:</p>

\[
\boxed{
F(z)=C\cosh(k(z+d))
+D\sinh(k(z+d))
}
\]

<p>The shifted coordinate z+d is particularly useful because it equals zero at the seabed.</p>

<h2>2.12 Hyperbolic functions and physical meaning</h2>

<svg viewBox="0 0 700 320" width="100%">

<path d="M60 260 H660 M60 260 V20"
stroke="#64748b" stroke-width="2"/>

<path d="M60 210
C160 210 260 195 360 165
S560 75 650 25"
fill="none" stroke="#2563eb" stroke-width="3"/>

<path d="M60 260
C160 235 260 205 360 170
S560 80 650 30"
fill="none" stroke="#ea580c" stroke-width="3"/>

<g fill="currentColor" font-size="14">
<text x="30" y="215">1</text>
<text x="35" y="265">0</text>
<text x="600" y="285">q</text>
<text x="100" y="190" fill="#2563eb">cosh(q)</text>
<text x="100" y="245" fill="#ea580c">sinh(q)</text>
</g>

</svg>

<p>At the origin:</p>

\[
\cosh(0)=1
\]

\[
\sinh(0)=0
\]

<p>The derivatives are:</p>

\[
\frac{d}{dz}\cosh(k(z+d))
=
k\sinh(k(z+d))
\]

\[
\frac{d}{dz}\sinh(k(z+d))
=
k\cosh(k(z+d))
\]

<p>These properties allow the seabed boundary condition to be satisfied naturally.</p>

<h2>2.13 Euler momentum equations</h2>

<p>For an inviscid constant-density fluid under gravity:</p>

\[
\frac{D\mathbf{u}}{Dt}
=
-\frac1\rho\nabla p
-g\mathbf{k}
\]

<p>In the horizontal direction:</p>

\[
u_t+uu_x+wu_z
=
-\frac1\rho p_x
\]

<p>In the vertical direction:</p>

\[
w_t+uw_x+ww_z
=
-\frac1\rho p_z-g
\]

<p>The nonlinear terms represent convective acceleration.</p>

<h2>2.14 Derivation of unsteady Bernoulli</h2>

<div class="derivation">

<p>Begin with the vector Euler equation:</p>

\[
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
-\nabla\left(\frac p\rho+gz\right)
\]

<p>Use the vector identity:</p>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
\nabla\left(\frac{|\mathbf{u}|^2}{2}\right)
-
\mathbf{u}\times
(\nabla\times\mathbf{u})
\]

<p>For irrotational flow:</p>

\[
\nabla\times\mathbf{u}=0
\]

<p>Therefore:</p>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
\nabla\left(\frac{|\mathbf{u}|^2}{2}\right)
\]

<p>Since velocity is the gradient of the potential:</p>

\[
\frac{\partial\mathbf{u}}{\partial t}
=
\nabla\left(\frac{\partial\phi}{\partial t}\right)
\]

<p>Substitute into Euler's equation:</p>

\[
\nabla
\left(
\phi_t+\frac12|\nabla\phi|^2+
\frac p\rho+gz
\right)=0
\]

<p>Hence the quantity inside the brackets is spatially uniform:</p>

\[
\boxed{
\phi_t+
\frac12|\nabla\phi|^2+
\frac p\rho+gz=C(t)
}
\]

<p>The arbitrary time-dependent function can be absorbed into the definition of the velocity potential.</p>

<p>For constant atmospheric pressure p0, choose the potential gauge so that:</p>

\[
\boxed{
\phi_t+
\frac12(u^2+w^2)+
\frac{p-p_0}{\rho}+gz=0
}
\]

</div>

<h2>2.15 Pressure in potential flow</h2>

<p>Rearrange Bernoulli:</p>

\[
p=p_0-\rho gz
-\rho\phi_t
-\frac{\rho}{2}(u^2+w^2)
\]

<p>For small-amplitude motion, the quadratic velocity term is second order.</p>

<p>The linear pressure approximation is:</p>

\[
\boxed{
p=p_0-\rho gz-\rho\phi_t
}
\]

<p>This pressure equation will later be used to calculate wave loading on submerged structures.</p>

<h2>2.16 Worked example: Testing a potential</h2>

<div class="worked-example">

<p>Consider:</p>

\[
\phi=A(x^2-z^2)
\]

<p>Calculate the velocity components:</p>

\[
u=2Ax
\]

\[
w=-2Az
\]

<p>Check continuity:</p>

\[
u_x+w_z=2A-2A=0
\]

<p>Check irrotationality:</p>

\[
w_x-u_z=0-0=0
\]

<p>The potential satisfies both governing conditions.</p>

<p>This example represents a local stagnation-type flow field, not a progressive surface wave.</p>

</div>

<h2>2.17 Python: Symbolic verification</h2>

<pre><code class="language-python">import sympy as sp

x,z,t = sp.symbols("x z t",real=True)

A,k,d,omega = sp.symbols(
    "A k d omega",
    positive=True
)

phase = omega*t-k*x

phi = (
    A
    * sp.cosh(k*(z+d))
    * sp.cos(phase)
)

u = sp.diff(phi,x)
w = sp.diff(phi,z)

continuity = sp.simplify(
    sp.diff(u,x)+sp.diff(w,z)
)

rotation = sp.simplify(
    sp.diff(w,x)-sp.diff(u,z)
)

bed_velocity = sp.simplify(
    w.subs(z,-d)
)

print("Potential:",phi)
print("Horizontal velocity:",u)
print("Vertical velocity:",w)

print("Continuity:",continuity)
print("Irrotationality:",rotation)
print("Bed velocity:",bed_velocity)

assert continuity == 0
assert rotation == 0
assert bed_velocity == 0
</code></pre>

<h2>2.18 Practice questions</h2>

<h3>Question 1</h3>

<p>Determine whether the following velocity field is incompressible and irrotational:</p>

\[
u=3x,\qquad w=-3z
\]

<details>
<summary>Reveal solution</summary>

\[
u_x+w_z=3-3=0
\]

\[
w_x-u_z=0
\]

<p>Both conditions are satisfied.</p>

</details>

<h3>Question 2</h3>

<p>Does the potential below satisfy Laplace's equation?</p>

\[
\phi=x^2+z^2
\]

<details>
<summary>Reveal solution</summary>

\[
\phi_{xx}=2
\]

\[
\phi_{zz}=2
\]

\[
\nabla^2\phi=4\neq0
\]

<p>No. It does not describe incompressible potential flow.</p>

</details>

<h3>Question 3</h3>

<p>Explain why a fluid particle can move along a circular path even when the flow is irrotational.</p>

<details>
<summary>Reveal solution</summary>
<p>Vorticity describes local rotation of a differential fluid element about its own centre. It is not the same as the curvature of the trajectory followed by the centre of that element.</p>
</details>

<h3>Question 4</h3>

<p>Find the horizontal and vertical velocity components for:</p>

\[
\phi=B\cosh(k(z+d))\cos\psi
\]

<details>
<summary>Reveal solution</summary>

\[
u=Bk\cosh(k(z+d))\sin\psi
\]

\[
w=Bk\sinh(k(z+d))\cos\psi
\]

</details>

<div class="chapter-summary">

\[
u_x+w_z=0
\]

\[
w_x-u_z=0
\]

\[
u=\phi_x,\qquad w=\phi_z
\]

\[
\nabla^2\phi=0
\]

\[
F''-k^2F=0
\]

\[
\phi_t+\frac12|\nabla\phi|^2+
\frac{p-p_0}{\rho}+gz=0
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Boundary conditions",
String.raw`

<h2>Chapter 3 — Water Wave Boundary Conditions</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical purpose of boundary conditions.</li>
<li>Derive the impermeable seabed condition.</li>
<li>Derive the exact kinematic free-surface condition.</li>
<li>Derive the exact dynamic free-surface condition.</li>
<li>Understand Taylor expansion about the still water level.</li>
<li>Linearise the free-surface conditions consistently.</li>
<li>Combine the linear boundary conditions.</li>
</ul>
</div>

<h2>3.1 The wave boundary-value problem</h2>

<p>The fluid occupies the region between the seabed and instantaneous free surface.</p>

\[
-d\leq z\leq\eta(x,t)
\]

<p>Inside this region, incompressible potential flow satisfies:</p>

\[
\nabla^2\phi=0
\]

<p>At the boundaries, additional physical conditions are required.</p>

<svg viewBox="0 0 740 400" width="100%"
role="img" aria-label="Wave boundary value problem">

<path d="M20 100
C90 100 100 40 180 40
S280 160 350 160
S450 40 520 40
S620 160 720 100
L720 320 L20 320 Z"
fill="#0891b2" fill-opacity=".12"/>

<path d="M20 100
C90 100 100 40 180 40
S280 160 350 160
S450 40 520 40
S620 160 720 100"
stroke="#0891b2" stroke-width="3" fill="none"/>

<path d="M20 100 H720"
stroke="#64748b" stroke-dasharray="5 5"/>

<path d="M20 320 H720"
stroke="#a16207" stroke-width="4"/>

<g fill="currentColor" font-size="15">
<text x="30" y="25">Atmosphere: p = p0</text>
<text x="370" y="180">Kinematic and dynamic conditions</text>
<text x="270" y="235">Fluid domain: Laplace equation</text>
<text x="260" y="305">Impermeable bed: w = 0</text>
<text x="20" y="345">z = −d</text>
<text x="25" y="90">z = 0</text>
<text x="530" y="25">z = η(x,t)</text>
</g>

</svg>

<h2>3.2 Boundary condition categories</h2>

<table>
<tr><th>Boundary condition</th><th>Physical meaning</th></tr>
<tr><td>Seabed condition</td><td>Fluid cannot penetrate the impermeable bed.</td></tr>
<tr><td>Kinematic free-surface condition</td><td>Fluid particles on the surface remain on the moving surface.</td></tr>
<tr><td>Dynamic free-surface condition</td><td>Fluid pressure matches the prescribed external pressure.</td></tr>
</table>

<h2>3.3 Impermeable seabed condition</h2>

<p>For a stationary horizontal seabed:</p>

\[
z=-d
\]

<p>Fluid cannot flow through the bed.</p>

<p>The normal velocity component is vertical. Therefore:</p>

\[
\boxed{w=0\quad\text{at }z=-d}
\]

<p>Using the velocity potential:</p>

\[
\boxed{\phi_z=0\quad\text{at }z=-d}
\]

<p>Notice that the horizontal velocity need not vanish.</p>

<div class="warning">
<p>The inviscid potential-flow model imposes impermeability, not a viscous no-slip condition. A real seabed may support an oscillatory boundary layer that is not resolved by classical Airy theory.</p>
</div>

<h2>3.4 Applying the seabed condition</h2>

<div class="derivation">

<p>From Chapter 2:</p>

\[
\phi=
\left[
C\cosh(k(z+d))
+D\sinh(k(z+d))
\right]\cos\psi
\]

<p>Differentiate with respect to z:</p>

\[
\phi_z=
k\left[
C\sinh(k(z+d))
+D\cosh(k(z+d))
\right]\cos\psi
\]

<p>At the seabed:</p>

\[
z=-d
\]

\[
k(z+d)=0
\]

<p>Use:</p>

\[
\sinh(0)=0,\qquad\cosh(0)=1
\]

<p>Therefore:</p>

\[
\phi_z(-d)=kD\cos\psi
\]

<p>For the condition to hold at all phases:</p>

\[
D=0
\]

<p>The potential reduces to:</p>

\[
\boxed{
\phi=C\cosh(k(z+d))\cos\psi
}
\]

</div>

<h2>3.5 Physical meaning of the kinematic condition</h2>

<p>The free surface is a material interface in the absence of mass transfer across it.</p>

<p>A fluid particle initially located on the surface must remain on that surface as it moves.</p>

<p>The particle can move both horizontally and vertically. Consequently, its vertical velocity is not generally equal to the local time derivative of surface elevation alone.</p>

<svg viewBox="0 0 700 290" width="100%">

<defs>
<marker id="kinArrow" markerWidth="8"
markerHeight="8" refX="7" refY="3" orient="auto">
<path d="M0 0 L8 3 L0 6 Z" fill="#0891b2"/>
</marker>
</defs>

<path d="M30 220
Q200 210 350 130
T670 60"
stroke="#0891b2" stroke-width="3" fill="none"/>

<path d="M30 220
Q200 210 350 130
T670 60
L670 270 L30 270 Z"
fill="#0891b2" fill-opacity=".1"/>

<circle cx="350" cy="130" r="7" fill="#ea580c"/>

<g stroke="#0891b2" stroke-width="2.5"
marker-end="url(#kinArrow)">
<path d="M350 130 H470"/>
<path d="M350 130 V45"/>
<path d="M350 130 L470 45"/>
</g>

<g fill="currentColor" font-size="15">
<text x="410" y="150">u</text>
<text x="330" y="70">w</text>
<text x="475" y="45">Particle velocity</text>
<text x="60" y="250">Water</text>
<text x="180" y="95">Moving free surface</text>
</g>

</svg>

<h2>3.6 Derivation of the exact kinematic free-surface condition</h2>

<div class="derivation">

<p>Represent the free surface using a scalar function:</p>

\[
F(x,z,t)=z-\eta(x,t)
\]

<p>At the free surface:</p>

\[
F=0
\]

<p>Because a surface particle remains on the interface:</p>

\[
\frac{DF}{Dt}=0
\]

<p>Expand the material derivative:</p>

\[
\frac{DF}{Dt}
=
F_t+uF_x+wF_z
\]

<p>Evaluate the partial derivatives:</p>

\[
F_t=-\eta_t
\]

\[
F_x=-\eta_x
\]

\[
F_z=1
\]

<p>Substitute:</p>

\[
-\eta_t-u\eta_x+w=0
\]

<p>Rearrange:</p>

\[
\boxed{
w=\eta_t+u\eta_x
\quad\text{at }z=\eta
}
\]

<p>Using the velocity potential:</p>

\[
\boxed{
\phi_z=\eta_t+\phi_x\eta_x
\quad\text{at }z=\eta
}
\]

</div>

<h2>3.7 Interpreting each term</h2>

\[
w=\eta_t+u\eta_x
\]

<table>
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td>w</td><td>Actual vertical fluid particle velocity.</td></tr>
<tr><td>η_t</td><td>Local vertical movement of the surface at a fixed horizontal position.</td></tr>
<tr><td>uη_x</td><td>Vertical change experienced as the particle moves horizontally along a sloping surface.</td></tr>
</table>

<p>All three terms have units of metres per second.</p>

<h2>3.8 Worked example: Exact kinematic condition</h2>

<div class="worked-example">

<p>At a particular point on the free surface, suppose:</p>

\[
\eta_t=0.4\ \mathrm{m/s}
\]

\[
u=1.5\ \mathrm{m/s}
\]

\[
\eta_x=0.08
\]

<p>Calculate the vertical velocity:</p>

\[
w=0.4+(1.5)(0.08)
\]

\[
\boxed{w=0.52\ \mathrm{m/s}}
\]

<p>Neglecting the nonlinear slope term would give 0.4 m/s instead.</p>

<p>This example illustrates why linearisation must be justified by small-amplitude assumptions.</p>

</div>

<h2>3.9 Exact dynamic free-surface condition</h2>

<p>Assume constant atmospheric pressure and negligible surface tension.</p>

<p>At the free surface:</p>

\[
p=p_0
\quad\text{at }z=\eta
\]

<p>Apply the unsteady Bernoulli equation:</p>

\[
\phi_t+
\frac12(u^2+w^2)
+\frac{p-p_0}{\rho}
+gz=0
\]

<p>At the surface, substitute p = p0 and z = eta:</p>

\[
\boxed{
\phi_t+
\frac12(u^2+w^2)
+g\eta=0
\quad\text{at }z=\eta
}
\]

<p>Equivalently:</p>

\[
\boxed{
\phi_t+
\frac12
\left[
(\phi_x)^2+(\phi_z)^2
\right]
+g\eta=0
\quad\text{at }z=\eta
}
\]

<p>This equation describes the relationship between fluid motion, pressure and gravitational restoring effects at the interface.</p>

<h2>3.10 Why the free-surface problem is nonlinear</h2>

<p>The exact kinematic and dynamic conditions contain nonlinear terms:</p>

\[
\phi_x\eta_x
\]

\[
(\phi_x)^2
\]

\[
(\phi_z)^2
\]

<p>There is an additional source of nonlinearity: the conditions are evaluated on the unknown moving surface z = eta.</p>

<p>Even though Laplace's equation is linear, the complete free-surface boundary-value problem is nonlinear.</p>

<h2>3.11 Small-amplitude approximation</h2>

<p>Introduce a small dimensionless wave-amplitude parameter epsilon.</p>

<p>For fixed characteristic scales, the first-order wave quantities satisfy:</p>

\[
\eta=O(\epsilon)
\]

\[
u=O(\epsilon)
\]

\[
w=O(\epsilon)
\]

<p>The products of first-order quantities are second order:</p>

\[
u\eta_x=O(\epsilon^2)
\]

\[
u^2+w^2=O(\epsilon^2)
\]

<p>Linear theory retains first-order terms and neglects second-order and higher terms.</p>

<p>The approximation requires sufficiently small steepness and, where relevant, sufficiently small amplitude relative to depth.</p>

<h2>3.12 Taylor expansion about the still water level</h2>

<p>Consider a general smooth wave quantity q evaluated at the instantaneous surface:</p>

\[
q(x,\eta,t)
\]

<p>Expand around z = 0:</p>

\[
q(x,\eta,t)
=
q(x,0,t)
+
\eta q_z(x,0,t)
+
\frac{\eta^2}{2}q_{zz}(x,0,t)
+\cdots
\]

<p>When q is itself a first-order wave perturbation, the correction eta q_z is second order.</p>

<p>Therefore, to first order:</p>

\[
\boxed{
q(x,\eta,t)\approx q(x,0,t)
}
\]

<p>This is why the linear free-surface conditions can be imposed at the fixed still water level.</p>

<div class="warning">
<p>Do not apply this reasoning blindly to quantities containing a nonzero background field. For example, the hydrostatic pressure changes with elevation at zeroth order, so its displacement correction must be retained where appropriate.</p>
</div>

<h2>3.13 Linear kinematic free-surface condition</h2>

<div class="derivation">

<p>Start with the exact condition:</p>

\[
\phi_z=\eta_t+\phi_x\eta_x
\quad\text{at }z=\eta
\]

<p>Neglect the second-order product:</p>

\[
\phi_x\eta_x
\]

<p>Evaluate the first-order velocity at z = 0:</p>

\[
\boxed{
\phi_z=\eta_t
\quad\text{at }z=0
}
\]

<p>Equivalently:</p>

\[
\boxed{
w=\frac{\partial\eta}{\partial t}
\quad\text{at }z=0
}
\]

</div>

<h2>3.14 Linear dynamic free-surface condition</h2>

<div class="derivation">

<p>Start with the exact condition:</p>

\[
\phi_t+
\frac12|\nabla\phi|^2
+g\eta=0
\quad\text{at }z=\eta
\]

<p>Neglect the quadratic velocity term:</p>

\[
\frac12|\nabla\phi|^2
\]

<p>Evaluate the first-order potential derivative at z = 0:</p>

\[
\boxed{
\phi_t+g\eta=0
\quad\text{at }z=0
}
\]

<p>Rearrange:</p>

\[
\boxed{
\eta=-\frac1g\phi_t
\quad\text{at }z=0
}
\]

</div>

<h2>3.15 Combined linear free-surface condition</h2>

<div class="derivation">

<p>From the dynamic condition:</p>

\[
\eta=-\frac1g\phi_t
\]

<p>Differentiate with respect to time:</p>

\[
\eta_t=-\frac1g\phi_{tt}
\]

<p>From the kinematic condition:</p>

\[
\eta_t=\phi_z
\]

<p>Equate the expressions:</p>

\[
\phi_z=-\frac1g\phi_{tt}
\]

<p>Multiply by gravity and rearrange:</p>

\[
\boxed{
\phi_{tt}+g\phi_z=0
\quad\text{at }z=0
}
\]

</div>

<p>This combined condition is particularly useful when deriving the dispersion relation.</p>

<h2>3.16 Complete linear boundary-value problem</h2>

<div class="definition">

<h3>Governing equation</h3>

\[
\boxed{
\phi_{xx}+\phi_{zz}=0
}
\]

\[
-d\leq z\leq0
\]

<h3>Seabed boundary condition</h3>

\[
\boxed{\phi_z=0\quad\text{at }z=-d}
\]

<h3>Kinematic free-surface condition</h3>

\[
\boxed{\phi_z=\eta_t\quad\text{at }z=0}
\]

<h3>Dynamic free-surface condition</h3>

\[
\boxed{\phi_t+g\eta=0\quad\text{at }z=0}
\]

<h3>Combined free-surface condition</h3>

\[
\boxed{\phi_{tt}+g\phi_z=0\quad\text{at }z=0}
\]

</div>

<h2>3.17 Interactive nonlinear kinematic calculator</h2>

<div class="engineering-application">

<label>Local surface elevation rate (m/s)
<input id="bc-et" type="number" value="0.4" step="0.1">
</label>

<label>Horizontal velocity (m/s)
<input id="bc-u" type="number" value="1.5" step="0.1">
</label>

<label>Surface slope
<input id="bc-ex" type="number" value="0.08" step="0.01">
</label>

<button onclick="
var et=Number(document.getElementById('bc-et').value);
var u=Number(document.getElementById('bc-u').value);
var ex=Number(document.getElementById('bc-ex').value);
var out=document.getElementById('bc-result');
if(!Number.isFinite(et+u+ex)){
out.textContent='Enter finite values.';
return;
}
var correction=u*ex;
var exact=et+correction;
out.textContent='Exact w = '+exact.toFixed(4)+' m/s | Linear w = '+et.toFixed(4)+' m/s | Nonlinear correction = '+correction.toFixed(4)+' m/s';
">Calculate vertical velocity</button>

<p id="bc-result">Exact w = 0.52 m/s | Linear w = 0.40 m/s</p>

</div>

<h2>3.18 Python: Comparing nonlinear term magnitudes</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

g = 9.81
T = 8.0

omega = 2*np.pi/T

# Deep-water approximation
k = omega**2/g

phase = np.linspace(0,2*np.pi,500)

for a in [0.1,0.5,1.0,2.0]:

    eta_t = a*omega*np.cos(phase)

    eta_x = -a*k*np.cos(phase)

    u = a*omega*np.sin(phase)

    correction = u*eta_x

    ratio = (
        np.max(np.abs(correction))
        / np.max(np.abs(eta_t))
    )

    print(
        "Amplitude:",a,
        "Steepness:",a*k,
        "Correction ratio:",ratio
    )

    plt.plot(
        phase,
        correction,
        label="a = %.1f m" % a
    )

plt.xlabel("Phase (rad)")
plt.ylabel("Kinematic nonlinear term (m/s)")
plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>This calculation evaluates a nonlinear term using first-order wave fields. It demonstrates scaling, rather than producing a complete nonlinear wave solution.</p>

<h2>3.19 Examination strategy</h2>

<div class="exam-tip">

<p>For a question asking you to derive linear wave boundary conditions:</p>

<ol>
<li>State the coordinate system.</li>
<li>State the physical meaning of the boundary.</li>
<li>Write the exact condition.</li>
<li>Identify the nonlinear terms.</li>
<li>Explain why they are neglected.</li>
<li>Explain evaluation at the still water level.</li>
<li>Write the final linear condition with its evaluation location.</li>
</ol>

</div>

<h2>3.20 Practice questions</h2>

<h3>Question 1</h3>

<p>Why does the seabed condition not require u = 0 in potential flow?</p>

<details>
<summary>Reveal solution</summary>
<p>The impermeability condition constrains normal velocity. At a horizontal bed this is the vertical component w. Tangential no-slip is a viscous boundary condition outside the ideal potential-flow model.</p>
</details>

<h3>Question 2</h3>

<p>Derive the exact kinematic condition using F = z − eta.</p>

<details>
<summary>Reveal solution</summary>

\[
\frac{DF}{Dt}
=
-\eta_t-u\eta_x+w=0
\]

\[
\boxed{w=\eta_t+u\eta_x}
\]

</details>

<h3>Question 3</h3>

<p>Why is the dynamic free-surface condition imposed at z = 0 in linear theory?</p>

<details>
<summary>Reveal solution</summary>
<p>The potential derivative is already a first-order perturbation. Its correction due to evaluating it at z = eta rather than z = 0 is second order and is neglected consistently in linear theory.</p>
</details>

<h3>Question 4</h3>

<p>At a surface point, u = 2 m/s, surface slope = −0.1 and local elevation rate = 0.5 m/s. Calculate the exact vertical velocity.</p>

<details>
<summary>Reveal solution</summary>

\[
w=0.5+2(-0.1)
\]

\[
\boxed{w=0.3\ \mathrm{m/s}}
\]

</details>

<h3>Question 5</h3>

<p>Combine the linear kinematic and dynamic conditions into one equation involving only the velocity potential.</p>

<details>
<summary>Reveal solution</summary>

\[
\eta=-\frac{\phi_t}{g}
\]

\[
\eta_t=-\frac{\phi_{tt}}{g}
\]

\[
\phi_z=-\frac{\phi_{tt}}g
\]

\[
\boxed{\phi_{tt}+g\phi_z=0}
\]

</details>

<div class="chapter-summary">

\[
\phi_z=0\quad(z=-d)
\]

\[
\phi_z=\eta_t+\phi_x\eta_x
\quad(z=\eta)
\]

\[
\phi_t+\frac12|\nabla\phi|^2+g\eta=0
\quad(z=\eta)
\]

\[
\phi_z=\eta_t\quad(z=0)
\]

\[
\phi_t+g\eta=0\quad(z=0)
\]

\[
\phi_{tt}+g\phi_z=0\quad(z=0)
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Airy wave theory",
String.raw`

<h2>Chapter 4 — Airy Small-Amplitude Wave Theory</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Derive the finite-depth velocity potential.</li>
<li>Derive the linear dispersion relation.</li>
<li>Derive horizontal and vertical particle velocities.</li>
<li>Derive local particle accelerations.</li>
<li>Calculate wave-induced pressure.</li>
<li>Verify all governing equations and boundary conditions.</li>
<li>Understand deep-water and shallow-water limiting solutions.</li>
<li>Recognise the limitations of linear wave theory.</li>
</ul>
</div>

<h2>4.1 Overview of Airy wave theory</h2>

<p>Airy wave theory is a linear approximation for small-amplitude surface gravity waves.</p>

<p>It predicts:</p>

<ul>
<li>Water surface elevation.</li>
<li>Wave propagation speed.</li>
<li>Fluid particle velocities.</li>
<li>Fluid particle accelerations.</li>
<li>Wave-induced pressure.</li>
<li>First-order particle orbital motion.</li>
</ul>

<p>These quantities provide essential inputs to offshore hydrodynamic loading calculations.</p>

<h2>4.2 Starting assumptions and governing equations</h2>

<p>We consider a regular progressive wave travelling in the positive x direction over a horizontal impermeable seabed.</p>

\[
\eta=a\sin(\omega t-kx)
\]

<p>Define:</p>

\[
\psi=\omega t-kx
\]

<p>The governing equation is:</p>

\[
\phi_{xx}+\phi_{zz}=0
\]

<p>The boundary conditions are:</p>

\[
\phi_z=0\quad(z=-d)
\]

\[
\phi_z=\eta_t\quad(z=0)
\]

\[
\phi_t+g\eta=0\quad(z=0)
\]

<h2>4.3 Step 1: Assume a separable potential</h2>

<div class="derivation">

<p>Assume a potential with sinusoidal horizontal and temporal variation:</p>

\[
\phi=F(z)\cos\psi
\]

<p>The cosine is chosen because its time derivative is proportional to negative sine, consistent with the selected surface-elevation convention.</p>

<p>Differentiate twice with respect to x:</p>

\[
\phi_x=kF(z)\sin\psi
\]

\[
\phi_{xx}=-k^2F(z)\cos\psi
\]

<p>Differentiate twice with respect to z:</p>

\[
\phi_z=F'(z)\cos\psi
\]

\[
\phi_{zz}=F''(z)\cos\psi
\]

<p>Substitute into Laplace's equation:</p>

\[
(F''-k^2F)\cos\psi=0
\]

<p>Therefore:</p>

\[
F''-k^2F=0
\]

<p>The general solution is:</p>

\[
F=C\cosh(k(z+d))
+D\sinh(k(z+d))
\]

</div>

<h2>4.4 Step 2: Apply the seabed boundary condition</h2>

<div class="derivation">

\[
\phi_z=
k[C\sinh(k(z+d))
+D\cosh(k(z+d))]\cos\psi
\]

<p>At z = −d:</p>

\[
\phi_z=kD\cos\psi
\]

<p>Since vertical velocity must vanish at every phase:</p>

\[
D=0
\]

<p>Hence:</p>

\[
\boxed{
\phi=C\cosh(k(z+d))\cos\psi
}
\]

</div>

<h2>4.5 Step 3: Apply the dynamic free-surface condition</h2>

<div class="derivation">

<p>Differentiate the potential with respect to time:</p>

\[
\phi_t=
-C\omega\cosh(k(z+d))\sin\psi
\]

<p>At the still water level:</p>

\[
\phi_t(0)=
-C\omega\cosh(kd)\sin\psi
\]

<p>Apply:</p>

\[
\phi_t+g\eta=0
\]

<p>Substitute the surface elevation:</p>

\[
-C\omega\cosh(kd)\sin\psi
+ga\sin\psi=0
\]

<p>Equate the coefficients of the sinusoidal terms:</p>

\[
C\omega\cosh(kd)=ga
\]

\[
\boxed{
C=\frac{ga}{\omega\cosh(kd)}
}
\]

<p>Therefore, the velocity potential is:</p>

\[
\boxed{
\phi=
\frac{ag}{\omega}
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\cos\psi
}
\]

</div>

<h2>4.6 Step 4: Apply the kinematic free-surface condition</h2>

<div class="derivation">

<p>Differentiate the surface elevation:</p>

\[
\eta_t=a\omega\cos\psi
\]

<p>Differentiate the velocity potential vertically:</p>

\[
\phi_z=
\frac{agk}{\omega}
\frac{\sinh(k(z+d))}
{\cosh(kd)}
\cos\psi
\]

<p>At z = 0:</p>

\[
\phi_z(0)=
\frac{agk}{\omega}
\frac{\sinh(kd)}{\cosh(kd)}
\cos\psi
\]

<p>Apply the kinematic condition:</p>

\[
\phi_z(0)=\eta_t
\]

\[
\frac{agk}{\omega}
\frac{\sinh(kd)}{\cosh(kd)}
\cos\psi
=
a\omega\cos\psi
\]

<p>Equate the coefficients:</p>

\[
\frac{gk}{\omega}
\frac{\sinh(kd)}{\cosh(kd)}
=\omega
\]

<p>Multiply by angular frequency:</p>

\[
gk\frac{\sinh(kd)}{\cosh(kd)}
=\omega^2
\]

<p>Using the definition of hyperbolic tangent:</p>

\[
\tanh(kd)=
\frac{\sinh(kd)}{\cosh(kd)}
\]

<p>We obtain the linear dispersion relation:</p>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

</div>

<div class="exam-tip">
<p>The dispersion relation is not an independent empirical assumption. It emerges from simultaneously satisfying the governing equation and the free-surface boundary conditions.</p>
</div>

<h2>4.7 Equivalent velocity potential formulations</h2>

<p>The potential can be written:</p>

\[
\phi=
\frac{ag}{\omega}
\frac{\cosh(k(z+d))}{\cosh(kd)}
\cos\psi
\]

<p>Using the dispersion relation:</p>

\[
\omega^2=gk\frac{\sinh(kd)}{\cosh(kd)}
\]

<p>Rearrange:</p>

\[
\frac{g}{\omega\cosh(kd)}
=
\frac{\omega}{k\sinh(kd)}
\]

<p>Hence:</p>

\[
\boxed{
\phi=
\frac{a\omega}{k}
\frac{\cosh(k(z+d))}{\sinh(kd)}
\cos\psi
}
\]

<p>The two expressions are mathematically equivalent when the dispersion relation is satisfied.</p>

<h2>4.8 Horizontal particle velocity</h2>

<div class="derivation">

<p>By definition:</p>

\[
u=\phi_x
\]

<p>Differentiate the potential:</p>

\[
u=
\frac{a\omega}{k}
\frac{\cosh(k(z+d))}{\sinh(kd)}
\frac{\partial}{\partial x}\cos\psi
\]

<p>Apply the chain rule:</p>

\[
\frac{\partial}{\partial x}\cos\psi
=
-\sin\psi(-k)
\]

\[
=k\sin\psi
\]

<p>Therefore:</p>

\[
\boxed{
u=
a\omega
\frac{\cosh(k(z+d))}
{\sinh(kd)}
\sin\psi
}
\]

</div>

<h2>4.9 Vertical particle velocity</h2>

<div class="derivation">

<p>By definition:</p>

\[
w=\phi_z
\]

<p>Differentiate the potential:</p>

\[
w=
\frac{a\omega}{k}
\frac{k\sinh(k(z+d))}
{\sinh(kd)}
\cos\psi
\]

<p>Cancel the wave number:</p>

\[
\boxed{
w=
a\omega
\frac{\sinh(k(z+d))}
{\sinh(kd)}
\cos\psi
}
\]

</div>

<h2>4.10 Physical interpretation of the velocities</h2>

<p>The horizontal velocity is in phase with the surface elevation.</p>

<p>The vertical velocity is one-quarter cycle out of phase with the surface elevation.</p>

<table>
<tr><th>Phase</th><th>Surface</th><th>Horizontal velocity</th><th>Vertical velocity</th></tr>
<tr><td>0</td><td>Rising zero crossing</td><td>0</td><td>Positive maximum</td></tr>
<tr><td>π/2</td><td>Crest</td><td>Positive maximum</td><td>0</td></tr>
<tr><td>π</td><td>Falling zero crossing</td><td>0</td><td>Negative maximum</td></tr>
<tr><td>3π/2</td><td>Trough</td><td>Negative maximum</td><td>0</td></tr>
</table>

<h2>4.11 Local horizontal acceleration</h2>

<p>Differentiate horizontal velocity with respect to time at a fixed spatial position:</p>

\[
u_t=
a\omega
\frac{\cosh(k(z+d))}{\sinh(kd)}
\frac{\partial}{\partial t}\sin\psi
\]

\[
\frac{\partial}{\partial t}\sin\psi
=
\omega\cos\psi
\]

\[
\boxed{
\frac{\partial u}{\partial t}
=
a\omega^2
\frac{\cosh(k(z+d))}
{\sinh(kd)}
\cos\psi
}
\]

<h2>4.12 Local vertical acceleration</h2>

<p>Differentiate vertical velocity with respect to time:</p>

\[
w_t=
a\omega
\frac{\sinh(k(z+d))}{\sinh(kd)}
\frac{\partial}{\partial t}\cos\psi
\]

\[
\frac{\partial}{\partial t}\cos\psi
=
-\omega\sin\psi
\]

\[
\boxed{
\frac{\partial w}{\partial t}
=
-a\omega^2
\frac{\sinh(k(z+d))}
{\sinh(kd)}
\sin\psi
}
\]

<p>These are local accelerations. The complete material acceleration includes convective terms.</p>

\[
\frac{Du}{Dt}=u_t+uu_x+wu_z
\]

<p>In first-order wave theory, the convective terms are second order and are neglected.</p>

<h2>4.13 Maximum velocity and acceleration envelopes</h2>

<p>Because sine and cosine have maximum absolute value one:</p>

\[
\boxed{
u_{\max}(z)=
a\omega
\frac{\cosh(k(z+d))}
{\sinh(kd)}
}
\]

\[
\boxed{
w_{\max}(z)=
a\omega
\frac{\sinh(k(z+d))}
{\sinh(kd)}
}
\]

\[
\boxed{
|u_t|_{\max}(z)=
a\omega^2
\frac{\cosh(k(z+d))}
{\sinh(kd)}
}
\]

\[
\boxed{
|w_t|_{\max}(z)=
a\omega^2
\frac{\sinh(k(z+d))}
{\sinh(kd)}
}
\]

<h2>4.14 Conditions at the still water level</h2>

<p>At z = 0:</p>

\[
u_{\max}(0)
=
a\omega\frac{\cosh(kd)}{\sinh(kd)}
\]

\[
\boxed{u_{\max}(0)=a\omega\coth(kd)}
\]

\[
\boxed{w_{\max}(0)=a\omega}
\]

<p>Similarly:</p>

\[
|u_t|_{\max}(0)
=
a\omega^2\coth(kd)
\]

\[
|w_t|_{\max}(0)
=
a\omega^2
\]

<h2>4.15 Conditions at the seabed</h2>

<p>At z = −d:</p>

\[
\cosh(k(z+d))=1
\]

\[
\sinh(k(z+d))=0
\]

<p>Therefore:</p>

\[
\boxed{
u_{\max}(-d)=
\frac{a\omega}{\sinh(kd)}
}
\]

\[
\boxed{w_{\max}(-d)=0}
\]

\[
\boxed{
|u_t|_{\max}(-d)=
\frac{a\omega^2}{\sinh(kd)}
}
\]

\[
\boxed{|w_t|_{\max}(-d)=0}
\]

<p>Horizontal wave motion can remain significant at the seabed, particularly in shallow water.</p>

<h2>4.16 Derivation of wave-induced pressure</h2>

<div class="derivation">

<p>Use the linearised unsteady Bernoulli equation:</p>

\[
\phi_t+\frac{p-p_0}{\rho}+gz=0
\]

<p>Rearrange:</p>

\[
p=p_0-\rho gz-\rho\phi_t
\]

<p>Use the potential formulation:</p>

\[
\phi=
\frac{ag}{\omega}
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\cos\psi
\]

<p>Differentiate with respect to time:</p>

\[
\phi_t=
-ag
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\sin\psi
\]

<p>Substitute:</p>

\[
\boxed{
p=
p_0-\rho gz+
\rho ga
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\sin\psi
}
\]

</div>

<p>Pressure contains three contributions:</p>

\[
p=p_0+p_h+p'
\]

\[
p_h=-\rho gz
\]

\[
\boxed{
p'=
\rho ga
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\sin\psi
}
\]

<p>The pressure response factor is:</p>

\[
\boxed{
K_p(z)=
\frac{\cosh(k(z+d))}
{\cosh(kd)}
}
\]

<p>At the still water level, Kp = 1. At the bed, Kp = sech(kd).</p>

<h2>4.17 Verification of mass continuity</h2>

<div class="derivation">

<p>Differentiate horizontal velocity:</p>

\[
u_x=
-ak\omega
\frac{\cosh(k(z+d))}
{\sinh(kd)}
\cos\psi
\]

<p>Differentiate vertical velocity:</p>

\[
w_z=
ak\omega
\frac{\cosh(k(z+d))}
{\sinh(kd)}
\cos\psi
\]

<p>Add:</p>

\[
\boxed{u_x+w_z=0}
\]

<p>Mass continuity is satisfied.</p>

</div>

<h2>4.18 Verification of irrotationality</h2>

<div class="derivation">

\[
w_x=
ak\omega
\frac{\sinh(k(z+d))}
{\sinh(kd)}
\sin\psi
\]

\[
u_z=
ak\omega
\frac{\sinh(k(z+d))}
{\sinh(kd)}
\sin\psi
\]

<p>Subtract:</p>

\[
\boxed{w_x-u_z=0}
\]

<p>Irrotationality is satisfied.</p>

</div>

<h2>4.19 Verification of boundary conditions</h2>

<h3>Seabed</h3>

\[
w(-d)=
a\omega\frac{\sinh(0)}{\sinh(kd)}
\cos\psi=0
\]

<h3>Kinematic free-surface condition</h3>

\[
w(0)=
a\omega\frac{\sinh(kd)}{\sinh(kd)}
\cos\psi
\]

\[
w(0)=a\omega\cos\psi
\]

\[
\eta_t=a\omega\cos\psi
\]

\[
\boxed{w(0)=\eta_t}
\]

<h3>Dynamic free-surface condition</h3>

\[
\phi_t(0)=-ag\sin\psi
\]

\[
g\eta=ga\sin\psi
\]

\[
\boxed{\phi_t(0)+g\eta=0}
\]

<p>All the linear governing equations and boundary conditions are satisfied.</p>

<h2>4.20 Deep-water limiting solution</h2>

<p>For sufficiently large kd:</p>

\[
\tanh(kd)\approx1
\]

<p>The dispersion relation becomes:</p>

\[
\boxed{\omega^2=gk}
\]

<p>Using k = 2 pi divided by wavelength:</p>

\[
\boxed{\lambda=\frac{gT^2}{2\pi}}
\]

<p>Phase velocity becomes:</p>

\[
\boxed{c=\frac{gT}{2\pi}}
\]

<p>Away from the seabed, the vertical structure factors approach:</p>

\[
\frac{\cosh(k(z+d))}{\sinh(kd)}
\approx e^{kz}
\]

\[
\frac{\sinh(k(z+d))}{\sinh(kd)}
\approx e^{kz}
\]

<p>Therefore:</p>

\[
\boxed{u=a\omega e^{kz}\sin\psi}
\]

\[
\boxed{w=a\omega e^{kz}\cos\psi}
\]

<p>Both velocity amplitudes decrease exponentially with depth.</p>

<p>The depth at which the amplitude falls to 1/e of its surface value is:</p>

\[
\boxed{|z|=\frac1k=\frac{\lambda}{2\pi}}
\]

<h2>4.21 Shallow-water limiting solution</h2>

<p>For small kd:</p>

\[
\tanh(kd)\approx kd
\]

<p>Substitute into the dispersion relation:</p>

\[
\omega^2\approx gk^2d
\]

<p>Divide by k squared:</p>

\[
\frac{\omega^2}{k^2}\approx gd
\]

\[
\boxed{c\approx\sqrt{gd}}
\]

<p>The shallow-water phase velocity depends principally on depth rather than wave period.</p>

<p>Using the approximations:</p>

\[
\cosh(k(z+d))\approx1
\]

\[
\sinh(kd)\approx kd
\]

<p>The horizontal velocity becomes:</p>

\[
u\approx\frac{a\omega}{kd}\sin\psi
\]

\[
\boxed{
u\approx\frac{ac}{d}\sin\psi
}
\]

<p>The vertical velocity becomes:</p>

\[
\boxed{
w\approx
a\omega\frac{z+d}{d}\cos\psi
}
\]

<p>Horizontal velocity is approximately uniform over depth, while vertical velocity decreases approximately linearly towards the seabed.</p>

<h2>4.22 Worked example: Finite-depth wave kinematics</h2>

<div class="worked-example">

<p>Consider the wave parameters used in the introductory kinematics tutorial:</p>

\[
T=15\ \mathrm s
\]

\[
a=2\ \mathrm m
\]

\[
d=250\ \mathrm m
\]

\[
\lambda=351.2\ \mathrm m
\]

<h3>Step 1: Angular frequency</h3>

\[
\omega=\frac{2\pi}{15}
\]

\[
\boxed{\omega=0.41888\ \mathrm{rad/s}}
\]

<h3>Step 2: Wave number</h3>

\[
k=\frac{2\pi}{351.2}
\]

\[
\boxed{k=0.01789\ \mathrm{m^{-1}}}
\]

<h3>Step 3: Phase velocity</h3>

\[
c=\frac{351.2}{15}
\]

\[
\boxed{c=23.41\ \mathrm{m/s}}
\]

<h3>Step 4: Relative depth</h3>

\[
kd\approx4.473
\]

<p>The wave is in the conventional deep-water regime, although we retain the finite-depth expressions.</p>

<h3>Step 5: Surface horizontal velocity amplitude</h3>

\[
u_{\max}(0)=a\omega\coth(kd)
\]

\[
\boxed{u_{\max}(0)\approx0.838\ \mathrm{m/s}}
\]

<h3>Step 6: Surface horizontal acceleration amplitude</h3>

\[
|u_t|_{\max}(0)=
a\omega^2\coth(kd)
\]

\[
\boxed{|u_t|_{\max}(0)\approx0.351\ \mathrm{m/s^2}}
\]

<h3>Step 7: Velocity at z = −40 m</h3>

\[
z+d=-40+250=210\ \mathrm m
\]

\[
u_{\max}(-40)
=
2(0.41888)
\frac{\cosh(0.01789\times210)}
{\sinh(0.01789\times250)}
\]

\[
\boxed{u_{\max}(-40)\approx0.410\ \mathrm{m/s}}
\]

<p>Similarly:</p>

\[
\boxed{w_{\max}(-40)\approx0.409\ \mathrm{m/s}}
\]

<h3>Step 8: Horizontal acceleration at z = −40 m</h3>

\[
|u_t|_{\max}=\omega u_{\max}
\]

\[
\boxed{|u_t|_{\max}\approx0.172\ \mathrm{m/s^2}}
\]

<p>The horizontal velocity amplitude at 40 m below the surface is approximately half its surface value.</p>

</div>

<h2>4.23 Interactive Airy wave laboratory</h2>

<div class="engineering-application">

<p>Enter the wave period, amplitude and water depth. The calculator solves the finite-depth dispersion relation using bisection and evaluates wave kinematics at the specified elevation.</p>

<label>Wave period (s)
<input id="airy-T" type="number" value="15" min="0.1" step="0.5">
</label>

<label>Amplitude (m)
<input id="airy-a" type="number" value="2" min="0" step="0.1">
</label>

<label>Water depth (m)
<input id="airy-d" type="number" value="250" min="0.1">
</label>

<label>Evaluation elevation z (m)
<input id="airy-z" type="number" value="-40">
</label>

<label>Phase (degrees)
<input id="airy-phase" type="number" value="90">
</label>

<button onclick="
var T=Number(document.getElementById('airy-T').value);
var a=Number(document.getElementById('airy-a').value);
var d=Number(document.getElementById('airy-d').value);
var z=Number(document.getElementById('airy-z').value);
var phase=Number(document.getElementById('airy-phase').value)*Math.PI/180;
var out=document.getElementById('airy-result');
if(!Number.isFinite(T+a+d+z+phase)||T&lt;=0||a&lt;0||d&lt;=0||z&lt;-d||z&gt;0){
out.textContent='Enter valid parameters with -d ≤ z ≤ 0.';
return;
}
var g=9.81;
var omega=2*Math.PI/T;
var lo=0;
var hi=Math.max(omega*omega/g,omega/Math.sqrt(g*d),1/d);
while(g*hi*Math.tanh(hi*d)&lt;omega*omega){
hi*=2;
}
for(var i=0;i&lt;100;i++){
var mid=(lo+hi)/2;
if(g*mid*Math.tanh(mid*d)&gt;omega*omega){
hi=mid;
}else{
lo=mid;
}
}
var k=(lo+hi)/2;
var q=k*d;
var ratioC=Math.exp(k*z)*(1+Math.exp(-2*k*(z+d)))/(-Math.expm1(-2*q));
var ratioS=Math.exp(k*z)*(-Math.expm1(-2*k*(z+d)))/(-Math.expm1(-2*q));
var kp=Math.exp(k*z)*(1+Math.exp(-2*k*(z+d)))/(1+Math.exp(-2*q));
var umax=a*omega*ratioC;
var wmax=a*omega*ratioS;
var u=umax*Math.sin(phase);
var w=wmax*Math.cos(phase);
var ut=omega*umax*Math.cos(phase);
var wt=-omega*wmax*Math.sin(phase);
var pressure=1025*g*a*kp*Math.sin(phase);
out.textContent=
'Wave number = '+k.toFixed(6)+' 1/m | '+
'Wavelength = '+(2*Math.PI/k).toFixed(3)+' m | '+
'Phase speed = '+(omega/k).toFixed(3)+' m/s | '+
'u = '+u.toFixed(4)+' m/s | '+
'w = '+w.toFixed(4)+' m/s | '+
'du/dt = '+ut.toFixed(4)+' m/s² | '+
'dw/dt = '+wt.toFixed(4)+' m/s² | '+
'Dynamic pressure = '+pressure.toFixed(2)+' Pa | '+
'ak = '+(a*k).toFixed(4)+' | '+
'a/d = '+(a/d).toFixed(4);
">Calculate Airy wave solution</button>

<p id="airy-result">Enter wave parameters and calculate.</p>

<p>Dynamic pressure uses a seawater density of 1025 kg/m³. The calculator evaluates the linear solution between the seabed and still water level. It does not automatically establish whether linear theory is valid for the entered wave conditions.</p>

</div>

<h2>4.24 Interactive depth profiles</h2>

<div class="engineering-application">

<label>Relative depth kd
<input id="airy-kd" type="range"
min="0.1" max="6" step="0.1" value="2"
oninput="
var q=Number(this.value);
var pu='';
var pw='';
for(var i=0;i&lt;=100;i++){
var r=i/100;
var y=30+240*r;
var s=q*(1-r);
var u=Math.cosh(s)/Math.cosh(q);
var w=Math.sinh(s)/Math.sinh(q);
var xu=60+540*u;
var xw=60+540*w;
pu+=(i===0?'M':' L')+xu+' '+y;
pw+=(i===0?'M':' L')+xw+' '+y;
}
document.getElementById('airy-upath').setAttribute('d',pu);
document.getElementById('airy-wpath').setAttribute('d',pw);
document.getElementById('airy-kd-label').textContent='kd = '+q.toFixed(1);
">
</label>

<p id="airy-kd-label">kd = 2.0</p>

<svg viewBox="0 0 700 330" width="100%"
role="img" aria-label="Normalised velocity amplitudes with depth">

<g stroke="#94a3b8" stroke-opacity=".35">
<path d="M60 30 H600 M60 90 H600
M60 150 H600 M60 210 H600 M60 270 H600"/>
<path d="M195 30 V270 M330 30 V270
M465 30 V270 M600 30 V270"/>
</g>

<path d="M60 30 V270 H600"
stroke="#64748b" stroke-width="2" fill="none"/>

<path id="airy-upath"
d="M600 30 L204 270"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path id="airy-wpath"
d="M600 30 L60 270"
stroke="#ea580c" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14">
<text x="20" y="35">0</text>
<text x="10" y="275">−d</text>
<text x="55" y="290">0</text>
<text x="590" y="290">1</text>
<text x="220" y="320">Normalised velocity amplitude</text>
<text x="130" y="18" fill="#2563eb">Horizontal</text>
<text x="330" y="18" fill="#ea580c">Vertical</text>
</g>

</svg>

<button onclick="
document.getElementById('airy-kd').dispatchEvent(new Event('input'));
">Draw depth profiles</button>

<p>Each velocity component is normalised by its own surface amplitude. The plot therefore compares depth attenuation rather than absolute horizontal and vertical speeds.</p>

</div>

<h2>4.25 Python: Complete Airy wave solver</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

from scipy.optimize import brentq


def airy_wave(T, a, d, g=9.81):

    values = np.array([T,a,d,g])

    if not np.all(np.isfinite(values)):
        raise ValueError("Inputs must be finite")

    if T &lt;= 0 or d &lt;= 0 or g &lt;= 0:
        raise ValueError("T, d and g must be positive")

    if a &lt; 0:
        raise ValueError("Amplitude cannot be negative")

    omega = 2*np.pi/T

    def dispersion(k):

        return (
            g*k*np.tanh(k*d)
            - omega**2
        )

    upper = max(
        omega**2/g,
        omega/np.sqrt(g*d),
        1/d
    )

    while dispersion(upper) &lt; 0:
        upper *= 2

    k = brentq(
        dispersion,
        0.0,
        upper
    )

    return {
        "omega": omega,
        "k": k,
        "wavelength": 2*np.pi/k,
        "phase_velocity": omega/k,
        "steepness": a*k,
        "relative_depth": k*d
    }


def kinematics(x,z,t,T,a,d,rho=1025,g=9.81):

    wave = airy_wave(T,a,d,g)

    k = wave["k"]
    omega = wave["omega"]

    z = np.asarray(z,dtype=float)

    if np.any(~np.isfinite(z)):
        raise ValueError("Invalid elevation")

    if np.any(z &lt; -d) or np.any(z &gt; 0):
        raise ValueError("Require -d &lt;= z &lt;= 0")

    phase = omega*t-k*x

    q = k*d
    s = k*(z+d)

    # Stable hyperbolic-function ratios.
    # Avoids overflow at large relative depths.

    denominator = -np.expm1(-2*q)

    C = (
        np.exp(k*z)
        * (1+np.exp(-2*s))
        / denominator
    )

    S = (
        np.exp(k*z)
        * (-np.expm1(-2*s))
        / denominator
    )

    Kp = (
        np.exp(k*z)
        * (1+np.exp(-2*s))
        / (1+np.exp(-2*q))
    )

    eta = a*np.sin(phase)

    u = a*omega*C*np.sin(phase)

    w = a*omega*S*np.cos(phase)

    ut = a*omega**2*C*np.cos(phase)

    wt = -a*omega**2*S*np.sin(phase)

    dynamic_pressure = (
        rho*g*a*Kp*np.sin(phase)
    )

    gauge_pressure = (
        -rho*g*z+dynamic_pressure
    )

    return {
        "eta": eta,
        "u": u,
        "w": w,
        "ut": ut,
        "wt": wt,
        "dynamic_pressure": dynamic_pressure,
        "gauge_pressure": gauge_pressure,
        "u_max": a*omega*C,
        "w_max": a*omega*S,
        "ut_max": a*omega**2*C,
        "wt_max": a*omega**2*S
    }


T = 15.0
a = 2.0
d = 250.0

wave = airy_wave(T,a,d)

for key,value in wave.items():
    print(key,value)

z = np.linspace(-d,0,500)

result = kinematics(
    x=0,
    z=z,
    t=T/4,
    T=T,
    a=a,
    d=d
)

fig,axes = plt.subplots(
    1,2,
    figsize=(11,6),
    sharey=True
)

axes[0].plot(
    result["u_max"],z,
    label="Horizontal"
)

axes[0].plot(
    result["w_max"],z,
    label="Vertical"
)

axes[0].set_xlabel(
    "Velocity amplitude (m/s)"
)

axes[0].set_ylabel("Elevation (m)")

axes[1].plot(
    result["ut_max"],z,
    label="Horizontal"
)

axes[1].plot(
    result["wt_max"],z,
    label="Vertical"
)

axes[1].set_xlabel(
    "Acceleration amplitude (m/s²)"
)

for ax in axes:
    ax.legend()
    ax.grid(alpha=0.3)

plt.tight_layout()
plt.show()
</code></pre>

<h2>4.26 Python: Physical verification tests</h2>

<p>Append these tests to the previous Python program.</p>

<pre><code class="language-python">g = 9.81

omega = wave["omega"]
k = wave["k"]

# Verify the dispersion relation.

assert np.isclose(
    omega**2,
    g*k*np.tanh(k*d),
    rtol=1e-10
)

# Verify seabed impermeability.

bed = kinematics(
    x=0,
    z=-d,
    t=0,
    T=T,
    a=a,
    d=d
)

assert np.isclose(bed["w"],0.0)

# Verify surface kinematic condition.

for t in np.linspace(0,T,20):

    surface = kinematics(
        x=0,
        z=0,
        t=t,
        T=T,
        a=a,
        d=d
    )

    eta_t = a*omega*np.cos(omega*t)

    assert np.isclose(
        surface["w"],
        eta_t
    )

    assert np.isclose(
        surface["dynamic_pressure"],
        1025*g*surface["eta"]
    )

print("Physical verification tests passed.")
</code></pre>

<h2>4.27 Engineering application: Morison loading</h2>

<p>For a fixed slender vertical circular member, the horizontal wave force per unit length may be estimated using Morison's equation:</p>

\[
f_x=
\frac12\rho C_DD\,u|u|
+
\rho C_M\frac{\pi D^2}{4}u_t
\]

<p>The first term represents drag. The second represents inertia loading.</p>

<p>Airy wave theory supplies the local velocity and acceleration at each elevation.</p>

<p>For a vertical member extending from the seabed to the still water level:</p>

\[
F_x(t)=\int_{-d}^{0}f_x(z,t)\,dz
\]

<p>The overturning moment about the seabed is:</p>

\[
\boxed{
M(t)=
\int_{-d}^{0}
f_x(z,t)(z+d)\,dz
}
\]

<p>This illustrates the connection between wave mechanics and hydrodynamic loading.</p>

<p>Morison loading requires additional assumptions concerning member slenderness, force coefficients and wave-current conditions.</p>

<h2>4.28 Limitations of Airy theory</h2>

<ul>
<li>Wave amplitude and steepness must be sufficiently small.</li>
<li>Strongly nonlinear crest and trough asymmetry is not represented.</li>
<li>Wave breaking is not represented.</li>
<li>Viscous boundary layers are not resolved.</li>
<li>First-order theory does not describe Stokes drift.</li>
<li>Rapid depth variation requires additional treatment.</li>
<li>Background currents require a modified formulation.</li>
</ul>

<div class="warning">

<p>The standard linear solution is derived on the fixed mean-water domain between z = −d and z = 0.</p>

<p>Applying it above the still water level or integrating forces to the instantaneous free surface requires additional approximations, such as stretching or higher-order wave theory. These are not automatically part of Airy theory.</p>

</div>

<h2>4.29 Practice questions</h2>

<h3>Question 1</h3>

<p>Derive the velocity potential for a regular progressive wave using the seabed and dynamic free-surface conditions.</p>

<details>
<summary>Reveal solution</summary>

\[
\phi=F(z)\cos\psi
\]

\[
F''-k^2F=0
\]

\[
F=C\cosh(k(z+d))
+D\sinh(k(z+d))
\]

<p>The bed condition gives D = 0.</p>

<p>The dynamic surface condition gives:</p>

\[
C=\frac{ag}{\omega\cosh(kd)}
\]

\[
\boxed{
\phi=
\frac{ag}{\omega}
\frac{\cosh(k(z+d))}
{\cosh(kd)}
\cos\psi
}
\]

</details>

<h3>Question 2</h3>

<p>Using the potential from Question 1, derive the dispersion relation.</p>

<details>
<summary>Reveal solution</summary>

\[
\phi_z(0)=
\frac{agk}{\omega}\tanh(kd)\cos\psi
\]

\[
\eta_t=a\omega\cos\psi
\]

<p>Equate coefficients:</p>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

</details>

<h3>Question 3</h3>

<p>For a deep-water wave with amplitude 1.5 m and period 10 s, calculate the maximum surface particle velocity and acceleration.</p>

<details>
<summary>Reveal solution</summary>

\[
\omega=\frac{2\pi}{10}=0.6283
\]

\[
u_{\max}=w_{\max}=a\omega
\]

\[
\boxed{u_{\max}=0.9425\ \mathrm{m/s}}
\]

\[
|u_t|_{\max}=a\omega^2
\]

\[
\boxed{|u_t|_{\max}=0.5922\ \mathrm{m/s^2}}
\]

</details>

<h3>Question 4</h3>

<p>For a deep-water wave, determine the depth where velocity amplitude has reduced to 10% of its surface value.</p>

<details>
<summary>Reveal solution</summary>

\[
e^{kz}=0.1
\]

<p>Take the natural logarithm:</p>

\[
kz=\ln(0.1)
\]

\[
\boxed{z=-\frac{2.3026}{k}}
\]

<p>Using wavelength:</p>

\[
\boxed{z\approx-0.3665\lambda}
\]

</details>

<h3>Question 5</h3>

<p>Explain why drag and inertia forces on a fixed vertical member do not generally reach their maximum at the same wave phase.</p>

<details>
<summary>Reveal solution</summary>

<p>Horizontal velocity varies with sine of phase, while horizontal acceleration varies with cosine of phase.</p>

<p>Drag depends on u times the absolute value of u. Inertia depends on local acceleration.</p>

<p>The individual force components therefore have different phase relationships, and the maximum combined force must be determined from their combined time history.</p>

</details>

<div class="chapter-summary">

<h3>Complete small-amplitude wave theory formula sheet</h3>

\[
\psi=\omega t-kx
\]

\[
\eta=a\sin\psi
\]

\[
\omega^2=gk\tanh(kd)
\]

\[
\phi=
\frac{a\omega}{k}
\frac{\cosh(k(z+d))}{\sinh(kd)}
\cos\psi
\]

\[
u=
a\omega
\frac{\cosh(k(z+d))}{\sinh(kd)}
\sin\psi
\]

\[
w=
a\omega
\frac{\sinh(k(z+d))}{\sinh(kd)}
\cos\psi
\]

\[
u_t=
a\omega^2
\frac{\cosh(k(z+d))}{\sinh(kd)}
\cos\psi
\]

\[
w_t=
-a\omega^2
\frac{\sinh(k(z+d))}{\sinh(kd)}
\sin\psi
\]

\[
p=p_0-\rho gz+
\rho ga
\frac{\cosh(k(z+d))}{\cosh(kd)}
\sin\psi
\]

</div>

`);
