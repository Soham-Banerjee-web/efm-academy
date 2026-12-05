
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

    import math

    for _ in range(100):
        value = dispersion(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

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

registerLesson(
"Wave Mechanics · CIVE70076",
"Dispersion relation",
String.raw`

<h2>Chapter 5 — Wave Dispersion and Numerical Solutions</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of dispersion.</li>
<li>Distinguish dispersive and non-dispersive waves.</li>
<li>Derive deep-water and shallow-water approximations.</li>
<li>Express the dispersion equation in dimensionless form.</li>
<li>Solve the dispersion relation using numerical methods.</li>
<li>Understand how wavelength changes with water depth.</li>
<li>Calculate phase differences between offshore structural members.</li>
</ul>
</div>

<h2>5.1 What is dispersion?</h2>

<p>Dispersion occurs when waves of different wavelengths or frequencies propagate at different phase velocities.</p>

<p>A wave disturbance containing several frequencies can therefore change its shape as it propagates.</p>

<p>For linear surface gravity waves without a background current:</p>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

<p>This equation connects the temporal characteristics of the wave to its spatial characteristics.</p>

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>ω</td><td>Angular frequency</td><td>rad/s</td></tr>
<tr><td>k</td><td>Wave number</td><td>rad/m</td></tr>
<tr><td>d</td><td>Still water depth</td><td>m</td></tr>
<tr><td>g</td><td>Gravitational acceleration</td><td>m/s²</td></tr>
<tr><td>λ</td><td>Wavelength</td><td>m</td></tr>
<tr><td>T</td><td>Wave period</td><td>s</td></tr>
</table>

<h2>5.2 Why the dispersion equation matters</h2>

<p>Wave period is often available from offshore environmental measurements or design specifications.</p>

<p>However, the wavelength is not determined by period alone unless the water-depth regime is known.</p>

<p>The engineering calculation sequence is:</p>

<svg viewBox="0 0 700 150" width="100%">

<g fill="#0891b2" fill-opacity=".10"
stroke="#0891b2" stroke-width="1.5">
<rect x="10" y="40" width="145" height="65" rx="8"/>
<rect x="185" y="40" width="145" height="65" rx="8"/>
<rect x="360" y="40" width="145" height="65" rx="8"/>
<rect x="535" y="40" width="155" height="65" rx="8"/>
</g>

<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="82" y="65">Known inputs</text>
<text x="82" y="87">T, d, g</text>
<text x="257" y="65">Frequency</text>
<text x="257" y="87">ω = 2π/T</text>
<text x="432" y="65">Solve dispersion</text>
<text x="432" y="87">Find k</text>
<text x="612" y="65">Wave properties</text>
<text x="612" y="87">λ, c, u, w</text>
<text x="170" y="77">→</text>
<text x="345" y="77">→</text>
<text x="520" y="77">→</text>
</g>

</svg>

<h2>5.3 Phase velocity in finite water depth</h2>

<p>From the definition of phase velocity:</p>

\[
c=\frac{\omega}{k}
\]

<p>Square both sides:</p>

\[
c^2=\frac{\omega^2}{k^2}
\]

<p>Substitute the dispersion relation:</p>

\[
c^2=
\frac{gk\tanh(kd)}{k^2}
\]

<p>Cancel one wave number:</p>

\[
\boxed{
c=\sqrt{\frac{g}{k}\tanh(kd)}
}
\]

<p>Using wavelength instead of wave number:</p>

\[
\boxed{
c=
\sqrt{
\frac{g\lambda}{2\pi}
\tanh\left(\frac{2\pi d}{\lambda}\right)
}
}
\]

<h2>5.4 Deep-water approximation</h2>

<div class="derivation">

<p>For large relative depth:</p>

\[
kd\gg1
\]

<p>The hyperbolic tangent approaches unity:</p>

\[
\tanh(kd)\rightarrow1
\]

<p>Therefore:</p>

\[
\omega^2=gk
\]

\[
\boxed{k_0=\frac{\omega^2}{g}}
\]

<p>Substitute angular frequency:</p>

\[
k_0=\frac{4\pi^2}{gT^2}
\]

<p>Since wavelength is two pi divided by wave number:</p>

\[
\lambda_0=
\frac{2\pi gT^2}{4\pi^2}
\]

\[
\boxed{\lambda_0=\frac{gT^2}{2\pi}}
\]

<p>Similarly:</p>

\[
c_0=\frac{\lambda_0}{T}
\]

\[
\boxed{c_0=\frac{gT}{2\pi}}
\]

</div>

<p>Longer-period deep-water waves travel faster than shorter-period waves.</p>

<p>Deep-water gravity waves are therefore dispersive.</p>

<h2>5.5 Shallow-water approximation</h2>

<div class="derivation">

<p>The Taylor series of the hyperbolic tangent is:</p>

\[
\tanh q=q-\frac{q^3}{3}
+\frac{2q^5}{15}+\cdots
\]

<p>For small q:</p>

\[
\tanh q\approx q
\]

<p>Set q = kd:</p>

\[
\tanh(kd)\approx kd
\]

<p>Substitute into the dispersion relation:</p>

\[
\omega^2\approx gk(kd)
\]

\[
\omega^2\approx gdk^2
\]

<p>Taking the positive square root:</p>

\[
\omega\approx k\sqrt{gd}
\]

<p>Therefore:</p>

\[
\boxed{c\approx\sqrt{gd}}
\]

\[
\boxed{k\approx\frac{\omega}{\sqrt{gd}}}
\]

\[
\boxed{\lambda\approx T\sqrt{gd}}
\]

</div>

<p>At leading order, the shallow-water phase velocity does not depend on frequency.</p>

<p>Shallow-water gravity waves are approximately non-dispersive.</p>

<h2>5.6 Comparing dispersion regimes</h2>

<table>
<tr>
<th>Property</th>
<th>Deep water</th>
<th>Shallow water</th>
</tr>
<tr>
<td>Dispersion relation</td>
<td>\(\omega^2=gk\)</td>
<td>\(\omega^2=gdk^2\)</td>
</tr>
<tr>
<td>Phase velocity</td>
<td>\(gT/(2\pi)\)</td>
<td>\(\sqrt{gd}\)</td>
</tr>
<tr>
<td>Wavelength</td>
<td>\(gT^2/(2\pi)\)</td>
<td>\(T\sqrt{gd}\)</td>
</tr>
<tr>
<td>Frequency dependence</td>
<td>Strong</td>
<td>Weak at leading order</td>
</tr>
<tr>
<td>Seabed influence</td>
<td>Small</td>
<td>Important</td>
</tr>
</table>

<h2>5.7 Dimensionless dispersion equation</h2>

<p>Introduce two dimensionless variables:</p>

\[
q=kd
\]

\[
\mu=\frac{\omega^2d}{g}
\]

<p>Multiply the dispersion relation by d/g:</p>

\[
\frac{\omega^2d}{g}
=
kd\tanh(kd)
\]

<p>Therefore:</p>

\[
\boxed{\mu=q\tanh q}
\]

<p>This form separates the mathematical problem from the dimensional input parameters.</p>

<p>Once q has been determined:</p>

\[
k=\frac qd
\]

\[
\lambda=\frac{2\pi d}{q}
\]

<p>The limiting approximations are:</p>

\[
q\approx\mu
\quad\text{for deep water}
\]

\[
q\approx\sqrt{\mu}
\quad\text{for shallow water}
\]

<h2>5.8 Formulating a root-finding problem</h2>

<p>Define the residual:</p>

\[
\boxed{
F(k)=gk\tanh(kd)-\omega^2
}
\]

<p>The correct wave number satisfies:</p>

\[
F(k)=0
\]

<p>At k = 0:</p>

\[
F(0)=-\omega^2
\]

<p>For sufficiently large positive k:</p>

\[
F(k)\rightarrow+\infty
\]

<p>The derivative is:</p>

\[
F'(k)=
g\tanh(kd)+gkd\operatorname{sech}^2(kd)
\]

<p>For positive k and d, this derivative is positive.</p>

<p>Consequently, there is exactly one positive wave-number solution.</p>

<h2>5.9 Bisection method</h2>

<div class="derivation">

<p>Choose lower and upper bounds satisfying:</p>

\[
F(k_L)\leq0
\]

\[
F(k_U)\geq0
\]

<p>Calculate the midpoint:</p>

\[
k_M=\frac{k_L+k_U}{2}
\]

<p>If the midpoint residual is positive, replace the upper bound with the midpoint.</p>

<p>Otherwise, replace the lower bound.</p>

<p>Repeat until the bracket becomes sufficiently small.</p>

<p>After N iterations, the bracket width is:</p>

\[
\Delta k_N=
\frac{k_U-k_L}{2^N}
\]

</div>

<p>Bisection is robust because the root remains bracketed throughout the calculation.</p>

<h2>5.10 Newton–Raphson method</h2>

<div class="derivation">

<p>Expand the residual about the current estimate:</p>

\[
F(k+\Delta k)
\approx F(k)+F'(k)\Delta k
\]

<p>Set the approximate new residual to zero:</p>

\[
F(k)+F'(k)\Delta k=0
\]

<p>Rearrange:</p>

\[
\Delta k=-\frac{F(k)}{F'(k)}
\]

<p>Therefore:</p>

\[
k_{n+1}=k_n-\frac{F(k_n)}{F'(k_n)}
\]

<p>Substitute the dispersion residual and derivative:</p>

\[
\boxed{
k_{n+1}
=
k_n-
\frac{
gk_n\tanh(k_nd)-\omega^2
}{
g\tanh(k_nd)+
gk_nd\operatorname{sech}^2(k_nd)
}
}
\]

</div>

<p>A useful initial estimate is:</p>

\[
k_{\mathrm{initial}}
=
\max\left(
\frac{\omega^2}{g},
\frac{\omega}{\sqrt{gd}}
\right)
\]

<p>Newton's method is usually much faster than bisection, but convergence should still be checked.</p>

<h2>5.11 Fixed-point iteration</h2>

<p>Rearrange the dispersion equation:</p>

\[
k=\frac{\omega^2}{g\tanh(kd)}
\]

<p>This suggests the iterative scheme:</p>

\[
k_{n+1}=
\frac{\omega^2}{g\tanh(k_nd)}
\]

<p>Although straightforward, this iteration can converge slowly in shallow water.</p>

<p>Newton–Raphson or a bracketed solver is generally preferable for a reusable engineering implementation.</p>

<h2>5.12 Worked example: Tutorial Sheet 3</h2>

<div class="worked-example">

<p>Determine the wave number and wavelength for a wave of period 15 seconds at several water depths.</p>

\[
T=15\ \mathrm s
\]

\[
\omega=\frac{2\pi}{15}
=0.418879\ \mathrm{rad/s}
\]

<h3>Case A: Infinite depth</h3>

\[
k_0=\frac{0.418879^2}{9.81}
\]

\[
k_0\approx0.01789\ \mathrm{m^{-1}}
\]

\[
\boxed{\lambda_0\approx351.3\ \mathrm m}
\]

<h3>Case B: Water depth 100 m</h3>

\[
0.418879^2
=
9.81k\tanh(100k)
\]

<p>Numerical solution gives approximately:</p>

\[
k\approx0.01875\ \mathrm{m^{-1}}
\]

\[
\boxed{\lambda\approx335.1\ \mathrm m}
\]

<h3>Case C: Water depth 50 m</h3>

\[
0.418879^2
=
9.81k\tanh(50k)
\]

\[
k\approx0.02224\ \mathrm{m^{-1}}
\]

\[
\boxed{\lambda\approx282.6\ \mathrm m}
\]

<h3>Case D: Water depth 20 m</h3>

\[
0.418879^2
=
9.81k\tanh(20k)
\]

\[
k\approx0.03181\ \mathrm{m^{-1}}
\]

\[
\boxed{\lambda\approx197.5\ \mathrm m}
\]

<table>
<tr><th>Depth</th><th>Wavelength</th><th>Phase speed</th></tr>
<tr><td>Infinite</td><td>351.3 m</td><td>23.42 m/s</td></tr>
<tr><td>100 m</td><td>335.1 m</td><td>22.34 m/s</td></tr>
<tr><td>50 m</td><td>282.6 m</td><td>18.84 m/s</td></tr>
<tr><td>20 m</td><td>197.5 m</td><td>13.17 m/s</td></tr>
</table>

<p>As water depth decreases, wavelength and phase velocity decrease while wave number increases.</p>

<p>The period remains constant for steady bathymetry without a changing wave source or current.</p>

</div>

<h2>5.13 Interactive dispersion solver</h2>

<div class="engineering-application">

<label>Wave period (s)
<input id="disp-T" type="number" value="15" min="0.1">
</label>

<label>Water depth (m)
<input id="disp-d" type="number" value="50" min="0.1">
</label>

<button onclick="
var T=Number(document.getElementById('disp-T').value);
var d=Number(document.getElementById('disp-d').value);
var out=document.getElementById('disp-result');
if(!Number.isFinite(T+d)||T&lt;=0||d&lt;=0){
out.textContent='Enter positive finite values.';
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
var wavelength=2*Math.PI/k;
var deep=g*T*T/(2*Math.PI);
var shallow=T*Math.sqrt(g*d);
var q=k*d;
var regime=q&gt;=Math.PI?'Deep':q&lt;=Math.PI/10?'Shallow':'Intermediate';
out.textContent=
'k = '+k.toFixed(6)+' m⁻¹ | '+
'Wavelength = '+wavelength.toFixed(3)+' m | '+
'Phase speed = '+(omega/k).toFixed(3)+' m/s | '+
'kd = '+q.toFixed(3)+' | '+
'Regime: '+regime+' | '+
'Deep approximation error = '+(100*(deep/wavelength-1)).toFixed(2)+'% | '+
'Shallow approximation error = '+(100*(shallow/wavelength-1)).toFixed(2)+'%';
">Solve dispersion equation</button>

<p id="disp-result">Enter the wave conditions.</p>

</div>

<h2>5.14 Phase differences between structural members</h2>

<p>Consider two offshore columns separated horizontally by distance L in the direction of wave propagation.</p>

\[
\psi_1=\omega t-kx_1
\]

\[
\psi_2=\omega t-kx_2
\]

<p>Subtract:</p>

\[
\psi_2-\psi_1=-k(x_2-x_1)
\]

<p>The magnitude of the phase difference is:</p>

\[
\boxed{\Delta\psi=kL}
\]

<p>In degrees:</p>

\[
\boxed{
\Delta\psi_{\deg}
=
\frac{180kL}{\pi}
}
\]

<svg viewBox="0 0 700 260" width="100%">

<path d="M20 100
Q70 20 120 100
T220 100
T320 100
T420 100
T520 100
T620 100
T720 100"
stroke="#0891b2" stroke-width="3" fill="none"/>

<path d="M20 100 H680"
stroke="#64748b" stroke-dasharray="5 5"/>

<rect x="190" y="70" width="28" height="160"
fill="#64748b"/>

<rect x="410" y="70" width="28" height="160"
fill="#64748b"/>

<path d="M204 245 H424"
stroke="currentColor" stroke-width="1.5"/>

<path d="M204 237 V253 M424 237 V253"
stroke="currentColor"/>

<g fill="currentColor" font-size="15">
<text x="170" y="55">Column A</text>
<text x="390" y="55">Column B</text>
<text x="300" y="237">L</text>
<text x="500" y="25">Wave direction →</text>
</g>

</svg>

<div class="worked-example">

<p>For a wave number of 0.04256 per metre and column spacing of 30 m:</p>

\[
\Delta\psi=0.04256(30)
\]

\[
\Delta\psi=1.2768\ \mathrm{rad}
\]

\[
\boxed{\Delta\psi\approx73.16^\circ}
\]

<p>The columns do not experience identical instantaneous wave velocities or accelerations.</p>

<p>Consequently, their individual peak forces cannot simply be added to determine the maximum simultaneous global force.</p>

</div>

<h2>5.15 Directional waves</h2>

<p>For a wave propagating at angle beta relative to the x-axis:</p>

\[
\psi=
\omega t-k(x\cos\beta+y\sin\beta)
\]

<p>The wave-number vector is:</p>

\[
\mathbf{k}=
k(\cos\beta,\sin\beta)
\]

<p>The phase difference between two positions is:</p>

\[
\boxed{
\Delta\psi=
-\mathbf{k}\cdot\Delta\mathbf{r}
}
\]

<p>Only the component of the separation parallel to wave propagation contributes to the phase difference.</p>

<h2>5.16 Python: Reusable dispersion solver</h2>

<pre><code class="language-python">import math


def solve_dispersion(T, d, g=9.81):

    if not all(
        math.isfinite(v)
        for v in (T,d,g)
    ):
        raise ValueError("Inputs must be finite")

    if min(T,d,g) &lt;= 0:
        raise ValueError("Inputs must be positive")

    omega = 2*math.pi/T

    def residual(k):

        return (
            g*k*math.tanh(k*d)
            - omega**2
        )

    lower = 0.0

    upper = max(
        omega**2/g,
        omega/math.sqrt(g*d),
        1/d
    )

    import math

    for _ in range(100):
        value = residual(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

    for iteration in range(100):

        midpoint = (lower+upper)/2

        if residual(midpoint) &gt; 0:
            upper = midpoint
        else:
            lower = midpoint

    k = (lower+upper)/2

    return k


for depth in [100,50,20]:

    T = 15

    k = solve_dispersion(T,depth)

    wavelength = 2*math.pi/k

    print(
        "Depth:",depth,
        "Wave number:",k,
        "Wavelength:",wavelength,
        "Phase speed:",wavelength/T
    )
</code></pre>

<h2>5.17 Python: Newton–Raphson solver</h2>

<pre><code class="language-python">import math


def dispersion_newton(
    T,
    d,
    g=9.81,
    tolerance=1e-12,
    max_iterations=100
):

    if not all(
        math.isfinite(v)
        for v in (T,d,g,tolerance)
    ):
        raise ValueError("Inputs must be finite")

    if min(T,d,g,tolerance) &lt;= 0:
        raise ValueError("Inputs must be positive")

    omega = 2*math.pi/T

    k = max(
        omega**2/g,
        omega/math.sqrt(g*d)
    )

    for iteration in range(max_iterations):

        q = k*d

        tanh_q = math.tanh(q)

        sech_squared = 1-tanh_q**2

        F = g*k*tanh_q-omega**2

        if abs(F)/omega**2 &lt; tolerance:
            return k,iteration

        derivative = g*(
            tanh_q+q*sech_squared
        )

        new_k = k-F/derivative

        if new_k &lt;= 0:
            raise RuntimeError(
                "Nonpositive Newton iterate"
            )

        k = new_k

    raise RuntimeError("Solver did not converge")


k,iterations = dispersion_newton(
    T=15,
    d=50
)

print("Wave number:",k)
print("Iterations:",iterations)
</code></pre>

<h2>5.18 Python: Depth sensitivity analysis</h2>

<p>Use the bisection solver from Section 5.16.</p>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

depths = np.geomspace(0.5,500,300)

for T in [5,10,15,20]:

    k = np.array([
        solve_dispersion(T,d)
        for d in depths
    ])

    wavelength = 2*np.pi/k

    plt.plot(
        depths,
        wavelength,
        label="T = %s s" % T
    )

plt.xscale("log")

plt.xlabel("Water depth (m)")
plt.ylabel("Wavelength (m)")

plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>5.19 Practice questions</h2>

<h3>Question 1</h3>

<p>Determine the deep-water wavelength of an eight-second wave.</p>

<details>
<summary>Reveal solution</summary>

\[
\lambda_0=\frac{9.81(8)^2}{2\pi}
\]

\[
\boxed{\lambda_0=99.92\ \mathrm m}
\]

</details>

<h3>Question 2</h3>

<p>Calculate the shallow-water phase velocity at a depth of 4 m.</p>

<details>
<summary>Reveal solution</summary>

\[
c=\sqrt{9.81(4)}
\]

\[
\boxed{c\approx6.26\ \mathrm{m/s}}
\]

<p>This approximation requires sufficiently long waves relative to depth.</p>

</details>

<h3>Question 3</h3>

<p>Two columns are separated by 20 m along the wave direction. The wavelength is 100 m. Determine their phase difference.</p>

<details>
<summary>Reveal solution</summary>

\[
\Delta\psi=\frac{2\pi}{100}(20)
\]

\[
\boxed{\Delta\psi=72^\circ}
\]

</details>

<h3>Question 4</h3>

<p>Explain why a positive wave-number solution is unique for the classical finite-depth dispersion equation.</p>

<details>
<summary>Reveal solution</summary>

<p>The residual starts negative at k = 0, increases monotonically for positive k and eventually becomes positive. Its positive derivative ensures that it crosses zero exactly once.</p>

</details>

<div class="chapter-summary">

\[
\omega^2=gk\tanh(kd)
\]

\[
c=\frac{\omega}{k}
\]

\[
\lambda_0=\frac{gT^2}{2\pi}
\]

\[
c_{\mathrm{shallow}}=\sqrt{gd}
\]

\[
F'(k)=g[\tanh(kd)+kd\operatorname{sech}^2(kd)]
\]

\[
\Delta\psi=kL
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Particle kinematics",
String.raw`

<h2>Chapter 6 — Wave Particle Motion and Orbital Trajectories</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish Eulerian and Lagrangian descriptions.</li>
<li>Derive horizontal and vertical particle displacements.</li>
<li>Derive the finite-depth elliptical trajectory.</li>
<li>Explain circular particle motion in deep water.</li>
<li>Understand shallow-water orbital flattening.</li>
<li>Calculate orbital excursion and particle acceleration.</li>
<li>Connect wave kinematics to offshore loading and sediment motion.</li>
</ul>
</div>

<h2>6.1 Eulerian and Lagrangian descriptions</h2>

<p>The Eulerian description examines fluid properties at fixed spatial locations.</p>

\[
u=u(x,z,t)
\]

\[
w=w(x,z,t)
\]

<p>The Lagrangian description follows an individual fluid particle as it moves.</p>

\[
x_p=x_p(t)
\]

\[
z_p=z_p(t)
\]

<p>The exact particle trajectory satisfies:</p>

\[
\frac{dx_p}{dt}=u(x_p,z_p,t)
\]

\[
\frac{dz_p}{dt}=w(x_p,z_p,t)
\]

<p>In general, these are coupled ordinary differential equations.</p>

<h2>6.2 First-order particle displacement</h2>

<p>Let the mean particle position be:</p>

\[
(x_0,z_0)
\]

<p>Define horizontal and vertical displacements:</p>

\[
x_p=x_0+\xi
\]

\[
z_p=z_0+\zeta
\]

<p>For small-amplitude waves, the displacements are first-order quantities.</p>

<p>Expand the horizontal velocity about the mean position:</p>

\[
u(x_p,z_p,t)
=
u(x_0,z_0,t)
+\xi u_x+\zeta u_z+\cdots
\]

<p>The correction terms are second order because both displacement and velocity gradients are first-order wave quantities.</p>

<p>Therefore, at first order:</p>

\[
\boxed{
\frac{d\xi}{dt}
=
u(x_0,z_0,t)
}
\]

\[
\boxed{
\frac{d\zeta}{dt}
=
w(x_0,z_0,t)
}
\]

<h2>6.3 Horizontal particle displacement</h2>

<div class="derivation">

<p>Recall the Airy horizontal velocity:</p>

\[
u=
a\omega
\frac{\cosh(k(z_0+d))}
{\sinh(kd)}
\sin(\omega t-kx_0)
\]

<p>Integrate with respect to time:</p>

\[
\xi=\int u\,dt
\]

<p>The depth-dependent coefficient is constant at the mean particle position.</p>

\[
\xi=
a\omega
\frac{\cosh(k(z_0+d))}
{\sinh(kd)}
\int\sin(\omega t-kx_0)\,dt
\]

<p>Using:</p>

\[
\int\sin(\omega t-kx_0)\,dt
=
-\frac{\cos(\omega t-kx_0)}{\omega}
\]

<p>Choose the integration constant so that the mean displacement is zero.</p>

\[
\boxed{
\xi=
-a
\frac{\cosh(k(z_0+d))}
{\sinh(kd)}
\cos\psi_0
}
\]

<p>Where:</p>

\[
\psi_0=\omega t-kx_0
\]

</div>

<h2>6.4 Vertical particle displacement</h2>

<div class="derivation">

\[
w=
a\omega
\frac{\sinh(k(z_0+d))}
{\sinh(kd)}
\cos\psi_0
\]

<p>Integrate:</p>

\[
\zeta=\int w\,dt
\]

\[
\zeta=
a\omega
\frac{\sinh(k(z_0+d))}
{\sinh(kd)}
\frac{\sin\psi_0}{\omega}
\]

<p>Therefore:</p>

\[
\boxed{
\zeta=
a
\frac{\sinh(k(z_0+d))}
{\sinh(kd)}
\sin\psi_0
}
\]

</div>

<h2>6.5 Derivation of the elliptical orbit</h2>

<p>Define the horizontal and vertical semi-axes:</p>

\[
A=
a\frac{\cosh(k(z_0+d))}{\sinh(kd)}
\]

\[
B=
a\frac{\sinh(k(z_0+d))}{\sinh(kd)}
\]

<p>The displacement equations become:</p>

\[
\xi=-A\cos\psi_0
\]

\[
\zeta=B\sin\psi_0
\]

<p>Divide each equation by its amplitude:</p>

\[
\frac{\xi}{A}=-\cos\psi_0
\]

\[
\frac{\zeta}{B}=\sin\psi_0
\]

<p>Square and add:</p>

\[
\frac{\xi^2}{A^2}
+
\frac{\zeta^2}{B^2}
=
\cos^2\psi_0+\sin^2\psi_0
\]

<p>Use the trigonometric identity:</p>

\[
\cos^2\psi_0+\sin^2\psi_0=1
\]

<p>Therefore, for a particle above the seabed:</p>

\[
\boxed{
\frac{\xi^2}{A^2}
+
\frac{\zeta^2}{B^2}
=1
}
\]

<p>This is the equation of an ellipse.</p>

<h2>6.6 Orbital aspect ratio</h2>

<p>Divide the vertical semi-axis by the horizontal semi-axis:</p>

\[
\frac BA
=
\frac{\sinh(k(z_0+d))}
{\cosh(k(z_0+d))}
\]

\[
\boxed{
\frac BA=\tanh(k(z_0+d))
}
\]

<p>Since the hyperbolic tangent is between zero and one for positive arguments, the horizontal semi-axis is at least as large as the vertical semi-axis.</p>

<p>At the seabed:</p>

\[
z_0=-d
\]

\[
B=0
\]

<p>The ellipse degenerates into a horizontal line.</p>

<h2>6.7 Deep-water circular trajectories</h2>

<div class="derivation">

<p>For deep water, away from the seabed:</p>

\[
\frac{\cosh(k(z_0+d))}{\sinh(kd)}
\rightarrow e^{kz_0}
\]

\[
\frac{\sinh(k(z_0+d))}{\sinh(kd)}
\rightarrow e^{kz_0}
\]

<p>Therefore:</p>

\[
\xi=-ae^{kz_0}\cos\psi_0
\]

\[
\zeta=ae^{kz_0}\sin\psi_0
\]

<p>Square and add:</p>

\[
\xi^2+\zeta^2
=
a^2e^{2kz_0}
(\cos^2\psi_0+\sin^2\psi_0)
\]

\[
\boxed{
\xi^2+\zeta^2=a^2e^{2kz_0}
}
\]

<p>This is the equation of a circle with radius:</p>

\[
\boxed{R=ae^{kz_0}}
\]

</div>

<p>For a rightward-propagating wave, particles rotate clockwise in the usual x-z drawing with z positive upwards.</p>

<h2>6.8 Shallow-water particle trajectories</h2>

<p>For small kd:</p>

\[
\cosh(k(z_0+d))\approx1
\]

\[
\sinh(kd)\approx kd
\]

<p>Therefore:</p>

\[
\boxed{A\approx\frac{a}{kd}}
\]

<p>Similarly:</p>

\[
\sinh(k(z_0+d))\approx k(z_0+d)
\]

\[
\boxed{
B\approx a\frac{z_0+d}{d}
}
\]

<p>The horizontal displacement amplitude can be much greater than the surface amplitude.</p>

<p>The vertical displacement decreases approximately linearly towards the bed.</p>

<h2>6.9 Interactive orbital motion laboratory</h2>

<div class="engineering-application">

<p>Change relative depth, particle elevation and phase to investigate orbital geometry.</p>

<label>Relative depth kd
<input id="orb-kd" type="range"
min="0.2" max="5" step="0.1" value="1.5">
</label>

<label>Fractional elevation above bed
<input id="orb-r" type="range"
min="0" max="1" step="0.01" value="0.6">
</label>

<label>Phase (degrees)
<input id="orb-phase" type="range"
min="0" max="360" value="45">
</label>

<svg viewBox="0 0 700 340" width="100%">

<path d="M30 170 H670 M350 20 V320"
stroke="#64748b" stroke-dasharray="5 5"/>

<ellipse id="orb-ellipse"
cx="350" cy="170" rx="110" ry="70"
stroke="#0891b2" stroke-width="3"
fill="#0891b2" fill-opacity=".08"/>

<circle cx="350" cy="170" r="4" fill="#64748b"/>

<circle id="orb-particle"
cx="272" cy="120" r="8" fill="#ea580c"/>

<line id="orb-velocity"
x1="272" y1="120" x2="320" y2="90"
stroke="#16a34a" stroke-width="3"/>

<g fill="currentColor" font-size="14">
<text x="640" y="160">ξ</text>
<text x="360" y="30">ζ</text>
<text x="360" y="190">Mean position</text>
<text x="30" y="320">Orange: particle | Green: velocity direction</text>
</g>

</svg>

<button onclick="
var q=Number(document.getElementById('orb-kd').value);
var r=Number(document.getElementById('orb-r').value);
var p=Number(document.getElementById('orb-phase').value)*Math.PI/180;
var A=Math.cosh(q*r)/Math.sinh(q);
var B=Math.sinh(q*r)/Math.sinh(q);
var scale=Math.min(100,250/A);
var rx=scale*A;
var ry=scale*B;
var x=350-rx*Math.cos(p);
var y=170-ry*Math.sin(p);
var ellipse=document.getElementById('orb-ellipse');
ellipse.setAttribute('rx',rx);
ellipse.setAttribute('ry',ry);
var particle=document.getElementById('orb-particle');
particle.setAttribute('cx',x);
particle.setAttribute('cy',y);
var line=document.getElementById('orb-velocity');
line.setAttribute('x1',x);
line.setAttribute('y1',y);
line.setAttribute('x2',x+0.45*rx*Math.sin(p));
line.setAttribute('y2',y-0.45*ry*Math.cos(p));
document.getElementById('orb-result').textContent=
'A/a = '+A.toFixed(4)+' | B/a = '+B.toFixed(4)+' | B/A = '+(B/A).toFixed(4);
">Update particle orbit</button>

<p id="orb-result">Adjust the parameters and update the orbit.</p>

<p>The diagram uses equal horizontal and vertical display scales for each individual orbit. The overall scale is adjusted automatically to fit the diagram.</p>

</div>

<h2>6.10 Orbital excursion</h2>

<p>The horizontal displacement amplitude is A.</p>

<p>The total horizontal distance between the two extreme particle positions is:</p>

\[
\boxed{L_{\mathrm{excursion}}=2A}
\]

<p>Since the horizontal velocity amplitude is:</p>

\[
U_m=\omega A
\]

<p>We obtain:</p>

\[
A=\frac{U_m}{\omega}
\]

\[
\boxed{
L_{\mathrm{excursion}}
=
\frac{U_mT}{\pi}
}
\]

<p>Orbital excursion is important when assessing the interaction of oscillatory flow with offshore structural members.</p>

<h2>6.11 Keulegan–Carpenter number</h2>

<p>For a cylindrical member of diameter D:</p>

\[
\boxed{KC=\frac{U_mT}{D}}
\]

<p>Substitute the displacement amplitude:</p>

\[
KC=\frac{\omega AT}{D}
\]

<p>Because angular frequency multiplied by period equals two pi:</p>

\[
\boxed{KC=\frac{2\pi A}{D}}
\]

<p>The KC number measures the relative importance of oscillatory excursion compared with member size.</p>

<p>It helps characterise flow separation, wake behaviour and the relative significance of drag and inertia forces.</p>

<h2>6.12 Velocity and acceleration relationships</h2>

<p>Using the displacement semi-axes:</p>

\[
u=\omega A\sin\psi_0
\]

\[
w=\omega B\cos\psi_0
\]

<p>Differentiate:</p>

\[
u_t=\omega^2A\cos\psi_0
\]

\[
w_t=-\omega^2B\sin\psi_0
\]

<p>Therefore:</p>

\[
\boxed{u_t=-\omega^2\xi}
\]

\[
\boxed{w_t=-\omega^2\zeta}
\]

<p>At first order, acceleration is directed towards the mean particle position, although its magnitude varies around an elliptical orbit.</p>

<h2>6.13 Worked example: Finite-depth particle orbit</h2>

<div class="worked-example">

<p>Consider:</p>

\[
a=1.5\ \mathrm m
\]

\[
T=10\ \mathrm s
\]

\[
d=40\ \mathrm m
\]

<p>Evaluate the particle motion at z = −20 m.</p>

<h3>Step 1: Angular frequency</h3>

\[
\omega=0.62832\ \mathrm{rad/s}
\]

<h3>Step 2: Solve dispersion</h3>

\[
k\approx0.0429\ \mathrm{m^{-1}}
\]

<h3>Step 3: Calculate depth arguments</h3>

\[
kd\approx1.716
\]

\[
k(z+d)\approx0.858
\]

<h3>Step 4: Horizontal semi-axis</h3>

\[
A=
1.5\frac{\cosh(0.858)}{\sinh(1.716)}
\]

\[
\boxed{A\approx0.78\ \mathrm m}
\]

<h3>Step 5: Vertical semi-axis</h3>

\[
B=
1.5\frac{\sinh(0.858)}{\sinh(1.716)}
\]

\[
\boxed{B\approx0.54\ \mathrm m}
\]

<h3>Step 6: Velocity amplitudes</h3>

\[
U_m=\omega A
\]

\[
\boxed{U_m\approx0.49\ \mathrm{m/s}}
\]

\[
W_m=\omega B
\]

\[
\boxed{W_m\approx0.34\ \mathrm{m/s}}
\]

<h3>Step 7: Horizontal acceleration amplitude</h3>

\[
|u_t|_{\max}=\omega^2A
\]

\[
\boxed{|u_t|_{\max}\approx0.31\ \mathrm{m/s^2}}
\]

</div>

<h2>6.14 Why first-order trajectories close</h2>

<p>Over one complete period:</p>

\[
\int_0^T u(x_0,z_0,t)\,dt=0
\]

\[
\int_0^T w(x_0,z_0,t)\,dt=0
\]

<p>Consequently, the first-order particle returns to its original position.</p>

<p>However, the exact particle experiences velocities at its moving position rather than its fixed mean position.</p>

<p>Retaining second-order terms produces a nonzero mean Lagrangian drift.</p>

<h2>6.15 Introduction to Stokes drift</h2>

<p>For a deep-water progressive wave, the leading-order Stokes drift is:</p>

\[
\boxed{
U_S=a^2\omega k e^{2kz}
}
\]

<p>It is directed along wave propagation.</p>

<p>The drift is a second-order effect because it is proportional to the square of wave amplitude.</p>

<p>It should not be confused with a prescribed Eulerian background current.</p>

<p>Higher-order wave theory and drift will be revisited in Chapter 10.</p>

<h2>6.16 Seabed orbital motion and sediment transport</h2>

<p>The horizontal orbital velocity amplitude at the seabed is:</p>

\[
\boxed{
U_b=\frac{a\omega}{\sinh(kd)}
}
\]

<p>For a fixed rough seabed, oscillatory motion produces a wave boundary layer and bed shear stress.</p>

<p>A commonly used engineering stress-amplitude model is:</p>

\[
\tau_{b,\max}
=
\frac12\rho f_w U_b^2
\]

<p>Here fw is an appropriately selected wave friction factor.</p>

<p>This relationship connects surface wave conditions to sediment mobilisation.</p>

<div class="warning">

<p>The inviscid Airy solution does not itself predict viscous bed shear stress. A separate boundary-layer or empirical friction model is required.</p>

</div>

<h2>6.17 Python: Plot particle trajectories</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import brentq

g = 9.81
T = 10.0
a = 1.5
d = 40.0

omega = 2*np.pi/T

def residual(k):
    return g*k*np.tanh(k*d)-omega**2

upper = max(
    omega**2/g,
    omega/np.sqrt(g*d),
    1/d
)

import math

for _ in range(100):
    value = residual(upper)

    if not math.isfinite(value):
        raise ArithmeticError("Non-finite residual")

    if value &gt;= 0:
        break

    upper *= 2

else:
    raise RuntimeError("Unable to bracket root")

k = brentq(residual,0,upper)

phase = np.linspace(0,2*np.pi,500)

fig,ax = plt.subplots()

for z0 in [-5,-15,-25,-35,-40]:

    A = (
        a*np.cosh(k*(z0+d))
        / np.sinh(k*d)
    )

    B = (
        a*np.sinh(k*(z0+d))
        / np.sinh(k*d)
    )

    xi = -A*np.cos(phase)

    zeta = B*np.sin(phase)

    ax.plot(
        xi,
        z0+zeta,
        label="z = %s m" % z0
    )

    ax.scatter(0,z0,s=10)

ax.axhline(
    -d,
    linestyle="--",
    label="Seabed"
)

ax.set_xlabel("Horizontal displacement (m)")
ax.set_ylabel("Elevation (m)")

ax.set_aspect("equal")
ax.grid(alpha=0.3)
ax.legend()

plt.show()
</code></pre>

<h2>6.18 Python: Animated particle orbit</h2>

<p>This program can be appended to the preceding calculation.</p>

<pre><code class="language-python">from matplotlib.animation import FuncAnimation

z0 = -20

A = (
    a*np.cosh(k*(z0+d))
    / np.sinh(k*d)
)

B = (
    a*np.sinh(k*(z0+d))
    / np.sinh(k*d)
)

fig,ax = plt.subplots()

ax.plot(
    -A*np.cos(phase),
    B*np.sin(phase),
    linestyle="--"
)

particle, = ax.plot([],[],"o")

ax.set_xlim(-1.5*A,1.5*A)
ax.set_ylim(-1.5*A,1.5*A)

ax.set_aspect("equal")
ax.grid(alpha=0.3)

ax.set_xlabel("Horizontal displacement (m)")
ax.set_ylabel("Vertical displacement (m)")

def update(frame):

    psi = 2*np.pi*frame/120

    xi = -A*np.cos(psi)

    zeta = B*np.sin(psi)

    particle.set_data([xi],[zeta])

    return particle,

animation = FuncAnimation(
    fig,
    update,
    frames=120,
    interval=40,
    blit=True
)

plt.show()
</code></pre>

<h2>6.19 Practice questions</h2>

<h3>Question 1</h3>

<p>Prove that first-order deep-water particle trajectories are circular.</p>

<details>
<summary>Reveal solution</summary>

\[
\xi=-ae^{kz}\cos\psi
\]

\[
\zeta=ae^{kz}\sin\psi
\]

<p>Squaring and adding gives:</p>

\[
\boxed{\xi^2+\zeta^2=a^2e^{2kz}}
\]

<p>The radius is constant for a given mean elevation.</p>

</details>

<h3>Question 2</h3>

<p>For a deep-water wave with amplitude 2 m and wavelength 100 m, calculate the orbital radius at 20 m below the surface.</p>

<details>
<summary>Reveal solution</summary>

\[
k=\frac{2\pi}{100}
\]

\[
R=2e^{-20(2\pi/100)}
\]

\[
\boxed{R\approx0.569\ \mathrm m}
\]

</details>

<h3>Question 3</h3>

<p>A horizontal velocity amplitude of 1.2 m/s acts on a cylinder of diameter 2 m. The wave period is 10 s. Calculate KC.</p>

<details>
<summary>Reveal solution</summary>

\[
KC=\frac{1.2(10)}2
\]

\[
\boxed{KC=6}
\]

</details>

<h3>Question 4</h3>

<p>Explain why particle trajectories flatten towards a horizontal seabed.</p>

<details>
<summary>Reveal solution</summary>

<p>Vertical motion is constrained by impermeability. The vertical displacement amplitude approaches zero at the bed, while the horizontal displacement can remain finite.</p>

</details>

<div class="chapter-summary">

\[
\xi=-A\cos\psi
\]

\[
\zeta=B\sin\psi
\]

\[
A=a\frac{\cosh(k(z+d))}{\sinh(kd)}
\]

\[
B=a\frac{\sinh(k(z+d))}{\sinh(kd)}
\]

\[
\frac{\xi^2}{A^2}+\frac{\zeta^2}{B^2}=1
\]

\[
\frac BA=\tanh(k(z+d))
\]

\[
KC=\frac{U_mT}{D}
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Wave pressure",
String.raw`

<h2>Chapter 7 — Wave-Induced Pressure and Structural Loading</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish absolute, gauge, hydrostatic and wave-induced pressure.</li>
<li>Derive the pressure response factor.</li>
<li>Understand pressure attenuation with depth.</li>
<li>Calculate pressure fluctuations at the seabed.</li>
<li>Recover wave amplitude from submerged pressure measurements.</li>
<li>Integrate pressure distributions to obtain forces and moments.</li>
<li>Understand the limitations of incident-wave loading calculations.</li>
</ul>
</div>

<h2>7.1 Pressure components</h2>

<p>The total absolute pressure beneath a linear progressive wave is:</p>

\[
p=p_0+p_h+p'
\]

<p>Where:</p>

<table>
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td>p0</td><td>Atmospheric pressure</td></tr>
<tr><td>ph</td><td>Hydrostatic pressure relative to atmosphere</td></tr>
<tr><td>p'</td><td>Oscillatory wave-induced pressure perturbation</td></tr>
</table>

<p>Hydrostatic pressure is:</p>

\[
p_h=-\rho gz
\]

<p>Since z is negative below the still water level, hydrostatic gauge pressure is positive.</p>

<h2>7.2 Derivation from unsteady Bernoulli</h2>

<div class="derivation">

<p>For inviscid irrotational flow:</p>

\[
\phi_t+
\frac12(u^2+w^2)
+\frac{p-p_0}{\rho}
+gz=0
\]

<p>Neglect the second-order velocity-squared term:</p>

\[
\phi_t+
\frac{p-p_0}{\rho}
+gz=0
\]

<p>Rearrange:</p>

\[
p=p_0-\rho gz-\rho\phi_t
\]

<p>The Airy velocity potential is:</p>

\[
\phi=
\frac{ag}{\omega}
\frac{\cosh(k(z+d))}{\cosh(kd)}
\cos\psi
\]

<p>Differentiate with respect to time:</p>

\[
\phi_t=
-ag
\frac{\cosh(k(z+d))}{\cosh(kd)}
\sin\psi
\]

<p>Therefore:</p>

\[
\boxed{
p=p_0-\rho gz+
\rho ga
\frac{\cosh(k(z+d))}{\cosh(kd)}
\sin\psi
}
\]

</div>

<h2>7.3 Pressure response factor</h2>

<p>Define:</p>

\[
\boxed{
K_p(z)=
\frac{\cosh(k(z+d))}{\cosh(kd)}
}
\]

<p>The wave-induced pressure becomes:</p>

\[
\boxed{p'=\rho gaK_p\sin\psi}
\]

<p>Since surface elevation is:</p>

\[
\eta=a\sin\psi
\]

<p>We can also write:</p>

\[
\boxed{p'=\rho gK_p\eta}
\]

<p>The pressure response factor is dimensionless and depends on wave number, water depth and sensor elevation.</p>

<h2>7.4 Pressure at the still water level</h2>

<p>At z = 0:</p>

\[
K_p(0)=1
\]

\[
p'(0)=\rho ga\sin\psi
\]

\[
\boxed{p'(0)=\rho g\eta}
\]

<p>This does not contradict the atmospheric-pressure condition at the actual moving free surface.</p>

<p>The still water level and instantaneous free surface are different locations.</p>

<p>At the actual surface, the first-order hydrostatic displacement correction balances the wave-induced pressure.</p>

<h2>7.5 Pressure at the seabed</h2>

<p>At z = −d:</p>

\[
\cosh(k(z+d))=\cosh(0)=1
\]

<p>Therefore:</p>

\[
\boxed{
K_{p,b}=\frac1{\cosh(kd)}
}
\]

\[
\boxed{
p'_b=
\frac{\rho ga}{\cosh(kd)}
\sin\psi
}
\]

<p>The pressure amplitude is:</p>

\[
\boxed{
P_b=\frac{\rho ga}{\cosh(kd)}
}
\]

<p>The peak-to-peak pressure range is:</p>

\[
\boxed{
\Delta p_b=
\frac{2\rho ga}{\cosh(kd)}
}
\]

<div class="exam-tip">

<p>Read pressure questions carefully. The amplitude is the maximum deviation from the mean. The peak-to-peak fluctuation is twice the amplitude.</p>

</div>

<h2>7.6 Deep-water pressure attenuation</h2>

<p>For deep water, away from the seabed:</p>

\[
K_p\approx e^{kz}
\]

<p>Therefore:</p>

\[
\boxed{
p'\approx\rho gae^{kz}\sin\psi
}
\]

<p>Shorter waves have larger wave numbers and their pressure fluctuations attenuate more rapidly with depth.</p>

<p>For example, at a depth equal to half a wavelength:</p>

\[
z=-\frac{\lambda}{2}
\]

\[
kz=-\pi
\]

\[
K_p\approx e^{-\pi}
\]

\[
\boxed{K_p\approx0.0432}
\]

<p>Only approximately 4.3% of the surface pressure amplitude remains under the deep-water approximation.</p>

<h2>7.7 Shallow-water pressure distribution</h2>

<p>For small kd:</p>

\[
\cosh(k(z+d))\approx1
\]

\[
\cosh(kd)\approx1
\]

<p>Hence:</p>

\[
K_p\approx1
\]

\[
\boxed{p'\approx\rho g\eta}
\]

<p>The pressure perturbation is approximately uniform over depth.</p>

<p>The total gauge pressure becomes approximately hydrostatic relative to the instantaneous surface:</p>

\[
\boxed{p-p_0\approx\rho g(\eta-z)}
\]

<h2>7.8 Interactive pressure attenuation</h2>

<div class="engineering-application">

<label>Relative depth kd
<input id="pressure-kd" type="range"
min="0.1" max="6" step="0.1" value="2"
oninput="
var q=Number(this.value);
var path='';
for(var i=0;i&lt;=100;i++){
var r=i/100;
var K=Math.cosh(q*(1-r))/Math.cosh(q);
var x=60+540*K;
var y=30+250*r;
path+=(i===0?'M':' L')+x+' '+y;
}
document.getElementById('pressure-path').setAttribute('d',path);
document.getElementById('pressure-info').textContent=
'kd = '+q.toFixed(1)+' | Seabed pressure response = '+(100/Math.cosh(q)).toFixed(2)+'%';
">
</label>

<svg viewBox="0 0 700 340" width="100%">

<g stroke="#94a3b8" stroke-opacity=".35">
<path d="M60 30 H600 M60 92.5 H600
M60 155 H600 M60 217.5 H600 M60 280 H600"/>
<path d="M195 30 V280 M330 30 V280
M465 30 V280 M600 30 V280"/>
</g>

<path d="M60 30 V280 H600"
stroke="#64748b" stroke-width="2" fill="none"/>

<path id="pressure-path"
d="M600 30 L204 280"
stroke="#0891b2" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14">
<text x="20" y="35">0</text>
<text x="10" y="285">−d</text>
<text x="55" y="300">0</text>
<text x="320" y="300">0.5</text>
<text x="590" y="300">1</text>
<text x="240" y="325">Pressure response Kp</text>
</g>

</svg>

<p id="pressure-info">Move the slider to calculate the pressure profile.</p>

<button onclick="
document.getElementById('pressure-kd').dispatchEvent(new Event('input'));
">Draw pressure profile</button>

</div>

<h2>7.9 Worked example: Tutorial Sheet 3</h2>

<div class="worked-example">

<p>A regular wave has:</p>

\[
T=5\ \mathrm s
\]

\[
d=10\ \mathrm m
\]

\[
a=0.5\ \mathrm m
\]

<p>Calculate phase velocity and seabed pressure fluctuations.</p>

<h3>Step 1: Angular frequency</h3>

\[
\omega=\frac{2\pi}{5}
=1.25664\ \mathrm{rad/s}
\]

<h3>Step 2: Dispersion solution</h3>

\[
k\approx0.1717\ \mathrm{m^{-1}}
\]

\[
\lambda\approx36.6\ \mathrm m
\]

<h3>Step 3: Phase velocity</h3>

\[
c=\frac{\lambda}{T}
\]

\[
\boxed{c\approx7.32\ \mathrm{m/s}}
\]

<h3>Step 4: Surface horizontal velocity amplitude</h3>

\[
U_m(0)=a\omega\coth(kd)
\]

\[
\boxed{U_m(0)\approx0.67\ \mathrm{m/s}}
\]

<p>The tutorial also evaluates the linear velocity expression at the crest elevation z = a, obtaining approximately 0.73 m/s.</p>

<p>That calculation extends the mean-water-domain solution above z = 0 and should be recognised as an additional approximation.</p>

<h3>Step 5: Seabed pressure response</h3>

\[
K_{p,b}=\frac1{\cosh(1.717)}
\]

\[
K_{p,b}\approx0.348
\]

<h3>Step 6: Pressure amplitude</h3>

<p>Using freshwater density of 1000 kg/m³:</p>

\[
P_b=
1000(9.81)(0.5)(0.348)
\]

\[
\boxed{P_b\approx1.71\ \mathrm{kPa}}
\]

<h3>Step 7: Peak-to-peak pressure</h3>

\[
\Delta p_b=2P_b
\]

\[
\boxed{\Delta p_b\approx3.42\ \mathrm{kPa}}
\]

<p>The wave propagation speed is much greater than the oscillatory particle velocity.</p>

</div>

<h2>7.10 Recovering wave height from pressure measurements</h2>

<p>Suppose a submerged pressure sensor measures the wave-induced pressure amplitude P.</p>

\[
P=\rho gaK_p
\]

<p>Rearrange:</p>

\[
\boxed{
a=\frac{P}{\rho gK_p}
}
\]

<p>Since wave height is twice the amplitude:</p>

\[
\boxed{
H=\frac{2P}{\rho gK_p}
}
\]

<p>If the measured quantity is peak-to-peak pressure:</p>

\[
\boxed{
H=\frac{\Delta p}{\rho gK_p}
}
\]

<p>For a seabed sensor:</p>

\[
\boxed{
H=\frac{\Delta p_b\cosh(kd)}{\rho g}
}
\]

<h2>7.11 Pressure measurement uncertainty</h2>

<p>Recovering surface elevation requires dividing the measured pressure by Kp.</p>

\[
\eta=\frac{p'}{\rho gK_p}
\]

<p>Therefore, small pressure measurement errors can become large surface elevation errors when Kp is small.</p>

<p>For example, if:</p>

\[
K_p=0.02
\]

<p>The pressure-to-surface correction amplifies the equivalent elevation noise by a factor of 50.</p>

<p>Practical wave measurement systems therefore require appropriate frequency filtering and pressure response corrections.</p>

<h2>7.12 Interactive pressure sensor calculator</h2>

<div class="engineering-application">

<label>Water density (kg/m³)
<input id="ps-rho" type="number" value="1025">
</label>

<label>Wave number (1/m)
<input id="ps-k" type="number" value="0.1717" step="0.0001">
</label>

<label>Water depth (m)
<input id="ps-d" type="number" value="10">
</label>

<label>Sensor elevation (m)
<input id="ps-z" type="number" value="-10">
</label>

<label>Measured peak-to-peak pressure (Pa)
<input id="ps-p" type="number" value="3500">
</label>

<button onclick="
var rho=Number(document.getElementById('ps-rho').value);
var k=Number(document.getElementById('ps-k').value);
var d=Number(document.getElementById('ps-d').value);
var z=Number(document.getElementById('ps-z').value);
var p=Number(document.getElementById('ps-p').value);
var out=document.getElementById('ps-result');
if(!Number.isFinite(rho+k+d+z+p)||rho&lt;=0||k&lt;=0||d&lt;=0||p&lt;0||z&lt;-d||z&gt;0){
out.textContent='Invalid sensor or wave parameters.';
return;
}
var K=Math.exp(k*z)*(1+Math.exp(-2*k*(z+d)))/(1+Math.exp(-2*k*d));
if(K===0){
out.textContent='Pressure response too small for reliable numerical inversion.';
return;
}
var H=p/(rho*9.81*K);
out.textContent=
'Pressure response = '+K.toFixed(5)+' | '+
'Wave height = '+H.toFixed(3)+' m | '+
'Amplitude = '+(H/2).toFixed(3)+' m | '+
'Correction factor = '+(1/K).toFixed(2);
">Recover wave height</button>

<p id="ps-result">Enter sensor measurements.</p>

</div>

<h2>7.13 Pressure integration over a vertical plane</h2>

<p>Consider a vertical plane of unit width extending from the seabed to the still water level.</p>

<p>For an illustrative incident-pressure calculation, neglect wave reflection and pressure on the opposite side.</p>

<p>Define the elevation above the seabed:</p>

\[
s=z+d
\]

<p>The integration limits become:</p>

\[
0\leq s\leq d
\]

<p>The incident wave pressure is:</p>

\[
p'(s,t)=
\rho ga
\frac{\cosh(ks)}{\cosh(kd)}
\sin\psi
\]

<svg viewBox="0 0 700 350" width="100%">

<rect x="400" y="45" width="35" height="265"
fill="#64748b"/>

<path d="M30 45 H400"
stroke="#0891b2" stroke-width="3"/>

<path d="M30 310 H650"
stroke="#a16207" stroke-width="4"/>

<path d="M400 45 L180 45
C220 100 280 190 340 310
L400 310 Z"
fill="#0891b2" fill-opacity=".15"
stroke="#0891b2" stroke-width="2"/>

<g stroke="#0891b2" stroke-width="2">
<path d="M190 65 H400"/>
<path d="M240 125 H400"/>
<path d="M285 185 H400"/>
<path d="M320 245 H400"/>
<path d="M338 295 H400"/>
</g>

<circle cx="417" cy="310" r="6" fill="#ea580c"/>

<g fill="currentColor" font-size="15">
<text x="90" y="25">Incident pressure distribution</text>
<text x="445" y="60">Vertical plane</text>
<text x="445" y="310">Moment reference</text>
<text x="45" y="65">SWL</text>
<text x="45" y="335">Seabed</text>
</g>

</svg>

<h2>7.14 Wave-induced horizontal force</h2>

<div class="derivation">

<p>The horizontal force per unit width is:</p>

\[
F'=\int_0^d p'(s,t)\,ds
\]

<p>Substitute:</p>

\[
F'=
\frac{\rho ga\sin\psi}{\cosh(kd)}
\int_0^d\cosh(ks)\,ds
\]

<p>Integrate:</p>

\[
\int\cosh(ks)\,ds
=
\frac{\sinh(ks)}k
\]

<p>Evaluate the limits:</p>

\[
F'=
\frac{\rho ga\sin\psi}{k\cosh(kd)}
\sinh(kd)
\]

<p>Therefore:</p>

\[
\boxed{
F'=
\frac{\rho ga}{k}
\tanh(kd)\sin\psi
}
\]

<p>The force amplitude per unit width is:</p>

\[
\boxed{
F'_m=\frac{\rho ga}{k}\tanh(kd)
}
\]

<p>Its units are N/m of plane width.</p>

</div>

<h2>7.15 Wave-induced overturning moment</h2>

<div class="derivation">

<p>The moment about the seabed is:</p>

\[
M'=\int_0^d s\,p'(s,t)\,ds
\]

<p>Substitute the pressure distribution:</p>

\[
M'=
\frac{\rho ga\sin\psi}{\cosh(kd)}
\int_0^d s\cosh(ks)\,ds
\]

<p>Use integration by parts:</p>

\[
\int f\,dg=fg-\int g\,df
\]

<p>Choose:</p>

\[
f=s
\]

\[
dg=\cosh(ks)\,ds
\]

<p>Then:</p>

\[
df=ds
\]

\[
g=\frac{\sinh(ks)}k
\]

<p>Therefore:</p>

\[
\int s\cosh(ks)\,ds
=
\frac{s\sinh(ks)}k
-
\frac{\cosh(ks)}{k^2}
\]

<p>Evaluate between zero and d:</p>

\[
\int_0^d s\cosh(ks)\,ds
=
\frac{d\sinh(kd)}k
-
\frac{\cosh(kd)-1}{k^2}
\]

<p>Substitute into the moment equation:</p>

\[
\boxed{
M'=
\rho ga
\left[
\frac{d\tanh(kd)}k
-
\frac{1-\operatorname{sech}(kd)}{k^2}
\right]\sin\psi
}
\]

<p>The moment amplitude is:</p>

\[
\boxed{
M'_m=
\rho ga
\left[
\frac{d\tanh(kd)}k
-
\frac{1-\operatorname{sech}(kd)}{k^2}
\right]
}
\]

<p>Its units are N·m per metre of plane width.</p>

</div>

<h2>7.16 Hydrostatic force and moment</h2>

<p>Using the elevation above the seabed:</p>

\[
p_h(s)=\rho g(d-s)
\]

<p>Integrate:</p>

\[
F_h=\rho g\int_0^d(d-s)\,ds
\]

\[
\boxed{F_h=\frac12\rho gd^2}
\]

<p>The hydrostatic moment about the seabed is:</p>

\[
M_h=\rho g\int_0^d s(d-s)\,ds
\]

\[
M_h=
\rho g
\left[
\frac{ds^2}{2}-\frac{s^3}{3}
\right]_0^d
\]

\[
\boxed{M_h=\frac16\rho gd^3}
\]

<p>The hydrostatic resultant acts at:</p>

\[
\frac{M_h}{F_h}
=
\frac d3
\]

<p>above the seabed.</p>

<h2>7.17 Worked example: Incident pressure moment</h2>

<div class="worked-example">

<p>Consider the illustrative wave transformation conditions from Tutorial Sheet 4:</p>

\[
d=12\ \mathrm m
\]

\[
a\approx1.47\ \mathrm m
\]

\[
k\approx0.0828\ \mathrm{m^{-1}}
\]

<p>Use freshwater density of 1000 kg/m³ for comparison with the tutorial calculation.</p>

<h3>Hydrostatic moment</h3>

\[
M_h=
\frac{1000(9.81)(12)^3}{6}
\]

\[
\boxed{
M_h\approx2825\ \mathrm{kN\,m/m}
}
\]

<h3>Wave-induced moment amplitude</h3>

\[
M'_m=
\rho ga
\left[
\frac{d\tanh(kd)}k
-
\frac{1-\operatorname{sech}(kd)}{k^2}
\right]
\]

\[
\boxed{
M'_m\approx852\ \mathrm{kN\,m/m}
}
\]

<h3>Maximum combined moment</h3>

\[
M_{\max}=M_h+M'_m
\]

\[
\boxed{
M_{\max}\approx3677\ \mathrm{kN\,m/m}
}
\]

<h3>Wave contribution</h3>

\[
\frac{M'_m}{M_{\max}}\times100
\]

\[
\boxed{\text{Wave contribution}\approx23.2\%}
\]

<p>Small differences arise from rounding the wave amplitude and wave number.</p>

</div>

<div class="warning">

<p>These force and moment equations integrate an undisturbed incident-wave pressure field over a vertical plane. They are not a complete solution for an impermeable reflecting wall.</p>

<p>A real wall modifies the wave field. Reflection, diffraction, pressure on both sides, wave run-up and nonlinear effects may need to be considered.</p>

</div>

<h2>7.18 Python: Numerical pressure integration</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import trapezoid

rho = 1000.0
g = 9.81
d = 12.0
a = 1.47
k = 0.0828

s = np.linspace(0,d,5000)

p_h = rho*g*(d-s)

p_wave = (
    rho*g*a
    * np.cosh(k*s)
    / np.cosh(k*d)
)

F_h = trapezoid(p_h,s)

F_wave = trapezoid(p_wave,s)

M_h = trapezoid(p_h*s,s)

M_wave = trapezoid(p_wave*s,s)

F_exact = (
    rho*g*a
    * np.tanh(k*d)/k
)

M_exact = rho*g*a*(
    d*np.tanh(k*d)/k
    - (1-1/np.cosh(k*d))/k**2
)

assert np.isclose(
    F_wave,F_exact,
    rtol=1e-6
)

assert np.isclose(
    M_wave,M_exact,
    rtol=1e-6
)

print("Hydrostatic force:",F_h)
print("Wave force amplitude:",F_wave)

print("Hydrostatic moment:",M_h)
print("Wave moment amplitude:",M_wave)

plt.plot(
    p_h/1000,
    s,
    label="Hydrostatic"
)

plt.plot(
    p_wave/1000,
    s,
    label="Wave pressure amplitude"
)

plt.plot(
    (p_h+p_wave)/1000,
    s,
    label="Combined at crest phase"
)

plt.xlabel("Gauge pressure (kPa)")
plt.ylabel("Elevation above seabed (m)")

plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>7.19 Practice questions</h2>

<h3>Question 1</h3>

<p>A pressure sensor records a peak-to-peak pressure fluctuation of 4000 Pa. The pressure response factor is 0.4 and water density is 1000 kg/m³. Calculate wave height.</p>

<details>
<summary>Reveal solution</summary>

\[
H=\frac{4000}{1000(9.81)(0.4)}
\]

\[
\boxed{H\approx1.019\ \mathrm m}
\]

</details>

<h3>Question 2</h3>

<p>Explain why short-period waves are more difficult to recover using deep pressure sensors.</p>

<details>
<summary>Reveal solution</summary>

<p>Shorter-period waves generally have larger wave numbers at a given depth. Their pressure response factors become smaller, increasing attenuation and amplifying measurement noise during surface-elevation reconstruction.</p>

</details>

<h3>Question 3</h3>

<p>Derive the hydrostatic moment about the seabed for a vertical plane of unit width.</p>

<details>
<summary>Reveal solution</summary>

\[
M_h=\rho g\int_0^d s(d-s)\,ds
\]

\[
M_h=
\rho g\left[
\frac{ds^2}{2}-\frac{s^3}{3}
\right]_0^d
\]

\[
\boxed{M_h=\frac{\rho gd^3}{6}}
\]

</details>

<div class="chapter-summary">

\[
p=p_0-\rho gz+\rho gaK_p\sin\psi
\]

\[
K_p=\frac{\cosh(k(z+d))}{\cosh(kd)}
\]

\[
\Delta p_b=\frac{2\rho ga}{\cosh(kd)}
\]

\[
H=\frac{\Delta p}{\rho gK_p}
\]

\[
F'_m=\frac{\rho ga}{k}\tanh(kd)
\]

\[
M'_m=
\rho ga
\left[
\frac{d\tanh(kd)}k
-
\frac{1-\operatorname{sech}(kd)}{k^2}
\right]
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Energy and group velocity",
String.raw`

<h2>Chapter 8 — Wave Energy, Energy Flux and Group Velocity</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Derive gravitational potential energy associated with a wave.</li>
<li>Derive wave kinetic energy through depth integration.</li>
<li>Understand equipartition of wave energy.</li>
<li>Distinguish energy per unit area from energy per wavelength.</li>
<li>Derive group velocity using wave superposition.</li>
<li>Derive group velocity from the dispersion relation.</li>
<li>Derive energy flux using pressure work.</li>
<li>Calculate available wave power.</li>
<li>Understand the foundation of wave shoaling.</li>
</ul>
</div>

<h2>8.1 What energy does a wave carry?</h2>

<p>Surface gravity waves carry two principal forms of mechanical energy.</p>

<p>Potential energy arises because the water surface is displaced from its equilibrium position.</p>

<p>Kinetic energy arises because fluid particles move beneath the wave.</p>

\[
\boxed{E=E_P+E_K}
\]

<p>For linear progressive gravity waves, the mean kinetic and potential energy contributions are equal.</p>

<h2>8.2 Distinguishing energy quantities</h2>

<table>
<tr><th>Quantity</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>E</td><td>Mean wave energy per horizontal area</td><td>J/m²</td></tr>
<tr><td>Eλ</td><td>Energy in one wavelength per unit crest width</td><td>J/m</td></tr>
<tr><td>P</td><td>Energy transmission rate per unit crest width</td><td>W/m</td></tr>
<tr><td>cg</td><td>Group velocity</td><td>m/s</td></tr>
</table>

<p>These quantities are related but are not interchangeable.</p>

<h2>8.3 Gravitational potential energy</h2>

<div class="derivation">

<p>Consider a vertical water column with unit horizontal area.</p>

<p>The gravitational potential energy relative to the still water surface is:</p>

\[
E_P(x,t)=
\int_0^\eta\rho gz\,dz
\]

<p>Integrate:</p>

\[
E_P(x,t)=
\rho g\left[\frac{z^2}{2}\right]_0^\eta
\]

\[
\boxed{
E_P(x,t)=\frac12\rho g\eta^2
}
\]

<p>Substitute the regular wave elevation:</p>

\[
\eta=a\sin\psi
\]

\[
E_P(x,t)=
\frac12\rho ga^2\sin^2\psi
\]

<p>The average of sine squared over one complete wave period is:</p>

\[
\overline{\sin^2\psi}=\frac12
\]

<p>Therefore:</p>

\[
\boxed{
\overline{E_P}=\frac14\rho ga^2
}
\]

</div>

<p>This is mean potential energy per unit horizontal area.</p>

<p>In one wavelength per unit crest width:</p>

\[
\boxed{
E_{P,\lambda}=\frac14\rho ga^2\lambda
}
\]

<h2>8.4 Kinetic energy of a fluid element</h2>

<p>For a fluid element of dimensions dx and dz with unit crest width:</p>

\[
dm=\rho\,dx\,dz
\]

<p>The kinetic energy is:</p>

\[
dE_K=
\frac12dm(u^2+w^2)
\]

\[
dE_K=
\frac12\rho(u^2+w^2)\,dx\,dz
\]

<p>To leading nonzero order, integrate over the mean water depth because the velocities squared are already second order in wave amplitude.</p>

<h2>8.5 Derivation of mean kinetic energy</h2>

<div class="derivation">

<p>Start with:</p>

\[
\overline{E_K}
=
\frac{\rho}{2}
\int_{-d}^{0}
\overline{u^2+w^2}\,dz
\]

<p>The velocity components are:</p>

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

<p>Square each component:</p>

\[
u^2=
\frac{a^2\omega^2}{\sinh^2(kd)}
\cosh^2(k(z+d))\sin^2\psi
\]

\[
w^2=
\frac{a^2\omega^2}{\sinh^2(kd)}
\sinh^2(k(z+d))\cos^2\psi
\]

<p>Average over a wave period:</p>

\[
\overline{\sin^2\psi}
=
\overline{\cos^2\psi}
=\frac12
\]

<p>Therefore:</p>

\[
\overline{u^2+w^2}
=
\frac{a^2\omega^2}{2\sinh^2(kd)}
\left[
\cosh^2(k(z+d))
+
\sinh^2(k(z+d))
\right]
\]

<p>Use the hyperbolic identity:</p>

\[
\cosh^2 q+\sinh^2 q=\cosh(2q)
\]

<p>Substitute:</p>

\[
\overline{E_K}
=
\frac{\rho a^2\omega^2}
{4\sinh^2(kd)}
\int_{-d}^{0}
\cosh(2k(z+d))\,dz
\]

<p>Integrate:</p>

\[
\int\cosh(2k(z+d))\,dz
=
\frac{\sinh(2k(z+d))}{2k}
\]

<p>Evaluate the limits:</p>

\[
\overline{E_K}
=
\frac{\rho a^2\omega^2}
{4\sinh^2(kd)}
\frac{\sinh(2kd)}{2k}
\]

<p>Use:</p>

\[
\sinh(2kd)=2\sinh(kd)\cosh(kd)
\]

<p>Then:</p>

\[
\overline{E_K}
=
\frac{\rho a^2\omega^2}{4k}
\frac{\cosh(kd)}{\sinh(kd)}
\]

<p>Substitute the dispersion relation:</p>

\[
\omega^2=
gk\frac{\sinh(kd)}{\cosh(kd)}
\]

<p>All wave-number and hyperbolic terms cancel.</p>

\[
\boxed{
\overline{E_K}=\frac14\rho ga^2
}
\]

</div>

<p>Therefore, the kinetic energy in one wavelength per unit crest width is:</p>

\[
\boxed{
E_{K,\lambda}=
\frac14\rho ga^2\lambda
}
\]

<h2>8.6 Equipartition of wave energy</h2>

<p>The mean kinetic and potential energy contributions are equal:</p>

\[
\overline{E_K}=\overline{E_P}
\]

<p>Consequently:</p>

\[
E=
\frac14\rho ga^2+
\frac14\rho ga^2
\]

\[
\boxed{E=\frac12\rho ga^2}
\]

<p>Using wave height H = 2a:</p>

\[
a^2=\frac{H^2}{4}
\]

\[
\boxed{E=\frac18\rho gH^2}
\]

<p>This is the mean energy density of a regular linear wave.</p>

<svg viewBox="0 0 700 160" width="100%">

<rect x="30" y="45" width="320" height="60"
fill="#2563eb" rx="4"/>

<rect x="350" y="45" width="320" height="60"
fill="#0891b2" rx="4"/>

<g fill="white" font-size="17"
text-anchor="middle">
<text x="190" y="70">Potential energy</text>
<text x="190" y="92">50%</text>
<text x="510" y="70">Kinetic energy</text>
<text x="510" y="92">50%</text>
</g>

<text x="350" y="140" fill="currentColor"
text-anchor="middle" font-size="15">
Mean total mechanical wave energy
</text>

</svg>

<div class="warning">

<p>The regular-wave energy expression uses the height of a monochromatic wave. For an irregular sea described by spectral significant wave height Hm0, the corresponding linear energy density is rho g Hm0 squared divided by 16.</p>

</div>

<h2>8.7 Phase velocity versus group velocity</h2>

<p>Phase velocity describes the propagation speed of an individual crest or another point of constant phase.</p>

\[
c=\frac{\omega}{k}
\]

<p>Group velocity describes the propagation speed of the envelope of a narrow-band wave group.</p>

\[
\boxed{c_g=\frac{d\omega}{dk}}
\]

<p>For linear gravity waves without a background current, group velocity is also the energy transport velocity.</p>

<h2>8.8 Derivation using two-wave superposition</h2>

<div class="derivation">

<p>Consider two waves of equal amplitude with slightly different frequencies and wave numbers:</p>

\[
\eta_1=a\cos(\omega_1t-k_1x)
\]

\[
\eta_2=a\cos(\omega_2t-k_2x)
\]

<p>The total elevation is:</p>

\[
\eta=\eta_1+\eta_2
\]

<p>Use the trigonometric identity:</p>

\[
\cos A+\cos B=
2\cos\left(\frac{A-B}{2}\right)
\cos\left(\frac{A+B}{2}\right)
\]

<p>Define mean frequency and wave number:</p>

\[
\bar\omega=\frac{\omega_1+\omega_2}{2}
\]

\[
\bar k=\frac{k_1+k_2}{2}
\]

<p>Define the differences:</p>

\[
\Delta\omega=\omega_1-\omega_2
\]

\[
\Delta k=k_1-k_2
\]

<p>The superposition becomes:</p>

\[
\boxed{
\eta=
2a
\cos\left(
\frac{\Delta\omega t-\Delta kx}{2}
\right)
\cos(\bar\omega t-\bar kx)
}
\]

<p>The rapidly oscillating carrier is:</p>

\[
\cos(\bar\omega t-\bar kx)
\]

<p>The slowly varying envelope is:</p>

\[
2a\cos\left(
\frac{\Delta\omega t-\Delta kx}{2}
\right)
\]

<p>Follow a point of constant envelope phase:</p>

\[
\Delta\omega\,dt-\Delta k\,dx=0
\]

<p>Therefore:</p>

\[
c_g=\frac{\Delta\omega}{\Delta k}
\]

<p>In the narrow-band limit:</p>

\[
\boxed{c_g=\frac{d\omega}{dk}}
\]

</div>

<h2>8.9 Interactive wave group</h2>

<div class="engineering-application">

<p>This illustration uses two nearby deep-water wave numbers and their corresponding dispersion frequencies.</p>

<svg viewBox="0 0 700 300" width="100%">

<path d="M20 145 H680"
stroke="#64748b" stroke-dasharray="5 5"/>

<path id="group-upper"
d="M20 145 L680 145"
stroke="#ea580c" stroke-width="2"
stroke-dasharray="6 4" fill="none"/>

<path id="group-lower"
d="M20 145 L680 145"
stroke="#ea580c" stroke-width="2"
stroke-dasharray="6 4" fill="none"/>

<path id="group-wave"
d="M20 145 L680 145"
stroke="#0891b2" stroke-width="2.5"
fill="none"/>

<g fill="currentColor" font-size="14">
<text x="25" y="25">Carrier waves</text>
<text x="500" y="25" fill="#ea580c">Group envelope</text>
<text x="25" y="280">Horizontal distance →</text>
</g>

</svg>

<label>Time (s)
<input id="group-time" type="range"
min="0" max="120" step="1" value="0"
oninput="
var t=Number(this.value);
var k1=0.070;
var k2=0.060;
var w1=Math.sqrt(9.81*k1);
var w2=Math.sqrt(9.81*k2);
var wave='';
var upper='';
var lower='';
for(var i=0;i&lt;=660;i+=2){
var x=1200*i/660;
var eta=Math.cos(w1*t-k1*x)+Math.cos(w2*t-k2*x);
var env=2*Math.abs(Math.cos(((w1-w2)*t-(k1-k2)*x)/2));
var prefix=i===0?'M':' L';
wave+=prefix+(20+i)+' '+(145-45*eta);
upper+=prefix+(20+i)+' '+(145-45*env);
lower+=prefix+(20+i)+' '+(145+45*env);
}
document.getElementById('group-wave').setAttribute('d',wave);
document.getElementById('group-upper').setAttribute('d',upper);
document.getElementById('group-lower').setAttribute('d',lower);
document.getElementById('group-result').textContent=
'Time = '+t+' s | Envelope speed = '+((w1-w2)/(k1-k2)).toFixed(3)+' m/s | Carrier phase speed = '+((w1+w2)/(k1+k2)).toFixed(3)+' m/s';
">
</label>

<button onclick="
document.getElementById('group-time').dispatchEvent(new Event('input'));
">Draw wave group</button>

<p id="group-result">Move the time slider to observe propagation.</p>

</div>

<h2>8.10 Derivation of finite-depth group velocity</h2>

<div class="derivation">

<p>Start with the dispersion relation:</p>

\[
\omega^2=gk\tanh(kd)
\]

<p>Differentiate both sides with respect to k while holding depth constant.</p>

<p>Left-hand side:</p>

\[
\frac{d}{dk}(\omega^2)
=
2\omega\frac{d\omega}{dk}
\]

<p>Right-hand side using the product rule:</p>

\[
\frac{d}{dk}[gk\tanh(kd)]
=
g\tanh(kd)+gkd\operatorname{sech}^2(kd)
\]

<p>Therefore:</p>

\[
2\omega c_g=
g\tanh(kd)+gkd\operatorname{sech}^2(kd)
\]

<p>Rearrange:</p>

\[
c_g=
\frac{g}{2\omega}
\left[
\tanh(kd)+kd\operatorname{sech}^2(kd)
\right]
\]

<p>Factor out the hyperbolic tangent:</p>

\[
c_g=
\frac{g\tanh(kd)}{2\omega}
\left[
1+
\frac{kd\operatorname{sech}^2(kd)}
{\tanh(kd)}
\right]
\]

<p>From dispersion:</p>

\[
g\tanh(kd)=\frac{\omega^2}{k}
\]

<p>Therefore:</p>

\[
c_g=
\frac{\omega}{2k}
\left[
1+
\frac{kd}
{\sinh(kd)\cosh(kd)}
\right]
\]

<p>Use:</p>

\[
\sinh(2kd)=
2\sinh(kd)\cosh(kd)
\]

<p>Hence:</p>

\[
\boxed{
c_g=
\frac{\omega}{2k}
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

<p>Since phase velocity is omega divided by k:</p>

\[
\boxed{
c_g=
\frac c2
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

</div>

<h2>8.11 Group velocity factor</h2>

<p>Define:</p>

\[
n=\frac{c_g}{c}
\]

<p>Therefore:</p>

\[
\boxed{
n=
\frac12
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

<p>For classical linear gravity waves in still water:</p>

\[
\frac12\leq n\leq1
\]

<h2>8.12 Deep-water group velocity</h2>

<p>For large kd:</p>

\[
\frac{2kd}{\sinh(2kd)}\rightarrow0
\]

<p>Therefore:</p>

\[
\boxed{c_g=\frac c2}
\]

<p>Using the deep-water phase velocity:</p>

\[
\boxed{
c_g=\frac{gT}{4\pi}
}
\]

<p>Individual crests propagate at approximately twice the speed of the group envelope.</p>

<h2>8.13 Shallow-water group velocity</h2>

<p>For small kd:</p>

\[
\sinh(2kd)\approx2kd
\]

<p>Therefore:</p>

\[
\frac{2kd}{\sinh(2kd)}\approx1
\]

\[
c_g\approx\frac c2(1+1)
\]

\[
\boxed{c_g\approx c\approx\sqrt{gd}}
\]

<p>The wave crests and group envelope propagate at approximately the same speed.</p>

<h2>8.14 Worked example: Tutorial Sheet 4</h2>

<div class="worked-example">

<p>A narrow-band group of waves has a representative period of 6 seconds.</p>

<h3>Case A: Water depth 100 m</h3>

\[
\omega=\frac{2\pi}{6}
=1.0472\ \mathrm{rad/s}
\]

\[
k\approx0.1118\ \mathrm{m^{-1}}
\]

\[
kd\approx11.18
\]

<p>This is effectively deep water.</p>

\[
c=\frac{\omega}{k}
\]

\[
\boxed{c\approx9.37\ \mathrm{m/s}}
\]

\[
\boxed{c_g\approx4.68\ \mathrm{m/s}}
\]

\[
\boxed{\frac{c_g}{c}\approx0.5}
\]

<h3>Case B: Water depth 6 m</h3>

<p>The period remains unchanged.</p>

<p>Solve:</p>

\[
1.0472^2=9.81k\tanh(6k)
\]

\[
k\approx0.1537\ \mathrm{m^{-1}}
\]

\[
c\approx6.81\ \mathrm{m/s}
\]

\[
kd\approx0.922
\]

<p>Calculate the group factor:</p>

\[
n=
\frac12
\left[
1+\frac{1.844}{\sinh(1.844)}
\right]
\]

\[
n\approx0.799
\]

<p>Therefore:</p>

\[
\boxed{c_g\approx5.44\ \mathrm{m/s}}
\]

<p>The individual crests slow down as the group enters shallower water, but the group velocity increases in this particular transformation.</p>

<p>The ratio cg/c is not constant because it depends on relative depth.</p>

</div>

<h2>8.15 Energy flux from pressure work</h2>

<p>Wave energy is transferred across a vertical section through the work done by oscillatory pressure forces.</p>

<p>The leading-order mean energy flux per unit crest width is:</p>

\[
\boxed{
P=\int_{-d}^{0}\overline{p'u}\,dz
}
\]

<p>The pressure perturbation is:</p>

\[
p'=
\rho ga
\frac{\cosh(k(z+d))}{\cosh(kd)}
\sin\psi
\]

<p>The horizontal velocity is:</p>

\[
u=
a\omega
\frac{\cosh(k(z+d))}{\sinh(kd)}
\sin\psi
\]

<p>Multiply:</p>

\[
p'u=
\frac{\rho ga^2\omega}
{\cosh(kd)\sinh(kd)}
\cosh^2(k(z+d))\sin^2\psi
\]

<p>Average over one period:</p>

\[
\overline{p'u}=
\frac{\rho ga^2\omega}
{2\cosh(kd)\sinh(kd)}
\cosh^2(k(z+d))
\]

<p>Use the identity:</p>

\[
2\sinh(kd)\cosh(kd)=\sinh(2kd)
\]

<p>Then:</p>

\[
P=
\frac{\rho ga^2\omega}{\sinh(2kd)}
\int_{-d}^{0}
\cosh^2(k(z+d))\,dz
\]

<h2>8.16 Evaluating the energy flux integral</h2>

<div class="derivation">

<p>Use:</p>

\[
\cosh^2 q=\frac{1+\cosh(2q)}2
\]

<p>Therefore:</p>

\[
\int_{-d}^{0}
\cosh^2(k(z+d))\,dz
=
\frac d2+
\frac{\sinh(2kd)}{4k}
\]

<p>Substitute:</p>

\[
P=
\frac{\rho ga^2\omega}{\sinh(2kd)}
\left[
\frac d2+
\frac{\sinh(2kd)}{4k}
\right]
\]

<p>Rearrange:</p>

\[
\boxed{
P=
\frac{\rho ga^2\omega}{4k}
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

<p>Recognise that:</p>

\[
E=\frac12\rho ga^2
\]

<p>And:</p>

\[
c_g=
\frac{\omega}{2k}
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
\]

<p>Therefore:</p>

\[
\boxed{P=Ec_g}
\]

</div>

<p>This establishes that the mean energy flux is equal to the mean energy density multiplied by group velocity.</p>

<h2>8.17 Units of wave power</h2>

\[
[E]=\mathrm{J/m^2}
\]

\[
[c_g]=\mathrm{m/s}
\]

<p>Therefore:</p>

\[
[P]=
\frac{\mathrm J}{\mathrm{m^2}}
\frac{\mathrm m}{\mathrm s}
\]

\[
\boxed{[P]=\mathrm{W/m}}
\]

<p>This is power per unit crest width, not the total power of an entire wave field.</p>

<p>For a crest width B under uniform wave conditions:</p>

\[
P_{\mathrm{total}}=PB
\]

<p>The power actually captured by a device depends on its capture width, hydrodynamic response, efficiency and operating conditions.</p>

<h2>8.18 Deep-water wave power</h2>

<p>For a regular wave:</p>

\[
E=\frac18\rho gH^2
\]

<p>In deep water:</p>

\[
c_g=\frac{gT}{4\pi}
\]

<p>Therefore:</p>

\[
\boxed{
P=
\frac{\rho g^2H^2T}{32\pi}
}
\]

<p>For an irregular deep-water sea described by spectral significant wave height Hm0 and energy period Te:</p>

\[
\boxed{
P=
\frac{\rho g^2H_{m0}^2T_e}{64\pi}
}
\]

<p>Do not interchange the regular-wave and irregular-wave formulas.</p>

<h2>8.19 Worked example: Wave energy device</h2>

<div class="worked-example">

<p>From Tutorial Sheet 4:</p>

\[
T=12\ \mathrm s
\]

\[
H=4\ \mathrm m
\]

\[
d=50\ \mathrm m
\]

<p>Use freshwater density of 1000 kg/m³ to compare with the tutorial result.</p>

<h3>Step 1: Wave amplitude</h3>

\[
a=\frac H2=2\ \mathrm m
\]

<h3>Step 2: Angular frequency</h3>

\[
\omega=\frac{2\pi}{12}
=0.5236\ \mathrm{rad/s}
\]

<h3>Step 3: Solve dispersion</h3>

\[
k\approx0.0306\ \mathrm{m^{-1}}
\]

<h3>Step 4: Energy density</h3>

\[
E=\frac18(1000)(9.81)(4)^2
\]

\[
\boxed{E=19620\ \mathrm{J/m^2}}
\]

<h3>Step 5: Group velocity</h3>

\[
c_g=
\frac{\omega}{2k}
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
\]

\[
c_g\approx11.0\ \mathrm{m/s}
\]

<h3>Step 6: Energy flux</h3>

\[
P=Ec_g
\]

\[
\boxed{P\approx215\ \mathrm{kW/m}}
\]

<p>The tutorial obtains approximately 212 kW/m using its rounded wave number of 0.031 per metre. Retaining more precision in the dispersion solution gives approximately 215 kW/m.</p>

</div>

<h2>8.20 Interactive wave power calculator</h2>

<div class="engineering-application">

<label>Regular wave height (m)
<input id="energy-H" type="number" value="4" min="0">
</label>

<label>Wave period (s)
<input id="energy-T" type="number" value="12" min="0.1">
</label>

<label>Water depth (m)
<input id="energy-d" type="number" value="50" min="0.1">
</label>

<label>Water density (kg/m³)
<input id="energy-rho" type="number" value="1025">
</label>

<button onclick="
var H=Number(document.getElementById('energy-H').value);
var T=Number(document.getElementById('energy-T').value);
var d=Number(document.getElementById('energy-d').value);
var rho=Number(document.getElementById('energy-rho').value);
var out=document.getElementById('energy-result');
if(!Number.isFinite(H+T+d+rho)||H&lt;0||T&lt;=0||d&lt;=0||rho&lt;=0){
out.textContent='Enter valid positive parameters.';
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
var c=omega/k;
var n=0.5*(1+(q&gt;350?0:2*q/Math.sinh(2*q)));
var cg=n*c;
var E=rho*g*H*H/8;
var P=E*cg;
out.textContent=
'Wavelength = '+(2*Math.PI/k).toFixed(3)+' m | '+
'Phase speed = '+c.toFixed(3)+' m/s | '+
'Group speed = '+cg.toFixed(3)+' m/s | '+
'Group factor = '+n.toFixed(4)+' | '+
'Energy density = '+E.toFixed(2)+' J/m² | '+
'Wave power = '+(P/1000).toFixed(3)+' kW/m';
">Calculate wave energy and power</button>

<p id="energy-result">Enter the wave conditions.</p>

</div>

<h2>8.21 Introduction to energy conservation and shoaling</h2>

<p>Consider waves propagating over slowly varying bathymetry without significant reflection, dissipation, breaking, current or changes in crest width.</p>

<p>The energy flux per unit crest width is conserved:</p>

\[
E_1c_{g1}=E_2c_{g2}
\]

<p>Since:</p>

\[
E=\frac18\rho gH^2
\]

<p>For constant density:</p>

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

<p>Rearrange:</p>

\[
\boxed{
\frac{H_2}{H_1}
=
\sqrt{\frac{c_{g1}}{c_{g2}}}
}
\]

<p>This is the foundation of the shoaling coefficient.</p>

<p>Wave height does not necessarily increase monotonically as depth decreases because group velocity itself can initially increase.</p>

<p>Chapter 9 develops this process in detail.</p>

<h2>8.22 Python: Wave energy and group velocity</h2>

<pre><code class="language-python">import numpy as np
from scipy.optimize import brentq


def wave_energy(T,H,d,rho=1025,g=9.81):

    inputs = np.array(
        [T,H,d,rho,g],
        dtype=float
    )

    if not np.all(np.isfinite(inputs)):
        raise ValueError("Inputs must be finite")

    if min(T,d,rho,g) &lt;= 0 or H &lt; 0:
        raise ValueError("Invalid parameters")

    omega = 2*np.pi/T

    def residual(k):
        return (
            g*k*np.tanh(k*d)
            - omega**2
        )

    upper = max(
        omega**2/g,
        omega/np.sqrt(g*d),
        1/d
    )

    import math

    for _ in range(100):
        value = residual(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

    k = brentq(
        residual,
        0,
        upper
    )

    q = k*d

    c = omega/k

    correction = (
        0.0 if q &gt; 350
        else 2*q/np.sinh(2*q)
    )

    n = 0.5*(1+correction)

    cg = n*c

    E = rho*g*H**2/8

    return {
        "k": k,
        "wavelength": 2*np.pi/k,
        "phase_velocity": c,
        "group_velocity": cg,
        "group_factor": n,
        "potential_energy": E/2,
        "kinetic_energy": E/2,
        "total_energy": E,
        "energy_flux": E*cg
    }


result = wave_energy(
    T=12,
    H=4,
    d=50,
    rho=1000
)

for key,value in result.items():
    print(key,value)
</code></pre>

<h2>8.23 Python: Phase and group velocity versus depth</h2>

<p>Use the function defined in the preceding section.</p>

<pre><code class="language-python">import matplotlib.pyplot as plt

depths = np.geomspace(
    0.5,
    500,
    300
)

phase_speed = []
group_speed = []
group_factor = []

for depth in depths:

    wave = wave_energy(
        T=8,
        H=2,
        d=depth
    )

    phase_speed.append(
        wave["phase_velocity"]
    )

    group_speed.append(
        wave["group_velocity"]
    )

    group_factor.append(
        wave["group_factor"]
    )

plt.figure()

plt.plot(
    depths,
    phase_speed,
    label="Phase velocity"
)

plt.plot(
    depths,
    group_speed,
    label="Group velocity"
)

plt.xscale("log")
plt.xlabel("Water depth (m)")
plt.ylabel("Velocity (m/s)")

plt.grid(alpha=0.3)
plt.legend()

plt.figure()

plt.plot(depths,group_factor)

plt.axhline(
    0.5,
    linestyle="--",
    label="Deep-water limit"
)

plt.axhline(
    1.0,
    linestyle="--",
    label="Shallow-water limit"
)

plt.xscale("log")
plt.xlabel("Water depth (m)")
plt.ylabel("Group velocity factor")

plt.legend()
plt.grid(alpha=0.3)

plt.show()
</code></pre>

<h2>8.24 Python: Verify kinetic energy by integration</h2>

<pre><code class="language-python">from scipy.integrate import trapezoid

rho = 1025
g = 9.81

T = 10
H = 3
a = H/2
d = 30

wave = wave_energy(T,H,d,rho,g)

k = wave["k"]

omega = 2*np.pi/T

z = np.linspace(-d,0,10000)

U = (
    a*omega
    * np.cosh(k*(z+d))
    / np.sinh(k*d)
)

W = (
    a*omega
    * np.sinh(k*(z+d))
    / np.sinh(k*d)
)

KE_density = (
    rho*(U**2+W**2)/4
)

KE_numerical = trapezoid(
    KE_density,z
)

KE_exact = rho*g*a**2/4

print("Numerical KE:",KE_numerical)
print("Analytical KE:",KE_exact)

assert np.isclose(
    KE_numerical,
    KE_exact,
    rtol=1e-6
)

print("Kinetic energy verification passed.")
</code></pre>

<h2>8.25 Practice questions</h2>

<h3>Question 1</h3>

<p>A regular wave has a height of 3 m in seawater of density 1025 kg/m³. Calculate mean kinetic, potential and total energy densities.</p>

<details>
<summary>Reveal solution</summary>

\[
E=\frac18(1025)(9.81)(3)^2
\]

\[
\boxed{E\approx11312\ \mathrm{J/m^2}}
\]

\[
\boxed{
E_K=E_P\approx5656\ \mathrm{J/m^2}
}
\]

</details>

<h3>Question 2</h3>

<p>A deep-water wave has a period of 10 seconds. Calculate phase and group velocity.</p>

<details>
<summary>Reveal solution</summary>

\[
c=\frac{9.81(10)}{2\pi}
\]

\[
\boxed{c\approx15.61\ \mathrm{m/s}}
\]

\[
\boxed{c_g\approx7.81\ \mathrm{m/s}}
\]

</details>

<h3>Question 3</h3>

<p>A regular wave has energy density of 20,000 J/m² and group velocity of 8 m/s. Calculate energy flux.</p>

<details>
<summary>Reveal solution</summary>

\[
P=Ec_g
\]

\[
P=20000(8)
\]

\[
\boxed{P=160\ \mathrm{kW/m}}
\]

</details>

<h3>Question 4</h3>

<p>Explain why energy flux is not generally calculated using phase velocity.</p>

<details>
<summary>Reveal solution</summary>

<p>Phase velocity describes the movement of individual crests. Energy is transported with the group velocity in classical linear gravity-wave theory. These velocities differ in dispersive conditions.</p>

</details>

<h3>Question 5</h3>

<p>A wave travels into a region where group velocity decreases from 8 m/s to 5 m/s. Assuming energy flux conservation, calculate the ratio of final to initial wave height.</p>

<details>
<summary>Reveal solution</summary>

\[
\frac{H_2}{H_1}
=
\sqrt{\frac85}
\]

\[
\boxed{\frac{H_2}{H_1}\approx1.265}
\]

<p>The wave height increases by approximately 26.5%.</p>

</details>

<div class="chapter-summary">

\[
E_P=E_K=\frac14\rho ga^2
\]

\[
E=\frac12\rho ga^2
=\frac18\rho gH^2
\]

\[
c_g=\frac{d\omega}{dk}
\]

\[
c_g=
\frac c2
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
\]

\[
c_{g,\mathrm{deep}}=\frac c2
\]

\[
c_{g,\mathrm{shallow}}\approx c
\]

\[
P=Ec_g
\]

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Shoaling",
String.raw`

<h2>Chapter 9 — Wave Shoaling, Refraction and Breaking</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand wave transformation over varying bathymetry.</li>
<li>Derive the shoaling coefficient from energy conservation.</li>
<li>Explain why wave height does not always increase towards shore.</li>
<li>Derive Snell's law for wave refraction.</li>
<li>Combine shoaling and refraction coefficients.</li>
<li>Understand depth-limited wave breaking.</li>
<li>Implement a numerical coastal wave transformation model.</li>
</ul>
</div>

<h2>9.1 Physical introduction</h2>

<p>When an ocean wave approaches a coastline, decreasing water depth changes its propagation characteristics.</p>

<p>The wave interacts increasingly with the seabed. Its wavelength, phase velocity, group velocity, amplitude and direction can change.</p>

<p>The transformation processes include:</p>

<table>
<tr><th>Process</th><th>Physical meaning</th></tr>
<tr><td>Shoaling</td><td>Amplitude change associated with changing group velocity.</td></tr>
<tr><td>Refraction</td><td>Change in propagation direction due to spatial variation in phase velocity.</td></tr>
<tr><td>Diffraction</td><td>Lateral redistribution of wave energy around obstacles.</td></tr>
<tr><td>Reflection</td><td>Redirection of energy back towards the incident region.</td></tr>
<tr><td>Breaking</td><td>Loss of wave stability and dissipation of organised wave energy.</td></tr>
<tr><td>Bottom friction</td><td>Energy dissipation through seabed interaction.</td></tr>
</table>

<svg viewBox="0 0 760 330" width="100%">
<path d="M20 285 L180 285 L700 100 L740 100 L740 320 L20 320 Z"
fill="#a16207" fill-opacity=".35"/>
<path d="M20 285 L180 285 L700 100 L740 100"
stroke="#a16207" stroke-width="3" fill="none"/>
<path d="M20 100
Q60 65 100 100
T180 100
Q215 65 250 100
T320 100
Q345 60 370 100
T420 100
Q440 48 460 100
T500 100
Q515 40 530 100
T560 100
Q575 25 590 100
T620 100
L700 100"
fill="none" stroke="#0891b2" stroke-width="3"/>
<path d="M20 100 H700" stroke="#64748b" stroke-dasharray="5 5"/>
<g fill="currentColor" font-size="14">
<text x="25" y="35">Offshore waves</text>
<text x="290" y="35">Shoaling region</text>
<text x="580" y="18">Breaking region</text>
<text x="40" y="310">Deep water</text>
<text x="420" y="270">Sloping seabed</text>
<text x="240" y="145">Propagation direction →</text>
</g>
</svg>

<p>The diagram is conceptual and not a calculated wave profile.</p>

<h2>9.2 Assumptions of classical shoaling theory</h2>

<div class="definition">
<ul>
<li>Linear progressive gravity waves.</li>
<li>Stationary bathymetry varying gradually over distance.</li>
<li>No significant wave reflection.</li>
<li>No wave breaking or bottom-friction losses.</li>
<li>No background current.</li>
<li>Constant water density.</li>
<li>Initially consider constant wave crest width.</li>
</ul>
</div>

<p>These assumptions allow us to conserve wave energy flux.</p>

<h2>9.3 Conservation of wave frequency</h2>

<p>For propagation over stationary bathymetry, the absolute angular frequency remains constant.</p>

\[
\omega_1=\omega_2
\]

\[
T_1=T_2
\]

<p>However, the local dispersion relation changes with depth:</p>

\[
\omega^2=gk(x)\tanh(k(x)d(x))
\]

<p>Consequently:</p>

\[
\lambda(x)=\frac{2\pi}{k(x)}
\]

\[
c(x)=\frac{\omega}{k(x)}
\]

<p>As depth decreases, wave number increases and wavelength decreases.</p>

<h2>9.4 Derivation of the shoaling coefficient</h2>

<div class="derivation">

<p>The mean energy density of a regular wave is:</p>

\[
E=\frac18\rho gH^2
\]

<p>Energy flux per unit crest width is:</p>

\[
P=Ec_g
\]

<p>Under the stated assumptions:</p>

\[
P_1=P_2
\]

<p>Therefore:</p>

\[
E_1c_{g1}=E_2c_{g2}
\]

<p>Substitute the energy expressions:</p>

\[
\frac18\rho gH_1^2c_{g1}
=
\frac18\rho gH_2^2c_{g2}
\]

<p>Cancel the common factors:</p>

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

<p>Divide by the initial wave height squared and final group velocity:</p>

\[
\frac{H_2^2}{H_1^2}
=
\frac{c_{g1}}{c_{g2}}
\]

<p>Taking the positive square root:</p>

\[
\boxed{
\frac{H_2}{H_1}
=
\sqrt{\frac{c_{g1}}{c_{g2}}}
}
\]

<p>Define the shoaling coefficient:</p>

\[
\boxed{
K_s=\sqrt{\frac{c_{g1}}{c_{g2}}}
}
\]

\[
\boxed{H_2=K_sH_1}
\]

</div>

<h2>9.5 Shoaling relative to deep water</h2>

<p>In deep water:</p>

\[
c_0=\frac{gT}{2\pi}
\]

\[
c_{g0}=\frac{gT}{4\pi}
\]

<p>At finite depth:</p>

\[
c_g=nc
\]

\[
n=\frac12
\left(1+\frac{2kd}{\sinh(2kd)}\right)
\]

<p>Therefore:</p>

\[
\boxed{
K_s=\sqrt{\frac{c_0}{2nc}}
}
\]

<p>Since period remains constant:</p>

\[
\frac{c_0}{c}=\frac{k}{k_0}
\]

<p>From dispersion:</p>

\[
k_0=k\tanh(kd)
\]

<p>Hence:</p>

\[
\boxed{
K_s=
\left[
\tanh(kd)
\left(
1+\frac{2kd}{\sinh(2kd)}
\right)
\right]^{-1/2}
}
\]

<h2>9.6 Why wave height initially decreases</h2>

<p>It is tempting to assume that all waves grow continuously as they approach shore.</p>

<p>However, group velocity initially increases as waves move from deep water into certain intermediate-depth conditions.</p>

<p>Since:</p>

\[
H\propto c_g^{-1/2}
\]

<p>An increase in group velocity produces a decrease in wave height.</p>

<p>At smaller depths, group velocity eventually decreases and the wave height increases.</p>

<div class="exam-tip">

<p>Phase velocity decreases towards shallower water, but group velocity does not necessarily decrease monotonically. Shoaling depends on group velocity, not phase velocity alone.</p>

</div>

<h2>9.7 Shallow-water shoaling law</h2>

<div class="derivation">

<p>In shallow water:</p>

\[
c_g\approx\sqrt{gd}
\]

<p>Substitute into energy flux conservation:</p>

\[
H^2\sqrt{gd}=\text{constant}
\]

<p>Since gravity is constant:</p>

\[
H^2d^{1/2}=\text{constant}
\]

<p>Taking the square root:</p>

\[
\boxed{Hd^{1/4}=\text{constant}}
\]

<p>Therefore:</p>

\[
\boxed{H\propto d^{-1/4}}
\]

<p>Between two shallow-water locations:</p>

\[
\boxed{
H_2=H_1
\left(\frac{d_1}{d_2}\right)^{1/4}
}
\]

</div>

<p>This is commonly called Green's law for constant-width long-wave propagation.</p>

<p>It cannot be extrapolated indefinitely towards zero water depth because nonlinearity, breaking and other processes become important.</p>

<h2>9.8 Worked example: Shallow-water amplification</h2>

<div class="worked-example">

<p>A long wave has height 0.8 m at a depth of 16 m. Assuming both locations satisfy shallow-water conditions, estimate its height at a depth of 4 m.</p>

\[
H_2=0.8
\left(\frac{16}{4}\right)^{1/4}
\]

\[
H_2=0.8(4^{1/4})
\]

\[
H_2=0.8\sqrt2
\]

\[
\boxed{H_2=1.131\ \mathrm m}
\]

<p>The wave height increases by approximately 41.4%.</p>

</div>

<h2>9.9 Wave refraction</h2>

<p>Consider a wave approaching straight, parallel depth contours at an oblique angle.</p>

<p>The portion of the wave crest entering shallower water slows down before the remaining portion.</p>

<p>The wave crest rotates, causing the propagation direction to become more closely aligned with the depth-contour normal.</p>

<svg viewBox="0 0 700 350" width="100%">
<rect x="20" y="20" width="660" height="310"
fill="#0891b2" fill-opacity=".06"/>
<g stroke="#64748b" stroke-dasharray="6 5">
<path d="M20 110 H680"/>
<path d="M20 190 H680"/>
<path d="M20 270 H680"/>
</g>
<g stroke="#0891b2" stroke-width="3" fill="none">
<path d="M80 35 L180 110 L220 190 L240 270 L250 330"/>
<path d="M250 35 L350 110 L390 190 L410 270 L420 330"/>
<path d="M420 35 L520 110 L560 190 L580 270 L590 330"/>
</g>
<g stroke="#ea580c" stroke-width="2">
<path d="M105 65 L180 35"/>
<path d="M210 150 L290 110"/>
<path d="M240 235 L330 215"/>
</g>
<g fill="currentColor" font-size="14">
<text x="25" y="15">Deep water</text>
<text x="25" y="345">Shallow water</text>
<text x="510" y="105">Depth contour</text>
<text x="480" y="300">Blue: wave rays</text>
</g>
</svg>

<h2>9.10 Derivation of Snell's law</h2>

<div class="derivation">

<p>Let the x-axis be normal to the depth contours and the y-axis parallel to them.</p>

<p>Define the propagation angle theta relative to the contour normal.</p>

\[
k_x=k\cos\theta
\]

\[
k_y=k\sin\theta
\]

<p>For stationary bathymetry that varies only in x, the along-contour wave-number component remains constant.</p>

\[
k_1\sin\theta_1
=
k_2\sin\theta_2
\]

<p>Using:</p>

\[
k=\frac{\omega}{c}
\]

<p>Substitute:</p>

\[
\frac{\omega}{c_1}\sin\theta_1
=
\frac{\omega}{c_2}\sin\theta_2
\]

<p>Cancel the constant frequency:</p>

\[
\boxed{
\frac{\sin\theta_1}{c_1}
=
\frac{\sin\theta_2}{c_2}
}
\]

<p>This is Snell's law for waves.</p>

<p>Rearrange:</p>

\[
\boxed{
\theta_2=
\sin^{-1}
\left(
\frac{c_2}{c_1}\sin\theta_1
\right)
}
\]

</div>

<h2>9.11 Worked example: Refraction angle</h2>

<div class="worked-example">

<p>A wave travels at 12 m/s and approaches the depth contours at 45 degrees relative to their normal. Its phase velocity decreases to 6 m/s.</p>

\[
\sin\theta_2=
\frac6{12}\sin45^\circ
\]

\[
\sin\theta_2=0.35355
\]

\[
\boxed{\theta_2=20.70^\circ}
\]

<p>The wave propagation direction becomes more nearly perpendicular to the depth contours.</p>

</div>

<h2>9.12 Energy conservation in a ray tube</h2>

<p>Consider two neighbouring wave rays enclosing a tube of width b measured perpendicular to the propagation direction.</p>

<p>The total energy flux through the tube is:</p>

\[
P_{\mathrm{tube}}=Ec_gb
\]

<p>In the absence of dissipation and reflection:</p>

\[
E_1c_{g1}b_1=E_2c_{g2}b_2
\]

<p>Substitute the regular-wave energy density:</p>

\[
H_1^2c_{g1}b_1
=
H_2^2c_{g2}b_2
\]

<p>Therefore:</p>

\[
\boxed{
H_2=H_1
\sqrt{\frac{c_{g1}}{c_{g2}}}
\sqrt{\frac{b_1}{b_2}}
}
\]

<p>Define the refraction coefficient:</p>

\[
\boxed{K_r=\sqrt{\frac{b_1}{b_2}}}
\]

<p>The combined transformation is:</p>

\[
\boxed{H_2=H_1K_sK_r}
\]

<h2>9.13 Refraction over parallel contours</h2>

<p>For straight parallel depth contours, conservation of the normal component of energy flux gives:</p>

\[
E_1c_{g1}\cos\theta_1
=
E_2c_{g2}\cos\theta_2
\]

<p>Therefore:</p>

\[
\boxed{
K_r=
\sqrt{\frac{\cos\theta_1}{\cos\theta_2}}
}
\]

<p>The combined shoaling and refraction relationship becomes:</p>

\[
\boxed{
H_2=
H_1
\sqrt{
\frac{c_{g1}\cos\theta_1}
{c_{g2}\cos\theta_2}
}
}
\]

<h2>9.14 Wave focusing and defocusing</h2>

<p>Where wave rays converge, the ray tube becomes narrower and energy density can increase.</p>

<p>Where rays diverge, the energy spreads over a larger crest width and wave height can decrease.</p>

<p>Complex bathymetry can therefore produce local regions of elevated wave loading.</p>

<p>Ray theory becomes unreliable near caustics, where neighbouring rays intersect. Diffraction and more complete wave models are then required.</p>

<h2>9.15 Wave breaking</h2>

<p>As a wave becomes steeper, the assumptions of linear wave theory eventually fail.</p>

<p>Wave breaking converts organised wave energy into turbulence, currents, air entrainment and other forms of motion.</p>

<p>A commonly used approximate depth-limited breaking criterion is:</p>

\[
\boxed{H_b=\gamma_b d_b}
\]

<p>A representative breaker index is:</p>

\[
\gamma_b\approx0.78
\]

<p>This is an empirical engineering approximation, not a universal constant.</p>

<p>Another approximate criterion is the Miche limiting steepness:</p>

\[
\boxed{
\frac{H_{\max}}{\lambda}
\approx0.142\tanh(kd)
}
\]

<p>In deep water:</p>

\[
\frac{H_{\max}}{\lambda}\approx0.142
\]

<p>In shallow water, the Miche expression approaches a depth-proportional limit.</p>

<h2>9.16 Types of breaking waves</h2>

<table>
<tr><th>Type</th><th>Characteristics</th></tr>
<tr><td>Spilling</td><td>Gradual dissipation through foam and turbulence at the crest.</td></tr>
<tr><td>Plunging</td><td>The crest curls forward and forms an overturning jet.</td></tr>
<tr><td>Collapsing</td><td>The lower wave face collapses without a fully developed plunging jet.</td></tr>
<tr><td>Surging</td><td>The wave runs rapidly up a steep beach with relatively limited crest overturning.</td></tr>
</table>

<p>The surf similarity parameter is often used to help characterise breaking behaviour:</p>

\[
\boxed{
\xi_0=
\frac{\tan\beta}
{\sqrt{H_0/\lambda_0}}
}
\]

<p>Here beta is the beach slope angle. Classification thresholds depend on the particular formulation and experimental conditions.</p>

<h2>9.17 Interactive shoaling and refraction laboratory</h2>

<div class="engineering-application">

<label>Initial wave height (m)
<input id="sh-H" type="number" value="2">
</label>

<label>Period (s)
<input id="sh-T" type="number" value="10">
</label>

<label>Initial depth (m)
<input id="sh-d1" type="number" value="100">
</label>

<label>Final depth (m)
<input id="sh-d2" type="number" value="8">
</label>

<label>Initial angle to contour normal (degrees)
<input id="sh-angle" type="number" value="30">
</label>

<button onclick="
var H=Number(document.getElementById('sh-H').value);
var T=Number(document.getElementById('sh-T').value);
var d1=Number(document.getElementById('sh-d1').value);
var d2=Number(document.getElementById('sh-d2').value);
var angle=Number(document.getElementById('sh-angle').value);
var out=document.getElementById('sh-result');
if(![H,T,d1,d2,angle].every(Number.isFinite)||Math.min(H,T,d1,d2)&lt;=0||Math.abs(angle)&gt;=90){
out.textContent='Invalid inputs.';
return;
}
var w=2*Math.PI/T;
var g=9.81;
function wave(d){
var lo=0;
var hi=Math.max(w*w/g,w/Math.sqrt(g*d),1/d);
while(g*hi*Math.tanh(hi*d)&lt;w*w){hi*=2;}
for(var i=0;i&lt;100;i++){
var m=(lo+hi)/2;
if(g*m*Math.tanh(m*d)&gt;w*w){hi=m;}else{lo=m;}
}
var k=(lo+hi)/2;
var q=k*d;
var c=w/k;
var n=0.5*(1+(q&gt;350?0:2*q/Math.sinh(2*q)));
return {k:k,c:c,cg:n*c};
}
var a=wave(d1);
var b=wave(d2);
var t1=angle*Math.PI/180;
var s=b.c/a.c*Math.sin(t1);
if(Math.abs(s)&gt;=1){
out.textContent='No forward transmitted ray under this simplified model.';
return;
}
var t2=Math.asin(s);
var Ks=Math.sqrt(a.cg/b.cg);
var Kr=Math.sqrt(Math.cos(t1)/Math.cos(t2));
var H2=H*Ks*Kr;
out.textContent=
'Final wavelength = '+(2*Math.PI/b.k).toFixed(2)+' m | '+
'Final angle = '+(t2*180/Math.PI).toFixed(2)+' degrees | '+
'Ks = '+Ks.toFixed(4)+' | Kr = '+Kr.toFixed(4)+' | '+
'Predicted height = '+H2.toFixed(3)+' m | '+
'Breaking index H/d = '+(H2/d2).toFixed(3)+
(H2/d2&gt;=0.78?' | Warning: depth-limited breaking likely.':'');
">Calculate wave transformation</button>

<p id="sh-result">Enter the offshore and coastal conditions.</p>

</div>

<h2>9.18 Python: Coastal wave transformation</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import brentq

g = 9.81
T = 10.0
H0 = 2.0
d0 = 100.0
theta0 = np.deg2rad(30)

omega = 2*np.pi/T

def wave_properties(d):

    def residual(k):
        return g*k*np.tanh(k*d)-omega**2

    upper = max(
        omega**2/g,
        omega/np.sqrt(g*d),
        1/d
    )

    import math

    for _ in range(100):
        value = residual(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

    k = brentq(residual,0,upper)

    q = k*d

    c = omega/k

    n = 0.5*(
        1+(0 if q &gt; 350
        else 2*q/np.sinh(2*q))
    )

    return k,c,n*c

k0,c0,cg0 = wave_properties(d0)

depths = np.linspace(d0,0.5,500)

heights = []
angles = []
wavelengths = []

for d in depths:

    k,c,cg = wave_properties(d)

    theta = np.arcsin(
        c/c0*np.sin(theta0)
    )

    Ks = np.sqrt(cg0/cg)

    Kr = np.sqrt(
        np.cos(theta0)/np.cos(theta)
    )

    H = H0*Ks*Kr

    heights.append(H)

    angles.append(np.rad2deg(theta))

    wavelengths.append(2*np.pi/k)

heights = np.array(heights)

breaking_limit = 0.78*depths

breaking = np.flatnonzero(
    heights &gt;= breaking_limit
)

plt.plot(
    depths,
    heights,
    label="Conservative wave height"
)

plt.plot(
    depths,
    breaking_limit,
    linestyle="--",
    label="Depth-limited breaking criterion"
)

if breaking.size:

    i = breaking[0]

    print("Approximate breaking depth:",
          depths[i])

    print("Predicted breaking height:",
          heights[i])

    plt.scatter(
        depths[i],
        heights[i],
        label="Estimated breaking onset"
    )

plt.gca().invert_xaxis()

plt.xlabel("Water depth (m)")
plt.ylabel("Wave height (m)")

plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<div class="warning">

<p>This model estimates pre-breaking wave transformation. Predictions beyond the breaking point are not physically valid without an energy dissipation model.</p>

</div>

<h2>9.19 Examination questions</h2>

<h3>Question 1</h3>

<p>Derive the shoaling coefficient from conservation of wave energy flux.</p>

<details>
<summary>Reveal solution</summary>

\[
E_1c_{g1}=E_2c_{g2}
\]

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

\[
\boxed{
K_s=\sqrt{\frac{c_{g1}}{c_{g2}}}
}
\]

</details>

<h3>Question 2</h3>

<p>Group velocity decreases from 10 m/s to 6 m/s. The initial wave height is 2 m. Determine the transformed height without refraction.</p>

<details>
<summary>Reveal solution</summary>

\[
H_2=2\sqrt{\frac{10}{6}}
\]

\[
\boxed{H_2=2.582\ \mathrm m}
\]

</details>

<h3>Question 3</h3>

<p>Estimate the depth-limited breaking height at a depth of 3 m.</p>

<details>
<summary>Reveal solution</summary>

\[
H_b=0.78(3)
\]

\[
\boxed{H_b\approx2.34\ \mathrm m}
\]

</details>

<div class="chapter-summary">

\[
K_s=\sqrt{\frac{c_{g1}}{c_{g2}}}
\]

\[
\frac{\sin\theta}{c}=\text{constant}
\]

\[
K_r=\sqrt{\frac{b_1}{b_2}}
\]

\[
H_2=H_1K_sK_r
\]

\[
H\propto d^{-1/4}
\]

\[
H_b\approx0.78d_b
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Stokes waves",
String.raw`

<h2>Chapter 10 — Nonlinear Wave Theory and Stokes Waves</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Identify the limitations of linear wave theory.</li>
<li>Understand perturbation expansions.</li>
<li>Derive second-order free-surface boundary conditions.</li>
<li>Derive the deep-water second-order Stokes surface profile.</li>
<li>Understand finite-depth nonlinear amplification.</li>
<li>Calculate crest elevation and trough depth.</li>
<li>Derive the leading-order Stokes drift.</li>
<li>Select an appropriate engineering wave theory.</li>
</ul>
</div>

<h2>10.1 Limitations of Airy wave theory</h2>

<p>Linear wave theory assumes that wave amplitude is sufficiently small for nonlinear terms to be neglected.</p>

<p>The linear surface profile is sinusoidal:</p>

\[
\eta=a\cos\theta
\]

<p>For this chapter, use the crest-centred phase convention:</p>

\[
\theta=kx-\omega t
\]

<p>This is equivalent to the earlier sine convention after a phase shift.</p>

<p>Linear theory predicts equal crest elevation and trough depth.</p>

\[
\eta_{\max}=a
\]

\[
\eta_{\min}=-a
\]

<p>Real steep waves generally exhibit sharper, higher crests and broader, shallower troughs.</p>

<h2>10.2 Wave steepness</h2>

<p>The principal deep-water nonlinearity parameter is:</p>

\[
\boxed{\epsilon=ka}
\]

<p>Using:</p>

\[
k=\frac{2\pi}{\lambda}
\]

\[
a=\frac H2
\]

<p>We obtain:</p>

\[
\boxed{
\epsilon=\frac{\pi H}{\lambda}
}
\]

<p>Linear theory is asymptotically valid when this parameter is small and finite-depth nonlinear effects are also weak.</p>

<h2>10.3 Perturbation expansion</h2>

<p>Instead of solving the complete nonlinear equations directly, Stokes theory expands the solution into successive orders of wave amplitude.</p>

\[
\eta=\eta_1+\eta_2+\eta_3+\cdots
\]

\[
\phi=\phi_1+\phi_2+\phi_3+\cdots
\]

<p>The subscripts represent perturbation order.</p>

<p>First-order quantities are proportional to a, second-order quantities to a squared, and so on, with the appropriate dimensional coefficients.</p>

<p>Each order is determined by collecting terms of equal asymptotic magnitude.</p>

<h2>10.4 Exact free-surface boundary conditions</h2>

<p>The exact kinematic condition at the moving free surface is:</p>

\[
\boxed{
\eta_t+\phi_x\eta_x=\phi_z
\quad\text{at }z=\eta
}
\]

<p>The exact dynamic condition, neglecting surface tension, is:</p>

\[
\boxed{
\phi_t+
\frac12(\phi_x^2+\phi_z^2)
+g\eta=0
\quad\text{at }z=\eta
}
\]

<p>These conditions are nonlinear because:</p>

<ul>
<li>The velocity is evaluated at the unknown moving surface.</li>
<li>The kinematic condition contains products of unknown quantities.</li>
<li>The dynamic condition contains velocity-squared terms.</li>
</ul>

<h2>10.5 Taylor expansion about the mean surface</h2>

<p>For any sufficiently smooth quantity F:</p>

\[
F(x,\eta,t)
=
F(x,0,t)
+\eta F_z(x,0,t)
+\frac{\eta^2}{2}F_{zz}(x,0,t)
+\cdots
\]

<p>Apply this expansion to the free-surface velocity and potential derivatives.</p>

<p>Retain terms up to second order.</p>

<h2>10.6 First-order boundary conditions</h2>

<p>Collecting first-order terms gives:</p>

\[
\boxed{\eta_{1t}=\phi_{1z}}
\]

\[
\boxed{\phi_{1t}+g\eta_1=0}
\]

<p>These are the familiar linear Airy conditions evaluated at z = 0.</p>

<h2>10.7 Second-order kinematic condition</h2>

<div class="derivation">

<p>Start from:</p>

\[
\eta_t+\phi_x\eta_x=\phi_z(x,\eta,t)
\]

<p>Expand the right-hand side:</p>

\[
\phi_z(x,\eta,t)
=
\phi_{1z}+\phi_{2z}
+\eta_1\phi_{1zz}+\cdots
\]

<p>Expand the left-hand side:</p>

\[
\eta_{1t}+\eta_{2t}
+\phi_{1x}\eta_{1x}+\cdots
\]

<p>Cancel the first-order condition.</p>

\[
\eta_{2t}+\phi_{1x}\eta_{1x}
=
\phi_{2z}+\eta_1\phi_{1zz}
\]

<p>Rearrange:</p>

\[
\boxed{
\eta_{2t}-\phi_{2z}
=
\eta_1\phi_{1zz}
-\phi_{1x}\eta_{1x}
}
\]

<p>All potential derivatives on the right are evaluated at z = 0.</p>

</div>

<h2>10.8 Second-order dynamic condition</h2>

<div class="derivation">

<p>Expand the dynamic boundary condition:</p>

\[
\phi_{1t}+\phi_{2t}
+\eta_1\phi_{1tz}
+\frac12
(\phi_{1x}^2+\phi_{1z}^2)
+g\eta_1+g\eta_2=0
\]

<p>Cancel the first-order terms:</p>

\[
\phi_{1t}+g\eta_1=0
\]

<p>Therefore:</p>

\[
\boxed{
\phi_{2t}+g\eta_2
=
-\eta_1\phi_{1tz}
-\frac12
(\phi_{1x}^2+\phi_{1z}^2)
}
\]

</div>

<h2>10.9 Deep-water first-order solution</h2>

<p>Using the crest-centred phase convention:</p>

\[
\eta_1=a\cos\theta
\]

\[
\phi_1=
\frac{ag}{\omega}
e^{kz}\sin\theta
\]

<p>The deep-water dispersion relation is:</p>

\[
\omega^2=gk
\]

<p>Therefore:</p>

\[
\phi_1=
\frac{a\omega}{k}
e^{kz}\sin\theta
\]

<p>At the mean water surface:</p>

\[
\phi_{1x}=a\omega\cos\theta
\]

\[
\phi_{1z}=a\omega\sin\theta
\]

\[
\phi_{1zz}=ak\omega\sin\theta
\]

\[
\phi_{1tz}=-a\omega^2\cos\theta
\]

\[
\eta_{1x}=-ak\sin\theta
\]

<h2>10.10 Derivation of the second harmonic</h2>

<div class="derivation">

<p>Substitute the first-order solution into the second-order kinematic condition:</p>

\[
\eta_{2t}-\phi_{2z}
=
a^2k\omega\cos\theta\sin\theta
+
a^2k\omega\cos\theta\sin\theta
\]

<p>Use the double-angle identity:</p>

\[
2\sin\theta\cos\theta=\sin2\theta
\]

<p>Therefore:</p>

\[
\eta_{2t}-\phi_{2z}
=
a^2k\omega\sin2\theta
\]

<p>Now consider the dynamic condition:</p>

\[
\phi_{2t}+g\eta_2
=
a^2\omega^2\cos^2\theta
-\frac12a^2\omega^2
\]

<p>Use:</p>

\[
\cos^2\theta=\frac{1+\cos2\theta}{2}
\]

<p>Hence:</p>

\[
\phi_{2t}+g\eta_2
=
\frac12a^2\omega^2\cos2\theta
\]

<p>Assume a second-order progressive harmonic of the form:</p>

\[
\eta_2=B\cos2\theta
\]

\[
\phi_2=Ce^{2kz}\sin2\theta
\]

<p>The kinematic condition gives:</p>

\[
2\omega B-2kC=a^2k\omega
\]

<p>The dynamic condition gives:</p>

\[
-2\omega C+gB
=
\frac12a^2\omega^2
\]

<p>Divide the kinematic equation by two:</p>

\[
\omega B-kC=
\frac12a^2k\omega
\]

<p>Rearrange:</p>

\[
B=\frac{kC}{\omega}
+\frac12a^2k
\]

<p>Substitute into the dynamic condition:</p>

\[
-2\omega C+
\frac{gkC}{\omega}
+\frac12ga^2k
=
\frac12a^2\omega^2
\]

<p>Using gk = omega squared:</p>

\[
-\omega C=0
\]

\[
C=0
\]

<p>Therefore:</p>

\[
\boxed{B=\frac12ka^2}
\]

<p>The deep-water second-order Stokes profile is:</p>

\[
\boxed{
\eta=
a\cos\theta+
\frac12ka^2\cos2\theta
}
\]

</div>

<p>The second harmonic is a bound harmonic. Its frequency and wave number are twice those of the fundamental, but it does not independently satisfy the linear dispersion relation.</p>

<h2>10.11 Crest and trough asymmetry</h2>

<p>At the crest:</p>

\[
\theta=0
\]

\[
\boxed{
\eta_c=a+\frac12ka^2
}
\]

<p>At the trough:</p>

\[
\theta=\pi
\]

\[
\boxed{
\eta_t=-a+\frac12ka^2
}
\]

<p>The crest becomes higher and the trough becomes less deep.</p>

<p>Within the valid weakly nonlinear regime:</p>

\[
H=\eta_c-\eta_t
\]

\[
H=2a
\]

<p>The second-order correction changes the shape without changing the crest-to-trough height at this order.</p>

<h2>10.12 Finite-depth second-order Stokes theory</h2>

<p>Define:</p>

\[
\sigma=\tanh(kd)
\]

<p>The standard second-order finite-depth surface elevation is:</p>

\[
\boxed{
\eta=
a\cos\theta+
\frac{ka^2(3-\sigma^2)}
{4\sigma^3}
\cos2\theta
}
\]

<p>The second-harmonic amplitude is:</p>

\[
\boxed{
B=
\frac{ka^2(3-\sigma^2)}
{4\sigma^3}
}
\]

<p>In deep water:</p>

\[
\sigma\rightarrow1
\]

\[
B\rightarrow\frac12ka^2
\]

<p>As relative depth decreases, the nonlinear correction becomes increasingly important.</p>

<p>The divergence of the coefficient as kd approaches zero indicates the breakdown of this Stokes expansion, rather than an unlimited physical crest elevation.</p>

<h2>10.13 Interactive linear versus Stokes waves</h2>

<div class="engineering-application">

<label>Wave steepness ka
<input id="st-eps" type="range"
min="0.01" max="0.25" step="0.01" value="0.15">
</label>

<label>Relative depth kd
<input id="st-kd" type="range"
min="0.5" max="5" step="0.1" value="3">
</label>

<svg viewBox="0 0 720 340" width="100%">

<path d="M30 165 H690"
stroke="#64748b" stroke-dasharray="5 5"/>

<path id="st-linear"
d="M30 165 H690"
stroke="#2563eb" stroke-width="2"
fill="none"/>

<path id="st-nonlinear"
d="M30 165 H690"
stroke="#ea580c" stroke-width="3"
fill="none"/>

<g fill="currentColor" font-size="14">
<text x="30" y="20" fill="#2563eb">Linear wave</text>
<text x="230" y="20" fill="#ea580c">Second-order Stokes wave</text>
<text x="30" y="320">Phase from 0 to 4π</text>
</g>

</svg>

<button onclick="
var e=Number(document.getElementById('st-eps').value);
var q=Number(document.getElementById('st-kd').value);
var s=Math.tanh(q);
var b=e*(3-s*s)/(4*s*s*s);
var p1='';
var p2='';
var scale=95/Math.max(1,1+b);
for(var i=0;i&lt;=660;i+=2){
var theta=4*Math.PI*i/660;
var linear=Math.cos(theta);
var nonlinear=linear+b*Math.cos(2*theta);
var prefix=i===0?'M':' L';
p1+=prefix+(30+i)+' '+(165-scale*linear);
p2+=prefix+(30+i)+' '+(165-scale*nonlinear);
}
document.getElementById('st-linear').setAttribute('d',p1);
document.getElementById('st-nonlinear').setAttribute('d',p2);
document.getElementById('st-result').textContent=
'ka = '+e.toFixed(2)+' | kd = '+q.toFixed(2)+' | B/a = '+b.toFixed(4)+
(b&gt;0.2?' | Warning: nonlinear correction is large; check theory validity.':'');
">Compare wave profiles</button>

<p id="st-result">Adjust the wave parameters.</p>

</div>

<h2>10.14 Worked example: Deep-water nonlinear wave</h2>

<div class="worked-example">

<p>A deep-water wave has amplitude 2 m and wavelength 100 m.</p>

<h3>Step 1: Wave number</h3>

\[
k=\frac{2\pi}{100}
=0.06283\ \mathrm{m^{-1}}
\]

<h3>Step 2: Wave steepness</h3>

\[
ka=0.06283(2)
\]

\[
ka=0.12566
\]

<h3>Step 3: Second harmonic</h3>

\[
B=\frac12(0.06283)(2)^2
\]

\[
B=0.12566\ \mathrm m
\]

<h3>Step 4: Crest elevation</h3>

\[
\boxed{\eta_c=2.12566\ \mathrm m}
\]

<h3>Step 5: Trough elevation</h3>

\[
\boxed{\eta_t=-1.87434\ \mathrm m}
\]

<h3>Step 6: Wave height</h3>

\[
H=2.12566-(-1.87434)
\]

\[
\boxed{H=4\ \mathrm m}
\]

<p>The second-order crest elevation is approximately 6.28% greater than the linear prediction.</p>

</div>

<h2>10.15 Nonlinear wave celerity</h2>

<p>At higher perturbation order, the phase velocity also receives amplitude-dependent corrections.</p>

<p>For deep-water Stokes waves, the leading correction is:</p>

\[
\boxed{
c\approx
\sqrt{\frac gk}
\left[1+\frac12(ka)^2\right]
}
\]

<p>Unlike linear waves, nonlinear waves of the same wavelength can propagate at different speeds depending on amplitude.</p>

<h2>10.16 Stokes drift</h2>

<p>First-order Airy trajectories are closed because velocity is evaluated at the mean particle position.</p>

<p>In reality, a particle samples the velocity field along its moving trajectory.</p>

<p>The mean Lagrangian velocity differs from the mean Eulerian velocity.</p>

<p>This difference is called Stokes drift.</p>

<h2>10.17 Derivation of deep-water Stokes drift</h2>

<div class="derivation">

<p>The first-order horizontal velocity is:</p>

\[
u_1=a\omega e^{kz}\cos\theta
\]

<p>The vertical velocity is:</p>

\[
w_1=a\omega e^{kz}\sin\theta
\]

<p>At a fixed mean particle position, integrate the velocities with respect to time:</p>

\[
\xi_1=-ae^{kz}\sin\theta
\]

\[
\zeta_1=ae^{kz}\cos\theta
\]

<p>Expand the horizontal velocity at the displaced position:</p>

\[
u(x+\xi,z+\zeta,t)
\approx
u_1+\xi_1u_{1x}
+\zeta_1u_{1z}+u_2
\]

<p>The leading Stokes drift is:</p>

\[
U_S=
\overline{
\xi_1u_{1x}
+\zeta_1u_{1z}
}
\]

<p>Calculate the velocity derivatives:</p>

\[
u_{1x}=-ak\omega e^{kz}\sin\theta
\]

\[
u_{1z}=ak\omega e^{kz}\cos\theta
\]

<p>Multiply:</p>

\[
\xi_1u_{1x}
=
a^2k\omega e^{2kz}\sin^2\theta
\]

\[
\zeta_1u_{1z}
=
a^2k\omega e^{2kz}\cos^2\theta
\]

<p>Add the terms:</p>

\[
U_S=
a^2k\omega e^{2kz}
\overline{
\sin^2\theta+\cos^2\theta
}
\]

<p>Therefore:</p>

\[
\boxed{
U_S=a^2\omega k e^{2kz}
}
\]

</div>

<p>Stokes drift is directed along wave propagation and decreases rapidly with depth.</p>

<h2>10.18 Finite-depth Stokes drift</h2>

<p>The corresponding leading-order finite-depth expression is:</p>

\[
\boxed{
U_S(z)=
\frac{a^2\omega k}
{2\sinh^2(kd)}
\cosh(2k(z+d))
}
\]

<p>In a closed basin or coastal region, a compensating Eulerian return flow may occur. Stokes drift alone does not determine the total net mass transport.</p>

<h2>10.19 Engineering applications</h2>

<ul>
<li>Air-gap assessment for offshore platforms.</li>
<li>Extreme crest elevation and wave-in-deck loading.</li>
<li>Wave-current interaction and pollutant transport.</li>
<li>Nonlinear wave loading on offshore members.</li>
<li>Floating debris and surface transport.</li>
<li>Wave energy converter design.</li>
</ul>

<h2>10.20 Selecting a wave theory</h2>

<p>Two important parameters are wave steepness and relative depth.</p>

<p>The Ursell number is commonly defined as:</p>

\[
\boxed{
Ur=\frac{H\lambda^2}{d^3}
}
\]

<p>Different references use different numerical prefactors, so always check the definition.</p>

<table>
<tr><th>Theory</th><th>Typical application</th></tr>
<tr><td>Airy</td><td>Weakly nonlinear regular waves.</td></tr>
<tr><td>Stokes second order</td><td>Moderate nonlinear corrections in intermediate or deep water.</td></tr>
<tr><td>Higher-order Stokes</td><td>Steeper periodic waves within the theory's validity range.</td></tr>
<tr><td>Cnoidal</td><td>Long nonlinear periodic waves in shallow water.</td></tr>
<tr><td>Solitary wave</td><td>Isolated long nonlinear elevations.</td></tr>
<tr><td>Stream-function theory</td><td>Numerically determined nonlinear periodic waves.</td></tr>
<tr><td>Multiphase CFD</td><td>Complex free-surface motion, breaking and structural interaction.</td></tr>
</table>

<h2>10.21 Python: Nonlinear wave profile</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

a = 2.0
wavelength = 100.0
d = 40.0

k = 2*np.pi/wavelength

sigma = np.tanh(k*d)

B = (
    k*a**2*(3-sigma**2)
    /(4*sigma**3)
)

theta = np.linspace(0,4*np.pi,1000)

linear = a*np.cos(theta)

stokes = (
    linear+B*np.cos(2*theta)
)

x = theta/k

plt.plot(
    x,
    linear,
    label="Airy theory"
)

plt.plot(
    x,
    stokes,
    label="Second-order Stokes"
)

plt.axhline(0,linestyle="--")

plt.xlabel("Horizontal distance (m)")
plt.ylabel("Surface elevation (m)")

plt.legend()
plt.grid(alpha=0.3)
plt.show()

print("Wave steepness:",k*a)
print("Second harmonic amplitude:",B)
print("Crest elevation:",a+B)
print("Trough elevation:",-a+B)
</code></pre>

<h2>10.22 Python: Stokes drift profile</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

g = 9.81
a = 2.0
wavelength = 100.0
d = 40.0

k = 2*np.pi/wavelength

omega = np.sqrt(
    g*k*np.tanh(k*d)
)

z = np.linspace(-d,0,300)

U_stokes = (
    a**2*omega*k
    *np.cosh(2*k*(z+d))
    /(2*np.sinh(k*d)**2)
)

plt.plot(U_stokes,z)

plt.xlabel("Stokes drift velocity (m/s)")
plt.ylabel("Elevation (m)")

plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>10.23 Examination questions</h2>

<h3>Question 1</h3>

<p>Explain why nonlinear wave theory produces higher harmonics.</p>

<details>
<summary>Reveal solution</summary>

<p>Nonlinear boundary conditions contain products of first-order sinusoidal quantities. Trigonometric product identities convert these products into constant terms and harmonics of twice the fundamental frequency. Higher perturbation orders generate additional harmonics.</p>

</details>

<h3>Question 2</h3>

<p>A deep-water wave has amplitude 3 m and wave number 0.05 per metre. Calculate the second-order crest elevation.</p>

<details>
<summary>Reveal solution</summary>

\[
B=\frac12(0.05)(3)^2=0.225
\]

\[
\boxed{\eta_c=3.225\ \mathrm m}
\]

</details>

<h3>Question 3</h3>

<p>Calculate the deep-water Stokes drift at the mean surface for a wave with amplitude 1 m, angular frequency 0.8 rad/s and wave number 0.065 per metre.</p>

<details>
<summary>Reveal solution</summary>

\[
U_S=a^2\omega k
\]

\[
U_S=(1)^2(0.8)(0.065)
\]

\[
\boxed{U_S=0.052\ \mathrm{m/s}}
\]

</details>

<div class="chapter-summary">

\[
\epsilon=ka
\]

\[
\eta=
a\cos\theta+\frac12ka^2\cos2\theta
\]

\[
\eta_c=a+\frac12ka^2
\]

\[
\eta_t=-a+\frac12ka^2
\]

\[
U_S=a^2\omega ke^{2kz}
\]

\[
Ur=\frac{H\lambda^2}{d^3}
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Random waves",
String.raw`

<h2>Chapter 11 — Irregular Waves and Statistical Wave Mechanics</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Represent irregular waves through linear superposition.</li>
<li>Understand stationary and ergodic random processes.</li>
<li>Calculate mean, variance and standard deviation.</li>
<li>Identify individual waves using zero crossings.</li>
<li>Understand Gaussian surface elevation statistics.</li>
<li>Derive the Rayleigh wave-height distribution.</li>
<li>Calculate significant and extreme wave heights.</li>
<li>Distinguish narrow-band and wide-band sea states.</li>
</ul>
</div>

<h2>11.1 From regular waves to random seas</h2>

<p>A regular wave has a single frequency, amplitude and direction.</p>

\[
\eta=a\cos(kx-\omega t)
\]

<p>A realistic ocean surface contains many wave components with different frequencies, amplitudes, phases and directions.</p>

<p>Under linear superposition:</p>

\[
\boxed{
\eta(x,t)=
\sum_{j=1}^{N}
a_j\cos(k_jx-\omega_jt+\alpha_j)
}
\]

<p>Each component satisfies its own dispersion relation:</p>

\[
\omega_j^2=gk_j\tanh(k_jd)
\]

<p>The phases are commonly modelled as independent random variables uniformly distributed between zero and two pi.</p>

<h2>11.2 Constructive and destructive interference</h2>

<p>When wave components align in phase, their elevations add constructively.</p>

<p>When positive and negative elevations coincide, they interfere destructively.</p>

<p>Large waves can therefore arise temporarily even when the individual components are relatively small.</p>

<svg viewBox="0 0 700 300" width="100%">

<g stroke="#64748b" stroke-dasharray="5 5">
<path d="M20 60 H680"/>
<path d="M20 145 H680"/>
<path d="M20 240 H680"/>
</g>

<path d="M20 60 Q50 20 80 60 T140 60 T200 60 T260 60 T320 60 T380 60 T440 60 T500 60 T560 60 T620 60 T680 60"
stroke="#2563eb" stroke-width="2" fill="none"/>

<path d="M20 145 Q70 105 120 145 T220 145 T320 145 T420 145 T520 145 T620 145"
stroke="#16a34a" stroke-width="2" fill="none"/>

<path d="M20 240 Q45 175 75 225 T130 260 Q155 270 185 220 T240 235 Q270 290 300 240 T360 205 Q390 180 420 240 T480 255 Q510 215 540 230 T600 265 T680 210"
stroke="#ea580c" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="25" y="15">Wave component 1</text>
<text x="25" y="100">Wave component 2</text>
<text x="25" y="190">Illustrative combined signal</text>
</g>

</svg>

<h2>11.3 Random processes</h2>

<p>A random process is a collection of possible time-dependent realisations governed by statistical properties.</p>

<p>Two records can have identical statistical characteristics while displaying completely different individual waves.</p>

<p>A weakly stationary process has:</p>

<ul>
<li>A constant ensemble mean.</li>
<li>A constant finite variance.</li>
<li>An autocovariance depending on time separation rather than absolute time.</li>
</ul>

<p>Ergodicity allows appropriate long-record time averages to represent ensemble statistics.</p>

<p>Ocean conditions are often treated as approximately stationary over a limited sea-state duration, commonly around three hours for engineering analysis.</p>

<h2>11.4 Mean surface elevation</h2>

<p>For a continuous time series of duration Tr:</p>

\[
\overline{\eta}
=
\frac1{T_r}
\int_0^{T_r}\eta(t)\,dt
\]

<p>For N discrete observations:</p>

\[
\boxed{
\overline{\eta}
=
\frac1N\sum_{i=1}^{N}\eta_i
}
\]

<p>After removing the mean water level, the average wave elevation should be approximately zero.</p>

<h2>11.5 Variance and standard deviation</h2>

<p>Variance measures the average squared deviation from the mean.</p>

\[
\boxed{
\sigma_\eta^2=
\frac1N
\sum_{i=1}^{N}
(\eta_i-\overline{\eta})^2
}
\]

<p>The standard deviation is:</p>

\[
\boxed{
\sigma_\eta=\sqrt{\sigma_\eta^2}
}
\]

<p>Variance has units of square metres, while standard deviation has units of metres.</p>

<p>For a zero-mean wave process:</p>

\[
\sigma_\eta^2=\overline{\eta^2}
\]

<h2>11.6 Variance of a random-phase wave field</h2>

<div class="derivation">

<p>At a fixed location:</p>

\[
\eta(t)=
\sum_{j=1}^{N}
a_j\cos(\omega_jt+\alpha_j)
\]

<p>Square the elevation:</p>

\[
\eta^2=
\sum_j a_j^2\cos^2(\omega_jt+\alpha_j)
+
2\sum_{i&lt;j}
a_ia_j\cos(\omega_it+\alpha_i)
\cos(\omega_jt+\alpha_j)
\]

<p>For independent uniformly distributed phases, the ensemble averages of cross terms vanish.</p>

<p>Each squared cosine has mean one half.</p>

<p>Therefore:</p>

\[
\boxed{
\sigma_\eta^2=
\frac12\sum_{j=1}^{N}a_j^2
}
\]

</div>

<p>This result provides the link between individual wave-component amplitudes and the wave spectrum.</p>

<h2>11.7 Gaussian surface elevation</h2>

<p>When many independent small wave components contribute to the surface elevation, the central limit theorem motivates an approximately Gaussian distribution.</p>

<p>For a zero-mean Gaussian surface elevation:</p>

\[
\boxed{
p(\eta)=
\frac1{\sqrt{2\pi}\sigma_\eta}
\exp\left(
-\frac{\eta^2}{2\sigma_\eta^2}
\right)
}
\]

<p>The Gaussian distribution is symmetric about zero.</p>

<p>It describes the instantaneous surface elevation, not directly the individual crest-to-trough wave heights.</p>

<h2>11.8 Zero-crossing analysis</h2>

<p>Individual waves in an irregular time series can be identified using consecutive zero upcrossings.</p>

<p>An upcrossing occurs when the surface elevation changes from negative to positive.</p>

<p>Between two consecutive upcrossings:</p>

\[
T_i=t_{i+1}-t_i
\]

\[
\boxed{
H_i=\eta_{\max,i}-\eta_{\min,i}
}
\]

<svg viewBox="0 0 720 280" width="100%">

<path d="M20 140 H700"
stroke="#64748b" stroke-dasharray="5 5"/>

<path d="M20 175
Q50 200 80 140
Q130 30 180 140
Q230 240 280 140
Q340 60 400 140
Q460 210 520 140
Q565 20 610 140
Q655 235 700 140"
stroke="#0891b2" stroke-width="3" fill="none"/>

<g stroke="#ea580c" stroke-dasharray="4 4">
<path d="M80 20 V250"/>
<path d="M280 20 V250"/>
<path d="M520 20 V250"/>
</g>

<g fill="#ea580c">
<circle cx="80" cy="140" r="5"/>
<circle cx="280" cy="140" r="5"/>
<circle cx="520" cy="140" r="5"/>
</g>

<path d="M80 250 H280 M80 244 V256 M280 244 V256"
stroke="currentColor"/>

<g fill="currentColor" font-size="14">
<text x="135" y="270">Individual wave period</text>
<text x="90" y="18">Zero upcrossings</text>
<text x="600" y="130">Mean level</text>
</g>

</svg>

<h2>11.9 Significant wave height</h2>

<p>The traditional time-domain significant wave height is the average of the highest one-third of individual waves.</p>

<p>Sort the measured wave heights in descending order:</p>

\[
H_{(1)}\geq H_{(2)}\geq\cdots\geq H_{(N)}
\]

<p>Let M be approximately N divided by three.</p>

\[
\boxed{
H_{1/3}=
\frac1M\sum_{i=1}^{M}H_{(i)}
}
\]

<p>The spectral significant wave height is:</p>

\[
\boxed{
H_{m0}=4\sqrt{m_0}
}
\]

<p>For a stationary linear sea:</p>

\[
m_0=\sigma_\eta^2
\]

<p>Therefore:</p>

\[
\boxed{H_{m0}=4\sigma_\eta}
\]

<p>For narrow-band Gaussian seas, H1/3 and Hm0 are approximately equal. They are not identical definitions.</p>

<h2>11.10 Worked example: Highest one-third waves</h2>

<div class="worked-example">

<p>Nine measured wave heights are:</p>

<p>1.2, 2.1, 0.9, 3.2, 1.8, 2.7, 1.4, 2.4 and 3.5 m.</p>

<p>The highest three are:</p>

\[
3.5,\quad3.2,\quad2.7
\]

\[
H_{1/3}=
\frac{3.5+3.2+2.7}{3}
\]

\[
\boxed{H_{1/3}=3.133\ \mathrm m}
\]

<p>A nine-wave record is used only to demonstrate the calculation. A reliable sea-state estimate requires a substantially longer record.</p>

</div>

<h2>11.11 Narrow-band wave processes</h2>

<p>In a narrow-band process, most wave energy is concentrated around a relatively small frequency interval.</p>

<p>The surface elevation can be represented approximately as:</p>

\[
\eta(t)=
X(t)\cos(\omega_0t)
+
Y(t)\sin(\omega_0t)
\]

<p>Here X and Y are slowly varying quadrature components.</p>

<p>The envelope amplitude is:</p>

\[
\boxed{
R=\sqrt{X^2+Y^2}
}
\]

<p>If X and Y are independent zero-mean Gaussian variables with equal variance, the envelope follows a Rayleigh distribution.</p>

<h2>11.12 Derivation of the Rayleigh distribution</h2>

<div class="derivation">

<p>The joint Gaussian density of the quadrature components is:</p>

\[
p(X,Y)=
\frac1{2\pi\sigma_\eta^2}
\exp\left[
-\frac{X^2+Y^2}{2\sigma_\eta^2}
\right]
\]

<p>Transform to polar coordinates:</p>

\[
X=R\cos\alpha
\]

\[
Y=R\sin\alpha
\]

<p>The Jacobian of this transformation is R.</p>

<p>Therefore:</p>

\[
p(R,\alpha)=
\frac{R}{2\pi\sigma_\eta^2}
\exp\left[
-\frac{R^2}{2\sigma_\eta^2}
\right]
\]

<p>Integrate over all phase angles:</p>

\[
p_R(R)=
\int_0^{2\pi}
p(R,\alpha)\,d\alpha
\]

\[
\boxed{
p_R(R)=
\frac{R}{\sigma_\eta^2}
\exp\left[
-\frac{R^2}{2\sigma_\eta^2}
\right]
}
\]

<p>For a narrow-band wave, crest-to-trough height is approximately twice the envelope amplitude:</p>

\[
H\approx2R
\]

<p>Using the probability-density transformation:</p>

\[
p_H(H)=p_R(H/2)\frac12
\]

<p>Therefore:</p>

\[
\boxed{
p_H(H)=
\frac{H}{4\sigma_\eta^2}
\exp\left[
-\frac{H^2}{8\sigma_\eta^2}
\right]
}
\]

</div>

<h2>11.13 Wave-height exceedance probability</h2>

<p>Integrate the Rayleigh probability density from H to infinity:</p>

\[
P(H_i&gt;H)
=
\int_H^\infty p_H(h)\,dh
\]

<p>The result is:</p>

\[
\boxed{
P(H_i&gt;H)=
\exp\left(
-\frac{H^2}{8\sigma_\eta^2}
\right)
}
\]

<p>Using Hm0 = 4 sigma:</p>

\[
\boxed{
P(H_i&gt;H)=
\exp\left[
-2\left(\frac{H}{H_{m0}}\right)^2
\right]
}
\]

<h2>11.14 Statistical wave heights</h2>

<p>For the ideal Rayleigh wave-height distribution:</p>

\[
\boxed{
\overline H=\sqrt{2\pi}\sigma_\eta
}
\]

\[
\boxed{
H_{\mathrm{rms}}=\sqrt8\sigma_\eta
}
\]

\[
H_{1/3}\approx4\sigma_\eta
\]

<table>
<tr><th>Statistic</th><th>Approximate relationship</th></tr>
<tr><td>Mean wave height</td><td>0.627 Hm0</td></tr>
<tr><td>RMS wave height</td><td>0.707 Hm0</td></tr>
<tr><td>Significant wave height</td><td>Approximately Hm0</td></tr>
</table>

<h2>11.15 Extreme individual waves</h2>

<p>For N independent individual wave heights with cumulative distribution F:</p>

\[
P(H_{\max}\leq h)=F(h)^N
\]

<p>For Rayleigh-distributed heights:</p>

\[
\boxed{
P(H_{\max}\leq h)
=
\left[
1-
\exp\left(-2\frac{h^2}{H_{m0}^2}\right)
\right]^N
}
\]

<p>A commonly used characteristic extreme estimate is obtained by setting the expected number of exceedances equal to one.</p>

\[
N P(H_i&gt;h)=1
\]

\[
N\exp\left(
-2\frac{h^2}{H_{m0}^2}
\right)=1
\]

<p>Taking logarithms:</p>

\[
-2\frac{h^2}{H_{m0}^2}=-\ln N
\]

<p>Therefore:</p>

\[
\boxed{
h=H_{m0}\sqrt{\frac{\ln N}{2}}
}
\]

<p>This is a characteristic exceedance level, not the exact expected maximum.</p>

<h2>11.16 Worked example: Three-hour sea state</h2>

<div class="worked-example">

<p>Consider:</p>

\[
H_{m0}=5\ \mathrm m
\]

\[
T_z=10\ \mathrm s
\]

<p>For a three-hour record:</p>

\[
T_r=10800\ \mathrm s
\]

<p>The approximate number of waves is:</p>

\[
N=\frac{10800}{10}=1080
\]

<p>The characteristic extreme height is:</p>

\[
h=5\sqrt{\frac{\ln1080}{2}}
\]

\[
\boxed{h\approx9.34\ \mathrm m}
\]

<p>Actual extreme wave heights vary between realisations. Dependence between successive waves, nonlinearity and spectral bandwidth affect the result.</p>

</div>

<h2>11.17 Interactive extreme-wave probability</h2>

<div class="engineering-application">

<label>Spectral significant wave height (m)
<input id="rw-Hs" type="number" value="5">
</label>

<label>Mean zero-crossing period (s)
<input id="rw-Tz" type="number" value="10">
</label>

<label>Sea-state duration (hours)
<input id="rw-duration" type="number" value="3">
</label>

<label>Threshold wave height (m)
<input id="rw-threshold" type="number" value="10">
</label>

<button onclick="
var Hs=Number(document.getElementById('rw-Hs').value);
var Tz=Number(document.getElementById('rw-Tz').value);
var duration=Number(document.getElementById('rw-duration').value);
var h=Number(document.getElementById('rw-threshold').value);
var out=document.getElementById('rw-result');
if(![Hs,Tz,duration,h].every(Number.isFinite)||Math.min(Hs,Tz,duration)&lt;=0||h&lt;0){
out.textContent='Invalid inputs.';
return;
}
var N=Math.floor(duration*3600/Tz);
if(N&lt;1){
out.textContent='Record duration is too short.';
return;
}
var p=Math.exp(-2*(h/Hs)**2);
var pmax=-Math.expm1(N*Math.log1p(-p));
var characteristic=Hs*Math.sqrt(Math.log(N)/2);
out.textContent=
'Number of waves = '+N+' | '+
'Individual exceedance probability = '+(100*p).toFixed(5)+'% | '+
'Probability of at least one exceedance = '+(100*pmax).toFixed(3)+'% | '+
'Characteristic extreme height = '+characteristic.toFixed(3)+' m';
">Calculate extreme-wave probability</button>

<p id="rw-result">Enter the sea-state parameters.</p>

<p>Assumes independent Rayleigh-distributed wave heights in a stationary narrow-band sea state.</p>

</div>

<h2>11.18 Rogue waves</h2>

<p>A commonly used rogue-wave criterion is:</p>

\[
H&gt;2H_s
\]

<p>Under the ideal Rayleigh model:</p>

\[
P(H&gt;2H_{m0})=e^{-8}
\]

\[
P\approx0.000335
\]

<p>However, actual rogue-wave probabilities can differ because of nonlinear interactions, directional focusing, currents and other physical mechanisms.</p>

<h2>11.19 Wide-band wave processes</h2>

<p>Wide-band seas contain significant energy across a larger frequency interval.</p>

<p>They may contain both locally generated wind waves and remotely generated swell.</p>

<p>Consequently:</p>

<ul>
<li>Individual crest and trough identification becomes more complicated.</li>
<li>The narrow-band envelope approximation becomes less accurate.</li>
<li>Rayleigh wave-height statistics may become unreliable.</li>
<li>Multiple spectral peaks may occur.</li>
</ul>

<h2>11.20 Python: Generate an irregular wave record</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)

Hs_target = 4.0

sigma_target = Hs_target/4

t = np.arange(0,600,0.1)

frequencies = np.linspace(
    0.06,0.25,100
)

weights = np.exp(
    -0.5*((frequencies-0.12)/0.025)**2
)

weights /= weights.sum()

amplitudes = np.sqrt(
    2*sigma_target**2*weights
)

phases = rng.uniform(
    0,2*np.pi,len(frequencies)
)

eta = np.zeros_like(t)

for a,f,phase in zip(
    amplitudes,
    frequencies,
    phases
):

    eta += a*np.cos(
        2*np.pi*f*t+phase
    )

eta -= eta.mean()

print("Mean:",eta.mean())

print("Standard deviation:",
      eta.std())

print("Estimated Hm0:",
      4*eta.std())

plt.plot(t,eta)

plt.xlabel("Time (s)")
plt.ylabel("Surface elevation (m)")

plt.grid(alpha=0.3)
plt.show()
</code></pre>

<p>The prescribed target variance is an ensemble property. A finite simulated record will not necessarily reproduce it exactly.</p>

<h2>11.21 Python: Zero-upcrossing analysis</h2>

<p>Append this calculation to the preceding program.</p>

<pre><code class="language-python">crossings = np.flatnonzero(
    (eta[:-1] &lt;= 0)
    &amp; (eta[1:] &gt; 0)
)

crossing_times = []

for i in crossings:

    fraction = (
        -eta[i]
        /(eta[i+1]-eta[i])
    )

    tc = t[i]+fraction*(t[i+1]-t[i])

    crossing_times.append(tc)

heights = []

for left,right in zip(
    crossings[:-1],
    crossings[1:]
):

    segment = eta[left+1:right+1]

    if segment.size:

        H = segment.max()-segment.min()

        heights.append(H)

heights = np.array(heights)

periods = np.diff(crossing_times)

if heights.size &lt; 3:

    raise RuntimeError(
        "Insufficient complete waves"
    )

M = heights.size//3

largest = np.sort(heights)[-M:]

H_one_third = largest.mean()

print("Complete waves:",heights.size)

print("Mean wave height:",
      heights.mean())

print("H1/3:",H_one_third)

print("Hm0:",4*eta.std())

print("Mean zero-crossing period:",
      periods.mean())

print("Maximum wave height:",
      heights.max())
</code></pre>

<h2>11.22 Python: Rayleigh exceedance curve</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt

ratio = np.linspace(0,3,300)

probability = np.exp(
    -2*ratio**2
)

plt.semilogy(ratio,probability)

plt.axvline(
    2,
    linestyle="--",
    label="H/Hm0 = 2"
)

plt.xlabel("Normalised wave height H/Hm0")

plt.ylabel("Exceedance probability")

plt.grid(alpha=0.3)
plt.legend()
plt.show()
</code></pre>

<h2>11.23 Examination questions</h2>

<h3>Question 1</h3>

<p>A measured wave elevation record has variance 1.44 square metres. Calculate spectral significant wave height.</p>

<details>
<summary>Reveal solution</summary>

\[
H_{m0}=4\sqrt{1.44}
\]

\[
\boxed{H_{m0}=4.8\ \mathrm m}
\]

</details>

<h3>Question 2</h3>

<p>Calculate the Rayleigh exceedance probability for a wave of height 1.5 times the spectral significant wave height.</p>

<details>
<summary>Reveal solution</summary>

\[
P=e^{-2(1.5)^2}
\]

\[
P=e^{-4.5}
\]

\[
\boxed{P\approx1.11\%}
\]

</details>

<h3>Question 3</h3>

<p>Explain the difference between a Gaussian elevation distribution and a Rayleigh wave-height distribution.</p>

<details>
<summary>Reveal solution</summary>

<p>The Gaussian distribution describes instantaneous surface elevations, which may be positive or negative. The Rayleigh distribution describes positive envelope amplitudes and approximately describes individual wave heights in a narrow-band Gaussian sea.</p>

</details>

<div class="chapter-summary">

\[
\eta=\sum_j a_j\cos(k_jx-\omega_jt+\alpha_j)
\]

\[
\sigma_\eta^2=\frac12\sum_j a_j^2
\]

\[
H_{m0}=4\sigma_\eta
\]

\[
P(H_i&gt;H)=e^{-2(H/H_{m0})^2}
\]

\[
H_{\mathrm{characteristic}}
=
H_{m0}\sqrt{\frac{\ln N}{2}}
\]

</div>

`);

registerLesson(
"Wave Mechanics · CIVE70076",
"Spectra and directionality",
String.raw`

<h2>Chapter 12 — Ocean Wave Spectra and Directional Sea States</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand spectral density and its physical meaning.</li>
<li>Connect wave-component amplitudes to spectral density.</li>
<li>Calculate spectral moments and characteristic periods.</li>
<li>Distinguish frequency and angular-frequency spectra.</li>
<li>Understand Pierson–Moskowitz and JONSWAP spectra.</li>
<li>Generate irregular wave time series from a spectrum.</li>
<li>Estimate spectra from measured time series.</li>
<li>Understand directional spreading and directional wave synthesis.</li>
<li>Apply spectral analysis to offshore structural response.</li>
</ul>
</div>

<h2>12.1 Why wave spectra are required</h2>

<p>A wave record contains contributions from many frequencies.</p>

<p>Rather than describing every individual wave, engineers describe how the variance of the surface elevation is distributed across frequency.</p>

<p>This distribution is called the wave elevation spectrum.</p>

\[
S_{\eta\eta}(f)
\]

<p>The one-sided frequency spectrum has units:</p>

\[
\boxed{[S_{\eta\eta}(f)]=\mathrm{m^2/Hz}}
\]

<p>The area under the spectrum equals the surface elevation variance.</p>

\[
\boxed{
\sigma_\eta^2=
\int_0^\infty S_{\eta\eta}(f)\,df
}
\]

<h2>12.2 Physical interpretation</h2>

<p>A large spectral density near a particular frequency indicates that wave components around that frequency contribute strongly to the total elevation variance.</p>

<p>The spectrum does not specify the exact phases of individual waves.</p>

<p>Consequently, many different wave time series can share the same spectrum.</p>

<svg viewBox="0 0 720 300" width="100%">

<path d="M55 25 V250 H690"
stroke="currentColor" fill="none"/>

<path d="M55 250
C120 250 150 245 190 210
C220 175 240 40 270 40
C310 40 330 155 390 195
C470 235 570 245 690 249
L690 250 Z"
fill="#0891b2" fill-opacity=".16"/>

<path d="M55 250
C120 250 150 245 190 210
C220 175 240 40 270 40
C310 40 330 155 390 195
C470 235 570 245 690 249"
stroke="#0891b2" stroke-width="3" fill="none"/>

<path d="M270 40 V250"
stroke="#ea580c" stroke-dasharray="5 5"/>

<g fill="currentColor" font-size="14">
<text x="10" y="18">S(f)</text>
<text x="680" y="275">f</text>
<text x="250" y="275">fp</text>
<text x="320" y="55">Spectral peak</text>
<text x="310" y="220">Area = variance</text>
</g>

</svg>

<h2>12.3 Frequency and angular frequency</h2>

<p>Ordinary frequency is:</p>

\[
f=\frac1T
\]

<p>Angular frequency is:</p>

\[
\omega=2\pi f
\]

<p>Therefore:</p>

\[
d\omega=2\pi\,df
\]

<p>The variance must be independent of the chosen frequency coordinate:</p>

\[
S_f(f)\,df=S_\omega(\omega)\,d\omega
\]

<p>Hence:</p>

\[
\boxed{
S_\omega(\omega)=\frac{S_f(f)}{2\pi}
}
\]

\[
\boxed{
S_f(f)=2\pi S_\omega(2\pi f)
}
\]

<div class="exam-tip">

<p>Do not integrate an angular-frequency spectrum using ordinary-frequency increments. The missing factor of two pi produces an incorrect variance and significant wave height.</p>

</div>

<h2>12.4 Derivation of component amplitudes</h2>

<div class="derivation">

<p>Divide the frequency axis into small intervals of width delta f.</p>

<p>The variance contribution of component j is approximately:</p>

\[
\Delta m_{0,j}
=
S(f_j)\Delta f
\]

<p>From random-phase wave theory:</p>

\[
\Delta m_{0,j}=\frac12a_j^2
\]

<p>Equate the expressions:</p>

\[
\frac12a_j^2=S(f_j)\Delta f
\]

<p>Therefore:</p>

\[
\boxed{
a_j=\sqrt{2S(f_j)\Delta f}
}
\]

<p>For angular-frequency spectra:</p>

\[
\boxed{
a_j=\sqrt{2S_\omega(\omega_j)\Delta\omega}
}
\]

</div>

<h2>12.5 Spectral moments</h2>

<p>For a one-sided ordinary-frequency spectrum, define the nth spectral moment:</p>

\[
\boxed{
m_n=\int_0^\infty f^nS(f)\,df
}
\]

<p>Important moments include:</p>

<table>
<tr><th>Moment</th><th>Expression</th><th>Application</th></tr>
<tr><td>m0</td><td>\(\int S(f)\,df\)</td><td>Elevation variance and significant height</td></tr>
<tr><td>m1</td><td>\(\int fS(f)\,df\)</td><td>Mean spectral period</td></tr>
<tr><td>m2</td><td>\(\int f^2S(f)\,df\)</td><td>Zero-crossing period</td></tr>
<tr><td>m-1</td><td>\(\int f^{-1}S(f)\,df\)</td><td>Energy period</td></tr>
<tr><td>m4</td><td>\(\int f^4S(f)\,df\)</td><td>Spectral bandwidth when finite</td></tr>
</table>

<h2>12.6 Significant wave height from spectral moments</h2>

\[
m_0=\sigma_\eta^2
\]

<p>Therefore:</p>

\[
\boxed{
H_{m0}=4\sqrt{m_0}
}
\]

<p>The mean total wave energy per unit horizontal area is:</p>

\[
\boxed{
E=\rho gm_0
}
\]

<p>Substitute:</p>

\[
m_0=\frac{H_{m0}^2}{16}
\]

\[
\boxed{
E=\frac{\rho gH_{m0}^2}{16}
}
\]

<h2>12.7 Characteristic wave periods</h2>

<p>The peak period is determined from the frequency at which spectral density is greatest:</p>

\[
\boxed{T_p=\frac1{f_p}}
\]

<p>The mean spectral period is:</p>

\[
\boxed{T_{m01}=\frac{m_0}{m_1}}
\]

<p>The spectral zero-crossing period is:</p>

\[
\boxed{
T_{m02}=\sqrt{\frac{m_0}{m_2}}
}
\]

<p>The energy period is:</p>

\[
\boxed{
T_e=T_{m-1,0}=\frac{m_{-1}}{m_0}
}
\]

<p>These expressions use ordinary-frequency moments.</p>

<p>For angular-frequency moments M:</p>

\[
M_n=\int_0^\infty
\omega^nS_\omega(\omega)\,d\omega
\]

\[
M_n=(2\pi)^nm_n
\]

<p>Therefore:</p>

\[
T_{m01}=2\pi\frac{M_0}{M_1}
\]

\[
T_{m02}=2\pi\sqrt{\frac{M_0}{M_2}}
\]

\[
T_e=2\pi\frac{M_{-1}}{M_0}
\]

<h2>12.8 Worked example: Spectral statistics</h2>

<div class="worked-example">

<p>Suppose ordinary-frequency spectral moments are:</p>

\[
m_0=1.0\ \mathrm{m^2}
\]

\[
m_1=0.12\ \mathrm{m^2Hz}
\]

\[
m_2=0.018\ \mathrm{m^2Hz^2}
\]

<p>Significant wave height:</p>

\[
H_{m0}=4\sqrt1
\]

\[
\boxed{H_{m0}=4\ \mathrm m}
\]

<p>Mean spectral period:</p>

\[
T_{m01}=\frac1{0.12}
\]

\[
\boxed{T_{m01}=8.33\ \mathrm s}
\]

<p>Zero-crossing period:</p>

\[
T_{m02}=\sqrt{\frac1{0.018}}
\]

\[
\boxed{T_{m02}=7.45\ \mathrm s}
\]

</div>

<h2>12.9 Spectral bandwidth</h2>

<p>One commonly used bandwidth parameter is:</p>

\[
\boxed{
\varepsilon=
\sqrt{
1-\frac{m_2^2}{m_0m_4}
}
}
\]

<p>This requires the relevant moments to be finite.</p>

<p>A perfectly monochromatic process gives zero bandwidth.</p>

<p>Increasing bandwidth generally reduces the accuracy of narrow-band wave-height approximations.</p>

<p>For ideal spectra with an unrestricted frequency-to-the-minus-five high-frequency tail, the fourth moment diverges. Practical calculations therefore require an appropriate upper frequency limit or physical tail model.</p>

<h2>12.10 Pierson–Moskowitz spectrum</h2>

<p>The Pierson–Moskowitz spectrum describes an idealised fully developed wind sea.</p>

<p>A classical angular-frequency formulation is:</p>

\[
\boxed{
S_\omega(\omega)=
\alpha g^2\omega^{-5}
\exp\left[
-\beta
\left(\frac{\omega_0}{\omega}\right)^4
\right]
}
\]

<p>Typical classical coefficients are:</p>

\[
\alpha=0.0081
\]

\[
\beta=0.74
\]

\[
\omega_0=\frac gU
\]

<p>The characteristic wind-speed reference height must be consistent with the particular PM parameterisation being used.</p>

<p>The spectrum can also be expressed using its peak angular frequency:</p>

\[
\boxed{
S_\omega(\omega)=
\alpha g^2\omega^{-5}
\exp\left[
-\frac54
\left(\frac{\omega_p}{\omega}\right)^4
\right]
}
\]

<h2>12.11 Derivation of the PM peak frequency</h2>

<div class="derivation">

<p>Take the logarithm of the classical spectrum:</p>

\[
\ln S=
\ln(\alpha g^2)
-5\ln\omega
-\beta\omega_0^4\omega^{-4}
\]

<p>Differentiate with respect to angular frequency:</p>

\[
\frac{d\ln S}{d\omega}
=
-\frac5\omega
+
4\beta\omega_0^4\omega^{-5}
\]

<p>At the spectral maximum:</p>

\[
-\frac5{\omega_p}
+
4\beta\omega_0^4\omega_p^{-5}
=0
\]

<p>Multiply by the fifth power of peak frequency:</p>

\[
-5\omega_p^4+4\beta\omega_0^4=0
\]

<p>Therefore:</p>

\[
\boxed{
\omega_p=
\left(\frac{4\beta}{5}\right)^{1/4}
\omega_0
}
\]

</div>

<h2>12.12 Modified PM spectrum</h2>

<p>For engineering applications, a convenient two-parameter PM-shaped spectrum uses specified significant wave height and peak frequency:</p>

\[
\boxed{
S_f(f)=
\frac5{16}H_{m0}^2f_p^4f^{-5}
\exp\left[
-\frac54
\left(\frac{f_p}{f}\right)^4
\right]
}
\]

<p>This formulation is normalised so that:</p>

\[
\int_0^\infty S_f(f)\,df
=
\frac{H_{m0}^2}{16}
\]

<h2>12.13 JONSWAP spectrum</h2>

<p>The JONSWAP spectrum was developed to represent growing, fetch-limited wind seas.</p>

<p>Compared with the PM shape, it includes additional energy concentration around the spectral peak.</p>

\[
\boxed{
S_J(\omega)=
\alpha g^2\omega^{-5}
\exp\left[
-\frac54
\left(\frac{\omega_p}{\omega}\right)^4
\right]
\gamma^{r(\omega)}
}
\]

<p>Where:</p>

\[
\boxed{
r(\omega)=
\exp\left[
-\frac{(\omega-\omega_p)^2}
{2\sigma_J^2\omega_p^2}
\right]
}
\]

<p>The spectral width parameter is commonly:</p>

\[
\sigma_J=
\begin{cases}
0.07,&amp;\omega\leq\omega_p\\
0.09,&amp;\omega&gt;\omega_p
\end{cases}
\]

<p>The parameter gamma is the peak enhancement factor.</p>

<p>A frequently used representative value is:</p>

\[
\gamma=3.3
\]

<p>However, gamma depends on the sea state and is not universally fixed.</p>

<p>When gamma equals one, the enhancement disappears and the underlying PM-shaped spectrum is recovered.</p>

<h2>12.14 PM versus JONSWAP</h2>

<table>
<tr><th>Property</th><th>PM</th><th>JONSWAP</th></tr>
<tr><td>Sea development</td><td>Fully developed idealisation</td><td>Fetch-limited growth</td></tr>
<tr><td>Spectral peak</td><td>Relatively broad</td><td>Enhanced and narrower</td></tr>
<tr><td>Peak enhancement</td><td>1</td><td>Often greater than 1</td></tr>
<tr><td>Applications</td><td>Idealised developed wind seas</td><td>Offshore environmental design and growing wind seas</td></tr>
</table>

<p>Neither spectrum necessarily represents a mixed wind-sea and swell condition adequately using a single peak.</p>

<h2>12.15 Spectrum normalisation</h2>

<p>Suppose a spectral shape is constructed as:</p>

\[
\widetilde S(f)
\]

<p>Its integrated variance is:</p>

\[
\widetilde m_0=
\int_0^\infty\widetilde S(f)\,df
\]

<p>For a prescribed significant wave height, the required variance is:</p>

\[
m_{0,\mathrm{target}}=
\frac{H_{m0}^2}{16}
\]

<p>Define the normalisation factor:</p>

\[
C=
\frac{m_{0,\mathrm{target}}}
{\widetilde m_0}
\]

<p>Then:</p>

\[
\boxed{
S(f)=C\widetilde S(f)
}
\]

<p>This is particularly useful when constructing numerical JONSWAP spectra for a specified Hm0, Tp and gamma.</p>

<h2>12.16 Interactive PM and JONSWAP laboratory</h2>

<div class="engineering-application">

<label>Significant wave height (m)
<input id="sp-H" type="number" value="4" min="0.1">
</label>

<label>Peak period (s)
<input id="sp-T" type="number" value="10" min="0.1">
</label>

<label>Peak enhancement gamma
<input id="sp-gamma" type="range"
min="1" max="7" step="0.1" value="3.3">
</label>

<svg viewBox="0 0 720 330" width="100%">

<path d="M55 25 V270 H690"
stroke="currentColor" fill="none"/>

<path id="sp-pm"
d="M55 270 H690"
stroke="#2563eb" stroke-width="2.5" fill="none"/>

<path id="sp-jon"
d="M55 270 H690"
stroke="#ea580c" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="13">
<text x="55" y="15">Spectral density (m²/Hz)</text>
<text x="280" y="315">Frequency (Hz)</text>
<text x="55" y="290">0</text>
<text id="sp-xmax" x="650" y="290">0.5</text>
<text x="450" y="20" fill="#2563eb">PM</text>
<text x="510" y="20" fill="#ea580c">JONSWAP</text>
<text id="sp-ymax" x="5" y="32">0</text>
</g>

</svg>

<button onclick="
var H=Number(document.getElementById('sp-H').value);
var T=Number(document.getElementById('sp-T').value);
var gamma=Number(document.getElementById('sp-gamma').value);
var out=document.getElementById('sp-result');
if(![H,T,gamma].every(Number.isFinite)||Math.min(H,T)&lt;=0||gamma&lt;1){
out.textContent='Invalid inputs.';
return;
}
var fp=1/T;
var fmax=5*fp;
var df=fmax/800;
var pm=[];
var jon=[];
var mp=0;
var mj=0;
for(var i=0;i&lt;800;i++){
var f=(i+0.5)*df;
var base=Math.pow(f/fp,-5)*Math.exp(-1.25*Math.pow(fp/f,4));
var sigma=f&lt;=fp?0.07:0.09;
var r=Math.exp(-0.5*Math.pow((f-fp)/(sigma*fp),2));
var enhanced=base*Math.pow(gamma,r);
pm.push(base);
jon.push(enhanced);
mp+=base*df;
mj+=enhanced*df;
}
var target=H*H/16;
pm=pm.map(function(v){return v*target/mp;});
jon=jon.map(function(v){return v*target/mj;});
var ymax=Math.max.apply(null,pm.concat(jon))*1.05;
var p1='';
var p2='';
for(var i=0;i&lt;800;i++){
var x=55+635*(i+0.5)/800;
var prefix=i===0?'M':' L';
p1+=prefix+x+' '+(270-245*pm[i]/ymax);
p2+=prefix+x+' '+(270-245*jon[i]/ymax);
}
document.getElementById('sp-pm').setAttribute('d',p1);
document.getElementById('sp-jon').setAttribute('d',p2);
document.getElementById('sp-xmax').textContent=fmax.toFixed(3);
document.getElementById('sp-ymax').textContent=ymax.toFixed(1);
out.textContent=
'Gamma = '+gamma.toFixed(1)+' | '+
'Peak frequency = '+fp.toFixed(3)+' Hz | '+
'Target variance = '+target.toFixed(3)+' m² | '+
'Both spectra are normalised to the same significant wave height.';
">Generate spectra</button>

<p id="sp-result">Adjust the sea-state parameters.</p>

</div>

<h2>12.17 Python: Generate a normalised JONSWAP spectrum</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import trapezoid

def jonswap(f,Hs,Tp,gamma=3.3):

    f = np.asarray(f,dtype=float)

    if f.ndim != 1 or f.size &lt; 2:
        raise ValueError("Invalid frequency grid")

    if np.any(f &lt;= 0):
        raise ValueError("Frequencies must be positive")

    if np.any(np.diff(f) &lt;= 0):
        raise ValueError("Frequency grid must increase")

    if not np.all(np.isfinite(f)):
        raise ValueError("Nonfinite frequencies")

    if not all(
        np.isfinite(v)
        for v in (Hs,Tp,gamma)
    ):
        raise ValueError("Nonfinite parameters")

    if min(Hs,Tp) &lt;= 0 or gamma &lt; 1:
        raise ValueError("Invalid sea state")

    fp = 1/Tp

    sigma = np.where(
        f &lt;= fp,
        0.07,
        0.09
    )

    r = np.exp(
        -0.5*((f-fp)/(sigma*fp))**2
    )

    base = (
        (f/fp)**(-5)
        *np.exp(-1.25*(fp/f)**4)
    )

    shape = base*gamma**r

    m0 = trapezoid(shape,f)

    if m0 &lt;= 0 or not np.isfinite(m0):
        raise ValueError("Invalid spectral integral")

    target = Hs**2/16

    return shape*target/m0


f = np.linspace(0.01,1.0,3000)

Hs = 4.0
Tp = 10.0

S_pm = jonswap(f,Hs,Tp,gamma=1)

S_jon = jonswap(f,Hs,Tp,gamma=3.3)

plt.plot(f,S_pm,label="PM-shaped")

plt.plot(f,S_jon,label="JONSWAP")

plt.xlabel("Frequency (Hz)")

plt.ylabel("Spectral density (m²/Hz)")

plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>12.18 Python: Calculate spectral moments</h2>

<p>Use the spectrum generated in the previous section.</p>

<pre><code class="language-python">def spectral_moment(f,S,n):

    return trapezoid(
        f**n*S,
        f
    )

m0 = spectral_moment(f,S_jon,0)

m1 = spectral_moment(f,S_jon,1)

m2 = spectral_moment(f,S_jon,2)

m_minus1 = spectral_moment(f,S_jon,-1)

Hm0 = 4*np.sqrt(m0)

Tm01 = m0/m1

Tm02 = np.sqrt(m0/m2)

Te = m_minus1/m0

Tp_est = 1/f[np.argmax(S_jon)]

print("Hm0:",Hm0)

print("Peak period:",Tp_est)

print("Mean spectral period:",Tm01)

print("Zero-crossing period:",Tm02)

print("Energy period:",Te)

assert np.isclose(
    Hm0,Hs,
    rtol=1e-8
)
</code></pre>

<h2>12.19 Synthesising waves from a spectrum</h2>

<p>Once the spectrum is known, construct an irregular wave record by discretising the frequency axis.</p>

\[
a_j=\sqrt{2S(f_j)\Delta f}
\]

<p>Assign random phases:</p>

\[
\alpha_j\sim U(0,2\pi)
\]

<p>Then:</p>

\[
\boxed{
\eta(t)=
\sum_j
a_j\cos(2\pi f_jt+\alpha_j)
}
\]

<p>Different random phase seeds produce different wave realisations with approximately the same statistical properties.</p>

<h2>12.20 Python: Spectral wave synthesis</h2>

<pre><code class="language-python">rng = np.random.default_rng(42)

f = np.linspace(0.01,1.0,1000)

S = jonswap(
    f,
    Hs=4,
    Tp=10,
    gamma=3.3
)

df = f[1]-f[0]

weights = np.full_like(f,df)

weights[0] *= 0.5
weights[-1] *= 0.5

a = np.sqrt(2*S*weights)

phase = rng.uniform(
    0,2*np.pi,len(f)
)

t = np.arange(0,1800,0.25)

eta = np.zeros_like(t)

for aj,fj,pj in zip(a,f,phase):

    eta += aj*np.cos(
        2*np.pi*fj*t+pj
    )

eta -= eta.mean()

plt.plot(t[:1200],eta[:1200])

plt.xlabel("Time (s)")
plt.ylabel("Surface elevation (m)")

plt.grid(alpha=0.3)
plt.show()

print("Estimated Hm0:",
      4*eta.std())
</code></pre>

<h2>12.21 Spectral estimation from measurements</h2>

<p>A measured wave elevation record can be analysed using Fourier transforms.</p>

<p>The discrete Fourier transform is:</p>

\[
X_k=
\sum_{n=0}^{N-1}
\eta_n
e^{-i2\pi kn/N}
\]

<p>The Fourier coefficients describe the amplitude and phase contributions at discrete frequencies.</p>

<p>A power spectral density estimate is obtained from appropriately normalised squared Fourier magnitudes.</p>

<p>Welch's method improves statistical stability by averaging windowed periodograms from overlapping record segments.</p>

<h2>12.22 Sampling requirements</h2>

<p>If the sampling interval is delta t:</p>

\[
f_s=\frac1{\Delta t}
\]

<p>The Nyquist frequency is:</p>

\[
\boxed{f_N=\frac{f_s}{2}}
\]

<p>Frequencies above the Nyquist limit can alias into lower frequencies.</p>

<p>For a record of duration Tr, the basic Fourier frequency spacing is:</p>

\[
\boxed{\Delta f=\frac1{T_r}}
\]

<p>Longer records provide finer frequency resolution. Welch averaging trades some frequency resolution for reduced estimation variability.</p>

<h2>12.23 Python: Estimate the measured spectrum</h2>

<pre><code class="language-python">from scipy.signal import welch

dt = t[1]-t[0]

fs = 1/dt

f_est,S_est = welch(
    eta,
    fs=fs,
    window="hann",
    nperseg=1024,
    noverlap=512,
    detrend="constant",
    scaling="density"
)

m0_est = trapezoid(
    S_est,
    f_est
)

print("Spectral Hm0:",
      4*np.sqrt(m0_est))

plt.plot(
    f,
    S,
    label="Target spectrum"
)

plt.plot(
    f_est,
    S_est,
    label="Estimated spectrum"
)

plt.xlim(0,0.5)

plt.xlabel("Frequency (Hz)")

plt.ylabel("Spectral density (m²/Hz)")

plt.legend()
plt.grid(alpha=0.3)
plt.show()
</code></pre>

<h2>12.24 Directional wave spectra</h2>

<p>Real ocean waves propagate in multiple directions.</p>

<p>A directional wave spectrum distributes elevation variance across frequency and propagation angle.</p>

\[
S(f,\theta)
\]

<p>The total variance is:</p>

\[
\boxed{
m_0=
\int_0^\infty
\int_{-\pi}^{\pi}
S(f,\theta)\,d\theta\,df
}
\]

<p>A common representation is:</p>

\[
\boxed{
S(f,\theta)=S(f)D(f,\theta)
}
\]

<p>The directional spreading function must satisfy:</p>

\[
\boxed{
\int_{-\pi}^{\pi}
D(f,\theta)\,d\theta=1
}
\]

<p>For simplified engineering calculations, frequency and direction are sometimes treated as independent:</p>

\[
S(f,\theta)=S(f)D(\theta)
\]

<p>This assumption is imperfect because swell and wind waves can have different directional spreading, and spreading can vary with frequency.</p>

<h2>12.25 Cosine directional spreading</h2>

<p>A simple directional spreading model is:</p>

\[
D(\theta)=
C_s\cos^{2s}
\left(
\frac{\theta-\theta_0}{2}
\right)
\]

<p>The angular difference is interpreted periodically over a complete directional circle.</p>

<p>The parameter s controls directional concentration.</p>

<ul>
<li>Small s: broad directional spreading.</li>
<li>Large s: narrow directional spreading.</li>
</ul>

<p>The normalisation constant satisfies:</p>

\[
C_s^{-1}=
\int_{-\pi}^{\pi}
\cos^{2s}\left(\frac{\theta}{2}\right)
d\theta
\]

<p>Using the gamma function:</p>

\[
\boxed{
C_s=
\frac{\Gamma(s+1)}
{2\sqrt{\pi}\Gamma(s+1/2)}
}
\]

<p>Other spreading formulations are also used in engineering standards.</p>

<h2>12.26 Directional wave-number components</h2>

<p>For a component travelling at angle theta relative to the positive x-axis:</p>

\[
k_x=k\cos\theta
\]

\[
k_y=k\sin\theta
\]

<p>The phase is:</p>

\[
\psi=
k(x\cos\theta+y\sin\theta)
-\omega t+\alpha
\]

<p>The directional surface elevation becomes:</p>

\[
\boxed{
\eta(x,y,t)=
\sum_i\sum_j
a_{ij}
\cos[
k_i(x\cos\theta_j+y\sin\theta_j)
-\omega_it+\alpha_{ij}
]
}
\]

<p>The component amplitudes are:</p>

\[
\boxed{
a_{ij}=
\sqrt{
2S(f_i,\theta_j)
\Delta f\Delta\theta
}
}
\]

<p>Angular increments must be expressed consistently with the directional spectrum, normally in radians.</p>

<h2>12.27 Python: Directional spreading</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import trapezoid

theta = np.linspace(
    -np.pi,np.pi,721
)

theta0 = np.deg2rad(30)

difference = (
    (theta-theta0+np.pi)
    %(2*np.pi)-np.pi
)

fig,ax = plt.subplots(
    subplot_kw={"projection":"polar"}
)

for s in [2,10,40]:

    D = np.cos(
        difference/2
    )**(2*s)

    D /= trapezoid(D,theta)

    ax.plot(
        theta,
        D,
        label="s = %s" % s
    )

    assert np.isclose(
        trapezoid(D,theta),
        1
    )

ax.legend()
plt.show()
</code></pre>

<h2>12.28 Python: Generate a directional ocean surface</h2>

<pre><code class="language-python">import numpy as np
import matplotlib.pyplot as plt
from scipy.optimize import brentq

rng = np.random.default_rng(10)

g = 9.81
d = 50.0

f = np.linspace(0.05,0.5,60)

S = jonswap(
    f,
    Hs=4,
    Tp=10,
    gamma=3.3
)

df = f[1]-f[0]

frequency_weights = np.full_like(f,df)

frequency_weights[0] *= 0.5
frequency_weights[-1] *= 0.5

theta = np.linspace(
    -np.pi,
    np.pi,
    24,
    endpoint=False
)

dtheta = 2*np.pi/len(theta)

D = np.cos(theta/2)**20

D /= D.sum()*dtheta

x = np.linspace(0,200,100)

y = np.linspace(0,200,100)

X,Y = np.meshgrid(x,y)

eta = np.zeros_like(X)

time = 0.0

for i,fi in enumerate(f):

    omega = 2*np.pi*fi

    def residual(k):
        return g*k*np.tanh(k*d)-omega**2

    upper = max(
        omega**2/g,
        omega/np.sqrt(g*d),
        1/d
    )

    import math

    for _ in range(100):
        value = residual(upper)

        if not math.isfinite(value):
            raise ArithmeticError("Non-finite residual")

        if value &gt;= 0:
            break

        upper *= 2

    else:
        raise RuntimeError("Unable to bracket root")

    k = brentq(residual,0,upper)

    for j,angle in enumerate(theta):

        a = np.sqrt(
            2*S[i]*D[j]
            *frequency_weights[i]*dtheta
        )

        phase = rng.uniform(0,2*np.pi)

        eta += a*np.cos(
            k*(X*np.cos(angle)+Y*np.sin(angle))
            -omega*time+phase
        )

fig = plt.figure()

ax = fig.add_subplot(
    111,
    projection="3d"
)

ax.plot_surface(
    X,Y,eta,
    cmap="viridis",
    linewidth=0
)

ax.set_xlabel("x (m)")
ax.set_ylabel("y (m)")
ax.set_zlabel("Elevation (m)")

plt.show()
</code></pre>

<h2>12.29 Spectral wave power</h2>

<p>Each frequency component carries an energy contribution proportional to its variance.</p>

<p>For unidirectional linear waves without current:</p>

\[
\boxed{
P=
\rho g
\int_0^\infty
S(f)c_g(f)\,df
}
\]

<p>In deep water:</p>

\[
c_g(f)=\frac{g}{4\pi f}
\]

<p>Therefore:</p>

\[
P=
\frac{\rho g^2}{4\pi}
\int_0^\infty
\frac{S(f)}f\,df
\]

<p>Recognise the negative-first spectral moment:</p>

\[
\boxed{
P=\frac{\rho g^2}{4\pi}m_{-1}
}
\]

<p>Since:</p>

\[
m_{-1}=T_em_0
\]

\[
m_0=\frac{H_{m0}^2}{16}
\]

<p>We obtain:</p>

\[
\boxed{
P=
\frac{\rho g^2H_{m0}^2T_e}{64\pi}
}
\]

<p>For directional waves, the energy flux is a vector obtained by integrating the directional group velocity contributions.</p>

<h2>12.30 Structural response spectra</h2>

<p>For a linear system, a response amplitude operator relates the response amplitude to the incident wave amplitude.</p>

\[
RAO(f)=
\frac{\text{Response amplitude}}
{\text{Incident wave amplitude}}
\]

<p>The corresponding response spectrum is:</p>

\[
\boxed{
S_R(f)=|RAO(f)|^2S_\eta(f)
}
\]

<p>The response variance is:</p>

\[
\boxed{
\sigma_R^2=
\int_0^\infty S_R(f)\,df
}
\]

<p>For a directional sea:</p>

\[
\sigma_R^2=
\int_0^\infty
\int_{-\pi}^{\pi}
|RAO(f,\theta)|^2
S(f,\theta)\,d\theta\,df
\]

<p>This framework is important for:</p>

<ul>
<li>Floating platform motions.</li>
<li>Offshore structural dynamic response.</li>
<li>Mooring tension analysis.</li>
<li>Fatigue assessment.</li>
<li>Wave energy conversion.</li>
</ul>

<div class="warning">

<p>The simple RAO spectral relationship requires a linear response model. Nonlinear Morison drag, slamming and other nonlinear loads cannot generally be represented by a single linear transfer function without further approximation.</p>

</div>

<h2>12.31 Examination questions</h2>

<h3>Question 1</h3>

<p>A one-sided spectrum has integrated variance of 2.25 square metres. Calculate Hm0.</p>

<details>
<summary>Reveal solution</summary>

\[
H_{m0}=4\sqrt{2.25}
\]

\[
\boxed{H_{m0}=6\ \mathrm m}
\]

</details>

<h3>Question 2</h3>

<p>A spectral component has density 3 square metres per hertz and frequency interval 0.01 Hz. Calculate its amplitude.</p>

<details>
<summary>Reveal solution</summary>

\[
a=\sqrt{2S\Delta f}
\]

\[
a=\sqrt{2(3)(0.01)}
\]

\[
\boxed{a=0.245\ \mathrm m}
\]

</details>

<h3>Question 3</h3>

<p>Explain the difference between PM and JONSWAP spectra.</p>

<details>
<summary>Reveal solution</summary>

<p>PM represents an idealised fully developed wind sea. JONSWAP includes a peak enhancement factor to represent the stronger spectral concentration associated with growing, fetch-limited seas. A JONSWAP spectrum with gamma equal to one recovers the underlying PM-shaped spectrum.</p>

</details>

<h3>Question 4</h3>

<p>Why must the directional spreading function integrate to unity?</p>

<details>
<summary>Reveal solution</summary>

<p>Directionality redistributes the frequency-dependent variance across propagation angles. Normalisation ensures that integrating the directional spectrum over all directions recovers the original frequency spectrum without artificially adding or removing variance.</p>

</details>

<h3>Question 5</h3>

<p>Calculate the Nyquist frequency for a wave sensor sampling every 0.25 seconds.</p>

<details>
<summary>Reveal solution</summary>

\[
f_s=\frac1{0.25}=4\ \mathrm{Hz}
\]

\[
\boxed{f_N=2\ \mathrm{Hz}}
\]

</details>

<div class="chapter-summary">

\[
m_n=\int_0^\infty f^nS(f)\,df
\]

\[
H_{m0}=4\sqrt{m_0}
\]

\[
T_{m01}=\frac{m_0}{m_1}
\]

\[
T_{m02}=\sqrt{\frac{m_0}{m_2}}
\]

\[
T_e=\frac{m_{-1}}{m_0}
\]

\[
a_j=\sqrt{2S(f_j)\Delta f}
\]

\[
S(f,\theta)=S(f)D(f,\theta)
\]

\[
S_R(f)=|RAO(f)|^2S_\eta(f)
\]

</div>

<div class="chapter-summary">

<h2>Wave Mechanics — Module Completion</h2>

<p>You have now covered regular linear waves, wave dispersion, particle kinematics, pressure, energy transport, coastal transformation, nonlinear waves, random seas and directional spectral analysis.</p>

<p>These concepts form the foundation for hydrodynamic loading, coastal engineering, offshore structural design and environmental fluid mechanics.</p>

</div>

`);
