
/* =========================================================
   EFM ACADEMY
   PART 1: MATHEMATICAL FOUNDATIONS

   Batch A
   Chapter 1: Trigonometry
   Chapter 2: Hyperbolic Functions
   Chapter 3: Differentiation
   Chapter 4: Integration

   SI units are used unless otherwise specified.
========================================================= */


/* =========================================================
   CHAPTER 1: TRIGONOMETRY
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Trigonometry",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<p>After completing this chapter, you should be able to:</p>
<ul>
<li>Convert between degrees and radians.</li>
<li>Understand sine, cosine and tangent geometrically.</li>
<li>Apply fundamental trigonometric identities.</li>
<li>Resolve forces into Cartesian components.</li>
<li>Interpret sinusoidal functions in space and time.</li>
<li>Calculate wave phase, frequency and wavelength.</li>
<li>Understand phase differences in offshore structures.</li>
</ul>
</div>

<h2>1. Why trigonometry matters in fluid mechanics</h2>

<p>
Fluid mechanics involves quantities that vary in space,
time and direction. Ocean waves oscillate, fluid particles
move along curved paths, and forces act on structural
members at different angles.
</p>

<p>
Trigonometric functions provide a mathematical language
for describing these phenomena.
</p>

<p>Important engineering applications include:</p>

<ul>
<li>Ocean wave surface elevation.</li>
<li>Oscillatory fluid velocity and acceleration.</li>
<li>Wave loading on inclined structural members.</li>
<li>Vortex-induced vibrations.</li>
<li>Fourier decomposition of turbulent signals.</li>
<li>Wave phase differences between offshore columns.</li>
</ul>


<h2>2. Angles and radians</h2>

<p>
An angle describes the amount of rotation between two
directions. Angles may be measured in degrees or radians.
</p>

<p>
In engineering mathematics, radians are preferred because
they simplify differentiation and integration.
</p>

<figure>
<svg viewBox="0 0 600 300" role="img"
aria-label="Geometric definition of an angle in radians">

<circle cx="240" cy="150" r="110"
fill="none" stroke="currentColor" stroke-width="2"/>

<line x1="240" y1="150" x2="350" y2="150"
stroke="#64748b" stroke-width="3"/>

<line x1="240" y1="150" x2="295" y2="54.74"
stroke="#4051b5" stroke-width="3"/>

<path d="M350 150 A110 110 0 0 0 295 54.74"
fill="none" stroke="#e69a00" stroke-width="5"/>

<path d="M280 150 A40 40 0 0 0 260 115.36"
fill="none" stroke="#00897b" stroke-width="2"/>

<text x="282" y="130" fill="#00897b"
font-size="18">theta</text>

<text x="290" y="175" fill="currentColor"
font-size="18">r</text>

<text x="355" y="85" fill="#e69a00"
font-size="18">Arc length s</text>

<circle cx="240" cy="150" r="4"
fill="currentColor"/>

<text x="200" y="285" fill="currentColor"
font-size="17">Angle = arc length / radius</text>

</svg>
<figcaption>
The radian measure is defined by the ratio of arc length
to circle radius.
</figcaption>
</figure>

<div class="definition">
<h3>Definition of a radian</h3>

\[
\theta=\frac{s}{r}
\]

<p>Where:</p>

<ul>
<li>\(\theta\): angle in radians.</li>
<li>\(s\): arc length in metres.</li>
<li>\(r\): circle radius in metres.</li>
</ul>
</div>

<p>
A complete circle has circumference \(2\pi r\).
Substituting this into the definition gives
</p>

\[
\theta=\frac{2\pi r}{r}=2\pi
\]

<p>Therefore,</p>

\[
360^\circ=2\pi\ \mathrm{rad}
\]

\[
180^\circ=\pi\ \mathrm{rad}
\]

<p>The conversion equations are</p>

\[
\boxed{
\theta_{\mathrm{rad}}
=\theta_{\mathrm{deg}}\frac{\pi}{180}
}
\]

\[
\boxed{
\theta_{\mathrm{deg}}
=\theta_{\mathrm{rad}}\frac{180}{\pi}
}
\]

<table>
<thead>
<tr>
<th>Degrees</th>
<th>Radians</th>
<th>Approximate radians</th>
</tr>
</thead>
<tbody>
<tr><td>0</td><td>\(0\)</td><td>0</td></tr>
<tr><td>30</td><td>\(\pi/6\)</td><td>0.5236</td></tr>
<tr><td>45</td><td>\(\pi/4\)</td><td>0.7854</td></tr>
<tr><td>60</td><td>\(\pi/3\)</td><td>1.0472</td></tr>
<tr><td>90</td><td>\(\pi/2\)</td><td>1.5708</td></tr>
<tr><td>180</td><td>\(\pi\)</td><td>3.1416</td></tr>
<tr><td>360</td><td>\(2\pi\)</td><td>6.2832</td></tr>
</tbody>
</table>

<div class="worked-example">
<h3>Example 1: Convert an engineering angle</h3>

<p>A diagonal brace is inclined at 35 degrees.</p>

\[
\theta=35\frac{\pi}{180}
\]

\[
\boxed{\theta=0.6109\ \mathrm{rad}}
\]

<p>
This is the value that should be supplied to Python's
standard trigonometric functions.
</p>
</div>


<h2>3. Sine, cosine and tangent</h2>

<p>
Consider a right-angled triangle. Relative to a selected
angle, its sides are called the opposite side, adjacent
side and hypotenuse.
</p>

<figure>
<svg viewBox="0 0 600 320" role="img"
aria-label="Right triangle showing opposite adjacent and hypotenuse">

<polygon points="100,250 480,250 480,60"
fill="#4051b5" fill-opacity="0.08"
stroke="#4051b5" stroke-width="3"/>

<path d="M455 250 V225 H480"
fill="none" stroke="currentColor" stroke-width="2"/>

<path d="M165 250 A65 65 0 0 0 158.14 220.93"
fill="none" stroke="#e69a00" stroke-width="3"/>

<text x="175" y="238" fill="#e69a00"
font-size="19">theta</text>

<text x="230" y="282" fill="currentColor"
font-size="19">Adjacent</text>

<text x="495" y="160" fill="currentColor"
font-size="19">Opposite</text>

<text x="220" y="125" fill="currentColor"
font-size="19" transform="rotate(-26.565 220 125)">
Hypotenuse
</text>

</svg>
</figure>

\[
\sin\theta=
\frac{\text{Opposite}}{\text{Hypotenuse}}
\]

\[
\cos\theta=
\frac{\text{Adjacent}}{\text{Hypotenuse}}
\]

\[
\tan\theta=
\frac{\text{Opposite}}{\text{Adjacent}}
\]

<p>Dividing sine by cosine gives</p>

\[
\frac{\sin\theta}{\cos\theta}
=
\frac{O/H}{A/H}
=
\frac{O}{A}
\]

<p>Hence, wherever cosine is nonzero,</p>

\[
\boxed{\tan\theta=\frac{\sin\theta}{\cos\theta}}
\]


<h2>4. The unit circle</h2>

<p>
Right-triangle definitions are sufficient for acute angles.
However, fluid motion may involve angles covering complete
rotations.
</p>

<p>
The unit circle extends trigonometric functions to all
real angles.
</p>

\[
x=\cos\theta
\]

\[
y=\sin\theta
\]

<figure>
<svg viewBox="0 0 600 340" role="img"
aria-label="Unit circle and Cartesian projections">

<line x1="70" y1="170" x2="530" y2="170"
stroke="currentColor" opacity="0.5"/>

<line x1="300" y1="10" x2="300" y2="330"
stroke="currentColor" opacity="0.5"/>

<circle cx="300" cy="170" r="125"
fill="none" stroke="#4051b5" stroke-width="2"/>

<line x1="300" y1="170" x2="388.39" y2="81.61"
stroke="#4051b5" stroke-width="3"/>

<line x1="388.39" y1="81.61" x2="388.39" y2="170"
stroke="#00897b" stroke-width="2" stroke-dasharray="5 4"/>

<line x1="300" y1="170" x2="388.39" y2="170"
stroke="#e69a00" stroke-width="4"/>

<circle cx="388.39" cy="81.61" r="5" fill="#4051b5"/>

<text x="400" y="72" fill="currentColor"
font-size="17">P(cos theta, sin theta)</text>

<text x="315" y="193" fill="#e69a00"
font-size="16">cos theta</text>

<text x="400" y="135" fill="#00897b"
font-size="16">sin theta</text>

<text x="530" y="160" fill="currentColor"
font-size="16">x</text>

<text x="310" y="20" fill="currentColor"
font-size="16">y</text>

</svg>
</figure>

<p>
The equation of a unit circle is
</p>

\[
x^2+y^2=1
\]

<p>Substituting the trigonometric coordinates gives</p>

\[
\boxed{\sin^2\theta+\cos^2\theta=1}
\]

<p>
This is the fundamental Pythagorean trigonometric identity.
</p>


<h2>5. Essential trigonometric identities</h2>

<table>
<thead>
<tr><th>Identity</th><th>Expression</th></tr>
</thead>
<tbody>
<tr>
<td>Pythagorean identity</td>
<td>\(\sin^2x+\cos^2x=1\)</td>
</tr>
<tr>
<td>Double-angle sine</td>
<td>\(\sin 2x=2\sin x\cos x\)</td>
</tr>
<tr>
<td>Double-angle cosine</td>
<td>\(\cos 2x=\cos^2x-\sin^2x\)</td>
</tr>
<tr>
<td>Squared cosine</td>
<td>\(\cos^2x=(1+\cos 2x)/2\)</td>
</tr>
<tr>
<td>Squared sine</td>
<td>\(\sin^2x=(1-\cos 2x)/2\)</td>
</tr>
<tr>
<td>Sine addition</td>
<td>\(\sin(A+B)=\sin A\cos B+\cos A\sin B\)</td>
</tr>
<tr>
<td>Cosine addition</td>
<td>\(\cos(A+B)=\cos A\cos B-\sin A\sin B\)</td>
</tr>
<tr>
<td>Even symmetry</td>
<td>\(\cos(-x)=\cos x\)</td>
</tr>
<tr>
<td>Odd symmetry</td>
<td>\(\sin(-x)=-\sin x\)</td>
</tr>
</tbody>
</table>

<h3>Derivation of the squared cosine identity</h3>

<p>Start with the double-angle identity:</p>

\[
\cos 2x=\cos^2x-\sin^2x
\]

<p>From the Pythagorean identity,</p>

\[
\sin^2x=1-\cos^2x
\]

<p>Substitute this into the first equation:</p>

\[
\cos 2x=\cos^2x-(1-\cos^2x)
\]

\[
\cos 2x=2\cos^2x-1
\]

<p>Rearranging gives</p>

\[
\boxed{\cos^2x=\frac{1+\cos 2x}{2}}
\]

<div class="engineering-application">
<h3>Application: Mean wave energy</h3>

<p>
The average of a squared sinusoidal function over one
complete cycle is one-half.
</p>

\[
\overline{\cos^2x}
=
\frac{1}{2\pi}
\int_0^{2\pi}\cos^2x\,dx
\]

\[
=
\frac{1}{4\pi}
\int_0^{2\pi}(1+\cos 2x)\,dx
\]

\[
=
\frac{1}{4\pi}
\left[x+\frac{\sin 2x}{2}\right]_0^{2\pi}
\]

\[
\boxed{\overline{\cos^2x}=\frac12}
\]

<p>
This result appears repeatedly in wave energy,
oscillatory motion and root-mean-square calculations.
</p>
</div>


<h2>6. Sinusoidal functions</h2>

<p>The general sinusoidal function is</p>

\[
y=A\cos(Bx+C)+D
\]

<table>
<thead>
<tr><th>Parameter</th><th>Meaning</th></tr>
</thead>
<tbody>
<tr><td>\(A\)</td><td>Amplitude, with magnitude \(|A|\)</td></tr>
<tr><td>\(B\)</td><td>Controls the spatial period</td></tr>
<tr><td>\(C\)</td><td>Phase offset</td></tr>
<tr><td>\(D\)</td><td>Mean value or vertical offset</td></tr>
</tbody>
</table>

<p>
For a positive nonzero value of \(B\), the spatial
period is obtained by requiring the argument to
increase by \(2\pi\).
</p>

\[
B(x+L)+C-(Bx+C)=2\pi
\]

\[
BL=2\pi
\]

\[
\boxed{L=\frac{2\pi}{B}}
\]

<figure>
<svg viewBox="0 0 700 300" role="img"
aria-label="Sinusoidal function showing amplitude and wavelength">

<line x1="40" y1="150" x2="670" y2="150"
stroke="currentColor" opacity="0.5"/>

<line x1="60" y1="30" x2="60" y2="260"
stroke="currentColor" opacity="0.5"/>

<path d="M60 70
C110 70 110 150 160 150
S210 230 260 230
S310 150 360 150
S410 70 460 70
S510 150 560 150
S610 230 660 230"
fill="none" stroke="#4051b5" stroke-width="3"/>

<line x1="60" y1="45" x2="460" y2="45"
stroke="#e69a00" stroke-width="2"/>

<line x1="60" y1="38" x2="60" y2="52"
stroke="#e69a00" stroke-width="2"/>

<line x1="460" y1="38" x2="460" y2="52"
stroke="#e69a00" stroke-width="2"/>

<text x="200" y="32" fill="#e69a00"
font-size="17">One wavelength</text>

<line x1="460" y1="70" x2="460" y2="150"
stroke="#00897b" stroke-width="3"/>

<text x="470" y="110" fill="#00897b"
font-size="17">Amplitude</text>

<text x="640" y="140" fill="currentColor"
font-size="17">x</text>

</svg>
<figcaption>
A schematic sinusoidal profile showing amplitude
and the distance between successive crests.
</figcaption>
</figure>


<h2>7. Mathematical description of water waves</h2>

<p>
A regular progressive wave travelling in the positive
horizontal direction can be represented by
</p>

\[
\boxed{
\eta(x,t)=a\cos(kx-\omega t+\phi)
}
\]

<table>
<thead>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
</thead>
<tbody>
<tr><td>\(\eta\)</td><td>Surface displacement</td><td>m</td></tr>
<tr><td>\(a\)</td><td>Wave amplitude</td><td>m</td></tr>
<tr><td>\(k\)</td><td>Wave number</td><td>rad/m</td></tr>
<tr><td>\(\omega\)</td><td>Angular frequency</td><td>rad/s</td></tr>
<tr><td>\(x\)</td><td>Horizontal position</td><td>m</td></tr>
<tr><td>\(t\)</td><td>Time</td><td>s</td></tr>
<tr><td>\(\phi\)</td><td>Initial phase</td><td>rad</td></tr>
</tbody>
</table>

<h3>Wave number</h3>

<p>
Moving through one wavelength changes the phase
by exactly \(2\pi\).
</p>

\[
k\lambda=2\pi
\]

\[
\boxed{k=\frac{2\pi}{\lambda}}
\]

<h3>Frequency and angular frequency</h3>

<p>
Frequency is the number of cycles occurring per second.
</p>

\[
f=\frac1T
\]

<p>
Each complete cycle corresponds to \(2\pi\) radians.
Therefore,
</p>

\[
\boxed{\omega=2\pi f=\frac{2\pi}{T}}
\]

<h3>Wave height</h3>

<p>
The crest elevation is \(a\), and the trough elevation
is \(-a\). Their difference is the wave height.
</p>

\[
H=a-(-a)
\]

\[
\boxed{H=2a}
\]


<h2>8. Derivation of phase velocity</h2>

<p>
Following a particular wave crest requires its phase
to remain constant.
</p>

\[
kx-\omega t+\phi=C
\]

<p>Differentiate with respect to time:</p>

\[
k\frac{dx}{dt}-\omega=0
\]

<p>The velocity of the crest is \(c=dx/dt\).</p>

\[
kc=\omega
\]

\[
\boxed{c=\frac{\omega}{k}}
\]

<p>Substituting the definitions of \(k\) and \(\omega\),</p>

\[
c=
\frac{2\pi/T}{2\pi/\lambda}
\]

\[
\boxed{c=\frac{\lambda}{T}}
\]

<div class="warning">
<h3>Important physical distinction</h3>

<p>
Phase velocity is the speed of the wave pattern.
It is not the instantaneous velocity of an individual
water particle.
</p>

<p>
For physical gravity waves, wavelength and period must
also satisfy the appropriate dispersion relation.
</p>
</div>


<h2>9. Worked example: Complete wave description</h2>

<div class="worked-example">

<p>Consider the prescribed wave function</p>

\[
\eta=1.5\cos(0.04x-0.6t)
\]

<p>Determine amplitude, height, wavelength, period,
frequency and phase velocity.</p>

<h3>Step 1: Compare with the standard equation</h3>

\[
a=1.5\ \mathrm{m}
\]

\[
k=0.04\ \mathrm{rad/m}
\]

\[
\omega=0.6\ \mathrm{rad/s}
\]

<h3>Step 2: Calculate wave height</h3>

\[
H=2a=3\ \mathrm{m}
\]

<h3>Step 3: Calculate wavelength</h3>

\[
\lambda=\frac{2\pi}{0.04}
\]

\[
\lambda=157.08\ \mathrm{m}
\]

<h3>Step 4: Calculate period</h3>

\[
T=\frac{2\pi}{0.6}
\]

\[
T=10.472\ \mathrm{s}
\]

<h3>Step 5: Calculate frequency</h3>

\[
f=\frac{1}{10.472}
=0.09549\ \mathrm{Hz}
\]

<h3>Step 6: Calculate phase velocity</h3>

\[
c=\frac{0.6}{0.04}
\]

\[
\boxed{c=15\ \mathrm{m/s}}
\]

<p>
These results describe the prescribed sinusoidal function.
A physical wave model would additionally require a
dispersion-relation check.
</p>

</div>


<h2>10. Force projections</h2>

<p>
Hydrodynamic forces rarely act in only one structural
direction. A force may need to be resolved into
horizontal and vertical components.
</p>

<figure>
<svg viewBox="0 0 600 320" role="img"
aria-label="Force vector resolved into Cartesian components">

<line x1="100" y1="260" x2="550" y2="260"
stroke="currentColor" opacity="0.5"/>

<line x1="100" y1="260" x2="100" y2="25"
stroke="currentColor" opacity="0.5"/>

<line x1="100" y1="260" x2="430" y2="70"
stroke="#4051b5" stroke-width="4"/>

<polygon points="430,70 411,73 420,88"
fill="#4051b5"/>

<line x1="100" y1="260" x2="430" y2="260"
stroke="#e69a00" stroke-width="4"/>

<line x1="430" y1="260" x2="430" y2="70"
stroke="#00897b" stroke-width="3"
stroke-dasharray="6 4"/>

<text x="270" y="145" fill="#4051b5"
font-size="20">F</text>

<text x="230" y="288" fill="#e69a00"
font-size="19">Fx = F cos theta</text>

<text x="445" y="170" fill="#00897b"
font-size="19">Fz</text>

<path d="M165 260 A65 65 0 0 0 156.3 227.6"
fill="none" stroke="currentColor" stroke-width="2"/>

<text x="175" y="245" fill="currentColor"
font-size="17">theta</text>

</svg>
</figure>

<p>For an angle measured from the positive horizontal axis,</p>

\[
F_x=F\cos\theta
\]

\[
F_z=F\sin\theta
\]

<p>The resultant magnitude is</p>

\[
F=\sqrt{F_x^2+F_z^2}
\]

<div class="worked-example">
<h3>Example: Resolve a structural force</h3>

<p>
A force of 100 kN acts at 30 degrees above the horizontal.
</p>

\[
F_x=100\cos30^\circ
\]

\[
\boxed{F_x=86.60\ \mathrm{kN}}
\]

\[
F_z=100\sin30^\circ
\]

\[
\boxed{F_z=50.00\ \mathrm{kN}}
\]

<p>Check the resultant:</p>

\[
F=\sqrt{86.60^2+50^2}
\approx100\ \mathrm{kN}
\]

</div>


<h2>11. Flow normal to an inclined member</h2>

<p>
For a slender cylindrical member, hydrodynamic loading
often depends on the component of flow normal to
the member axis.
</p>

<p>
If the angle between the flow direction and member axis
is \(\theta\), the normal speed magnitude is
</p>

\[
\boxed{U_n=U|\sin\theta|}
\]

<p>For angles between zero and 180 degrees, this becomes</p>

\[
U_n=U\sin\theta
\]

<p>Important limiting cases:</p>

<ul>
<li>Parallel flow: \(\theta=0\), so \(U_n=0\).</li>
<li>Perpendicular flow: \(\theta=90^\circ\), so \(U_n=U\).</li>
</ul>

<div class="worked-example">
<h3>Example: Flow across a diagonal brace</h3>

<p>
Water flows horizontally at 2 m/s. A cylindrical
brace is inclined at 45 degrees to the flow.
</p>

\[
U_n=2\sin45^\circ
\]

\[
\boxed{U_n=1.414\ \mathrm{m/s}}
\]

<p>
Since drag scales with the square of the normal speed,
the normal drag magnitude relative to perpendicular flow
is, for otherwise identical conditions,
</p>

\[
\frac{F_{D,n}}{F_{D,90}}
=
\frac{(U\sin45^\circ)^2}{U^2}
\]

\[
\boxed{\frac{F_{D,n}}{F_{D,90}}=0.5}
\]

<p>
This is the ratio of normal drag magnitudes.
Calculating the global horizontal load requires
an additional directional projection.
</p>
</div>


<h2>12. Phase differences between offshore columns</h2>

<p>
Two structural members at different positions along
the direction of wave propagation experience different
wave phases.
</p>

<p>At the same instant,</p>

\[
\theta_1=kx_1-\omega t
\]

\[
\theta_2=kx_2-\omega t
\]

<p>Subtracting the first phase from the second gives</p>

\[
\Delta\theta
=
k(x_2-x_1)
\]

\[
\boxed{\Delta\theta=k\Delta x}
\]

<div class="worked-example">
<h3>Example: Offshore jacket structure</h3>

<p>
Two columns are separated by 30 m in the direction
of wave propagation. The wave number is
\(0.04256\ \mathrm{m^{-1}}\).
</p>

\[
\Delta\theta=0.04256(30)
\]

\[
\Delta\theta=1.2768\ \mathrm{rad}
\]

<p>Convert to degrees:</p>

\[
\Delta\theta=
1.2768\frac{180}{\pi}
\]

\[
\boxed{\Delta\theta\approx73.16^\circ}
\]

<p>
The two columns do not necessarily experience their
maximum wave forces simultaneously.
</p>
</div>


<h2>13. Small-angle approximations</h2>

<p>
For sufficiently small angles measured in radians,
Taylor series provide the approximations
</p>

\[
\sin x=x-\frac{x^3}{3!}+\cdots
\]

\[
\cos x=1-\frac{x^2}{2!}+\cdots
\]

<p>Retaining the leading terms gives</p>

\[
\sin x\approx x
\]

\[
\cos x\approx1-\frac{x^2}{2}
\]

\[
\tan x\approx x
\]

<p>
These approximations simplify many nonlinear engineering
equations. Their accuracy depends on the size of the
angle and the required error tolerance.
</p>

<table>
<thead>
<tr>
<th>x (rad)</th>
<th>Exact sin(x)</th>
<th>Approximation x</th>
<th>Relative error</th>
</tr>
</thead>
<tbody>
<tr><td>0.01</td><td>0.00999983</td><td>0.01</td><td>0.0017%</td></tr>
<tr><td>0.10</td><td>0.0998334</td><td>0.10</td><td>0.167%</td></tr>
<tr><td>0.30</td><td>0.295520</td><td>0.30</td><td>1.52%</td></tr>
<tr><td>0.50</td><td>0.479426</td><td>0.50</td><td>4.29%</td></tr>
</tbody>
</table>


<h2>14. Python implementation</h2>

<pre><code>import numpy as np

# Angle conversion
theta_deg = 35
theta = np.deg2rad(theta_deg)

# Force components
F = 100.0
Fx = F * np.cos(theta)
Fz = F * np.sin(theta)

# Wave parameters
a = 1.5
k = 0.04
omega = 0.6

wavelength = 2 * np.pi / k
period = 2 * np.pi / omega
phase_speed = omega / k

# Surface elevation
x = 20.0
t = 5.0
eta = a * np.cos(k*x - omega*t)

print("Horizontal force:", Fx)
print("Vertical force:", Fz)
print("Wavelength:", wavelength)
print("Period:", period)
print("Phase speed:", phase_speed)
print("Surface elevation:", eta)</code></pre>


<h2>15. Practice questions</h2>

<h3>Question 1 — Angle conversion</h3>

<p>Convert 120 degrees into radians.</p>

<details>
<summary>Show solution</summary>

\[
120\frac{\pi}{180}
=
\boxed{\frac{2\pi}{3}\ \mathrm{rad}}
\]

</details>

<h3>Question 2 — Trigonometric identity</h3>

<p>Simplify \(1-\sin^2x\).</p>

<details>
<summary>Show solution</summary>

\[
\sin^2x+\cos^2x=1
\]

\[
\boxed{1-\sin^2x=\cos^2x}
\]

</details>

<h3>Question 3 — Wave parameters</h3>

\[
\eta=2\cos(0.05x-0.8t)
\]

<p>Determine height, wavelength, period and phase speed.</p>

<details>
<summary>Show solution</summary>

\[
H=2a=4\ \mathrm{m}
\]

\[
\lambda=\frac{2\pi}{0.05}
=125.66\ \mathrm{m}
\]

\[
T=\frac{2\pi}{0.8}
=7.854\ \mathrm{s}
\]

\[
c=\frac{0.8}{0.05}
=\boxed{16\ \mathrm{m/s}}
\]

</details>

<h3>Question 4 — Normal flow velocity</h3>

<p>
A member is inclined at 30 degrees to a flow
of 3 m/s. Calculate the normal flow speed.
</p>

<details>
<summary>Show solution</summary>

\[
U_n=3\sin30^\circ
\]

\[
\boxed{U_n=1.5\ \mathrm{m/s}}
\]

</details>

<h3>Question 5 — Phase difference</h3>

<p>
Two columns are separated by 20 m along the wave
direction. The wavelength is 100 m. Determine
their phase difference.
</p>

<details>
<summary>Show solution</summary>

\[
k=\frac{2\pi}{100}
=0.062832\ \mathrm{m^{-1}}
\]

\[
\Delta\theta=k(20)
=1.25664\ \mathrm{rad}
\]

\[
\boxed{\Delta\theta=72^\circ}
\]

</details>


<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Using degrees in functions expecting radians.</li>
<li>Confusing amplitude with total wave height.</li>
<li>Confusing frequency with angular frequency.</li>
<li>Using sine instead of cosine for a projection.</li>
<li>Ignoring the direction of wave propagation.</li>
<li>Confusing normal drag with global horizontal drag.</li>
<li>Assuming all offshore members experience peak loads simultaneously.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\sin^2\theta+\cos^2\theta=1
\]

\[
k=\frac{2\pi}{\lambda},
\qquad
\omega=\frac{2\pi}{T}
\]

\[
\eta=a\cos(kx-\omega t+\phi)
\]

\[
c=\frac{\omega}{k}=\frac{\lambda}{T}
\]

\[
F_x=F\cos\theta,
\qquad
F_z=F\sin\theta
\]

\[
U_n=U|\sin\theta|
\]

\[
\Delta\theta=k\Delta x
\]

</div>

`
);


/* =========================================================
   CHAPTER 2: HYPERBOLIC FUNCTIONS
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Hyperbolic functions",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand exponential definitions of hyperbolic functions.</li>
<li>Distinguish hyperbolic and trigonometric functions.</li>
<li>Derive fundamental hyperbolic identities.</li>
<li>Differentiate and integrate hyperbolic functions.</li>
<li>Understand their appearance in linear wave theory.</li>
<li>Evaluate shallow-water and deep-water limits.</li>
</ul>
</div>


<h2>1. Physical motivation</h2>

<p>
Trigonometric functions describe periodic behaviour.
Hyperbolic functions frequently describe spatial
growth, decay and boundary-controlled distributions.
</p>

<p>
In water wave theory, horizontal and vertical fluid
velocities change with depth. Hyperbolic functions
naturally emerge when solving Laplace's equation
subject to seabed and free-surface boundary conditions.
</p>


<h2>2. Exponential foundations</h2>

<p>The exponential function has the property</p>

\[
\frac{d}{dx}e^x=e^x
\]

<p>Using the chain rule,</p>

\[
\frac{d}{dx}e^{-x}=-e^{-x}
\]

<p>
Combining growing and decaying exponential functions
produces the hyperbolic sine and cosine.
</p>

<div class="definition">
<h3>Fundamental definitions</h3>

\[
\boxed{\sinh x=\frac{e^x-e^{-x}}{2}}
\]

\[
\boxed{\cosh x=\frac{e^x+e^{-x}}{2}}
\]

\[
\boxed{\tanh x=\frac{\sinh x}{\cosh x}}
\]

</div>

<p>Substituting the exponential definitions into tanh gives</p>

\[
\tanh x=
\frac{e^x-e^{-x}}{e^x+e^{-x}}
\]

<p>Multiply numerator and denominator by \(e^x\):</p>

\[
\boxed{
\tanh x=\frac{e^{2x}-1}{e^{2x}+1}
}
\]


<h2>3. Behaviour of hyperbolic functions</h2>

<table>
<thead>
<tr>
<th>x</th>
<th>sinh(x)</th>
<th>cosh(x)</th>
<th>tanh(x)</th>
</tr>
</thead>
<tbody>
<tr><td>-2</td><td>-3.6269</td><td>3.7622</td><td>-0.9640</td></tr>
<tr><td>-1</td><td>-1.1752</td><td>1.5431</td><td>-0.7616</td></tr>
<tr><td>0</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>1.1752</td><td>1.5431</td><td>0.7616</td></tr>
<tr><td>2</td><td>3.6269</td><td>3.7622</td><td>0.9640</td></tr>
<tr><td>3</td><td>10.0179</td><td>10.0677</td><td>0.9951</td></tr>
</tbody>
</table>

<figure>
<svg viewBox="0 0 650 350" role="img"
aria-label="Schematic graphs of hyperbolic functions">

<line x1="40" y1="175" x2="610" y2="175"
stroke="currentColor" opacity="0.5"/>

<line x1="325" y1="20" x2="325" y2="325"
stroke="currentColor" opacity="0.5"/>

<path d="M75 310 Q150 230 200 211
Q260 190 325 175
Q390 160 450 139
Q500 120 575 40"
stroke="#4051b5" stroke-width="3" fill="none"/>

<path d="M75 38 Q150 120 200 139
Q260 155 325 157
Q390 155 450 139
Q500 120 575 38"
stroke="#e69a00" stroke-width="3" fill="none"/>

<path d="M75 212 C180 212 250 210 325 175
S470 138 575 138"
stroke="#00897b" stroke-width="3" fill="none"/>

<text x="530" y="62" fill="#4051b5"
font-size="16">sinh</text>

<text x="80" y="28" fill="#e69a00"
font-size="16">cosh</text>

<text x="520" y="130" fill="#00897b"
font-size="16">tanh</text>

<text x="610" y="165" fill="currentColor"
font-size="16">x</text>

</svg>
<figcaption>
Qualitative comparison of hyperbolic sine,
cosine and tangent. Curves are schematic.
</figcaption>
</figure>

<p>
Unlike ordinary sine and cosine, hyperbolic sine and
cosine are not periodic and are not bounded between
minus one and one.
</p>

<p>Hyperbolic tangent is bounded:</p>

\[
-1&lt;\tanh x&lt;1
\]


<h2>4. Fundamental hyperbolic identity</h2>

<p>
The trigonometric identity uses a sum of squares.
The corresponding hyperbolic identity uses a difference.
</p>

<div class="derivation">
<h3>Derivation</h3>

\[
\cosh^2x-\sinh^2x
\]

<p>Substitute the exponential definitions:</p>

\[
=
\frac{(e^x+e^{-x})^2}{4}
-
\frac{(e^x-e^{-x})^2}{4}
\]

<p>Expand both squares:</p>

\[
=
\frac{
e^{2x}+2+e^{-2x}
-
(e^{2x}-2+e^{-2x})
}{4}
\]

<p>Cancel identical terms:</p>

\[
=\frac{4}{4}
\]

\[
\boxed{\cosh^2x-\sinh^2x=1}
\]

</div>

<p>Dividing by \(\cosh^2x\) gives</p>

\[
1-\tanh^2x=\frac{1}{\cosh^2x}
\]

<p>Define the hyperbolic secant:</p>

\[
\operatorname{sech}x=\frac{1}{\cosh x}
\]

<p>Therefore,</p>

\[
\boxed{1-\tanh^2x=\operatorname{sech}^2x}
\]


<h2>5. Symmetry and additional identities</h2>

<table>
<thead>
<tr><th>Property</th><th>Expression</th></tr>
</thead>
<tbody>
<tr><td>Odd symmetry</td><td>\(\sinh(-x)=-\sinh x\)</td></tr>
<tr><td>Even symmetry</td><td>\(\cosh(-x)=\cosh x\)</td></tr>
<tr><td>Odd symmetry</td><td>\(\tanh(-x)=-\tanh x\)</td></tr>
<tr><td>Double-angle sine</td><td>\(\sinh 2x=2\sinh x\cosh x\)</td></tr>
<tr><td>Double-angle cosine</td><td>\(\cosh 2x=\cosh^2x+\sinh^2x\)</td></tr>
<tr><td>Squared cosine</td><td>\(\cosh^2x=(\cosh 2x+1)/2\)</td></tr>
<tr><td>Squared sine</td><td>\(\sinh^2x=(\cosh 2x-1)/2\)</td></tr>
</tbody>
</table>


<h2>6. Differentiation of hyperbolic functions</h2>

<h3>Derivative of hyperbolic sine</h3>

\[
\sinh x=\frac{e^x-e^{-x}}2
\]

<p>Differentiate both terms:</p>

\[
\frac{d}{dx}\sinh x
=
\frac{e^x+e^{-x}}2
\]

\[
\boxed{\frac{d}{dx}\sinh x=\cosh x}
\]

<h3>Derivative of hyperbolic cosine</h3>

\[
\cosh x=\frac{e^x+e^{-x}}2
\]

\[
\frac{d}{dx}\cosh x
=
\frac{e^x-e^{-x}}2
\]

\[
\boxed{\frac{d}{dx}\cosh x=\sinh x}
\]

<p>
Notice the absence of a negative sign. This is different
from the derivative of ordinary cosine.
</p>

<h3>Derivative of hyperbolic tangent</h3>

\[
\tanh x=\frac{\sinh x}{\cosh x}
\]

<p>Apply the quotient rule:</p>

\[
\frac{d}{dx}\tanh x
=
\frac{
\cosh^2x-\sinh^2x
}{
\cosh^2x
}
\]

<p>Using the fundamental identity,</p>

\[
\boxed{
\frac{d}{dx}\tanh x
=
\operatorname{sech}^2x
}
\]


<h2>7. Integration of hyperbolic functions</h2>

<p>Integration reverses differentiation.</p>

\[
\int\sinh x\,dx=\cosh x+C
\]

\[
\int\cosh x\,dx=\sinh x+C
\]

\[
\int\tanh x\,dx=\ln(\cosh x)+C
\]

<p>For a constant \(k\ne0\), the chain rule gives</p>

\[
\boxed{
\int\cosh(kz)\,dz
=
\frac{\sinh(kz)}{k}+C
}
\]

\[
\boxed{
\int\sinh(kz)\,dz
=
\frac{\cosh(kz)}{k}+C
}
\]


<h2>8. Why hyperbolic functions appear in wave theory</h2>

<p>
For incompressible, irrotational flow, a velocity
potential satisfies Laplace's equation.
</p>

\[
\frac{\partial^2\Phi}{\partial x^2}
+
\frac{\partial^2\Phi}{\partial z^2}
=0
\]

<p>Assume a separated sinusoidal solution:</p>

\[
\Phi(x,z,t)=F(z)\sin(kx-\omega t)
\]

<p>Differentiate twice with respect to \(x\):</p>

\[
\frac{\partial^2\Phi}{\partial x^2}
=
-k^2F(z)\sin(kx-\omega t)
\]

<p>Differentiate twice with respect to \(z\):</p>

\[
\frac{\partial^2\Phi}{\partial z^2}
=
F''(z)\sin(kx-\omega t)
\]

<p>Substitute into Laplace's equation:</p>

\[
[F''(z)-k^2F(z)]
\sin(kx-\omega t)=0
\]

<p>
For a nontrivial wave solution, the depth-dependent
function must satisfy
</p>

\[
F''-k^2F=0
\]

<p>Its general solution is</p>

\[
F(z)=Ae^{kz}+Be^{-kz}
\]

<p>An equivalent representation is</p>

\[
F(z)=C\cosh(kz)+D\sinh(kz)
\]

<p>
Hyperbolic functions therefore emerge directly from
the governing differential equation. They are not
arbitrary empirical corrections.
</p>


<h2>9. Seabed boundary condition</h2>

<p>
Let the mean water surface be \(z=0\), and the seabed
be \(z=-d\).
</p>

<p>
For a horizontal impermeable seabed, vertical velocity
must vanish at the bed.
</p>

\[
w=\frac{\partial\Phi}{\partial z}=0
\qquad\text{at }z=-d
\]

<p>
Choose the depth-dependent solution in shifted coordinates:
</p>

\[
F(z)=C\cosh[k(z+d)]
+D\sinh[k(z+d)]
\]

<p>Differentiate:</p>

\[
F'(z)=kC\sinh[k(z+d)]
+kD\cosh[k(z+d)]
\]

<p>At the seabed, \(z+d=0\).</p>

\[
F'(-d)=kC\sinh0+kD\cosh0
\]

<p>Since \(\sinh0=0\) and \(\cosh0=1\),</p>

\[
F'(-d)=kD
\]

<p>For nonzero wave number, the seabed condition requires</p>

\[
D=0
\]

<p>Therefore,</p>

\[
\boxed{F(z)=C\cosh[k(z+d)]}
\]

<p>
This is the origin of the cosh depth distribution
in finite-depth linear wave theory.
</p>


<h2>10. Horizontal and vertical wave velocity</h2>

<p>
For a linear progressive gravity wave without current,
the velocity components can be expressed as
</p>

\[
u=
a\omega
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\cos(kx-\omega t)
\]

\[
w=
a\omega
\frac{\sinh[k(z+d)]}{\sinh(kd)}
\sin(kx-\omega t)
\]

<p>
At the seabed, the vertical velocity is exactly zero
under the impermeable-bed assumption.
</p>

\[
w(-d)=
a\omega
\frac{\sinh0}{\sinh(kd)}
\sin(kx-\omega t)=0
\]

<p>
The horizontal velocity generally remains nonzero
because \(\cosh0=1\). The inviscid model does not
enforce a no-slip boundary condition.
</p>

<figure>
<svg viewBox="0 0 650 360" role="img"
aria-label="Schematic wave velocity depth distribution">

<rect x="90" y="50" width="460" height="260"
fill="#1976d2" fill-opacity="0.08"/>

<line x1="90" y1="50" x2="550" y2="50"
stroke="#1976d2" stroke-width="3"/>

<line x1="90" y1="310" x2="550" y2="310"
stroke="#9a7954" stroke-width="5"/>

<g stroke="#4051b5" stroke-width="3">
<line x1="150" y1="75" x2="475" y2="75"/>
<line x1="150" y1="120" x2="395" y2="120"/>
<line x1="150" y1="165" x2="335" y2="165"/>
<line x1="150" y1="210" x2="295" y2="210"/>
<line x1="150" y1="255" x2="275" y2="255"/>
<line x1="150" y1="295" x2="268" y2="295"/>
</g>

<g fill="#4051b5">
<polygon points="475,75 463,69 463,81"/>
<polygon points="395,120 383,114 383,126"/>
<polygon points="335,165 323,159 323,171"/>
<polygon points="295,210 283,204 283,216"/>
<polygon points="275,255 263,249 263,261"/>
<polygon points="268,295 256,289 256,301"/>
</g>

<text x="100" y="35" fill="currentColor"
font-size="16">Mean water surface: z = 0</text>

<text x="100" y="340" fill="currentColor"
font-size="16">Seabed: z = -d</text>

<text x="370" y="195" fill="currentColor"
font-size="16">Horizontal velocity</text>

<text x="370" y="218" fill="currentColor"
font-size="16">amplitude decreases</text>

<text x="370" y="241" fill="currentColor"
font-size="16">with depth</text>

</svg>
<figcaption>
Qualitative finite-depth horizontal velocity amplitude
profile. Horizontal velocity remains finite at the bed.
</figcaption>
</figure>


<h2>11. The dispersion relation</h2>

<p>
The linear gravity-wave dispersion relation is
</p>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

<p>
The dimensionless product \(kd\) determines the influence
of water depth on wave propagation.
</p>

<h3>Deep-water limit</h3>

<p>When \(kd\) is large,</p>

\[
\tanh(kd)\rightarrow1
\]

<p>Therefore,</p>

\[
\omega^2\approx gk
\]

<p>The phase speed becomes</p>

\[
c=\frac{\omega}{k}
\approx\sqrt{\frac{g}{k}}
\]

<h3>Shallow-water limit</h3>

<p>When \(kd\) is sufficiently small,</p>

\[
\tanh(kd)\approx kd
\]

<p>Substituting,</p>

\[
\omega^2\approx gk(kd)
\]

\[
\omega^2\approx gdk^2
\]

<p>Taking the positive square root,</p>

\[
\omega\approx k\sqrt{gd}
\]

\[
\boxed{c\approx\sqrt{gd}}
\]

<p>
Long shallow-water gravity waves therefore travel at a
speed controlled primarily by water depth.
</p>

<table>
<thead>
<tr><th>Regime</th><th>Conventional approximate criterion</th></tr>
</thead>
<tbody>
<tr><td>Shallow water</td><td>\(d/\lambda&lt;1/20\)</td></tr>
<tr><td>Intermediate water</td><td>\(1/20\le d/\lambda\le1/2\)</td></tr>
<tr><td>Deep water</td><td>\(d/\lambda&gt;1/2\)</td></tr>
</tbody>
</table>

<p>
These are conventional approximate boundaries,
not discontinuous physical transitions.
</p>


<h2>12. Worked example: Depth-dependent velocity</h2>

<div class="worked-example">

<p>Consider the following wave parameters:</p>

\[
a=1\ \mathrm{m},
\qquad
k=0.05\ \mathrm{m^{-1}}
\]

\[
d=40\ \mathrm{m},
\qquad
g=9.81\ \mathrm{m/s^2}
\]

<p>First calculate angular frequency using dispersion.</p>

\[
kd=0.05(40)=2
\]

\[
\omega=
\sqrt{9.81(0.05)\tanh2}
\]

\[
\omega\approx0.6876\ \mathrm{rad/s}
\]

<p>Calculate the horizontal velocity amplitude at the surface.</p>

\[
U(0)=
a\omega\frac{\cosh2}{\sinh2}
\]

\[
U(0)\approx0.7133\ \mathrm{m/s}
\]

<p>At 20 m below the surface, \(z=-20\).</p>

\[
k(z+d)=0.05(-20+40)=1
\]

\[
U(-20)=
0.6876\frac{\cosh1}{\sinh2}
\]

\[
\boxed{U(-20)\approx0.2925\ \mathrm{m/s}}
\]

<p>At the seabed,</p>

\[
U(-40)=
\frac{0.6876}{\sinh2}
\]

\[
\boxed{U(-40)\approx0.1896\ \mathrm{m/s}}
\]

<p>
The horizontal velocity amplitude decreases with depth,
but does not vanish at the seabed in this inviscid model.
</p>

</div>


<h2>13. Python visualisation</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

g = 9.81
a = 1.0
k = 0.05
d = 40.0

omega = np.sqrt(g * k * np.tanh(k*d))

z = np.linspace(-d, 0, 200)

U = (
    a * omega
    * np.cosh(k*(z+d))
    / np.sinh(k*d)
)

W = (
    a * omega
    * np.sinh(k*(z+d))
    / np.sinh(k*d)
)

plt.plot(U, z, label="Horizontal amplitude")
plt.plot(W, z, label="Vertical amplitude")

plt.xlabel("Velocity amplitude (m/s)")
plt.ylabel("Elevation z (m)")
plt.title("Linear wave velocity distribution")
plt.grid(True)
plt.legend()
plt.show()</code></pre>


<h2>14. Practice questions</h2>

<h3>Question 1</h3>

<p>Calculate \(\sinh0\), \(\cosh0\) and \(\tanh0\).</p>

<details>
<summary>Show solution</summary>

\[
\sinh0=\frac{1-1}{2}=0
\]

\[
\cosh0=\frac{1+1}{2}=1
\]

\[
\tanh0=\frac01=0
\]

</details>

<h3>Question 2</h3>

<p>Differentiate \(\cosh(3x)\).</p>

<details>
<summary>Show solution</summary>

<p>Apply the chain rule:</p>

\[
\boxed{
\frac{d}{dx}\cosh(3x)=3\sinh(3x)
}
\]

</details>

<h3>Question 3</h3>

<p>Evaluate the integral</p>

\[
\int_0^2\cosh x\,dx
\]

<details>
<summary>Show solution</summary>

\[
=[\sinh x]_0^2
\]

\[
=\sinh2-\sinh0
\]

\[
\boxed{3.62686}
\]

</details>

<h3>Question 4</h3>

<p>
For a wave with \(k=0.04\ \mathrm{m^{-1}}\)
and \(d=50\ \mathrm{m}\), calculate \(kd\)
and \(\tanh(kd)\).
</p>

<details>
<summary>Show solution</summary>

\[
kd=0.04(50)=2
\]

\[
\boxed{\tanh2=0.96403}
\]

<p>
The deep-water approximation is reasonably close,
but the finite-depth correction is not exactly zero.
</p>

</details>

<h3>Question 5</h3>

<p>
Derive the shallow-water phase velocity from
the linear dispersion relation.
</p>

<details>
<summary>Show solution</summary>

\[
\omega^2=gk\tanh(kd)
\]

\[
\tanh(kd)\approx kd
\]

\[
\omega^2\approx gdk^2
\]

\[
c=\frac{\omega}{k}
\]

\[
\boxed{c\approx\sqrt{gd}}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Confusing sinh with ordinary sine.</li>
<li>Adding instead of subtracting in the hyperbolic identity.</li>
<li>Introducing an incorrect negative sign when differentiating cosh.</li>
<li>Using tanh(kd) equal to one at every water depth.</li>
<li>Assuming both velocity components vanish at the seabed.</li>
<li>Using dimensional quantities directly as exponential arguments.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\sinh x=\frac{e^x-e^{-x}}2
\]

\[
\cosh x=\frac{e^x+e^{-x}}2
\]

\[
\tanh x=\frac{\sinh x}{\cosh x}
\]

\[
\cosh^2x-\sinh^2x=1
\]

\[
\frac{d}{dx}\sinh x=\cosh x
\]

\[
\frac{d}{dx}\cosh x=\sinh x
\]

\[
\omega^2=gk\tanh(kd)
\]

</div>

`
);


/* =========================================================
   CHAPTER 3: DIFFERENTIATION
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Differentiation",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand derivatives as rates of change.</li>
<li>Derive simple derivatives from first principles.</li>
<li>Apply power, product, quotient and chain rules.</li>
<li>Differentiate sinusoidal and hyperbolic functions.</li>
<li>Calculate fluid velocity and acceleration.</li>
<li>Understand pressure gradients and wave inertia forces.</li>
</ul>
</div>


<h2>1. Physical meaning of differentiation</h2>

<p>
Differentiation measures how one quantity changes
when another quantity changes.
</p>

<p>
If a fluid particle changes its position with time,
the rate of change of position is velocity.
</p>

\[
u=\frac{dx}{dt}
\]

<p>
If the particle's velocity changes with time,
the rate of change of velocity is acceleration.
</p>

\[
a_x=\frac{du}{dt}
=\frac{d^2x}{dt^2}
\]

<p>
Similarly, a pressure gradient describes the change
in pressure per unit distance.
</p>

\[
\frac{dp}{dx}
\]

<p>
Differentiation therefore connects mathematical
functions with measurable physical processes.
</p>


<h2>2. Average and instantaneous rates of change</h2>

<p>
Consider a function \(y=f(x)\). Between two points,
the average rate of change is
</p>

\[
\frac{\Delta y}{\Delta x}
=
\frac{f(x+h)-f(x)}{h}
\]

<p>
This is the gradient of a secant line joining
two points on the curve.
</p>

<figure>
<svg viewBox="0 0 650 350" role="img"
aria-label="Secant and tangent lines on a quadratic curve">

<line x1="60" y1="300" x2="600" y2="300"
stroke="currentColor" opacity="0.5"/>

<line x1="60" y1="300" x2="60" y2="20"
stroke="currentColor" opacity="0.5"/>

<path d="M60 300 Q330 300 600 30"
stroke="#4051b5" stroke-width="3" fill="none"/>

<line x1="180" y1="300" x2="520" y2="130"
stroke="#00897b" stroke-width="2"/>

<line x1="330" y1="232.5" x2="465" y2="148.125"
stroke="#e69a00" stroke-width="3"/>

<circle cx="330" cy="232.5" r="5" fill="#4051b5"/>

<circle cx="465" cy="148.125" r="5" fill="#4051b5"/>

<text x="295" y="255" fill="currentColor"
font-size="16">P</text>

<text x="475" y="140" fill="currentColor"
font-size="16">Q</text>

<text x="160" y="280" fill="#00897b"
font-size="17">Tangent</text>

<text x="375" y="200" fill="#e69a00"
font-size="17">Secant</text>

<text x="590" y="325" fill="currentColor"
font-size="17">x</text>

<text x="40" y="25" fill="currentColor"
font-size="17">y</text>

</svg>
<figcaption>
The secant slope approaches the tangent slope
as the separation between the two points approaches zero.
</figcaption>
</figure>

<p>
As \(h\) approaches zero, the average rate becomes
the instantaneous rate of change, provided the limit exists.
</p>

<div class="definition">
<h3>Derivative from first principles</h3>

\[
\boxed{
f'(x)=
\lim_{h\to0}
\frac{f(x+h)-f(x)}{h}
}
\]

</div>


<h2>3. Derivative from first principles</h2>

<div class="derivation">
<h3>Example: Differentiate a quadratic function</h3>

\[
f(x)=x^2
\]

<p>Start with the derivative definition:</p>

\[
f'(x)=
\lim_{h\to0}
\frac{(x+h)^2-x^2}{h}
\]

<p>Expand the square:</p>

\[
(x+h)^2=x^2+2xh+h^2
\]

<p>Substitute:</p>

\[
f'(x)=
\lim_{h\to0}
\frac{x^2+2xh+h^2-x^2}{h}
\]

<p>Cancel the identical terms:</p>

\[
f'(x)=
\lim_{h\to0}
\frac{2xh+h^2}{h}
\]

<p>Factor out and cancel \(h\), before taking the limit:</p>

\[
f'(x)=
\lim_{h\to0}(2x+h)
\]

<p>Finally, let \(h\) approach zero:</p>

\[
\boxed{f'(x)=2x}
\]

</div>


<h2>4. Fundamental differentiation rules</h2>

<table>
<thead>
<tr><th>Function</th><th>Derivative</th></tr>
</thead>
<tbody>
<tr><td>\(C\)</td><td>\(0\)</td></tr>
<tr><td>\(x^n\)</td><td>\(nx^{n-1}\)</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x\)</td></tr>
<tr><td>\(\ln x\)</td><td>\(1/x\)</td></tr>
<tr><td>\(\sin x\)</td><td>\(\cos x\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(-\sin x\)</td></tr>
<tr><td>\(\tan x\)</td><td>\(\sec^2x\)</td></tr>
<tr><td>\(\sinh x\)</td><td>\(\cosh x\)</td></tr>
<tr><td>\(\cosh x\)</td><td>\(\sinh x\)</td></tr>
<tr><td>\(\tanh x\)</td><td>\(\operatorname{sech}^2x\)</td></tr>
</tbody>
</table>

<p>
These rules apply where the relevant functions
are defined and differentiable.
</p>

<h3>Power rule</h3>

\[
\frac{d}{dx}x^n=nx^{n-1}
\]

<div class="worked-example">

\[
y=4x^3-2x^2+5x-7
\]

<p>Differentiate each term separately:</p>

\[
\frac{dy}{dx}
=
4(3x^2)-2(2x)+5-0
\]

\[
\boxed{\frac{dy}{dx}=12x^2-4x+5}
\]

</div>


<h2>5. Product rule</h2>

<p>
When a function consists of two multiplied functions,
differentiate one while retaining the other, then reverse
their roles and add the results.
</p>

\[
\boxed{
\frac{d}{dx}(uv)
=
u\frac{dv}{dx}
+
v\frac{du}{dx}
}
\]

<div class="worked-example">
<h3>Differentiate a spatially modulated wave</h3>

\[
f(x)=x^2\sin x
\]

<p>Identify the two functions:</p>

\[
u=x^2,
\qquad
v=\sin x
\]

<p>Calculate their derivatives:</p>

\[
u'=2x,
\qquad
v'=\cos x
\]

<p>Apply the product rule:</p>

\[
f'=x^2\cos x+2x\sin x
\]

\[
\boxed{
f'(x)=2x\sin x+x^2\cos x
}
\]

</div>


<h2>6. Quotient rule</h2>

<p>For the ratio of two differentiable functions,</p>

\[
\boxed{
\frac{d}{dx}\left(\frac{u}{v}\right)
=
\frac{vu'-uv'}{v^2}
}
\]

<p>The denominator must be nonzero.</p>

<div class="worked-example">

\[
f(x)=\frac{x}{1+x^2}
\]

\[
u=x,
\qquad
u'=1
\]

\[
v=1+x^2,
\qquad
v'=2x
\]

<p>Substitute:</p>

\[
f'=
\frac{(1+x^2)(1)-x(2x)}
{(1+x^2)^2}
\]

<p>Simplify the numerator:</p>

\[
\boxed{
f'=\frac{1-x^2}{(1+x^2)^2}
}
\]

</div>


<h2>7. Chain rule</h2>

<p>
The chain rule is required when a function depends
on another function.
</p>

<p>Suppose</p>

\[
y=f(u),
\qquad
u=g(x)
\]

<p>Then</p>

\[
\boxed{
\frac{dy}{dx}
=
\frac{dy}{du}
\frac{du}{dx}
}
\]

<div class="worked-example">
<h3>Example: Differentiate a sinusoidal function</h3>

\[
y=\cos(5x)
\]

<p>Introduce the inner variable:</p>

\[
u=5x
\]

<p>Differentiate the outer function:</p>

\[
\frac{dy}{du}=-\sin u
\]

<p>Differentiate the inner function:</p>

\[
\frac{du}{dx}=5
\]

<p>Multiply the two derivatives:</p>

\[
\frac{dy}{dx}=-5\sin u
\]

<p>Substitute \(u=5x\):</p>

\[
\boxed{\frac{dy}{dx}=-5\sin(5x)}
\]

</div>

<div class="worked-example">
<h3>Example: Differentiate a wave depth function</h3>

\[
F(z)=\cosh[k(z+d)]
\]

<p>Assume \(k\) and \(d\) are constants.</p>

\[
q=k(z+d)
\]

\[
\frac{dq}{dz}=k
\]

\[
\frac{d}{dq}\cosh q=\sinh q
\]

<p>Therefore,</p>

\[
\boxed{
\frac{dF}{dz}=k\sinh[k(z+d)]
}
\]

</div>


<h2>8. Higher-order derivatives</h2>

<p>
The second derivative measures the rate of change
of the first derivative.
</p>

\[
f''(x)=\frac{d^2f}{dx^2}
\]

<p>Consider</p>

\[
f(x)=\sin(kx)
\]

<p>First derivative:</p>

\[
f'(x)=k\cos(kx)
\]

<p>Second derivative:</p>

\[
f''(x)=-k^2\sin(kx)
\]

<p>Since \(f(x)=\sin(kx)\),</p>

\[
\boxed{f''=-k^2f}
\]

<p>
This property explains why sinusoidal functions
appear in oscillation and wave differential equations.
</p>


<h2>9. Particle velocity and acceleration</h2>

<div class="worked-example">
<h3>Example: A moving fluid particle</h3>

<p>Suppose a particle follows the trajectory</p>

\[
x(t)=2t^3-3t^2+4t
\]

<p>where position is measured in metres and time in seconds.</p>

<h3>Step 1: Velocity</h3>

\[
u(t)=\frac{dx}{dt}
\]

\[
u(t)=6t^2-6t+4
\]

<h3>Step 2: Acceleration</h3>

\[
a_x(t)=\frac{du}{dt}
\]

\[
a_x(t)=12t-6
\]

<h3>Step 3: Evaluate at two seconds</h3>

\[
u(2)=6(4)-6(2)+4
\]

\[
\boxed{u(2)=16\ \mathrm{m/s}}
\]

\[
a_x(2)=12(2)-6
\]

\[
\boxed{a_x(2)=18\ \mathrm{m/s^2}}
\]

</div>


<h2>10. Simple harmonic motion</h2>

<p>Consider a particle oscillating according to</p>

\[
x(t)=A\cos(\omega t)
\]

<p>Differentiate once:</p>

\[
u(t)=-A\omega\sin(\omega t)
\]

<p>Differentiate again:</p>

\[
a_x(t)=-A\omega^2\cos(\omega t)
\]

<p>Substitute the original displacement function:</p>

\[
\boxed{a_x=-\omega^2x}
\]

<p>
The acceleration is directed towards the equilibrium
position and is proportional to displacement.
</p>

<p>
This relationship is fundamental to vibration theory
and linear oscillatory systems.
</p>


<h2>11. Differentiating a progressive wave</h2>

<p>Consider the surface elevation</p>

\[
\eta(x,t)=a\cos(kx-\omega t)
\]

<p>
Because the function depends on both space and time,
we use partial derivatives when holding one variable fixed.
</p>

<h3>Spatial derivative</h3>

<p>Hold time constant:</p>

\[
\frac{\partial\eta}{\partial x}
=
-a\sin(kx-\omega t)
\frac{\partial(kx-\omega t)}{\partial x}
\]

\[
\boxed{
\frac{\partial\eta}{\partial x}
=
-ak\sin(kx-\omega t)
}
\]

<h3>Temporal derivative</h3>

<p>Hold position constant:</p>

\[
\frac{\partial\eta}{\partial t}
=
-a\sin(kx-\omega t)
\frac{\partial(kx-\omega t)}{\partial t}
\]

<p>The inner derivative is negative:</p>

\[
\frac{\partial(kx-\omega t)}{\partial t}
=-\omega
\]

<p>Therefore,</p>

\[
\boxed{
\frac{\partial\eta}{\partial t}
=
a\omega\sin(kx-\omega t)
}
\]

<h3>Second temporal derivative</h3>

\[
\frac{\partial^2\eta}{\partial t^2}
=
-a\omega^2\cos(kx-\omega t)
\]

<div class="warning">
<h3>Physical interpretation</h3>

<p>
The derivative of surface elevation at a fixed position
is not generally identical to the vertical velocity of
a fluid particle. The full free-surface kinematic
boundary condition includes horizontal advection.
</p>

<p>
Under linear wave theory, the vertical fluid velocity
evaluated at the mean surface equals the local time
derivative of surface elevation to leading order.
</p>

</div>


<h2>12. Application to hydrodynamic inertia loading</h2>

<p>
For a fixed slender circular cylinder in normal
oscillatory flow, the Morison inertia force per unit
length is
</p>

\[
f_I=
\rho C_M\frac{\pi D^2}{4}
\frac{\partial u}{\partial t}
\]

<p>Where:</p>

<ul>
<li>\(\rho\): fluid density, kg/m³.</li>
<li>\(C_M\): dimensionless inertia coefficient.</li>
<li>\(D\): cylinder diameter, m.</li>
<li>\(\partial u/\partial t\): local fluid acceleration, m/s².</li>
<li>\(f_I\): inertia force per unit length, N/m.</li>
</ul>

<p>Suppose the local fluid velocity is</p>

\[
u(t)=U_m\cos(\omega t)
\]

<p>Differentiate:</p>

\[
\frac{du}{dt}
=
-U_m\omega\sin(\omega t)
\]

<p>Therefore,</p>

\[
f_I=
-\rho C_M\frac{\pi D^2}{4}
U_m\omega\sin(\omega t)
\]

<p>The peak inertia force magnitude is</p>

\[
\boxed{
f_{I,\max}=
\rho C_M\frac{\pi D^2}{4}
U_m\omega
}
\]

<div class="worked-example">
<h3>Example: Cylinder inertia loading</h3>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
C_M=2,\quad D=4\ \mathrm{m}
\]

\[
U_m=1.5\ \mathrm{m/s},
\quad T=10\ \mathrm{s}
\]

<p>Calculate angular frequency:</p>

\[
\omega=\frac{2\pi}{10}
=0.62832\ \mathrm{rad/s}
\]

<p>Peak acceleration magnitude:</p>

\[
a_{\max}=U_m\omega
\]

\[
a_{\max}=1.5(0.62832)
=0.94248\ \mathrm{m/s^2}
\]

<p>Displaced cross-sectional area:</p>

\[
A=\frac{\pi(4)^2}{4}
=12.5664\ \mathrm{m^2}
\]

<p>Calculate peak inertia force per unit length:</p>

\[
f_{I,\max}
=
1025(2)(12.5664)(0.94248)
\]

\[
\boxed{
f_{I,\max}\approx24.28\ \mathrm{kN/m}
}
\]

</div>


<h2>13. Application to hydrostatic pressure</h2>

<p>
For stationary constant-density water, vertical force
balance gives
</p>

\[
\frac{dp}{dz}=-\rho g
\]

<p>
The negative sign appears because \(z\) increases
upwards, whereas pressure increases downwards.
</p>

<p>For freshwater with density 1000 kg/m³,</p>

\[
\frac{dp}{dz}
=
-1000(9.81)
\]

\[
\boxed{
\frac{dp}{dz}=-9810\ \mathrm{Pa/m}
}
\]

<p>
Moving upwards by one metre reduces hydrostatic
pressure by approximately 9.81 kPa.
</p>


<h2>14. Numerical differentiation</h2>

<p>
In computational fluid dynamics, a continuous function
may only be known at discrete positions.
</p>

<p>
Derivatives can then be approximated using finite
differences.
</p>

<h3>Forward difference</h3>

\[
f'(x)\approx
\frac{f(x+h)-f(x)}{h}
\]

<h3>Backward difference</h3>

\[
f'(x)\approx
\frac{f(x)-f(x-h)}{h}
\]

<h3>Central difference</h3>

\[
\boxed{
f'(x)\approx
\frac{f(x+h)-f(x-h)}{2h}
}
\]

<p>
For sufficiently smooth functions, forward and backward
differences are generally first-order accurate,
whereas the central difference is second-order accurate.
</p>

<div class="worked-example">

<p>Estimate the derivative of \(f(x)=x^2\) at \(x=3\),
using \(h=0.1\).</p>

\[
f'(3)\approx
\frac{3.1^2-2.9^2}{0.2}
\]

\[
=
\frac{9.61-8.41}{0.2}
\]

\[
\boxed{f'(3)=6}
\]

<p>The analytical derivative is</p>

\[
f'(x)=2x
\]

\[
f'(3)=6
\]

<p>
The central difference happens to be exact for this
quadratic example.
</p>

</div>


<h2>15. Python implementation</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

U = 1.5
T = 10.0
omega = 2*np.pi/T

t = np.linspace(0, 2*T, 1000)

velocity = U*np.cos(omega*t)

acceleration_exact = (
    -U*omega*np.sin(omega*t)
)

acceleration_numerical = np.gradient(
    velocity, t, edge_order=2
)

error = np.max(np.abs(
    acceleration_exact
    - acceleration_numerical
))

print("Maximum absolute error:", error)

plt.plot(
    t,
    acceleration_exact,
    label="Analytical"
)

plt.plot(
    t,
    acceleration_numerical,
    "--",
    label="Numerical"
)

plt.xlabel("Time (s)")
plt.ylabel("Acceleration (m/s^2)")
plt.grid(True)
plt.legend()
plt.show()</code></pre>


<h2>16. Practice questions</h2>

<h3>Question 1</h3>

<p>Differentiate \(5x^4-3x^2+7\).</p>

<details>
<summary>Show solution</summary>

\[
\boxed{20x^3-6x}
\]

</details>

<h3>Question 2</h3>

<p>Differentiate \(x\cos x\).</p>

<details>
<summary>Show solution</summary>

\[
\frac{d}{dx}(x\cos x)
=
x(-\sin x)+\cos x
\]

\[
\boxed{\cos x-x\sin x}
\]

</details>

<h3>Question 3</h3>

<p>Differentiate \(\sin(4t)\) twice with respect to time.</p>

<details>
<summary>Show solution</summary>

\[
\frac{d}{dt}\sin(4t)=4\cos(4t)
\]

\[
\boxed{
\frac{d^2}{dt^2}\sin(4t)
=-16\sin(4t)
}
\]

</details>

<h3>Question 4</h3>

<p>
A fluid velocity is \(u=2\cos(0.5t)\).
Determine the acceleration and its maximum magnitude.
</p>

<details>
<summary>Show solution</summary>

\[
\frac{du}{dt}
=-2(0.5)\sin(0.5t)
\]

\[
\boxed{a_x=-\sin(0.5t)\ \mathrm{m/s^2}}
\]

\[
\boxed{a_{\max}=1\ \mathrm{m/s^2}}
\]

</details>

<h3>Question 5</h3>

<p>
Differentiate the following depth function with
respect to \(z\):
</p>

\[
F(z)=
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\]

<details>
<summary>Show solution</summary>

<p>The denominator is independent of \(z\).</p>

\[
\boxed{
F'(z)=
\frac{k\sinh[k(z+d)]}{\sinh(kd)}
}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Forgetting the inner derivative in the chain rule.</li>
<li>Forgetting the negative derivative of cosine.</li>
<li>Confusing total and partial derivatives.</li>
<li>Confusing velocity with acceleration.</li>
<li>Dropping physical units during differentiation.</li>
<li>Using the local derivative as the full fluid acceleration in nonlinear flow.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\frac{d}{dx}x^n=nx^{n-1}
\]

\[
(uv)'=u'v+uv'
\]

\[
\left(\frac uv\right)'
=
\frac{u'v-uv'}{v^2}
\]

\[
\frac{dy}{dx}
=
\frac{dy}{du}\frac{du}{dx}
\]

\[
u=\frac{dx}{dt},
\qquad
a_x=\frac{du}{dt}
\]

\[
\frac{d}{dx}\cosh x=\sinh x
\]

</div>

`
);


/* =========================================================
   CHAPTER 4: INTEGRATION
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Integration",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand integration as accumulation.</li>
<li>Distinguish definite and indefinite integrals.</li>
<li>Apply substitution and integration by parts.</li>
<li>Calculate hydrostatic forces.</li>
<li>Calculate moments of distributed loads.</li>
<li>Integrate wave velocity profiles.</li>
<li>Apply numerical integration methods.</li>
</ul>
</div>


<h2>1. Physical meaning of integration</h2>

<p>
Differentiation determines how rapidly a quantity
changes. Integration determines how quantities
accumulate over a region or time interval.
</p>

<p>Important fluid mechanics applications include:</p>

<ul>
<li>Total fluid discharge across a cross-section.</li>
<li>Total pressure force on a submerged surface.</li>
<li>Total hydrodynamic force along a cylinder.</li>
<li>Overturning moments on offshore structures.</li>
<li>Wave energy averaged over a period.</li>
<li>Mass and momentum fluxes.</li>
</ul>

<p>
If a force per unit length varies along a structural
member, the total force is
</p>

\[
F=\int_0^L f(s)\,ds
\]

<p>
Here \(f(s)\) has units N/m and \(ds\) has units m.
The integrated force therefore has units N.
</p>


<h2>2. Integration as an area</h2>

<p>
Consider a nonnegative function \(f(x)\) between
positions \(a\) and \(b\).
</p>

<p>
Divide the interval into small segments of width
\(\Delta x\). The area of each approximate rectangle is
</p>

\[
\Delta A_i=f(x_i)\Delta x
\]

<p>The total approximate area is</p>

\[
A\approx\sum_{i=1}^{N}f(x_i)\Delta x
\]

<p>As the segment width approaches zero,</p>

\[
\boxed{
A=\int_a^b f(x)\,dx
}
\]

<figure>
<svg viewBox="0 0 650 340" role="img"
aria-label="Integration using rectangular area elements">

<line x1="60" y1="280" x2="600" y2="280"
stroke="currentColor" opacity="0.6"/>

<line x1="60" y1="280" x2="60" y2="20"
stroke="currentColor" opacity="0.6"/>

<path d="M100 245 Q325 210 550 45
L550 280 L100 280 Z"
fill="#4051b5" fill-opacity="0.08"/>

<g fill="#4051b5" fill-opacity="0.15"
stroke="#4051b5" stroke-width="1.5">

<rect x="100" y="245" width="75" height="35"/>
<rect x="175" y="230" width="75" height="50"/>
<rect x="250" y="207" width="75" height="73"/>
<rect x="325" y="177.5" width="75" height="102.5"/>
<rect x="400" y="141" width="75" height="139"/>
<rect x="475" y="96" width="75" height="184"/>

</g>

<path d="M100 245 Q325 210 550 45"
fill="none" stroke="#00897b" stroke-width="3"/>

<text x="95" y="305" fill="currentColor"
font-size="17">a</text>

<text x="545" y="305" fill="currentColor"
font-size="17">b</text>

<text x="335" y="320" fill="currentColor"
font-size="16">Small interval dx</text>

</svg>
<figcaption>
Schematic rectangular approximation to the area
under a continuous function.
</figcaption>
</figure>

<p>
When a function becomes negative, the definite
integral measures signed area rather than the total
unsigned geometric area.
</p>


<h2>3. Indefinite integration</h2>

<p>
An indefinite integral represents a family of
antiderivatives.
</p>

\[
\int f(x)\,dx=F(x)+C
\]

<p>where</p>

\[
F'(x)=f(x)
\]

<p>
The constant \(C\) is necessary because the derivative
of every constant is zero.
</p>

<div class="worked-example">

\[
\int 6x^2\,dx
\]

<p>Increase the power by one and divide by the new power:</p>

\[
=6\frac{x^3}{3}+C
\]

\[
\boxed{2x^3+C}
\]

<p>Verify by differentiating:</p>

\[
\frac{d}{dx}(2x^3+C)=6x^2
\]

</div>


<h2>4. Fundamental integration rules</h2>

<table>
<thead>
<tr><th>Integrand</th><th>Antiderivative</th></tr>
</thead>
<tbody>
<tr><td>\(x^n,\ n\ne-1\)</td><td>\(x^{n+1}/(n+1)+C\)</td></tr>
<tr><td>\(1/x\)</td><td>\(\ln|x|+C\)</td></tr>
<tr><td>\(e^x\)</td><td>\(e^x+C\)</td></tr>
<tr><td>\(\sin x\)</td><td>\(-\cos x+C\)</td></tr>
<tr><td>\(\cos x\)</td><td>\(\sin x+C\)</td></tr>
<tr><td>\(\sinh x\)</td><td>\(\cosh x+C\)</td></tr>
<tr><td>\(\cosh x\)</td><td>\(\sinh x+C\)</td></tr>
<tr><td>\(\operatorname{sech}^2x\)</td><td>\(\tanh x+C\)</td></tr>
</tbody>
</table>


<h2>5. Definite integration</h2>

<p>
A definite integral calculates accumulation between
specified lower and upper limits.
</p>

\[
\boxed{
\int_a^b f(x)\,dx=F(b)-F(a)
}
\]

<div class="worked-example">

\[
\int_0^3 2x\,dx
\]

<p>First find the antiderivative:</p>

\[
\int 2x\,dx=x^2+C
\]

<p>Apply the limits:</p>

\[
[x^2]_0^3
\]

\[
=3^2-0^2
\]

\[
\boxed{9}
\]

</div>

<p>
The constant of integration cancels when the upper
and lower values are subtracted.
</p>


<h2>6. Integration by substitution</h2>

<p>
Substitution reverses the chain rule. It is useful
when the integrand contains a function and its
inner derivative.
</p>

<div class="worked-example">
<h3>Example: Integrate a sinusoidal function</h3>

\[
I=\int\cos(4x)\,dx
\]

<p>Introduce a new variable:</p>

\[
u=4x
\]

<p>Differentiate:</p>

\[
du=4\,dx
\]

<p>Rearrange:</p>

\[
dx=\frac{du}{4}
\]

<p>Substitute into the original integral:</p>

\[
I=\frac14\int\cos u\,du
\]

<p>Integrate:</p>

\[
I=\frac14\sin u+C
\]

<p>Restore the original variable:</p>

\[
\boxed{
I=\frac{\sin(4x)}4+C
}
\]

</div>

<div class="worked-example">
<h3>Example: Integrate a wave depth function</h3>

\[
I=\int\cosh[k(z+d)]\,dz
\]

<p>Let</p>

\[
q=k(z+d)
\]

\[
dq=k\,dz
\]

\[
dz=\frac{dq}{k}
\]

<p>Therefore,</p>

\[
I=\frac1k\int\cosh q\,dq
\]

\[
I=\frac1k\sinh q+C
\]

\[
\boxed{
I=\frac{\sinh[k(z+d)]}{k}+C
}
\]

</div>


<h2>7. Integration by parts</h2>

<p>
Integration by parts reverses the product rule.
It is particularly useful when an integrand contains
a distance multiplied by a force distribution.
</p>

<h3>Derivation</h3>

<p>Start with the product rule:</p>

\[
d(uv)=u\,dv+v\,du
\]

<p>Integrate both sides:</p>

\[
uv=\int u\,dv+\int v\,du
\]

<p>Rearrange:</p>

\[
\boxed{
\int u\,dv=uv-\int v\,du
}
\]

<div class="worked-example">
<h3>Example: Integrate x sin(x)</h3>

\[
I=\int x\sin x\,dx
\]

<p>Choose</p>

\[
u=x,
\qquad
dv=\sin x\,dx
\]

<p>Differentiate and integrate respectively:</p>

\[
du=dx,
\qquad
v=-\cos x
\]

<p>Apply integration by parts:</p>

\[
I=-x\cos x-\int(-\cos x)\,dx
\]

\[
I=-x\cos x+\int\cos x\,dx
\]

\[
\boxed{I=-x\cos x+\sin x+C}
\]

</div>


<h2>8. Application to fluid discharge</h2>

<p>
If the normal velocity varies across a flow area,
the volumetric flow rate is
</p>

\[
Q=\int_A u_n\,dA
\]

<p>
For a rectangular channel of width \(b\), with velocity
varying only over vertical coordinate \(y\),
</p>

\[
dA=b\,dy
\]

\[
\boxed{
Q=b\int_0^h u(y)\,dy
}
\]

<div class="worked-example">
<h3>Example: Nonuniform channel velocity</h3>

<p>
A channel has width 2 m and depth 1 m.
The prescribed velocity profile is
</p>

\[
u(y)=2\frac yh\ \mathrm{m/s}
\]

<p>where \(h=1\ \mathrm{m}\) and \(y\) is measured upwards
from the bed.</p>

\[
Q=b\int_0^h2\frac yh\,dy
\]

\[
Q=\frac{2b}{h}
\left[\frac{y^2}{2}\right]_0^h
\]

\[
Q=bh
\]

<p>Using the stated numerical velocity scale,</p>

\[
\boxed{Q=2\ \mathrm{m^3/s}}
\]

<p>The cross-sectional mean velocity is</p>

\[
\overline U=\frac QA
=\frac{2}{2(1)}
\]

\[
\boxed{\overline U=1\ \mathrm{m/s}}
\]

</div>


<h2>9. Hydrostatic force on a vertical surface</h2>

<p>
Pressure increases linearly with depth in a stationary
constant-density fluid.
</p>

\[
p=\rho gh
\]

<p>
Consider a vertical rectangular plate with width \(b\),
extending from the free surface to depth \(H\).
</p>

<figure>
<svg viewBox="0 0 650 360" role="img"
aria-label="Triangular hydrostatic pressure distribution">

<rect x="60" y="60" width="240" height="260"
fill="#1976d2" fill-opacity="0.10"/>

<line x1="60" y1="60" x2="300" y2="60"
stroke="#1976d2" stroke-width="3"/>

<line x1="300" y1="60" x2="300" y2="320"
stroke="currentColor" stroke-width="5"/>

<polygon points="300,60 300,320 550,320"
fill="#4051b5" fill-opacity="0.15"
stroke="#4051b5" stroke-width="2"/>

<g stroke="#4051b5" stroke-width="2">
<line x1="350" y1="112" x2="305" y2="112"/>
<line x1="400" y1="164" x2="305" y2="164"/>
<line x1="450" y1="216" x2="305" y2="216"/>
<line x1="500" y1="268" x2="305" y2="268"/>
<line x1="550" y1="320" x2="305" y2="320"/>
</g>

<g fill="#4051b5">
<polygon points="300,112 312,106 312,118"/>
<polygon points="300,164 312,158 312,170"/>
<polygon points="300,216 312,210 312,222"/>
<polygon points="300,268 312,262 312,274"/>
<polygon points="300,320 312,314 312,326"/>
</g>

<text x="70" y="42" fill="currentColor"
font-size="17">Free surface</text>

<text x="360" y="145" fill="currentColor"
font-size="17">p = rho g h</text>

<text x="380" y="345" fill="currentColor"
font-size="17">Maximum pressure</text>

<text x="130" y="185" fill="currentColor"
font-size="17">Water</text>

</svg>
<figcaption>
Gauge pressure increases linearly with depth,
producing a triangular pressure distribution.
</figcaption>
</figure>

<p>Consider a horizontal strip of height \(dh\).</p>

\[
dA=b\,dh
\]

<p>The differential pressure force magnitude is</p>

\[
dF=p\,dA
\]

<p>Substitute the pressure and area:</p>

\[
dF=\rho ghb\,dh
\]

<p>Integrate from the free surface to the bottom:</p>

\[
F=\int_0^H\rho gbh\,dh
\]

<p>Take constant quantities outside the integral:</p>

\[
F=\rho gb\int_0^Hh\,dh
\]

\[
F=\rho gb
\left[\frac{h^2}{2}\right]_0^H
\]

\[
\boxed{
F=\frac12\rho gbH^2
}
\]

<p>
This assumes gauge pressure acts on one side of the plate
and atmospheric pressure acts on the other.
</p>


<h2>10. Centre of pressure</h2>

<p>
The centre of pressure is the position at which the
resultant pressure force produces the same moment
as the distributed pressure.
</p>

<p>Take moments about the free surface:</p>

\[
M=\int_0^Hh\,dF
\]

<p>Substitute the differential force:</p>

\[
M=\rho gb\int_0^Hh^2\,dh
\]

\[
M=\frac{\rho gbH^3}{3}
\]

<p>Let \(h_{cp}\) be the centre-of-pressure depth.</p>

\[
M=Fh_{cp}
\]

\[
h_{cp}=\frac MF
\]

<p>Substitute the expressions for moment and force:</p>

\[
h_{cp}=
\frac{\rho gbH^3/3}
{\rho gbH^2/2}
\]

<p>Cancel common factors:</p>

\[
\boxed{h_{cp}=\frac{2H}{3}}
\]

<p>
The resultant acts two-thirds of the depth below
the free surface, or one-third of the depth above
the bottom.
</p>

<div class="worked-example">
<h3>Example: Hydrostatic loading on a gate</h3>

\[
\rho=1000\ \mathrm{kg/m^3}
\]

\[
b=2\ \mathrm{m},
\qquad H=3\ \mathrm{m}
\]

<p>Total force:</p>

\[
F=
\frac12(1000)(9.81)(2)(3^2)
\]

\[
\boxed{F=88.29\ \mathrm{kN}}
\]

<p>Centre of pressure:</p>

\[
h_{cp}=\frac{2(3)}3
\]

\[
\boxed{h_{cp}=2\ \mathrm{m}}
\]

<p>Moment about the bottom edge:</p>

\[
M_{\mathrm{bottom}}
=
F(H-h_{cp})
\]

\[
M_{\mathrm{bottom}}
=88.29(3-2)
\]

\[
\boxed{M_{\mathrm{bottom}}=88.29\ \mathrm{kN\,m}}
\]

</div>


<h2>11. Distributed forces and overturning moments</h2>

<p>
An offshore column experiences hydrodynamic loading
along its submerged length.
</p>

<p>
Let \(s\) denote elevation measured upwards from
the seabed.
</p>

<p>The total horizontal force is</p>

\[
\boxed{
F=\int_0^L f_x(s)\,ds
}
\]

<p>The overturning moment about the seabed is</p>

\[
\boxed{
M=\int_0^L s f_x(s)\,ds
}
\]

<figure>
<svg viewBox="0 0 650 350" role="img"
aria-label="Distributed load and seabed moment lever arm">

<rect x="250" y="40" width="45" height="260"
fill="#64748b" fill-opacity="0.3"
stroke="#64748b" stroke-width="2"/>

<line x1="70" y1="300" x2="580" y2="300"
stroke="#9a7954" stroke-width="5"/>

<g stroke="#4051b5" stroke-width="3">
<line x1="80" y1="60" x2="245" y2="60"/>
<line x1="105" y1="105" x2="245" y2="105"/>
<line x1="130" y1="150" x2="245" y2="150"/>
<line x1="155" y1="195" x2="245" y2="195"/>
<line x1="180" y1="240" x2="245" y2="240"/>
</g>

<g fill="#4051b5">
<polygon points="250,60 237,54 237,66"/>
<polygon points="250,105 237,99 237,111"/>
<polygon points="250,150 237,144 237,156"/>
<polygon points="250,195 237,189 237,201"/>
<polygon points="250,240 237,234 237,246"/>
</g>

<rect x="245" y="140" width="55" height="20"
fill="#e69a00" fill-opacity="0.4"
stroke="#e69a00"/>

<line x1="340" y1="150" x2="340" y2="300"
stroke="#00897b" stroke-width="2"/>

<line x1="332" y1="150" x2="348" y2="150"
stroke="#00897b" stroke-width="2"/>

<line x1="332" y1="300" x2="348" y2="300"
stroke="#00897b" stroke-width="2"/>

<text x="355" y="225" fill="#00897b"
font-size="17">Lever arm s</text>

<text x="315" y="145" fill="#e69a00"
font-size="17">Element ds</text>

<text x="90" y="335" fill="currentColor"
font-size="17">Seabed moment reference</text>

</svg>
<figcaption>
Each distributed force element contributes a moment
equal to its force multiplied by its elevation above
the seabed.
</figcaption>
</figure>

<div class="worked-example">
<h3>Example: Uniform horizontal loading</h3>

<p>
A vertical column of submerged length 40 m experiences
a uniform horizontal load of 10 kN/m.
</p>

<p>Total force:</p>

\[
F=\int_0^{40}10\,ds
\]

\[
F=10[ s ]_0^{40}
\]

\[
\boxed{F=400\ \mathrm{kN}}
\]

<p>Overturning moment:</p>

\[
M=\int_0^{40}10s\,ds
\]

\[
M=10\left[\frac{s^2}{2}\right]_0^{40}
\]

\[
M=10\frac{40^2}{2}
\]

\[
\boxed{M=8000\ \mathrm{kN\,m}}
\]

\[
\boxed{M=8\ \mathrm{MN\,m}}
\]

<p>The resultant force acts at</p>

\[
s_R=\frac MF
=\frac{8000}{400}
\]

\[
\boxed{s_R=20\ \mathrm{m}}
\]

</div>


<h2>12. Linearly varying structural loading</h2>

<p>Suppose the load is zero at the seabed and increases
linearly to \(f_0\) at the top.</p>

\[
f(s)=f_0\frac{s}{L}
\]

<p>Total force:</p>

\[
F=\frac{f_0}{L}\int_0^Ls\,ds
\]

\[
\boxed{F=\frac{f_0L}{2}}
\]

<p>Overturning moment:</p>

\[
M=\frac{f_0}{L}\int_0^Ls^2\,ds
\]

\[
\boxed{M=\frac{f_0L^2}{3}}
\]

<p>Resultant elevation:</p>

\[
s_R=\frac MF
\]

\[
\boxed{s_R=\frac{2L}{3}}
\]

<p>
Loading concentrated near the top of a structure
produces a greater moment arm than uniformly
distributed loading.
</p>


<h2>13. Integration of a wave inertia distribution</h2>

<p>
Consider a vertical circular member extending
from the seabed to the mean free surface.
</p>

<p>
Use seabed-relative elevation \(s=z+d\),
so that \(0\le s\le d\).
</p>

<p>Linear wave horizontal velocity is</p>

\[
u(s,t)=
a\omega
\frac{\cosh(ks)}{\sinh(kd)}
\cos\theta
\]

<p>
For a fixed horizontal position,
\(\theta=kx-\omega t\).
</p>

<p>Differentiate with respect to time:</p>

\[
\frac{\partial u}{\partial t}
=
a\omega^2
\frac{\cosh(ks)}{\sinh(kd)}
\sin\theta
\]

<p>The inertia force per unit length is</p>

\[
f_I=
\rho C_M A_c
a\omega^2
\frac{\cosh(ks)}{\sinh(kd)}
\sin\theta
\]

<p>where \(A_c=\pi D^2/4\).</p>

<p>Define a coefficient independent of elevation:</p>

\[
K=
\frac{\rho C_M A_c a\omega^2\sin\theta}
{\sinh(kd)}
\]

<p>Then</p>

\[
f_I(s)=K\cosh(ks)
\]

<h3>Total inertia force</h3>

\[
F_I=K\int_0^d\cosh(ks)\,ds
\]

\[
F_I=
K\left[\frac{\sinh(ks)}k\right]_0^d
\]

\[
F_I=\frac{K\sinh(kd)}k
\]

<p>Substitute the coefficient:</p>

\[
\boxed{
F_I=
\frac{\rho C_M A_c a\omega^2}{k}
\sin\theta
}
\]

<h3>Overturning moment</h3>

\[
M_I=K\int_0^d s\cosh(ks)\,ds
\]

<p>Use integration by parts:</p>

\[
u=s,
\qquad
dv=\cosh(ks)\,ds
\]

\[
du=ds,
\qquad
v=\frac{\sinh(ks)}k
\]

<p>Therefore,</p>

\[
\int s\cosh(ks)\,ds
=
\frac{s\sinh(ks)}k
-
\frac1k\int\sinh(ks)\,ds
\]

\[
=
\frac{s\sinh(ks)}k
-
\frac{\cosh(ks)}{k^2}
\]

<p>Apply the limits:</p>

\[
M_I=
K\left[
\frac{s\sinh(ks)}k
-
\frac{\cosh(ks)}{k^2}
\right]_0^d
\]

<p>At the lower limit, the first term is zero,
but the second term is not zero.</p>

\[
\boxed{
M_I=
K\left[
\frac{d\sinh(kd)}k
-
\frac{\cosh(kd)-1}{k^2}
\right]
}
\]

<div class="engineering-application">
<h3>Engineering significance</h3>

<p>
This derivation provides the inertia contribution
to the overturning moment of a fixed vertical member
under linear wave kinematics.
</p>

<p>
The complete Morison loading problem must additionally
consider drag, the appropriate coefficients, member
geometry and the assumptions governing slender-body
loading.
</p>

</div>


<h2>14. Numerical integration</h2>

<p>
Not every engineering force distribution has a convenient
analytical antiderivative.
</p>

<p>
Numerical integration approximates the integral
using discrete values.
</p>

<h3>Trapezoidal rule</h3>

<p>
Between two points, approximate the area under
the function using a trapezoid.
</p>

\[
I_i\approx
\frac{\Delta x}{2}(f_i+f_{i+1})
\]

<p>Summing all intervals of equal width gives</p>

\[
\boxed{
I\approx\Delta x
\left[
\frac{f_0}{2}
+\sum_{i=1}^{N-1}f_i
+\frac{f_N}{2}
\right]
}
\]

<h3>Simpson's one-third rule</h3>

<p>
For an even number of equally spaced intervals,
Simpson's rule uses quadratic interpolation.
</p>

\[
I\approx\frac{\Delta x}{3}
\left[
f_0+4f_1+2f_2+\cdots+4f_{N-1}+f_N
\right]
\]

<p>
For sufficiently smooth functions, the composite
trapezoidal rule has second-order global accuracy,
while composite Simpson's rule has fourth-order
global accuracy.
</p>

<div class="worked-example">
<h3>Example: Numerical integration of x squared</h3>

<p>Evaluate</p>

\[
I=\int_0^2x^2\,dx
\]

<p>Use two intervals of width one.</p>

<table>
<thead>
<tr><th>x</th><th>f(x)</th></tr>
</thead>
<tbody>
<tr><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td></tr>
<tr><td>2</td><td>4</td></tr>
</tbody>
</table>

<p>Trapezoidal result:</p>

\[
I_T=1\left[\frac02+1+\frac42\right]
\]

\[
I_T=3
\]

<p>Simpson's result:</p>

\[
I_S=\frac13[0+4(1)+4]
\]

\[
I_S=\frac83
\]

<p>Exact result:</p>

\[
I=\left[\frac{x^3}{3}\right]_0^2
=\frac83
\]

<p>Simpson's rule is exact for this quadratic function.</p>

</div>


<h2>15. Python implementation: Structural loading</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

# Column geometry
L = 40.0

# Peak distributed load in N/m
f0 = 10000.0

# Seabed-relative elevation
s = np.linspace(0, L, 1001)

# Linearly varying force distribution
force_per_length = f0 * s / L

# Numerical total force
F = np.trapezoid(
    force_per_length, s
)

# Numerical overturning moment
M = np.trapezoid(
    force_per_length * s, s
)

# Analytical solutions
F_exact = f0 * L / 2
M_exact = f0 * L**2 / 3

print("Force (kN):", F / 1000)
print("Moment (MN m):", M / 1e6)
print("Force error:", abs(F-F_exact))
print("Moment error:", abs(M-M_exact))

plt.plot(force_per_length/1000, s)

plt.xlabel("Distributed load (kN/m)")
plt.ylabel("Elevation above seabed (m)")
plt.title("Structural load distribution")
plt.grid(True)
plt.show()</code></pre>


<h2>16. Practice questions</h2>

<h3>Question 1</h3>

<p>Evaluate</p>

\[
\int(3x^2+4x-2)\,dx
\]

<details>
<summary>Show solution</summary>

\[
\boxed{x^3+2x^2-2x+C}
\]

</details>

<h3>Question 2</h3>

<p>Evaluate</p>

\[
\int_0^4 3x\,dx
\]

<details>
<summary>Show solution</summary>

\[
=\left[\frac{3x^2}{2}\right]_0^4
\]

\[
\boxed{24}
\]

</details>

<h3>Question 3</h3>

<p>Evaluate</p>

\[
\int x e^x\,dx
\]

<details>
<summary>Show solution</summary>

\[
u=x,\quad dv=e^x\,dx
\]

\[
du=dx,\quad v=e^x
\]

\[
\int xe^x\,dx=xe^x-\int e^x\,dx
\]

\[
\boxed{e^x(x-1)+C}
\]

</details>

<h3>Question 4 — Hydrostatic force</h3>

<p>
A vertical gate is 1.5 m wide and extends from the
free surface to a depth of 4 m in freshwater.
Calculate its resultant hydrostatic force.
</p>

<details>
<summary>Show solution</summary>

\[
F=\frac12\rho gbH^2
\]

\[
F=
\frac12(1000)(9.81)(1.5)(16)
\]

\[
\boxed{F=117.72\ \mathrm{kN}}
\]

</details>

<h3>Question 5 — Overturning moment</h3>

<p>
A 30 m vertical column experiences a uniform
horizontal load of 8 kN/m. Calculate its total
horizontal force and seabed moment.
</p>

<details>
<summary>Show solution</summary>

\[
F=8(30)
\]

\[
\boxed{F=240\ \mathrm{kN}}
\]

\[
M=\int_0^{30}8s\,ds
\]

\[
M=8\frac{30^2}{2}
\]

\[
\boxed{M=3.6\ \mathrm{MN\,m}}
\]

</details>

<h3>Question 6 — Hyperbolic integration</h3>

<p>Evaluate</p>

\[
\int_0^d\cosh(ks)\,ds
\]

<details>
<summary>Show solution</summary>

\[
=
\left[\frac{\sinh(ks)}k\right]_0^d
\]

\[
\boxed{\frac{\sinh(kd)}k}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Forgetting the constant of indefinite integration.</li>
<li>Forgetting to subtract the lower-limit value.</li>
<li>Dropping the factor introduced by substitution.</li>
<li>Confusing pressure with force.</li>
<li>Confusing force per unit length with total force.</li>
<li>Using the wrong moment reference.</li>
<li>Multiplying a nonuniform load by total length without integration.</li>
<li>Using Simpson's rule with an incompatible number of intervals.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\int_a^bf(x)\,dx=F(b)-F(a)
\]

\[
\int u\,dv=uv-\int v\,du
\]

\[
Q=\int_Au_n\,dA
\]

\[
F=\int f(s)\,ds
\]

\[
M=\int sf(s)\,ds
\]

\[
F_{\mathrm{hydrostatic}}
=\frac12\rho gbH^2
\]

\[
h_{cp}=\frac{2H}{3}
\]

\[
\int\cosh(ks)\,ds
=\frac{\sinh(ks)}k+C
\]

</div>

`
);


/* =========================================================
   END OF PART 1A

   Part 1B will be appended below this line:
   - Vectors
   - Partial derivatives
   - Gradient and divergence
   - Curl
========================================================= */

/* =========================================================
   EFM ACADEMY
   PART 1B: MATHEMATICAL FOUNDATIONS

   Chapter 5: Vectors
   Chapter 6: Partial derivatives
   Chapter 7: Gradient and divergence
   Chapter 8: Curl
========================================================= */


/* =========================================================
   CHAPTER 5: VECTORS
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Vectors",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Distinguish scalar and vector quantities.</li>
<li>Represent vectors in two and three dimensions.</li>
<li>Calculate vector magnitudes and unit vectors.</li>
<li>Perform vector addition and subtraction.</li>
<li>Understand dot products and cross products.</li>
<li>Resolve fluid velocities relative to structural members.</li>
<li>Calculate moments using vector mathematics.</li>
</ul>
</div>

<h2>1. Scalars and vectors</h2>

<p>
Physical quantities in fluid mechanics can be classified
according to whether they require magnitude alone or
both magnitude and direction.
</p>

<h3>Scalar quantities</h3>

<p>A scalar is described by a single numerical value.</p>

<table>
<thead>
<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th></tr>
</thead>
<tbody>
<tr><td>Pressure</td><td>\(p\)</td><td>Pa</td></tr>
<tr><td>Density</td><td>\(\rho\)</td><td>kg/m³</td></tr>
<tr><td>Temperature</td><td>\(T\)</td><td>K</td></tr>
<tr><td>Dynamic viscosity</td><td>\(\mu\)</td><td>Pa s</td></tr>
<tr><td>Speed</td><td>\(U\)</td><td>m/s</td></tr>
<tr><td>Energy</td><td>\(E\)</td><td>J</td></tr>
</tbody>
</table>

<h3>Vector quantities</h3>

<p>
A vector has both magnitude and direction.
Two vectors can have equal magnitudes while
representing completely different physical behaviour.
</p>

<table>
<thead>
<tr><th>Quantity</th><th>Symbol</th><th>SI unit</th></tr>
</thead>
<tbody>
<tr><td>Velocity</td><td>\(\mathbf{u}\)</td><td>m/s</td></tr>
<tr><td>Acceleration</td><td>\(\mathbf{a}\)</td><td>m/s²</td></tr>
<tr><td>Force</td><td>\(\mathbf{F}\)</td><td>N</td></tr>
<tr><td>Displacement</td><td>\(\mathbf{r}\)</td><td>m</td></tr>
<tr><td>Vorticity</td><td>\(\boldsymbol{\omega}\)</td><td>s⁻¹</td></tr>
<tr><td>Moment</td><td>\(\mathbf{M}\)</td><td>N m</td></tr>
</tbody>
</table>

<div class="definition">
<h3>Speed versus velocity</h3>

<p>
A current travelling east at 2 m/s and another current
travelling west at 2 m/s have equal speeds but opposite
velocity vectors.
</p>

\[
\mathbf{u}_1=2\mathbf{i}
\]

\[
\mathbf{u}_2=-2\mathbf{i}
\]

\[
|\mathbf{u}_1|=|\mathbf{u}_2|=2
\]

</div>


<h2>2. Cartesian coordinate systems</h2>

<p>
In three-dimensional fluid mechanics, a Cartesian
coordinate system is commonly defined using three
mutually perpendicular directions.
</p>

\[
\mathbf{i}=
\begin{bmatrix}
1\\0\\0
\end{bmatrix}
\]

\[
\mathbf{j}=
\begin{bmatrix}
0\\1\\0
\end{bmatrix}
\]

\[
\mathbf{k}=
\begin{bmatrix}
0\\0\\1
\end{bmatrix}
\]

<p>
These are unit vectors along the x, y and z axes.
</p>

<figure>
<svg viewBox="0 0 650 360" role="img"
aria-label="Three-dimensional Cartesian coordinate system">

<defs>
<marker id="vec-axis-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#64748b"/>
</marker>
<marker id="vec-main-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
</defs>

<g stroke="#64748b" stroke-width="2.5"
marker-end="url(#vec-axis-arrow)">
<line x1="280" y1="250" x2="560" y2="250"/>
<line x1="280" y1="250" x2="110" y2="330"/>
<line x1="280" y1="250" x2="280" y2="30"/>
</g>

<g stroke="#00897b" stroke-width="2"
stroke-dasharray="6 5" fill="none">
<path d="M280 250 L500 250 L430 285 L210 285 Z"/>
<path d="M430 285 L430 100 L500 65 L500 250"/>
<path d="M280 250 L280 65 L500 65"/>
</g>

<line x1="280" y1="250" x2="430" y2="100"
stroke="#4051b5" stroke-width="4"
marker-end="url(#vec-main-arrow)"/>

<g fill="currentColor" font-size="19">
<text x="575" y="255">x</text>
<text x="90" y="345">y</text>
<text x="290" y="25">z</text>
<text x="260" y="270">O</text>
<text x="435" y="92">P(x,y,z)</text>
<text x="350" y="150">r</text>
</g>

</svg>
<figcaption>
A position vector connects the coordinate origin
to a point in three-dimensional space.
</figcaption>
</figure>

<p>
A general vector can be expressed as
</p>

\[
\boxed{
\mathbf{A}
=
A_x\mathbf{i}
+
A_y\mathbf{j}
+
A_z\mathbf{k}
}
\]

<p>Alternatively, using column-vector notation,</p>

\[
\mathbf{A}
=
\begin{bmatrix}
A_x\\A_y\\A_z
\end{bmatrix}
\]

<p>
In fluid mechanics, the velocity vector is commonly
written as
</p>

\[
\boxed{
\mathbf{u}
=
u\mathbf{i}
+
v\mathbf{j}
+
w\mathbf{k}
}
\]

<p>
The quantities u, v and w represent velocity
components in the x, y and z directions respectively.
</p>


<h2>3. Magnitude of a vector</h2>

<p>
Using the Pythagorean theorem in three dimensions,
the magnitude of a vector is
</p>

\[
\boxed{
|\mathbf{A}|
=
\sqrt{A_x^2+A_y^2+A_z^2}
}
\]

<div class="worked-example">
<h3>Example: Three-dimensional ocean current</h3>

<p>Consider the current velocity</p>

\[
\mathbf{u}
=
3\mathbf{i}
+
4\mathbf{j}
+
2\mathbf{k}
\quad\mathrm{m/s}
\]

<p>The speed is</p>

\[
|\mathbf{u}|
=
\sqrt{3^2+4^2+2^2}
\]

\[
=
\sqrt{9+16+4}
\]

\[
=
\sqrt{29}
\]

\[
\boxed{|\mathbf{u}|=5.385\ \mathrm{m/s}}
\]

<p>
The speed is a scalar even though velocity is a vector.
</p>
</div>


<h2>4. Unit vectors</h2>

<p>
A unit vector has magnitude one and represents
direction without specifying the magnitude of
a physical quantity.
</p>

<p>
For a nonzero vector A, its corresponding unit
vector is obtained by dividing by its magnitude.
</p>

\[
\boxed{
\hat{\mathbf{A}}
=
\frac{\mathbf{A}}{|\mathbf{A}|}
}
\]

<h3>Verification</h3>

\[
|\hat{\mathbf{A}}|
=
\left|
\frac{\mathbf{A}}{|\mathbf{A}|}
\right|
\]

\[
=
\frac{|\mathbf{A}|}{|\mathbf{A}|}
=1
\]

<div class="worked-example">
<h3>Example: Direction of a diagonal brace</h3>

<p>
A structural brace connects the points
</p>

\[
P_1=(0,0,0)
\]

\[
P_2=(30,0,40)
\]

<p>First calculate its direction vector:</p>

\[
\mathbf{d}
=
P_2-P_1
\]

\[
\mathbf{d}
=
30\mathbf{i}+40\mathbf{k}
\]

<p>Calculate its length:</p>

\[
L=\sqrt{30^2+40^2}
\]

\[
L=50\ \mathrm{m}
\]

<p>Divide each component by the length:</p>

\[
\hat{\mathbf{d}}
=
\frac{30\mathbf{i}+40\mathbf{k}}{50}
\]

\[
\boxed{
\hat{\mathbf{d}}
=
0.6\mathbf{i}+0.8\mathbf{k}
}
\]

<p>Check the magnitude:</p>

\[
|\hat{\mathbf{d}}|
=
\sqrt{0.6^2+0.8^2}=1
\]

</div>


<h2>5. Vector addition and subtraction</h2>

<p>
Vectors are added or subtracted component by component.
</p>

\[
\mathbf{A}+\mathbf{B}
=
(A_x+B_x)\mathbf{i}
+
(A_y+B_y)\mathbf{j}
+
(A_z+B_z)\mathbf{k}
\]

\[
\mathbf{A}-\mathbf{B}
=
(A_x-B_x)\mathbf{i}
+
(A_y-B_y)\mathbf{j}
+
(A_z-B_z)\mathbf{k}
\]

<figure>
<svg viewBox="0 0 650 320" role="img"
aria-label="Vector addition using the parallelogram rule">

<defs>
<marker id="vec-add-a" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
<marker id="vec-add-b" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#00897b"/>
</marker>
<marker id="vec-add-r" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#e69a00"/>
</marker>
</defs>

<line x1="90" y1="260" x2="350" y2="260"
stroke="#4051b5" stroke-width="4"
marker-end="url(#vec-add-a)"/>

<line x1="90" y1="260" x2="210" y2="80"
stroke="#00897b" stroke-width="4"
marker-end="url(#vec-add-b)"/>

<path d="M210 80 L470 80 L350 260"
fill="none" stroke="#64748b" stroke-width="2"
stroke-dasharray="6 5"/>

<line x1="90" y1="260" x2="470" y2="80"
stroke="#e69a00" stroke-width="4"
marker-end="url(#vec-add-r)"/>

<g font-size="19">
<text x="200" y="290" fill="#4051b5">A</text>
<text x="125" y="150" fill="#00897b">B</text>
<text x="300" y="145" fill="#e69a00">A + B</text>
</g>

</svg>
<figcaption>
The resultant vector is the diagonal of the
parallelogram formed by the original vectors.
</figcaption>
</figure>

<div class="worked-example">
<h3>Example: Combined wave and current velocity</h3>

<p>A steady current has velocity</p>

\[
\mathbf{U}_c=
1.5\mathbf{i}+0.5\mathbf{j}
\]

<p>The instantaneous wave-induced velocity is</p>

\[
\mathbf{u}_w=
0.8\mathbf{i}+0.3\mathbf{k}
\]

<p>Using a prescribed linear superposition,</p>

\[
\mathbf{u}
=
\mathbf{U}_c+\mathbf{u}_w
\]

\[
\boxed{
\mathbf{u}
=
2.3\mathbf{i}
+
0.5\mathbf{j}
+
0.3\mathbf{k}
}
\]

<p>The resulting speed is</p>

\[
|\mathbf{u}|
=
\sqrt{2.3^2+0.5^2+0.3^2}
\]

\[
\boxed{|\mathbf{u}|=2.373\ \mathrm{m/s}}
\]

<p>
This calculation assumes the current and wave
kinematics have already been specified consistently.
Strong wave-current interaction may require
a more complete wave model.
</p>

</div>


<h2>6. The dot product</h2>

<p>
The dot product combines two vectors to produce
a scalar quantity.
</p>

\[
\boxed{
\mathbf{A}\cdot\mathbf{B}
=
A_xB_x+A_yB_y+A_zB_z
}
\]

<p>The equivalent geometric definition is</p>

\[
\boxed{
\mathbf{A}\cdot\mathbf{B}
=
|\mathbf{A}||\mathbf{B}|\cos\theta
}
\]

<p>
Here theta is the angle between the two vectors.
</p>

<h3>Important limiting cases</h3>

<table>
<thead>
<tr><th>Angle</th><th>Dot product</th></tr>
</thead>
<tbody>
<tr><td>0 degrees</td><td>\(|\mathbf{A}||\mathbf{B}|\)</td></tr>
<tr><td>90 degrees</td><td>0</td></tr>
<tr><td>180 degrees</td><td>\(-|\mathbf{A}||\mathbf{B}|\)</td></tr>
</tbody>
</table>

<p>
For two nonzero vectors, a zero dot product
indicates perpendicular directions.
</p>

<div class="worked-example">
<h3>Example: Angle between two vectors</h3>

\[
\mathbf{A}=(3,4,0)
\]

\[
\mathbf{B}=(4,0,0)
\]

<p>Calculate the dot product:</p>

\[
\mathbf{A}\cdot\mathbf{B}
=
3(4)+4(0)+0(0)
\]

\[
=12
\]

<p>Calculate the magnitudes:</p>

\[
|\mathbf{A}|=5
\]

\[
|\mathbf{B}|=4
\]

<p>Rearrange the geometric definition:</p>

\[
\cos\theta
=
\frac{\mathbf{A}\cdot\mathbf{B}}
{|\mathbf{A}||\mathbf{B}|}
\]

\[
\cos\theta=\frac{12}{20}=0.6
\]

\[
\boxed{\theta=53.13^\circ}
\]

</div>


<h2>7. Application: Flow through a surface</h2>

<p>
Fluid passing through a surface contributes to
volumetric discharge only through the velocity
component normal to that surface.
</p>

<p>Let the outward unit normal be</p>

\[
\hat{\mathbf{n}}
\]

<p>The signed normal velocity is</p>

\[
u_n=\mathbf{u}\cdot\hat{\mathbf{n}}
\]

<p>Therefore, the volumetric flux is</p>

\[
\boxed{
Q=
\int_A
\mathbf{u}\cdot\hat{\mathbf{n}}\,dA
}
\]

<p>For uniform velocity and a planar surface,</p>

\[
Q=
A|\mathbf{u}|\cos\theta
\]

<div class="worked-example">

<p>
Water flows at 3 m/s through a surface of area
2 square metres. The velocity forms an angle of
60 degrees with the surface normal.
</p>

\[
Q=2(3)\cos60^\circ
\]

\[
\boxed{Q=3\ \mathrm{m^3/s}}
\]

<p>
If the angle were measured relative to the surface
rather than its normal, the trigonometric
projection would be different.
</p>

</div>


<h2>8. Projection onto a structural member</h2>

<p>
Consider a cylindrical structural member with
unit direction vector \(\hat{\mathbf{d}}\).
</p>

<p>
The component of fluid velocity parallel to the
member axis is
</p>

\[
\boxed{
\mathbf{u}_{\parallel}
=
(\mathbf{u}\cdot\hat{\mathbf{d}})
\hat{\mathbf{d}}
}
\]

<p>
The remaining component is perpendicular to the
member axis.
</p>

\[
\boxed{
\mathbf{u}_{\perp}
=
\mathbf{u}
-
(\mathbf{u}\cdot\hat{\mathbf{d}})
\hat{\mathbf{d}}
}
\]

<h3>Verification of perpendicularity</h3>

\[
\mathbf{u}_{\perp}\cdot\hat{\mathbf{d}}
=
\mathbf{u}\cdot\hat{\mathbf{d}}
-
(\mathbf{u}\cdot\hat{\mathbf{d}})
(\hat{\mathbf{d}}\cdot\hat{\mathbf{d}})
\]

<p>Since the direction vector has unit magnitude,</p>

\[
\hat{\mathbf{d}}\cdot\hat{\mathbf{d}}=1
\]

<p>Therefore,</p>

\[
\boxed{
\mathbf{u}_{\perp}\cdot\hat{\mathbf{d}}=0
}
\]

<figure>
<svg viewBox="0 0 650 350" role="img"
aria-label="Flow decomposed into parallel and normal components">

<defs>
<marker id="vec-proj-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
<marker id="vec-proj-normal" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#00897b"/>
</marker>
</defs>

<line x1="80" y1="310" x2="440" y2="40"
stroke="#64748b" stroke-width="20"
stroke-linecap="round" opacity="0.35"/>

<line x1="160" y1="250" x2="460" y2="250"
stroke="#4051b5" stroke-width="4"
marker-end="url(#vec-proj-arrow)"/>

<line x1="160" y1="250" x2="352" y2="106"
stroke="#e69a00" stroke-width="4"/>

<line x1="352" y1="106" x2="460" y2="250"
stroke="#00897b" stroke-width="4"
marker-end="url(#vec-proj-normal)"/>

<path d="M337.6 116.8 L348.4 131.2 L362.8 120.4"
fill="none" stroke="currentColor" stroke-width="2"/>

<g font-size="18">
<text x="265" y="275" fill="#4051b5">Total velocity</text>
<text x="165" y="150" fill="#e69a00">Parallel component</text>
<text x="420" y="150" fill="#00897b">Normal component</text>
<text x="370" y="40" fill="currentColor">Brace axis</text>
</g>

</svg>
<figcaption>
The normal velocity is perpendicular to the member
axis, not necessarily parallel to the global
horizontal direction.
</figcaption>
</figure>

<div class="worked-example">
<h3>Example: Hydrodynamic loading on a diagonal brace</h3>

<p>Consider the unit direction vector</p>

\[
\hat{\mathbf{d}}
=
(0.6,0,0.8)
\]

<p>and horizontal fluid velocity</p>

\[
\mathbf{u}=(2,0,0)\ \mathrm{m/s}
\]

<h3>Step 1: Calculate the axial velocity projection</h3>

\[
\mathbf{u}\cdot\hat{\mathbf{d}}
=
2(0.6)+0+0
\]

\[
=1.2\ \mathrm{m/s}
\]

<h3>Step 2: Calculate the parallel velocity vector</h3>

\[
\mathbf{u}_{\parallel}
=
1.2(0.6,0,0.8)
\]

\[
\mathbf{u}_{\parallel}
=
(0.72,0,0.96)
\]

<h3>Step 3: Calculate the normal velocity vector</h3>

\[
\mathbf{u}_{\perp}
=
(2,0,0)-(0.72,0,0.96)
\]

\[
\boxed{
\mathbf{u}_{\perp}
=
(1.28,0,-0.96)\ \mathrm{m/s}
}
\]

<h3>Step 4: Calculate its magnitude</h3>

\[
|\mathbf{u}_{\perp}|
=
\sqrt{1.28^2+0.96^2}
\]

\[
\boxed{
|\mathbf{u}_{\perp}|=1.6\ \mathrm{m/s}
}
\]

<h3>Step 5: Calculate the drag force vector</h3>

<p>
Under the normal-flow approximation for a fixed
slender circular member, the drag per unit length is
</p>

\[
\mathbf{f}_D
=
\frac12\rho C_DD
|\mathbf{u}_{\perp}|
\mathbf{u}_{\perp}
\]

<p>Assume</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
C_D=1,\qquad D=1\ \mathrm{m}
\]

<p>Substitute:</p>

\[
\mathbf{f}_D
=
\frac12(1025)(1)(1)(1.6)
(1.28,0,-0.96)
\]

\[
\boxed{
\mathbf{f}_D
=
(1049.6,0,-787.2)\ \mathrm{N/m}
}
\]

<p>The magnitude of the normal drag is</p>

\[
|\mathbf{f}_D|=1312\ \mathrm{N/m}
\]

<p>However, its global horizontal component is</p>

\[
\boxed{f_{D,x}=1049.6\ \mathrm{N/m}}
\]

</div>

<div class="warning">
<h3>Important engineering distinction</h3>

<p>
Normal drag magnitude and horizontal structural
drag are not generally equal for inclined members.
Using only a sine projection of velocity does
not complete the global force calculation.
</p>

</div>


<h2>9. The cross product</h2>

<p>
Unlike the dot product, the cross product produces
another vector.
</p>

\[
\boxed{
\mathbf{A}\times\mathbf{B}
=
\begin{vmatrix}
\mathbf{i}&\mathbf{j}&\mathbf{k}\\
A_x&A_y&A_z\\
B_x&B_y&B_z
\end{vmatrix}
}
\]

<p>Expanding the determinant gives</p>

\[
\mathbf{A}\times\mathbf{B}
=
(A_yB_z-A_zB_y)\mathbf{i}
\]

\[
+
(A_zB_x-A_xB_z)\mathbf{j}
\]

\[
+
(A_xB_y-A_yB_x)\mathbf{k}
\]

<p>The magnitude is</p>

\[
\boxed{
|\mathbf{A}\times\mathbf{B}|
=
|\mathbf{A}||\mathbf{B}|\sin\theta
}
\]

<p>
The direction is perpendicular to both original
vectors and follows the right-hand rule.
</p>

<h3>Unit vector cross products</h3>

\[
\mathbf{i}\times\mathbf{j}=\mathbf{k}
\]

\[
\mathbf{j}\times\mathbf{k}=\mathbf{i}
\]

\[
\mathbf{k}\times\mathbf{i}=\mathbf{j}
\]

<p>Reversing the order reverses the sign:</p>

\[
\boxed{
\mathbf{A}\times\mathbf{B}
=
-\mathbf{B}\times\mathbf{A}
}
\]


<h2>10. Application: Structural moments</h2>

<p>
The moment of a force about a reference point
is calculated using the cross product.
</p>

\[
\boxed{
\mathbf{M}
=
\mathbf{r}\times\mathbf{F}
}
\]

<p>
The position vector r extends from the moment
reference to the point of application of the force.
</p>

<div class="worked-example">
<h3>Example: Offshore column loading</h3>

<p>A horizontal force of 100 kN acts at an elevation
of 20 m above the seabed.</p>

\[
\mathbf{r}=(0,0,20)\ \mathrm{m}
\]

\[
\mathbf{F}=(100000,0,0)\ \mathrm{N}
\]

\[
\mathbf{M}
=
\begin{vmatrix}
\mathbf{i}&\mathbf{j}&\mathbf{k}\\
0&0&20\\
100000&0&0
\end{vmatrix}
\]

<p>Expand the determinant:</p>

\[
M_x=0
\]

\[
M_y=20(100000)-0
\]

\[
M_z=0
\]

\[
\boxed{
\mathbf{M}
=
(0,2000000,0)\ \mathrm{N\,m}
}
\]

<p>The overturning moment magnitude is</p>

\[
\boxed{M=2\ \mathrm{MN\,m}}
\]

</div>


<h2>11. Distributed vector loading</h2>

<p>
For a structural member carrying a distributed
force per unit length,
</p>

\[
\mathbf{F}
=
\int_L\mathbf{f}(s)\,ds
\]

<p>The corresponding moment is</p>

\[
\boxed{
\mathbf{M}
=
\int_L
\mathbf{r}(s)\times\mathbf{f}(s)\,ds
}
\]

<p>
This expression accounts for both the position
and direction of every distributed force element.
</p>

<p>For a general position and force vector,</p>

\[
M_y
=
\int_L
(zf_x-xf_z)\,ds
\]

<p>
A vertical force component can therefore contribute
to overturning moment when its horizontal lever arm
is nonzero.
</p>

<p>
The simpler expression
</p>

\[
M_y=\int_L zf_x\,ds
\]

<p>
is appropriate only when the other contribution
vanishes or is deliberately excluded.
</p>


<h2>12. Python implementation</h2>

<pre><code>import numpy as np

# Member endpoints
p1 = np.array([0.0, 0.0, 0.0])
p2 = np.array([30.0, 0.0, 40.0])

# Unit direction vector
direction = p2 - p1
length = np.linalg.norm(direction)
d_hat = direction / length

# Fluid velocity
u = np.array([2.0, 0.0, 0.0])

# Parallel and normal projections
u_parallel = np.dot(u, d_hat) * d_hat
u_normal = u - u_parallel

# Verify perpendicularity
assert np.isclose(
    np.dot(u_normal, d_hat), 0.0
)

# Drag force per unit length
rho = 1025.0
Cd = 1.0
D = 1.0

drag = (
    0.5 * rho * Cd * D
    * np.linalg.norm(u_normal)
    * u_normal
)

# Moment of a concentrated force
r = np.array([0.0, 0.0, 20.0])
F = np.array([100000.0, 0.0, 0.0])

moment = np.cross(r, F)

print("Member length:", length)
print("Normal velocity:", u_normal)
print("Drag per unit length:", drag)
print("Moment:", moment)</code></pre>


<h2>13. Practice questions</h2>

<h3>Question 1 — Vector magnitude</h3>

<p>Calculate the magnitude of the vector</p>

\[
\mathbf{A}=(2,3,6)
\]

<details>
<summary>Show solution</summary>

\[
|\mathbf{A}|
=
\sqrt{4+9+36}
\]

\[
\boxed{|\mathbf{A}|=7}
\]

</details>

<h3>Question 2 — Unit vector</h3>

<p>Find the unit vector parallel to (3,0,4).</p>

<details>
<summary>Show solution</summary>

\[
|\mathbf{A}|=\sqrt{9+16}=5
\]

\[
\boxed{
\hat{\mathbf{A}}=(0.6,0,0.8)
}
\]

</details>

<h3>Question 3 — Dot product</h3>

<p>Determine whether the vectors (2,3,0)
and (3,-2,0) are perpendicular.</p>

<details>
<summary>Show solution</summary>

\[
\mathbf{A}\cdot\mathbf{B}
=
2(3)+3(-2)=0
\]

<p>Both vectors are nonzero, so they are perpendicular.</p>

</details>

<h3>Question 4 — Cross product</h3>

\[
\mathbf{A}=(1,2,3)
\]

\[
\mathbf{B}=(4,5,6)
\]

<p>Calculate their cross product.</p>

<details>
<summary>Show solution</summary>

\[
C_x=2(6)-3(5)=-3
\]

\[
C_y=3(4)-1(6)=6
\]

\[
C_z=1(5)-2(4)=-3
\]

\[
\boxed{\mathbf{C}=(-3,6,-3)}
\]

</details>

<h3>Question 5 — Structural moment</h3>

<p>
A force of 50 kN acts in the positive x direction
at a height of 30 m. Calculate its moment about
the origin.
</p>

<details>
<summary>Show solution</summary>

\[
\mathbf{M}
=
(0,0,30)\times(50000,0,0)
\]

\[
\boxed{
\mathbf{M}=(0,1.5,0)\ \mathrm{MN\,m}
}
\]

</details>

<h3>Question 6 — Normal velocity</h3>

<p>
A horizontal flow of 4 m/s encounters a member
with unit direction vector (0.8,0,0.6).
Calculate the normal velocity vector.
</p>

<details>
<summary>Show solution</summary>

\[
\mathbf{u}\cdot\hat{\mathbf{d}}
=4(0.8)=3.2
\]

\[
\mathbf{u}_{\parallel}
=3.2(0.8,0,0.6)
\]

\[
=(2.56,0,1.92)
\]

\[
\boxed{
\mathbf{u}_{\perp}
=(1.44,0,-1.92)\ \mathrm{m/s}
}
\]

\[
|\mathbf{u}_{\perp}|=2.4\ \mathrm{m/s}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Confusing vector magnitude with a vector component.</li>
<li>Using a direction vector without normalising it.</li>
<li>Confusing dot products with cross products.</li>
<li>Reversing the order of a cross product.</li>
<li>Ignoring vertical force contributions to moments.</li>
<li>Assuming normal drag equals horizontal drag.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
|\mathbf{A}|=\sqrt{A_x^2+A_y^2+A_z^2}
\]

\[
\hat{\mathbf{A}}
=\frac{\mathbf{A}}{|\mathbf{A}|}
\]

\[
\mathbf{A}\cdot\mathbf{B}
=|\mathbf{A}||\mathbf{B}|\cos\theta
\]

\[
\mathbf{u}_{\perp}
=
\mathbf{u}
-(\mathbf{u}\cdot\hat{\mathbf{d}})
\hat{\mathbf{d}}
\]

\[
\mathbf{M}=\mathbf{r}\times\mathbf{F}
\]

</div>

`
);


/* =========================================================
   CHAPTER 6: PARTIAL DERIVATIVES
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Partial derivatives",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand functions of several independent variables.</li>
<li>Calculate first and second partial derivatives.</li>
<li>Apply the multivariable chain rule.</li>
<li>Distinguish Eulerian and Lagrangian descriptions.</li>
<li>Derive the material derivative.</li>
<li>Calculate local and convective acceleration.</li>
<li>Understand the transport terms in Navier–Stokes equations.</li>
</ul>
</div>


<h2>1. Why ordinary derivatives are insufficient</h2>

<p>
In elementary mechanics, a particle position
may depend only on time.
</p>

\[
x=x(t)
\]

<p>Its velocity is</p>

\[
u=\frac{dx}{dt}
\]

<p>
However, fluid properties generally vary with
position as well as time.
</p>

\[
p=p(x,y,z,t)
\]

\[
\rho=\rho(x,y,z,t)
\]

\[
\mathbf{u}=\mathbf{u}(x,y,z,t)
\]

<p>
A pressure sensor at a fixed position may record
changing pressure over time, while two sensors
at different positions may simultaneously record
different pressures.
</p>

<p>
Partial derivatives allow these separate
dependencies to be examined individually.
</p>


<h2>2. Definition of a partial derivative</h2>

<p>Consider a function of two variables:</p>

\[
f=f(x,y)
\]

<p>
The partial derivative with respect to x measures
the rate of change of f as x changes while y
is held constant.
</p>

\[
\boxed{
\frac{\partial f}{\partial x}
=
\lim_{h\to0}
\frac{f(x+h,y)-f(x,y)}{h}
}
\]

<p>Similarly,</p>

\[
\boxed{
\frac{\partial f}{\partial y}
=
\lim_{h\to0}
\frac{f(x,y+h)-f(x,y)}{h}
}
\]

<div class="worked-example">
<h3>Example: Differentiate a multivariable function</h3>

\[
f(x,y)=3x^2y+2xy^2+5y
\]

<h3>Differentiate with respect to x</h3>

<p>Treat y as a constant.</p>

\[
\frac{\partial}{\partial x}(3x^2y)=6xy
\]

\[
\frac{\partial}{\partial x}(2xy^2)=2y^2
\]

\[
\frac{\partial}{\partial x}(5y)=0
\]

<p>Combine the terms:</p>

\[
\boxed{
\frac{\partial f}{\partial x}
=
6xy+2y^2
}
\]

<h3>Differentiate with respect to y</h3>

<p>Now treat x as a constant.</p>

\[
\frac{\partial}{\partial y}(3x^2y)=3x^2
\]

\[
\frac{\partial}{\partial y}(2xy^2)=4xy
\]

\[
\frac{\partial}{\partial y}(5y)=5
\]

\[
\boxed{
\frac{\partial f}{\partial y}
=
3x^2+4xy+5
}
\]

</div>


<h2>3. Geometric interpretation</h2>

<p>
A function of two spatial coordinates can be
represented as a surface.
</p>

\[
z=f(x,y)
\]

<p>
The partial derivative with respect to x is
the slope along a slice of this surface with
constant y.
</p>

<p>
The partial derivative with respect to y is
the slope along a slice with constant x.
</p>

<figure>
<svg viewBox="0 0 650 350" role="img"
aria-label="Schematic surface with coordinate slices">

<g stroke="#64748b" stroke-width="2">
<line x1="130" y1="280" x2="540" y2="280"/>
<line x1="130" y1="280" x2="50" y2="320"/>
<line x1="130" y1="280" x2="130" y2="35"/>
</g>

<g fill="none" stroke="#64748b" opacity="0.55">
<path d="M100 260 Q280 245 500 70"/>
<path d="M120 275 Q300 260 520 85"/>
<path d="M140 290 Q320 275 540 100"/>
<path d="M160 305 Q340 290 560 115"/>
<path d="M100 260 L160 305"/>
<path d="M200 245 L260 290"/>
<path d="M300 210 L360 255"/>
<path d="M400 150 L460 195"/>
<path d="M500 70 L560 115"/>
</g>

<path d="M120 275 Q300 260 520 85"
fill="none" stroke="#4051b5" stroke-width="4"/>

<line x1="300" y1="210" x2="360" y2="255"
stroke="#00897b" stroke-width="4"/>

<circle cx="320" cy="225" r="6" fill="#e69a00"/>

<g font-size="18" fill="currentColor">
<text x="550" y="285">x</text>
<text x="35" y="335">y</text>
<text x="140" y="35">f(x,y)</text>
<text x="330" y="150" fill="#4051b5">Constant y</text>
<text x="365" y="245" fill="#00897b">Constant x</text>
</g>

</svg>
<figcaption>
Partial derivatives measure slopes along
individual coordinate directions.
The surface is schematic.
</figcaption>
</figure>


<h2>4. Second-order partial derivatives</h2>

<p>
A partial derivative can itself be differentiated.
</p>

\[
\frac{\partial^2f}{\partial x^2}
=
\frac{\partial}{\partial x}
\left(
\frac{\partial f}{\partial x}
\right)
\]

<p>Similarly,</p>

\[
\frac{\partial^2f}{\partial y^2}
=
\frac{\partial}{\partial y}
\left(
\frac{\partial f}{\partial y}
\right)
\]

<p>
Second derivatives describe the curvature of
the field in a particular direction.
</p>

<div class="worked-example">

\[
f(x,y)=x^3y+xy^2
\]

<p>First derivative with respect to x:</p>

\[
f_x=3x^2y+y^2
\]

<p>Second derivative:</p>

\[
\boxed{f_{xx}=6xy}
\]

<p>First derivative with respect to y:</p>

\[
f_y=x^3+2xy
\]

<p>Second derivative:</p>

\[
\boxed{f_{yy}=2x}
\]

</div>


<h2>5. Mixed partial derivatives</h2>

<p>
A mixed derivative involves differentiation
with respect to different variables.
</p>

\[
\frac{\partial^2f}{\partial y\partial x}
=
\frac{\partial}{\partial y}
\left(
\frac{\partial f}{\partial x}
\right)
\]

<p>
For sufficiently smooth functions, continuous
second partial derivatives can be interchanged.
</p>

\[
\boxed{
\frac{\partial^2f}{\partial y\partial x}
=
\frac{\partial^2f}{\partial x\partial y}
}
\]

<div class="worked-example">

\[
f=x^3y+xy^2
\]

<p>Differentiate first with respect to x:</p>

\[
f_x=3x^2y+y^2
\]

<p>Then differentiate with respect to y:</p>

\[
\frac{\partial f_x}{\partial y}
=3x^2+2y
\]

<p>Reverse the order:</p>

\[
f_y=x^3+2xy
\]

\[
\frac{\partial f_y}{\partial x}
=3x^2+2y
\]

<p>The mixed derivatives are equal.</p>

</div>


<h2>6. Partial derivatives in wave mechanics</h2>

<p>Consider the velocity potential</p>

\[
\Phi(x,z,t)
=
A\cosh[k(z+d)]
\sin(kx-\omega t)
\]

<p>Assume A, k, d and omega are constants.</p>

<p>Define the wave phase:</p>

\[
\theta=kx-\omega t
\]

<h3>Horizontal velocity</h3>

\[
u=\frac{\partial\Phi}{\partial x}
\]

<p>The hyperbolic term is independent of x.</p>

\[
u=
A\cosh[k(z+d)]
\frac{\partial}{\partial x}\sin\theta
\]

<p>Using the chain rule,</p>

\[
\frac{\partial}{\partial x}\sin\theta
=
k\cos\theta
\]

\[
\boxed{
u=Ak\cosh[k(z+d)]\cos\theta
}
\]

<h3>Vertical velocity</h3>

\[
w=\frac{\partial\Phi}{\partial z}
\]

<p>The phase is independent of z.</p>

\[
\boxed{
w=Ak\sinh[k(z+d)]\sin\theta
}
\]

<h3>Temporal derivative of the potential</h3>

\[
\frac{\partial\Phi}{\partial t}
=
A\cosh[k(z+d)]
\cos\theta(-\omega)
\]

\[
\boxed{
\frac{\partial\Phi}{\partial t}
=
-A\omega\cosh[k(z+d)]\cos\theta
}
\]

<p>
This derivative appears in the unsteady
Bernoulli equation and linear wave pressure.
</p>


<h2>7. Verification of Laplace's equation</h2>

<p>
Differentiate the potential twice with respect to x.
</p>

\[
\frac{\partial^2\Phi}{\partial x^2}
=
-Ak^2\cosh[k(z+d)]\sin\theta
\]

<p>Differentiate twice with respect to z:</p>

\[
\frac{\partial^2\Phi}{\partial z^2}
=
Ak^2\cosh[k(z+d)]\sin\theta
\]

<p>Add the derivatives:</p>

\[
\frac{\partial^2\Phi}{\partial x^2}
+
\frac{\partial^2\Phi}{\partial z^2}
=0
\]

\[
\boxed{\nabla^2\Phi=0}
\]

<p>
The proposed potential satisfies the
two-dimensional Laplace equation.
</p>

<p>
This verifies the governing equation, but a
complete wave solution must also satisfy
the relevant boundary conditions.
</p>


<h2>8. Eulerian and Lagrangian descriptions</h2>

<h3>Lagrangian description</h3>

<p>
The Lagrangian approach follows individual
fluid particles as they move.
</p>

\[
\mathbf{x}=\mathbf{x}(t)
\]

<p>
A property is evaluated along the trajectory
of a selected particle.
</p>

<h3>Eulerian description</h3>

<p>
The Eulerian approach describes the fluid
properties at positions throughout a spatial domain.
</p>

\[
\mathbf{u}=\mathbf{u}(x,y,z,t)
\]

<p>
Most conventional CFD methods use an Eulerian
description of the fluid velocity and pressure.
</p>

<figure>
<svg viewBox="0 0 700 300" role="img"
aria-label="Eulerian sensor compared with Lagrangian particle tracking">

<rect x="20" y="45" width="310" height="210"
rx="8" fill="#1976d2" fill-opacity="0.08"
stroke="#64748b"/>

<rect x="370" y="45" width="310" height="210"
rx="8" fill="#1976d2" fill-opacity="0.08"
stroke="#64748b"/>

<g stroke="#4051b5" stroke-width="2" fill="none">
<path d="M35 100 Q150 70 315 100"/>
<path d="M35 150 Q150 120 315 150"/>
<path d="M35 200 Q150 170 315 200"/>
<path d="M385 100 Q500 70 665 100"/>
<path d="M385 150 Q500 120 665 150"/>
<path d="M385 200 Q500 170 665 200"/>
</g>

<circle cx="175" cy="135" r="12" fill="#e69a00"/>
<line x1="175" y1="135" x2="175" y2="240"
stroke="#64748b" stroke-dasharray="5 4"/>

<g fill="#00897b">
<circle cx="410" cy="145" r="7"/>
<circle cx="490" cy="136" r="9"/>
<circle cx="570" cy="140" r="11"/>
<circle cx="645" cy="147" r="13"/>
</g>

<path d="M410 145 Q520 125 645 147"
stroke="#00897b" stroke-width="2"
stroke-dasharray="5 4" fill="none"/>

<g font-size="17" fill="currentColor">
<text x="95" y="25">Eulerian description</text>
<text x="430" y="25">Lagrangian description</text>
<text x="100" y="275">Fixed observation point</text>
<text x="425" y="275">Moving fluid particle</text>
</g>

</svg>
</figure>

<table>
<thead>
<tr><th>Property</th><th>Eulerian</th><th>Lagrangian</th></tr>
</thead>
<tbody>
<tr><td>Observation</td><td>Spatial locations</td><td>Individual particles</td></tr>
<tr><td>Coordinates</td><td>Field coordinates</td><td>Particle trajectories</td></tr>
<tr><td>Typical use</td><td>Finite-volume CFD</td><td>Particle tracking</td></tr>
<tr><td>Time derivative</td><td>Local change</td><td>Change following a particle</td></tr>
</tbody>
</table>


<h2>9. The multivariable chain rule</h2>

<p>
Consider a scalar fluid property
</p>

\[
f=f(x,y,z,t)
\]

<p>A fluid particle follows a trajectory:</p>

\[
x=x(t),\quad y=y(t),\quad z=z(t)
\]

<p>
The value of f experienced by this particle
can change because of explicit time dependence
and because the particle moves through space.
</p>

<p>Using the multivariable chain rule,</p>

\[
\frac{df}{dt}
=
\frac{\partial f}{\partial t}
+
\frac{\partial f}{\partial x}
\frac{dx}{dt}
\]

\[
+
\frac{\partial f}{\partial y}
\frac{dy}{dt}
+
\frac{\partial f}{\partial z}
\frac{dz}{dt}
\]

<p>The particle velocity components are</p>

\[
\frac{dx}{dt}=u
\]

\[
\frac{dy}{dt}=v
\]

\[
\frac{dz}{dt}=w
\]

<p>Substituting gives</p>

\[
\boxed{
\frac{Df}{Dt}
=
\frac{\partial f}{\partial t}
+
u\frac{\partial f}{\partial x}
+
v\frac{\partial f}{\partial y}
+
w\frac{\partial f}{\partial z}
}
\]

<p>
The capital D notation indicates a derivative
following the motion of a fluid particle.
</p>


<h2>10. The material derivative</h2>

<div class="definition">

\[
\boxed{
\frac{D}{Dt}
=
\frac{\partial}{\partial t}
+
\mathbf{u}\cdot\nabla
}
\]

<p>The material derivative contains two parts:</p>

\[
\underbrace{
\frac{\partial f}{\partial t}
}_{\text{Local change}}
+
\underbrace{
\mathbf{u}\cdot\nabla f
}_{\text{Convective change}}
\]

</div>

<h3>Local change</h3>

<p>
The property changes with time at a fixed
spatial location.
</p>

<h3>Convective change</h3>

<p>
The particle moves into a region where the
property has a different value.
</p>

<div class="engineering-application">
<h3>Physical example: A temperature gradient</h3>

<p>
Imagine water flowing from a cold region into
a warm region. The temperature at every fixed
location remains constant with time.
</p>

\[
\frac{\partial T}{\partial t}=0
\]

<p>
Nevertheless, a moving water particle experiences
a temperature change as it passes through
the spatial temperature gradient.
</p>

\[
\frac{DT}{Dt}
=
\mathbf{u}\cdot\nabla T
\]

<p>
A steady field does not necessarily imply
zero material derivative.
</p>

</div>


<h2>11. Fluid acceleration</h2>

<p>
Apply the material derivative to the velocity vector.
</p>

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

<p>In Cartesian coordinates,</p>

\[
a_x=
\frac{\partial u}{\partial t}
+
u\frac{\partial u}{\partial x}
+
v\frac{\partial u}{\partial y}
+
w\frac{\partial u}{\partial z}
\]

\[
a_y=
\frac{\partial v}{\partial t}
+
u\frac{\partial v}{\partial x}
+
v\frac{\partial v}{\partial y}
+
w\frac{\partial v}{\partial z}
\]

\[
a_z=
\frac{\partial w}{\partial t}
+
u\frac{\partial w}{\partial x}
+
v\frac{\partial w}{\partial y}
+
w\frac{\partial w}{\partial z}
\]

<p>
These expressions form the acceleration terms
in the fluid momentum equations.
</p>


<h2>12. Worked example: Steady accelerating flow</h2>

<div class="worked-example">

<p>
Consider the prescribed one-dimensional
velocity field
</p>

\[
u(x)=2x
\]

<p>where the coefficient has units of inverse seconds.</p>

<h3>Step 1: Local acceleration</h3>

<p>The velocity has no explicit time dependence.</p>

\[
\frac{\partial u}{\partial t}=0
\]

<h3>Step 2: Spatial derivative</h3>

\[
\frac{\partial u}{\partial x}=2
\]

<h3>Step 3: Convective acceleration</h3>

\[
u\frac{\partial u}{\partial x}
=(2x)(2)
\]

\[
=4x
\]

<h3>Step 4: Material acceleration</h3>

\[
\frac{Du}{Dt}=0+4x
\]

<p>At x = 3 m,</p>

\[
\boxed{
\frac{Du}{Dt}=12\ \mathrm{m/s^2}
}
\]

<p>
The flow is steady but accelerating.
A particle moves into regions of greater velocity.
</p>

<p>
This is a prescribed kinematic example.
A strictly one-dimensional incompressible flow
in a constant-area duct could not sustain this
velocity distribution without additional effects.
</p>

</div>


<h2>13. Worked example: Two-dimensional unsteady flow</h2>

<div class="worked-example">

<p>Consider the velocity field</p>

\[
u=2x+t
\]

\[
v=-2y
\]

<p>
The numerical coefficients are understood to carry
the SI units required by the equations.
</p>

<h3>Step 1: Calculate all relevant derivatives</h3>

\[
u_t=1,\quad u_x=2,\quad u_y=0
\]

\[
v_t=0,\quad v_x=0,\quad v_y=-2
\]

<h3>Step 2: Horizontal acceleration</h3>

\[
a_x=u_t+uu_x+vu_y
\]

\[
a_x=1+(2x+t)(2)+(-2y)(0)
\]

\[
\boxed{a_x=1+4x+2t}
\]

<h3>Step 3: Vertical coordinate acceleration</h3>

\[
a_y=v_t+uv_x+vv_y
\]

\[
a_y=0+(2x+t)(0)+(-2y)(-2)
\]

\[
\boxed{a_y=4y}
\]

<h3>Step 4: Evaluate at a selected point</h3>

\[
x=2,\quad y=1,\quad t=3
\]

\[
a_x=1+8+6=15
\]

\[
a_y=4
\]

\[
\boxed{
\mathbf{a}=(15,4)\ \mathrm{m/s^2}
}
\]

</div>


<h2>14. Why linear wave theory neglects convective acceleration</h2>

<p>
The complete fluid acceleration contains
local and convective terms.
</p>

\[
\frac{D\mathbf{u}}{Dt}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

<p>
Suppose the characteristic wave velocity is U,
angular frequency is omega, and wave number is k.
</p>

<p>The local acceleration scales as</p>

\[
a_{\mathrm{local}}\sim\omega U
\]

<p>The convective acceleration scales as</p>

\[
a_{\mathrm{convective}}\sim kU^2
\]

<p>The ratio is approximately</p>

\[
\frac{a_{\mathrm{convective}}}
{a_{\mathrm{local}}}
\sim
\frac{kU}{\omega}
\]

<p>
For linear deep-water gravity waves,
the characteristic orbital velocity is
approximately \(U\sim a\omega\).
</p>

\[
\frac{a_{\mathrm{convective}}}
{a_{\mathrm{local}}}
\sim ka
\]

<p>
When wave steepness is sufficiently small,
convective acceleration is a higher-order effect.
</p>

\[
\boxed{
\frac{D\mathbf{u}}{Dt}
\approx
\frac{\partial\mathbf{u}}{\partial t}
}
\]

<p>
In finite-depth and shallow-water conditions,
additional depth-dependent scaling and
relative wave amplitude must be considered.
Small steepness alone is not a universal
criterion for linear theory.
</p>


<h2>15. Application to pollutant transport</h2>

<p>
Let C represent the concentration of a dissolved
pollutant in a flowing fluid.
</p>

\[
C=C(x,y,z,t)
\]

<p>The concentration change following the fluid is</p>

\[
\frac{DC}{Dt}
=
\frac{\partial C}{\partial t}
+
\mathbf{u}\cdot\nabla C
\]

<p>
For an incompressible flow with constant isotropic
diffusivity and a volumetric concentration source S,
</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+
\mathbf{u}\cdot\nabla C
=
D_m\nabla^2C+S
}
\]

<p>Where:</p>

<ul>
<li>\(D_m\): molecular diffusivity, m²/s.</li>
<li>\(S\): concentration source rate.</li>
<li>\(\nabla^2C\): concentration Laplacian.</li>
</ul>

<p>
The left-hand side represents local accumulation
and advection. The right-hand side represents
diffusion and sources.
</p>

<p>
Sediment particles may additionally experience
settling relative to the carrier fluid.
</p>


<h2>16. Python implementation</h2>

<p>
Symbolic differentiation can help verify
analytical calculations.
</p>

<pre><code>import sympy as sp

x, y, t = sp.symbols(
    "x y t", real=True
)

# Prescribed velocity field
u = 2*x + t
v = -2*y

# Local acceleration
local_x = sp.diff(u, t)
local_y = sp.diff(v, t)

# Convective acceleration
convective_x = (
    u*sp.diff(u, x)
    + v*sp.diff(u, y)
)

convective_y = (
    u*sp.diff(v, x)
    + v*sp.diff(v, y)
)

# Material acceleration
ax = sp.simplify(
    local_x + convective_x
)

ay = sp.simplify(
    local_y + convective_y
)

point = {x: 2, y: 1, t: 3}

print("ax =", ax)
print("ay =", ay)

print("ax at point =", ax.subs(point))
print("ay at point =", ay.subs(point))</code></pre>

<p>Install SymPy if necessary:</p>

<pre><code>python -m pip install sympy</code></pre>


<h2>17. Practice questions</h2>

<h3>Question 1</h3>

\[
f(x,y)=x^2y^3+4x
\]

<p>Calculate both first partial derivatives.</p>

<details>
<summary>Show solution</summary>

\[
\boxed{f_x=2xy^3+4}
\]

\[
\boxed{f_y=3x^2y^2}
\]

</details>

<h3>Question 2</h3>

\[
f=x^2+y^2
\]

<p>Calculate both pure second derivatives.</p>

<details>
<summary>Show solution</summary>

\[
f_x=2x,\qquad f_y=2y
\]

\[
\boxed{f_{xx}=2,\qquad f_{yy}=2}
\]

</details>

<h3>Question 3</h3>

<p>Differentiate the wave elevation with respect
to time at a fixed position.</p>

\[
\eta=a\cos(kx-\omega t)
\]

<details>
<summary>Show solution</summary>

\[
\frac{\partial\eta}{\partial t}
=
-a\sin(kx-\omega t)(-\omega)
\]

\[
\boxed{
\frac{\partial\eta}{\partial t}
=a\omega\sin(kx-\omega t)
}
\]

</details>

<h3>Question 4</h3>

<p>Given the prescribed velocity field</p>

\[
u=3x
\]

<p>calculate the material acceleration at x = 2 m.</p>

<details>
<summary>Show solution</summary>

\[
u_t=0,\qquad u_x=3
\]

\[
\frac{Du}{Dt}
=u u_x
=(3x)(3)=9x
\]

\[
\boxed{a=18\ \mathrm{m/s^2}}
\]

</details>

<h3>Question 5</h3>

<p>A temperature field is prescribed by</p>

\[
T=20+2x+t
\]

<p>A particle moves in the x direction at 3 m/s.
Calculate its material temperature derivative.</p>

<details>
<summary>Show solution</summary>

\[
T_t=1,\qquad T_x=2
\]

\[
\frac{DT}{Dt}=1+3(2)
\]

\[
\boxed{\frac{DT}{Dt}=7\ \mathrm{K/s}}
\]

</details>

<h3>Question 6</h3>

<p>Explain whether steady flow must have zero acceleration.</p>

<details>
<summary>Show solution</summary>

<p>No. Steady flow requires</p>

\[
\frac{\partial\mathbf{u}}{\partial t}=0
\]

<p>but spatial variations may produce</p>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}\ne0
\]

<p>Therefore, the material acceleration may be nonzero.</p>

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Differentiating variables that should be held constant.</li>
<li>Forgetting the inner derivative of a wave phase.</li>
<li>Confusing local and material acceleration.</li>
<li>Assuming steady flow means zero acceleration.</li>
<li>Omitting cross-direction convective terms.</li>
<li>Applying linear wave approximations without checking validity.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\frac{Df}{Dt}
=
\frac{\partial f}{\partial t}
+
\mathbf{u}\cdot\nabla f
\]

\[
\frac{D\mathbf{u}}{Dt}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
\]

\[
\frac{\partial^2f}{\partial x\partial y}
=
\frac{\partial^2f}{\partial y\partial x}
\]

<p>
The final equality requires sufficient smoothness.
</p>

</div>

`
);


/* =========================================================
   CHAPTER 7: GRADIENT AND DIVERGENCE
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Gradient and divergence",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand scalar and vector fields.</li>
<li>Use the differential operator nabla.</li>
<li>Calculate gradients and directional derivatives.</li>
<li>Understand pressure-gradient forces.</li>
<li>Calculate the divergence of a velocity field.</li>
<li>Derive the differential continuity equation.</li>
<li>Understand the divergence theorem and Laplacian.</li>
<li>Connect these operators to finite-volume CFD.</li>
</ul>
</div>


<h2>1. Scalar and vector fields</h2>

<p>
A field assigns a physical quantity to every
position in a specified domain.
</p>

<h3>Scalar field</h3>

\[
p=p(x,y,z,t)
\]

<p>
Each point has a pressure value but pressure
itself has no direction.
</p>

<h3>Vector field</h3>

\[
\mathbf{u}(x,y,z,t)
=
u\mathbf{i}+v\mathbf{j}+w\mathbf{k}
\]

<p>
Each point has a velocity magnitude and direction.
</p>

<figure>
<svg viewBox="0 0 700 300" role="img"
aria-label="Scalar pressure field and vector velocity field">

<defs>
<linearGradient id="grad-pressure">
<stop offset="0%" stop-color="#dbeafe"/>
<stop offset="50%" stop-color="#60a5fa"/>
<stop offset="100%" stop-color="#1e3a8a"/>
</linearGradient>

<marker id="grad-vector-arrow" markerWidth="7"
markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0 L7 3.5 L0 7 Z" fill="#4051b5"/>
</marker>
</defs>

<rect x="20" y="45" width="310" height="210"
fill="url(#grad-pressure)" rx="6"/>

<g stroke="white" opacity="0.7">
<line x1="82" y1="45" x2="82" y2="255"/>
<line x1="144" y1="45" x2="144" y2="255"/>
<line x1="206" y1="45" x2="206" y2="255"/>
<line x1="268" y1="45" x2="268" y2="255"/>
</g>

<rect x="370" y="45" width="310" height="210"
fill="#1976d2" fill-opacity="0.05"
stroke="#64748b" rx="6"/>

<g stroke="#4051b5" stroke-width="2.5"
marker-end="url(#grad-vector-arrow)">
<line x1="390" y1="80" x2="420" y2="80"/>
<line x1="450" y1="80" x2="490" y2="75"/>
<line x1="520" y1="80" x2="565" y2="65"/>
<line x1="590" y1="80" x2="650" y2="60"/>

<line x1="390" y1="130" x2="420" y2="130"/>
<line x1="450" y1="130" x2="490" y2="130"/>
<line x1="520" y1="130" x2="565" y2="125"/>
<line x1="590" y1="130" x2="650" y2="120"/>

<line x1="390" y1="180" x2="420" y2="180"/>
<line x1="450" y1="180" x2="490" y2="180"/>
<line x1="520" y1="180" x2="565" y2="185"/>
<line x1="590" y1="180" x2="650" y2="190"/>

<line x1="390" y1="230" x2="420" y2="230"/>
<line x1="450" y1="230" x2="490" y2="235"/>
<line x1="520" y1="230" x2="565" y2="240"/>
<line x1="590" y1="230" x2="650" y2="245"/>
</g>

<g fill="currentColor" font-size="17">
<text x="95" y="25">Scalar field</text>
<text x="465" y="25">Vector field</text>
<text x="25" y="280">Low pressure</text>
<text x="220" y="280">High pressure</text>
<text x="420" y="280">Velocity vectors</text>
</g>

</svg>
<figcaption>
Scalar fields assign values to locations.
Vector fields additionally assign directions.
</figcaption>
</figure>


<h2>2. The nabla operator</h2>

<p>
The symbol nabla represents a vector differential
operator in Cartesian coordinates.
</p>

\[
\boxed{
\nabla
=
\mathbf{i}\frac{\partial}{\partial x}
+
\mathbf{j}\frac{\partial}{\partial y}
+
\mathbf{k}\frac{\partial}{\partial z}
}
\]

<p>
It is not an ordinary vector of numerical values.
Its components perform differentiation.
</p>

<p>Three important operations are</p>

<table>
<thead>
<tr><th>Operation</th><th>Notation</th><th>Result</th></tr>
</thead>
<tbody>
<tr><td>Gradient of scalar</td><td>\(\nabla f\)</td><td>Vector</td></tr>
<tr><td>Divergence of vector</td><td>\(\nabla\cdot\mathbf{u}\)</td><td>Scalar</td></tr>
<tr><td>Curl of vector</td><td>\(\nabla\times\mathbf{u}\)</td><td>Vector</td></tr>
<tr><td>Scalar Laplacian</td><td>\(\nabla^2f\)</td><td>Scalar</td></tr>
</tbody>
</table>


<h2>3. Gradient of a scalar field</h2>

<p>
The gradient describes the spatial rate of change
of a scalar field.
</p>

\[
\boxed{
\nabla f
=
\frac{\partial f}{\partial x}\mathbf{i}
+
\frac{\partial f}{\partial y}\mathbf{j}
+
\frac{\partial f}{\partial z}\mathbf{k}
}
\]

<p>
At a point where the gradient is nonzero,
its direction is the direction of steepest
increase of the scalar field.
</p>

<p>
Its magnitude is the maximum directional
rate of increase per unit distance.
</p>

<div class="worked-example">

\[
f(x,y,z)=x^2+3y^2+2z
\]

<p>Calculate the individual derivatives:</p>

\[
f_x=2x
\]

\[
f_y=6y
\]

\[
f_z=2
\]

<p>Therefore,</p>

\[
\boxed{
\nabla f=(2x,6y,2)
}
\]

<p>At the point (1,2,3),</p>

\[
\nabla f=(2,12,2)
\]

<p>Its magnitude is</p>

\[
|\nabla f|
=
\sqrt{4+144+4}
\]

\[
\boxed{|\nabla f|=\sqrt{152}\approx12.33}
\]

</div>


<h2>4. Gradient and contour lines</h2>

<p>
A contour line connects points having the same
scalar value.
</p>

<p>Along a contour,</p>

\[
df=0
\]

<p>For a two-dimensional field,</p>

\[
df=f_x\,dx+f_y\,dy
\]

<p>In vector form,</p>

\[
df=\nabla f\cdot d\mathbf{r}
\]

<p>Since df is zero along the contour,</p>

\[
\nabla f\cdot d\mathbf{r}=0
\]

<p>
Therefore, the gradient is perpendicular to
the local contour direction wherever the
gradient is nonzero.
</p>

<figure>
<svg viewBox="0 0 650 340" role="img"
aria-label="Gradient vectors perpendicular to circular contours">

<defs>
<marker id="grad-contour-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#00897b"/>
</marker>
</defs>

<g fill="none" stroke="#4051b5" stroke-width="2">
<circle cx="270" cy="170" r="35"/>
<circle cx="270" cy="170" r="70"/>
<circle cx="270" cy="170" r="105"/>
<circle cx="270" cy="170" r="140"/>
</g>

<g stroke="#00897b" stroke-width="3"
marker-end="url(#grad-contour-arrow)">
<line x1="340" y1="170" x2="400" y2="170"/>
<line x1="270" y1="100" x2="270" y2="40"/>
<line x1="200" y1="170" x2="140" y2="170"/>
<line x1="270" y1="240" x2="270" y2="300"/>
<line x1="344.25" y1="95.75" x2="390" y2="50"/>
</g>

<g font-size="17" fill="currentColor">
<text x="285" y="165">1</text>
<text x="320" y="155">4</text>
<text x="355" y="150">9</text>
<text x="390" y="145">16</text>
<text x="435" y="110" fill="#00897b">Gradient</text>
<text x="435" y="135">points towards</text>
<text x="435" y="160">increasing values</text>
</g>

</svg>
<figcaption>
Circular contours of a radial quadratic field.
The gradient points radially outwards.
</figcaption>
</figure>


<h2>5. Directional derivative</h2>

<p>
The gradient can be used to calculate the rate
of change of a scalar in any selected direction.
</p>

<p>Let the unit direction vector be</p>

\[
\hat{\mathbf{n}}
\]

<p>The directional derivative is</p>

\[
\boxed{
\frac{\partial f}{\partial n}
=
\nabla f\cdot\hat{\mathbf{n}}
}
\]

<div class="worked-example">

<p>Consider a pressure gradient</p>

\[
\nabla p=(100,200,0)\ \mathrm{Pa/m}
\]

<p>and direction vector</p>

\[
\hat{\mathbf{n}}
=
(0.6,0.8,0)
\]

<p>The directional pressure derivative is</p>

\[
\frac{\partial p}{\partial n}
=
100(0.6)+200(0.8)
\]

\[
\boxed{
\frac{\partial p}{\partial n}
=
220\ \mathrm{Pa/m}
}
\]

</div>


<h2>6. Pressure gradient and fluid acceleration</h2>

<p>
Pressure acts normally on the surfaces of a
small fluid element.
</p>

<p>
If the pressure on one side is greater than
the pressure on the opposite side, a net
pressure force is produced.
</p>

<p>Consider an element of dimensions</p>

\[
dx,\quad dy,\quad dz
\]

<p>The pressure force on its left face is</p>

\[
F_{\mathrm{left}}=p\,dy\,dz
\]

<p>On the right face, using a first-order expansion,</p>

\[
p_{\mathrm{right}}
\approx
p+\frac{\partial p}{\partial x}dx
\]

<p>The net force in the x direction is</p>

\[
F_x
=
p\,dy\,dz
-
\left(
p+\frac{\partial p}{\partial x}dx
\right)dy\,dz
\]

<p>Cancel the common pressure terms:</p>

\[
F_x=
-\frac{\partial p}{\partial x}
dx\,dy\,dz
\]

<p>The element volume is</p>

\[
dV=dx\,dy\,dz
\]

<p>Therefore, pressure force per unit volume is</p>

\[
\frac{F_x}{dV}
=
-\frac{\partial p}{\partial x}
\]

<p>Extending to three dimensions gives</p>

\[
\boxed{
\mathbf{f}_p=-\nabla p
}
\]

<p>Dividing by density gives the pressure contribution
to acceleration:</p>

\[
\boxed{
\mathbf{a}_p
=
-\frac1\rho\nabla p
}
\]

<div class="worked-example">

<p>
Water of density 1000 kg/m³ experiences
a pressure gradient
</p>

\[
\nabla p=(-500,0,0)\ \mathrm{Pa/m}
\]

\[
\mathbf{a}_p
=
-\frac{1}{1000}(-500,0,0)
\]

\[
\boxed{
\mathbf{a}_p=(0.5,0,0)\ \mathrm{m/s^2}
}
\]

<p>
Pressure forces act towards lower pressure.
The total acceleration may also contain
gravity, viscous and other force contributions.
</p>

</div>


<h2>7. Hydrostatic equilibrium</h2>

<p>
For a stationary fluid, the acceleration is zero.
The pressure force balances the gravitational
body force.
</p>

\[
0=-\nabla p+\rho\mathbf{g}
\]

<p>Therefore,</p>

\[
\nabla p=\rho\mathbf{g}
\]

<p>For an upward-positive z coordinate,</p>

\[
\mathbf{g}=-g\mathbf{k}
\]

\[
\boxed{
\frac{\partial p}{\partial z}=-\rho g
}
\]

<p>
The hydrostatic pressure equation is therefore
a particular case of the general momentum balance.
</p>


<h2>8. Divergence of a vector field</h2>

<p>
Divergence measures the net outward flux of a
vector field per unit volume in the limit
of an infinitesimal control volume.
</p>

\[
\boxed{
\nabla\cdot\mathbf{u}
=
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
}
\]

<p>For a velocity field, divergence has units</p>

\[
\frac{\mathrm{m/s}}{\mathrm{m}}
=
\mathrm{s^{-1}}
\]

<h3>Physical interpretation</h3>

<table>
<thead>
<tr><th>Divergence</th><th>Local interpretation</th></tr>
</thead>
<tbody>
<tr><td>Positive</td><td>Net outward volumetric flux</td></tr>
<tr><td>Negative</td><td>Net inward volumetric flux</td></tr>
<tr><td>Zero</td><td>No net volumetric expansion</td></tr>
</tbody>
</table>

<figure>
<svg viewBox="0 0 720 270" role="img"
aria-label="Positive negative and zero divergence fields">

<defs>
<marker id="div-arrow" markerWidth="7"
markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0 L7 3.5 L0 7 Z" fill="#4051b5"/>
</marker>
</defs>

<g fill="#1976d2" fill-opacity="0.04"
stroke="#64748b" stroke-dasharray="4 4">
<rect x="35" y="40" width="190" height="180"/>
<rect x="265" y="40" width="190" height="180"/>
<rect x="495" y="40" width="190" height="180"/>
</g>

<g stroke="#4051b5" stroke-width="3"
marker-end="url(#div-arrow)">

<line x1="130" y1="115" x2="130" y2="55"/>
<line x1="130" y1="145" x2="130" y2="205"/>
<line x1="115" y1="130" x2="50" y2="130"/>
<line x1="145" y1="130" x2="210" y2="130"/>
<line x1="115" y1="115" x2="65" y2="65"/>
<line x1="145" y1="145" x2="195" y2="195"/>

<line x1="360" y1="55" x2="360" y2="115"/>
<line x1="360" y1="205" x2="360" y2="145"/>
<line x1="280" y1="130" x2="345" y2="130"/>
<line x1="440" y1="130" x2="375" y2="130"/>
<line x1="295" y1="65" x2="345" y2="115"/>
<line x1="425" y1="195" x2="375" y2="145"/>

<line x1="510" y1="80" x2="670" y2="80"/>
<line x1="510" y1="130" x2="670" y2="130"/>
<line x1="510" y1="180" x2="670" y2="180"/>

</g>

<g fill="currentColor" font-size="17">
<text x="55" y="245">Positive divergence</text>
<text x="280" y="245">Negative divergence</text>
<text x="535" y="245">Zero divergence</text>
</g>

</svg>
<figcaption>
Illustrative local vector-field patterns.
Zero divergence does not require zero velocity.
</figcaption>
</figure>


<h2>9. Worked examples of divergence</h2>

<div class="worked-example">
<h3>Example 1: Expanding field</h3>

\[
\mathbf{u}=(2x,3y,4z)
\]

\[
\nabla\cdot\mathbf{u}
=
2+3+4
\]

\[
\boxed{\nabla\cdot\mathbf{u}=9\ \mathrm{s^{-1}}}
\]

<p>The field has positive divergence.</p>

</div>

<div class="worked-example">
<h3>Example 2: Incompressible deformation</h3>

\[
\mathbf{u}=(2x,-2y,0)
\]

\[
\nabla\cdot\mathbf{u}
=
2-2+0
\]

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

<p>
The fluid can stretch in one direction and
contract in another without changing its volume.
</p>

</div>


<h2>10. Derivation of the continuity equation</h2>

<p>
The continuity equation expresses conservation
of mass.
</p>

<p>Consider a stationary rectangular control volume:</p>

\[
dV=dx\,dy\,dz
\]

<p>The mass contained inside it is</p>

\[
m=\rho\,dV
\]

<p>The rate of mass accumulation is</p>

\[
\frac{\partial\rho}{\partial t}dV
\]

<h3>Mass flux in the x direction</h3>

<p>Mass entering the left face per unit time is</p>

\[
\dot m_{\mathrm{in},x}
=
\rho u\,dy\,dz
\]

<p>Mass leaving the right face is approximately</p>

\[
\dot m_{\mathrm{out},x}
=
\left[
\rho u+
\frac{\partial(\rho u)}{\partial x}dx
\right]dy\,dz
\]

<p>The net outward mass flow is</p>

\[
\dot m_{\mathrm{net},x}
=
\frac{\partial(\rho u)}{\partial x}dV
\]

<p>Repeating the calculation in y and z gives</p>

\[
\dot m_{\mathrm{net}}
=
\left[
\frac{\partial(\rho u)}{\partial x}
+
\frac{\partial(\rho v)}{\partial y}
+
\frac{\partial(\rho w)}{\partial z}
\right]dV
\]

<p>Conservation of mass requires</p>

\[
\text{Accumulation}+\text{Net outward flux}=0
\]

<p>Substituting,</p>

\[
\frac{\partial\rho}{\partial t}dV
+
\left[
\frac{\partial(\rho u)}{\partial x}
+
\frac{\partial(\rho v)}{\partial y}
+
\frac{\partial(\rho w)}{\partial z}
\right]dV
=0
\]

<p>Divide by the nonzero control-volume size:</p>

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

<p>The compact vector form is</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})=0
}
\]


<h2>11. Incompressible continuity equation</h2>

<p>Apply the product rule to the mass flux:</p>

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

<p>The first two terms form the material derivative:</p>

\[
\boxed{
\frac{D\rho}{Dt}
+
\rho\nabla\cdot\mathbf{u}=0
}
\]

<p>
For incompressible material motion, density
does not change following a particle.
</p>

\[
\frac{D\rho}{Dt}=0
\]

<p>For nonzero density,</p>

\[
\boxed{\nabla\cdot\mathbf{u}=0}
\]

<p>In Cartesian coordinates,</p>

\[
\boxed{
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}=0
}
\]

<p>
Constant density everywhere is sufficient for
this result, but incompressible flows can also
contain spatial density variations.
</p>


<h2>12. Worked example: Find an unknown velocity component</h2>

<div class="worked-example">

<p>Consider a two-dimensional incompressible flow:</p>

\[
u=3x^2
\]

<p>Find v if v = 0 along y = 0.</p>

<h3>Step 1: Apply continuity</h3>

\[
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}=0
\]

<h3>Step 2: Differentiate the known component</h3>

\[
\frac{\partial u}{\partial x}=6x
\]

<h3>Step 3: Rearrange</h3>

\[
\frac{\partial v}{\partial y}=-6x
\]

<h3>Step 4: Integrate with respect to y</h3>

\[
v=-6xy+F(x)
\]

<p>
The integration constant can depend on x because
the integration was performed with respect to y.
</p>

<h3>Step 5: Apply the boundary condition</h3>

\[
v(x,0)=F(x)=0
\]

\[
\boxed{v=-6xy}
\]

<h3>Step 6: Verify continuity</h3>

\[
u_x+v_y=6x-6x=0
\]

</div>


<h2>13. The divergence theorem</h2>

<p>
The divergence theorem connects the local
divergence inside a volume with the total
outward flux through its closed boundary.
</p>

\[
\boxed{
\int_V\nabla\cdot\mathbf{F}\,dV
=
\oint_S
\mathbf{F}\cdot\hat{\mathbf{n}}\,dA
}
\]

<p>
Here S is the closed boundary of V and
the normal points outwards.
</p>

<p>
The theorem requires a sufficiently regular
field and domain.
</p>

<div class="worked-example">

<p>Consider the vector field</p>

\[
\mathbf{F}=(x,y,z)
\]

<p>inside a unit cube.</p>

<p>Its divergence is</p>

\[
\nabla\cdot\mathbf{F}=1+1+1=3
\]

<p>Integrating over the unit volume gives</p>

\[
\int_V3\,dV=3
\]

<p>
The three faces at x = 1, y = 1 and z = 1
each contribute an outward flux of one.
</p>

<p>
The other three faces have zero normal flux.
</p>

\[
\oint_S\mathbf{F}\cdot\hat{\mathbf{n}}\,dA
=1+1+1
\]

\[
\boxed{\text{Total outward flux}=3}
\]

</div>


<h2>14. Application to finite-volume CFD</h2>

<p>
Finite-volume methods integrate conservation
equations over discrete control volumes.
</p>

<p>For incompressible continuity,</p>

\[
\int_V\nabla\cdot\mathbf{u}\,dV=0
\]

<p>Apply the divergence theorem:</p>

\[
\oint_S\mathbf{u}\cdot\hat{\mathbf{n}}\,dA=0
\]

<p>Approximate the surface integral using cell faces:</p>

\[
\boxed{
\sum_f
\mathbf{u}_f\cdot\mathbf{S}_f=0
}
\]

<p>Where:</p>

<ul>
<li>\(\mathbf{u}_f\): velocity at a cell face.</li>
<li>\(\mathbf{S}_f\): outward face-area vector.</li>
<li>\(\mathbf{u}_f\cdot\mathbf{S}_f\): volumetric face flux.</li>
</ul>

<figure>
<svg viewBox="0 0 650 340" role="img"
aria-label="Finite volume cell and outward face fluxes">

<defs>
<marker id="fv-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
</defs>

<rect x="220" y="80" width="210" height="180"
fill="#4051b5" fill-opacity="0.08"
stroke="#4051b5" stroke-width="3"/>

<circle cx="325" cy="170" r="6" fill="#4051b5"/>

<g stroke="#4051b5" stroke-width="3"
marker-end="url(#fv-arrow)">
<line x1="220" y1="170" x2="100" y2="170"/>
<line x1="430" y1="170" x2="550" y2="170"/>
<line x1="325" y1="80" x2="325" y2="20"/>
<line x1="325" y1="260" x2="325" y2="320"/>
</g>

<g fill="currentColor" font-size="18">
<text x="300" y="195">Cell P</text>
<text x="100" y="150">West</text>
<text x="495" y="150">East</text>
<text x="345" y="35">North</text>
<text x="345" y="315">South</text>
<text x="240" y="115">Control volume</text>
</g>

</svg>
<figcaption>
Outward face normals define the signs of fluxes.
An inward velocity produces a negative outward flux.
</figcaption>
</figure>

<div class="worked-example">
<h3>Example: Cell mass conservation</h3>

<p>
The signed outward volumetric face fluxes of
a two-dimensional control volume are
</p>

\[
Q_W=-0.5
\]

\[
Q_E=0.3
\]

\[
Q_N=0.1
\]

<p>All fluxes have units of cubic metres per second.</p>

<p>Determine the south-face flux.</p>

\[
Q_W+Q_E+Q_N+Q_S=0
\]

\[
-0.5+0.3+0.1+Q_S=0
\]

\[
\boxed{Q_S=0.1\ \mathrm{m^3/s}}
\]

<p>
The positive result represents outward flow.
</p>

</div>


<h2>15. The Laplacian operator</h2>

<p>
The scalar Laplacian is the divergence
of the gradient.
</p>

\[
\nabla^2f=\nabla\cdot(\nabla f)
\]

<p>In Cartesian coordinates,</p>

\[
\boxed{
\nabla^2f
=
\frac{\partial^2f}{\partial x^2}
+
\frac{\partial^2f}{\partial y^2}
+
\frac{\partial^2f}{\partial z^2}
}
\]

<div class="worked-example">

\[
f=x^2+2y^2+3z^2
\]

<p>Calculate the second derivatives:</p>

\[
f_{xx}=2
\]

\[
f_{yy}=4
\]

\[
f_{zz}=6
\]

\[
\boxed{\nabla^2f=12}
\]

</div>

<h3>Physical significance</h3>

<p>The Laplacian appears in:</p>

<ul>
<li>Molecular diffusion of concentration.</li>
<li>Heat conduction.</li>
<li>Viscous momentum diffusion.</li>
<li>Potential flow.</li>
<li>Pressure Poisson equations.</li>
</ul>


<h2>16. Laplace and Poisson equations</h2>

<h3>Laplace equation</h3>

\[
\boxed{\nabla^2\Phi=0}
\]

<p>
For incompressible potential flow,
</p>

\[
\mathbf{u}=\nabla\Phi
\]

<p>Continuity requires</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Substitute the potential representation:</p>

\[
\nabla\cdot(\nabla\Phi)=0
\]

\[
\boxed{\nabla^2\Phi=0}
\]

<h3>Poisson equation</h3>

\[
\boxed{\nabla^2f=S}
\]

<p>
A nonzero source term distinguishes a Poisson
equation from a Laplace equation.
</p>

<p>
Pressure equations in incompressible CFD often
take a Poisson-type form as a consequence
of enforcing mass conservation.
</p>


<h2>17. Connection to the Navier–Stokes equations</h2>

<p>
For an incompressible Newtonian fluid with
constant density and viscosity,
</p>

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

<table>
<thead>
<tr><th>Term</th><th>Physical meaning</th></tr>
</thead>
<tbody>
<tr><td>\(\rho\mathbf{u}_t\)</td><td>Local inertia</td></tr>
<tr><td>\(\rho(\mathbf{u}\cdot\nabla)\mathbf{u}\)</td><td>Convective inertia</td></tr>
<tr><td>\(-\nabla p\)</td><td>Pressure force per volume</td></tr>
<tr><td>\(\mu\nabla^2\mathbf{u}\)</td><td>Viscous force per volume</td></tr>
<tr><td>\(\rho\mathbf{g}\)</td><td>Gravitational force per volume</td></tr>
</tbody>
</table>

<p>These momentum equations are coupled with</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>
The complete solution also requires appropriate
initial and boundary conditions.
</p>


<h2>18. Python implementation</h2>

<pre><code>import sympy as sp

x, y, z = sp.symbols("x y z")

# Scalar field
p = x**2 + 3*y**2 + 2*z

# Gradient
grad_p = sp.Matrix([
    sp.diff(p, x),
    sp.diff(p, y),
    sp.diff(p, z)
])

# Velocity field
u = 2*x
v = -2*y
w = 0

# Divergence
div_u = (
    sp.diff(u, x)
    + sp.diff(v, y)
    + sp.diff(w, z)
)

# Scalar Laplacian
laplacian_p = sum(
    sp.diff(p, q, 2)
    for q in [x, y, z]
)

print("Pressure gradient:", grad_p)
print("Velocity divergence:", div_u)
print("Pressure Laplacian:", laplacian_p)

assert sp.simplify(div_u) == 0</code></pre>


<h2>19. Practice questions</h2>

<h3>Question 1 — Gradient</h3>

\[
f=3x^2+2y^2+z
\]

<details>
<summary>Show solution</summary>

\[
\boxed{\nabla f=(6x,4y,1)}
\]

</details>

<h3>Question 2 — Divergence</h3>

\[
\mathbf{u}=(4x,-3y,-z)
\]

<p>Determine whether the field is divergence-free.</p>

<details>
<summary>Show solution</summary>

\[
\nabla\cdot\mathbf{u}
=4-3-1=0
\]

<p>The field satisfies incompressible continuity.</p>

</details>

<h3>Question 3 — Laplacian</h3>

\[
f=x^2-y^2
\]

<details>
<summary>Show solution</summary>

\[
f_{xx}=2
\]

\[
f_{yy}=-2
\]

\[
\boxed{\nabla^2f=0}
\]

<p>The function is harmonic.</p>

</details>

<h3>Question 4 — Pressure acceleration</h3>

<p>Water experiences a pressure gradient of
2000 Pa/m in the positive x direction.
Calculate the pressure contribution to acceleration
for density 1000 kg/m³.</p>

<details>
<summary>Show solution</summary>

\[
a_{p,x}=-\frac{2000}{1000}
\]

\[
\boxed{a_{p,x}=-2\ \mathrm{m/s^2}}
\]

</details>

<h3>Question 5 — Continuity</h3>

<p>For a two-dimensional incompressible flow,</p>

\[
u=5x
\]

<p>Find v if v = 0 at y = 0.</p>

<details>
<summary>Show solution</summary>

\[
u_x+v_y=0
\]

\[
5+v_y=0
\]

\[
v=-5y+F(x)
\]

<p>The boundary condition gives F(x) = 0.</p>

\[
\boxed{v=-5y}
\]

</details>

<h3>Question 6 — Finite-volume flux</h3>

<p>A cell has an inflow of 0.8 m³/s and
two outflows of 0.3 m³/s and 0.2 m³/s.
Find the additional outflow required for
incompressible conservation.</p>

<details>
<summary>Show solution</summary>

\[
-0.8+0.3+0.2+Q=0
\]

\[
\boxed{Q=0.3\ \mathrm{m^3/s}}
\]

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Confusing gradient with divergence.</li>
<li>Forgetting the negative sign of pressure force.</li>
<li>Confusing volumetric flux with mass flux.</li>
<li>Assuming divergence-free flow has zero velocity.</li>
<li>Omitting density derivatives in compressible continuity.</li>
<li>Using Cartesian differential formulas in cylindrical coordinates without modification.</li>
<li>Forgetting the outward-normal sign convention.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\nabla f=(f_x,f_y,f_z)
\]

\[
\nabla\cdot\mathbf{u}=u_x+v_y+w_z
\]

\[
\frac{\partial\rho}{\partial t}
+\nabla\cdot(\rho\mathbf{u})=0
\]

\[
\nabla\cdot\mathbf{u}=0
\quad\text{for incompressible motion}
\]

\[
\nabla^2f=f_{xx}+f_{yy}+f_{zz}
\]

\[
\int_V\nabla\cdot\mathbf{F}\,dV
=
\oint_S\mathbf{F}\cdot\hat{\mathbf{n}}\,dA
\]

</div>

`
);


/* =========================================================
   CHAPTER 8: CURL
========================================================= */

registerLesson(
    "Mathematical Foundations",
    "Curl",
    String.raw`

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the local rotational behaviour of vector fields.</li>
<li>Calculate curl in Cartesian coordinates.</li>
<li>Distinguish vorticity from angular velocity.</li>
<li>Understand rigid-body rotation and shear flow.</li>
<li>Calculate circulation.</li>
<li>Apply Stokes' theorem.</li>
<li>Understand irrotational and potential flow.</li>
<li>Recognise the importance of vorticity in CFD and hydrodynamics.</li>
</ul>
</div>


<h2>1. Physical meaning of curl</h2>

<p>
Divergence describes local volumetric expansion
or contraction. Curl describes local rotational
behaviour of a vector field.
</p>

<p>
Imagine placing a sufficiently small idealised
paddle wheel inside a flowing fluid.
</p>

<p>
The tendency of the surrounding velocity field
to rotate the wheel is related to the local curl.
</p>

<p>
Fluid particles can move along curved paths
without the local fluid motion necessarily
having nonzero vorticity.
</p>


<h2>2. Mathematical definition</h2>

<p>For a vector field</p>

\[
\mathbf{u}=(u,v,w)
\]

<p>The curl is defined as</p>

\[
\boxed{
\nabla\times\mathbf{u}
=
\begin{vmatrix}
\mathbf{i}&\mathbf{j}&\mathbf{k}\\
\partial/\partial x&
\partial/\partial y&
\partial/\partial z\\
u&v&w
\end{vmatrix}
}
\]

<p>Expand the determinant:</p>

\[
\nabla\times\mathbf{u}
=
\left(
\frac{\partial w}{\partial y}
-
\frac{\partial v}{\partial z}
\right)\mathbf{i}
\]

\[
+
\left(
\frac{\partial u}{\partial z}
-
\frac{\partial w}{\partial x}
\right)\mathbf{j}
\]

\[
+
\left(
\frac{\partial v}{\partial x}
-
\frac{\partial u}{\partial y}
\right)\mathbf{k}
\]

<p>The result is a vector.</p>


<h2>3. Vorticity</h2>

<p>
The curl of the fluid velocity is called vorticity.
</p>

\[
\boxed{
\boldsymbol{\omega}
=
\nabla\times\mathbf{u}
}
\]

<p>Its SI unit is inverse seconds:</p>

\[
[\boldsymbol{\omega}]=\mathrm{s^{-1}}
\]

<p>
The local angular velocity associated with the
antisymmetric part of the velocity gradient is
one-half of the vorticity.
</p>

\[
\boxed{
\boldsymbol{\Omega}
=
\frac12\boldsymbol{\omega}
}
\]

<p>
Vorticity and angular velocity are therefore
related but not identical.
</p>

<div class="warning">
<h3>Notation</h3>

<p>
The symbol omega is also commonly used for
wave angular frequency. Bold omega in this
chapter denotes the vorticity vector.
The physical meaning must be determined
from the context.
</p>

</div>


<h2>4. Two-dimensional vorticity</h2>

<p>Consider a planar velocity field</p>

\[
\mathbf{u}=(u(x,y),v(x,y),0)
\]

<p>There is no dependence on z.</p>

<p>The x and y components of curl vanish.</p>

\[
\omega_x=0,\qquad\omega_y=0
\]

<p>The remaining component is</p>

\[
\boxed{
\omega_z
=
\frac{\partial v}{\partial x}
-
\frac{\partial u}{\partial y}
}
\]

<p>
In a right-handed coordinate system,
positive z-directed vorticity corresponds
to counterclockwise local rotation when
viewed from the positive z side.
</p>


<h2>5. Rigid-body rotation</h2>

<p>
Consider a fluid rotating about the z axis
with constant angular velocity Omega.
</p>

\[
u=-\Omega y
\]

\[
v=\Omega x
\]

\[
w=0
\]

<figure>
<svg viewBox="0 0 650 360" role="img"
aria-label="Rigid-body rotational velocity field">

<defs>
<marker id="curl-rotation-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
</defs>

<g fill="none" stroke="#64748b" opacity="0.45">
<circle cx="270" cy="180" r="50"/>
<circle cx="270" cy="180" r="95"/>
<circle cx="270" cy="180" r="140"/>
</g>

<g stroke="#4051b5" stroke-width="3"
marker-end="url(#curl-rotation-arrow)">

<line x1="410" y1="180" x2="410" y2="90"/>
<line x1="270" y1="40" x2="180" y2="40"/>
<line x1="130" y1="180" x2="130" y2="270"/>
<line x1="270" y1="320" x2="360" y2="320"/>

<line x1="365" y1="180" x2="365" y2="120"/>
<line x1="270" y1="85" x2="210" y2="85"/>
<line x1="175" y1="180" x2="175" y2="240"/>
<line x1="270" y1="275" x2="330" y2="275"/>

<line x1="320" y1="180" x2="320" y2="150"/>
<line x1="270" y1="130" x2="240" y2="130"/>
<line x1="220" y1="180" x2="220" y2="210"/>
<line x1="270" y1="230" x2="300" y2="230"/>

</g>

<circle cx="270" cy="180" r="10"
fill="none" stroke="#e69a00" stroke-width="3"/>

<circle cx="270" cy="180" r="3" fill="#e69a00"/>

<g font-size="18" fill="currentColor">
<text x="445" y="110">Tangential speed</text>
<text x="445" y="135">increases with radius</text>
<text x="445" y="200" fill="#e69a00">Vorticity points</text>
<text x="445" y="225" fill="#e69a00">out of the plane</text>
</g>

</svg>
<figcaption>
Rigid-body rotation has tangential speed
proportional to distance from the rotation axis.
</figcaption>
</figure>

<h3>Step 1: Differentiate v with respect to x</h3>

\[
\frac{\partial v}{\partial x}=\Omega
\]

<h3>Step 2: Differentiate u with respect to y</h3>

\[
\frac{\partial u}{\partial y}=-\Omega
\]

<h3>Step 3: Calculate vorticity</h3>

\[
\omega_z
=
\Omega-(-\Omega)
\]

\[
\boxed{\omega_z=2\Omega}
\]

<p>Therefore,</p>

\[
\boxed{
\boldsymbol{\omega}
=
2\Omega\mathbf{k}
}
\]

<h3>Check divergence</h3>

\[
\nabla\cdot\mathbf{u}
=
\frac{\partial(-\Omega y)}{\partial x}
+
\frac{\partial(\Omega x)}{\partial y}
\]

\[
=0+0=0
\]

<p>
Rigid-body rotation is divergence-free but
has nonzero vorticity.
</p>


<h2>6. Vorticity in simple shear flow</h2>

<p>Consider a horizontal velocity field</p>

\[
u=Sy
\]

\[
v=0
\]

<p>where S is a constant shear rate.</p>

<figure>
<svg viewBox="0 0 650 330" role="img"
aria-label="Linear shear flow producing local rotation">

<defs>
<marker id="curl-shear-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#4051b5"/>
</marker>
<marker id="curl-shear-rotation" markerWidth="7"
markerHeight="7" refX="6" refY="3.5" orient="auto">
<path d="M0 0 L7 3.5 L0 7 Z" fill="#e69a00"/>
</marker>
</defs>

<line x1="70" y1="290" x2="590" y2="290"
stroke="#64748b" stroke-width="5"/>

<line x1="100" y1="290" x2="100" y2="30"
stroke="#64748b" stroke-width="2"/>

<g stroke="#4051b5" stroke-width="3"
marker-end="url(#curl-shear-arrow)">
<line x1="100" y1="250" x2="160" y2="250"/>
<line x1="100" y1="210" x2="220" y2="210"/>
<line x1="100" y1="170" x2="280" y2="170"/>
<line x1="100" y1="130" x2="340" y2="130"/>
<line x1="100" y1="90" x2="400" y2="90"/>
<line x1="100" y1="50" x2="460" y2="50"/>
</g>

<circle cx="400" cy="170" r="45"
fill="#e69a00" fill-opacity="0.08"
stroke="#e69a00" stroke-width="2"/>

<path d="M400 135 A35 35 0 1 1 365 170"
fill="none" stroke="#e69a00" stroke-width="3"
marker-end="url(#curl-shear-rotation)"/>

<g font-size="18" fill="currentColor">
<text x="80" y="25">y</text>
<text x="565" y="315">x</text>
<text x="470" y="60">u = Sy</text>
<text x="460" y="175">Local rotation</text>
<text x="130" y="315">Stationary wall</text>
</g>

</svg>
<figcaption>
A velocity gradient across a shear layer produces
nonzero vorticity even when the streamlines are straight.
</figcaption>
</figure>

<p>Calculate the divergence:</p>

\[
\nabla\cdot\mathbf{u}
=
u_x+v_y=0
\]

<p>Calculate the vorticity:</p>

\[
\omega_z=v_x-u_y
\]

\[
=0-S
\]

\[
\boxed{\omega_z=-S}
\]

<p>The local angular velocity is</p>

\[
\boxed{\Omega_z=-\frac{S}{2}}
\]

<p>
Simple shear contains both deformation and local
rotation. It is not pure rigid-body rotation.
</p>


<h2>7. Worked example: Boundary-layer vorticity</h2>

<div class="worked-example">

<p>
Consider an illustrative velocity profile
near a stationary wall:
</p>

\[
u(y)=U_\infty
\left(1-e^{-y/\delta}\right)
\]

\[
v=0
\]

<p>where</p>

\[
U_\infty=2\ \mathrm{m/s}
\]

\[
\delta=0.02\ \mathrm{m}
\]

<p>Differentiate the horizontal velocity:</p>

\[
\frac{du}{dy}
=
\frac{U_\infty}{\delta}
e^{-y/\delta}
\]

<p>The vorticity is</p>

\[
\boxed{
\omega_z
=
-\frac{U_\infty}{\delta}
e^{-y/\delta}
}
\]

<p>At the wall, y = 0:</p>

\[
\omega_z(0)
=
-\frac{2}{0.02}
\]

\[
\boxed{\omega_z(0)=-100\ \mathrm{s^{-1}}}
\]

<p>At y = delta:</p>

\[
\omega_z(\delta)
=
-100e^{-1}
\]

\[
\boxed{\omega_z(\delta)=-36.79\ \mathrm{s^{-1}}}
\]

<p>
The vorticity magnitude decreases away from
the wall as the velocity gradient decreases.
</p>

<p>
This exponential profile is an illustrative
prescribed profile, not the exact Blasius
boundary-layer solution.
</p>

</div>


<h2>8. Rotational and irrotational flows</h2>

<h3>Rotational flow</h3>

\[
\nabla\times\mathbf{u}\ne0
\]

<h3>Irrotational flow</h3>

\[
\boxed{\nabla\times\mathbf{u}=0}
\]

<p>
Irrotational flow does not mean the fluid is
stationary. It means the local vorticity is zero.
</p>

<p>
An irrotational flow may contain spatially
varying velocities and curved streamlines.
</p>


<h2>9. The free vortex</h2>

<p>
Consider a two-dimensional circular flow with
tangential velocity
</p>

\[
u_\theta=\frac{K}{r}
\]

<p>where K is a constant.</p>

<p>
For axisymmetric planar circular motion,
the axial vorticity in cylindrical coordinates is
</p>

\[
\omega_z
=
\frac1r
\frac{d}{dr}(ru_\theta)
\]

<p>Substitute the free-vortex velocity:</p>

\[
ru_\theta=r\frac{K}{r}=K
\]

<p>Differentiate:</p>

\[
\frac{dK}{dr}=0
\]

\[
\boxed{\omega_z=0\qquad r&gt;0}
\]

<p>
Although the streamlines are circular,
the flow is irrotational away from the vortex core.
</p>

<p>
The ideal free vortex is singular at r = 0.
A real viscous vortex has a finite core structure.
</p>


<h2>10. Forced vortex versus free vortex</h2>

<table>
<thead>
<tr>
<th>Property</th>
<th>Forced vortex</th>
<th>Ideal free vortex</th>
</tr>
</thead>
<tbody>
<tr>
<td>Tangential velocity</td>
<td>\(u_\theta=\Omega r\)</td>
<td>\(u_\theta=K/r\)</td>
</tr>
<tr>
<td>Vorticity</td>
<td>\(2\Omega\)</td>
<td>Zero away from core</td>
</tr>
<tr>
<td>Angular velocity</td>
<td>Constant</td>
<td>Orbital angular rate varies with radius</td>
</tr>
<tr>
<td>Velocity at centre</td>
<td>Zero</td>
<td>Singular in ideal model</td>
</tr>
</tbody>
</table>

<figure>
<svg viewBox="0 0 700 320" role="img"
aria-label="Comparison of forced and free vortex velocity profiles">

<g stroke="currentColor" stroke-width="1.5" opacity="0.6">
<line x1="70" y1="260" x2="650" y2="260"/>
<line x1="70" y1="260" x2="70" y2="25"/>
</g>

<line x1="70" y1="260" x2="630" y2="40"
stroke="#4051b5" stroke-width="3"/>

<polyline points="120,40 145,113 170,150
220,187 270,205 370,223 470,232.5 630,240.4"
fill="none" stroke="#00897b" stroke-width="3"/>

<g font-size="18">
<text x="480" y="80" fill="#4051b5">Forced vortex</text>
<text x="360" y="210" fill="#00897b">Free vortex</text>
<text x="650" y="285" fill="currentColor">r</text>
<text x="30" y="25" fill="currentColor">Speed</text>
</g>

</svg>
<figcaption>
Qualitative comparison of the linear forced-vortex
profile and inverse-radius free-vortex profile.
The singular centre of the free vortex is excluded.
</figcaption>
</figure>


<h2>11. Circulation</h2>

<p>
Circulation measures the line integral of the
velocity around a closed curve.
</p>

\[
\boxed{
\Gamma=
\oint_C\mathbf{u}\cdot d\mathbf{l}
}
\]

<p>Its SI unit is</p>

\[
[\Gamma]=\mathrm{m^2/s}
\]

<p>
The circulation sign depends on the direction
in which the closed curve is traversed.
</p>

<div class="worked-example">
<h3>Example: Circulation in rigid-body rotation</h3>

<p>For a circular path of radius R,</p>

\[
u_\theta=\Omega R
\]

<p>The differential arc length is</p>

\[
dl=R\,d\theta
\]

<p>For a counterclockwise path,</p>

\[
\Gamma
=
\int_0^{2\pi}
\Omega R(R\,d\theta)
\]

\[
=
\Omega R^2
\int_0^{2\pi}d\theta
\]

\[
\boxed{\Gamma=2\pi\Omega R^2}
\]

<p>If Omega = 2 rad/s and R = 0.5 m,</p>

\[
\Gamma
=
2\pi(2)(0.5)^2
\]

\[
\boxed{\Gamma=\pi\ \mathrm{m^2/s}}
\]

</div>


<h2>12. Stokes' theorem</h2>

<p>
Stokes' theorem relates circulation around
a closed boundary to the flux of curl
through the enclosed surface.
</p>

\[
\boxed{
\oint_C\mathbf{u}\cdot d\mathbf{l}
=
\int_S
(\nabla\times\mathbf{u})
\cdot\hat{\mathbf{n}}\,dA
}
\]

<p>Using the definition of vorticity,</p>

\[
\boxed{
\Gamma=
\int_S
\boldsymbol{\omega}\cdot\hat{\mathbf{n}}\,dA
}
\]

<p>
The boundary orientation and surface normal
must be consistent with the right-hand rule.
The field must also be sufficiently regular
throughout the chosen surface.
</p>

<div class="worked-example">

<p>For rigid-body rotation,</p>

\[
\omega_z=2\Omega
\]

<p>The area of a circle is</p>

\[
A=\pi R^2
\]

<p>For an upward normal,</p>

\[
\Gamma
=
\int_S2\Omega\,dA
\]

\[
=2\Omega\pi R^2
\]

\[
\boxed{\Gamma=2\pi\Omega R^2}
\]

<p>
This agrees with the direct line-integral
calculation.
</p>

</div>


<h2>13. Circulation in an irrotational free vortex</h2>

<p>For the ideal free vortex,</p>

\[
u_\theta=\frac{K}{r}
\]

<p>Along a circular path of radius R,</p>

\[
\Gamma
=
\int_0^{2\pi}
\frac{K}{R}R\,d\theta
\]

\[
\boxed{\Gamma=2\pi K}
\]

<p>
The circulation is nonzero even though the
vorticity is zero everywhere away from the core.
</p>

<p>
There is no contradiction with Stokes' theorem:
the ideal velocity field is singular at the
origin, and a surface spanning the circular
path crosses that singularity.
</p>

<p>
This example illustrates why domain topology
and mathematical regularity matter in
potential-flow calculations.
</p>


<h2>14. Velocity potential and irrotational flow</h2>

<p>
A velocity potential is a scalar function
whose gradient gives the velocity field.
</p>

\[
\boxed{\mathbf{u}=\nabla\Phi}
\]

<p>In Cartesian coordinates,</p>

\[
u=\Phi_x
\]

\[
v=\Phi_y
\]

\[
w=\Phi_z
\]

<p>Calculate the z component of vorticity:</p>

\[
\omega_z=v_x-u_y
\]

\[
=
\frac{\partial^2\Phi}{\partial x\partial y}
-
\frac{\partial^2\Phi}{\partial y\partial x}
\]

<p>For a sufficiently smooth potential,</p>

\[
\omega_z=0
\]

<p>The other components vanish in the same way.</p>

\[
\boxed{
\nabla\times(\nabla\Phi)=0
}
\]

<p>
Conversely, a sufficiently smooth curl-free
velocity field in a simply connected domain
admits a single-valued velocity potential.
</p>


<h2>15. Verification of irrotational wave motion</h2>

<p>
Consider the linear wave potential
</p>

\[
\Phi=
A\cosh[k(z+d)]
\sin(kx-\omega t)
\]

<p>The corresponding velocity components are</p>

\[
u=Ak\cosh[k(z+d)]\cos\theta
\]

\[
w=Ak\sinh[k(z+d)]\sin\theta
\]

<p>where</p>

\[
\theta=kx-\omega t
\]

<p>For two-dimensional x-z motion,</p>

\[
\omega_y=
\frac{\partial u}{\partial z}
-
\frac{\partial w}{\partial x}
\]

<p>Calculate the first derivative:</p>

\[
u_z=
Ak^2\sinh[k(z+d)]\cos\theta
\]

<p>Calculate the second derivative:</p>

\[
w_x=
Ak^2\sinh[k(z+d)]\cos\theta
\]

<p>Subtract:</p>

\[
\boxed{\omega_y=0}
\]

<p>
The potential-flow wave model is irrotational.
This does not imply that real waves cannot
generate vorticity through breaking,
boundary layers or other physical mechanisms.
</p>


<h2>16. The streamfunction</h2>

<p>
For two-dimensional incompressible flow,
a streamfunction can be introduced such that
</p>

\[
\boxed{
u=\frac{\partial\psi}{\partial y}
}
\]

\[
\boxed{
v=-\frac{\partial\psi}{\partial x}
}
\]

<p>Check the continuity equation:</p>

\[
u_x+v_y
=
\psi_{yx}-\psi_{xy}
\]

<p>For sufficiently smooth psi,</p>

\[
u_x+v_y=0
\]

<p>
The streamfunction representation automatically
satisfies two-dimensional incompressible continuity.
</p>

<h3>Relationship with vorticity</h3>

\[
\omega_z=v_x-u_y
\]

<p>Substitute the streamfunction definitions:</p>

\[
\omega_z
=
-\psi_{xx}-\psi_{yy}
\]

\[
\boxed{
\omega_z=-\nabla^2\psi
}
\]

<p>Therefore,</p>

\[
\boxed{
\nabla^2\psi=-\omega_z
}
\]

<p>
This is a Poisson equation for the streamfunction.
For irrotational flow it reduces to Laplace's equation.
</p>

<div class="worked-example">

\[
\psi=xy
\]

<p>Calculate velocity:</p>

\[
u=\psi_y=x
\]

\[
v=-\psi_x=-y
\]

<p>Calculate divergence:</p>

\[
u_x+v_y=1-1=0
\]

<p>Calculate vorticity:</p>

\[
v_x-u_y=0-0=0
\]

<p>
This is an incompressible and irrotational
planar stagnation-type velocity field.
</p>

</div>


<h2>17. Vorticity transport equation</h2>

<p>
For incompressible flow with constant density
and kinematic viscosity, and conservative
body forces, taking the curl of the
Navier–Stokes momentum equation gives
</p>

\[
\boxed{
\frac{\partial\boldsymbol{\omega}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\boldsymbol{\omega}
=
(\boldsymbol{\omega}\cdot\nabla)\mathbf{u}
+
\nu\nabla^2\boldsymbol{\omega}
}
\]

<p>Equivalently,</p>

\[
\frac{D\boldsymbol{\omega}}{Dt}
=
(\boldsymbol{\omega}\cdot\nabla)\mathbf{u}
+
\nu\nabla^2\boldsymbol{\omega}
\]

<table>
<thead>
<tr><th>Term</th><th>Physical meaning</th></tr>
</thead>
<tbody>
<tr>
<td>\(\boldsymbol{\omega}_t\)</td>
<td>Local change of vorticity</td>
</tr>
<tr>
<td>\((\mathbf{u}\cdot\nabla)\boldsymbol{\omega}\)</td>
<td>Vorticity advection</td>
</tr>
<tr>
<td>\((\boldsymbol{\omega}\cdot\nabla)\mathbf{u}\)</td>
<td>Vortex stretching and tilting</td>
</tr>
<tr>
<td>\(\nu\nabla^2\boldsymbol{\omega}\)</td>
<td>Viscous diffusion of vorticity</td>
</tr>
</tbody>
</table>

<h3>Two-dimensional simplification</h3>

<p>
For strictly two-dimensional planar flow,
the vortex-stretching term vanishes.
</p>

\[
\boxed{
\frac{\partial\omega_z}{\partial t}
+
u\frac{\partial\omega_z}{\partial x}
+
v\frac{\partial\omega_z}{\partial y}
=
\nu\nabla^2\omega_z
}
\]

<p>
Three-dimensional turbulence involves vortex
stretching, making its behaviour fundamentally
different from strictly two-dimensional turbulence.
</p>


<h2>18. Vorticity generation in variable-density flows</h2>

<p>
When density is not uniform, pressure and
density gradients can generate vorticity.
</p>

<p>
The relevant baroclinic contribution is
</p>

\[
\boxed{
\frac{\nabla\rho\times\nabla p}{\rho^2}
}
\]

<p>
This term is nonzero when pressure and density
gradients are not parallel.
</p>

<p>Important applications include:</p>

<ul>
<li>Gravity currents.</li>
<li>Density-stratified flows.</li>
<li>Buoyant plumes.</li>
<li>Atmospheric and oceanic circulation.</li>
<li>Mixing across density interfaces.</li>
</ul>

<p>
The constant-density vorticity equation from
the previous section must not be applied
unchanged to general variable-density flows.
</p>


<h2>19. Application: Vortex shedding behind a cylinder</h2>

<p>
When fluid flows around a circular cylinder,
the no-slip condition produces strong velocity
gradients near its surface.
</p>

<p>
These gradients are associated with vorticity.
Depending on Reynolds number and other flow
conditions, boundary-layer separation can
produce a wake containing alternating vortices.
</p>

<figure>
<svg viewBox="0 0 720 320" role="img"
aria-label="Schematic alternating vortex wake behind a cylinder">

<defs>
<marker id="wake-arrow" markerWidth="8"
markerHeight="8" refX="7" refY="4" orient="auto">
<path d="M0 0 L8 4 L0 8 Z" fill="#64748b"/>
</marker>
<marker id="wake-blue" markerWidth="6"
markerHeight="6" refX="5" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#4051b5"/>
</marker>
<marker id="wake-red" markerWidth="6"
markerHeight="6" refX="5" refY="3" orient="auto">
<path d="M0 0 L6 3 L0 6 Z" fill="#d97706"/>
</marker>
</defs>

<g stroke="#64748b" stroke-width="2"
marker-end="url(#wake-arrow)">
<line x1="20" y1="55" x2="145" y2="55"/>
<line x1="20" y1="105" x2="120" y2="105"/>
<line x1="20" y1="160" x2="115" y2="160"/>
<line x1="20" y1="215" x2="120" y2="215"/>
<line x1="20" y1="265" x2="145" y2="265"/>
</g>

<circle cx="180" cy="160" r="45"
fill="#64748b" stroke="currentColor" stroke-width="2"/>

<g fill="none" stroke="#4051b5" stroke-width="4"
marker-end="url(#wake-blue)">
<path d="M280 105 A30 30 0 1 0 310 135"/>
<path d="M450 105 A30 30 0 1 0 480 135"/>
<path d="M620 105 A30 30 0 1 0 650 135"/>
</g>

<g fill="none" stroke="#d97706" stroke-width="4"
marker-end="url(#wake-red)">
<path d="M365 215 A30 30 0 1 1 335 185"/>
<path d="M535 215 A30 30 0 1 1 505 185"/>
</g>

<path d="M225 160 Q280 120 365 200
T535 200 T705 200"
fill="none" stroke="#64748b" stroke-width="1.5"
stroke-dasharray="5 5" opacity="0.5"/>

<g font-size="17" fill="currentColor">
<text x="35" y="30">Incoming flow</text>
<text x="140" y="235">Cylinder</text>
<text x="300" y="30">Alternating vortex wake</text>
<text x="280" y="290" fill="#4051b5">Positive vorticity</text>
<text x="485" y="290" fill="#d97706">Negative vorticity</text>
</g>

</svg>
<figcaption>
Schematic alternating vortex shedding.
This is a conceptual illustration rather than
a computed CFD result.
</figcaption>
</figure>

<p>
Alternating wake structures can generate
fluctuating lift forces and vortex-induced
vibration.
</p>

<p>The characteristic shedding frequency is often
expressed using the Strouhal number:</p>

\[
\boxed{
St=\frac{f_sD}{U}
}
\]

<p>Therefore,</p>

\[
f_s=\frac{St\,U}{D}
\]

<p>
The Strouhal number depends on the flow regime
and body geometry.
</p>


<h2>20. Python visualisation of vorticity</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

# Cartesian grid
x = np.linspace(-2, 2, 41)
y = np.linspace(-2, 2, 41)

X, Y = np.meshgrid(x, y)

# Rigid-body rotation
Omega = 1.5

U = -Omega * Y
V = Omega * X

# Numerical derivatives
dU_dy, dU_dx = np.gradient(
    U, y, x, edge_order=2
)

dV_dy, dV_dx = np.gradient(
    V, y, x, edge_order=2
)

# Vorticity and divergence
vorticity = dV_dx - dU_dy
divergence = dU_dx + dV_dy

print(
    "Mean vorticity:",
    np.mean(vorticity)
)

print(
    "Maximum divergence error:",
    np.max(np.abs(divergence))
)

assert np.allclose(
    vorticity, 2*Omega
)

assert np.allclose(
    divergence, 0
)

plt.figure(figsize=(8, 7))

plt.streamplot(
    X, Y, U, V,
    density=1.2
)

plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.title("Rigid-body rotation")

plt.axis("equal")
plt.grid(True)
plt.show()

plt.figure(figsize=(8, 6))

plt.pcolormesh(
    X, Y, vorticity,
    shading="auto"
)

plt.colorbar(label="Vorticity (1/s)")
plt.xlabel("x (m)")
plt.ylabel("y (m)")
plt.title("Vorticity field")
plt.axis("equal")
plt.show()</code></pre>

<p>The analytical vorticity is</p>

\[
\omega_z=2(1.5)=3\ \mathrm{s^{-1}}
\]

<p>
The numerical calculation should reproduce
this constant value to floating-point accuracy
for the specified linear velocity field.
</p>


<h2>21. Important vector calculus identities</h2>

<p>
For sufficiently smooth fields in Cartesian
coordinates, the following identities are
particularly useful.
</p>

<table>
<thead>
<tr><th>Identity</th><th>Application</th></tr>
</thead>
<tbody>
<tr>
<td>\(\nabla\times\nabla f=0\)</td>
<td>Irrotational potential flow</td>
</tr>
<tr>
<td>\(\nabla\cdot(\nabla\times\mathbf{A})=0\)</td>
<td>Divergence-free curl fields</td>
</tr>
<tr>
<td>\(\nabla\cdot\nabla f=\nabla^2f\)</td>
<td>Laplace and diffusion equations</td>
</tr>
<tr>
<td>\(\nabla\times(\nabla\times\mathbf{A})=\nabla(\nabla\cdot\mathbf{A})-\nabla^2\mathbf{A}\)</td>
<td>Momentum and vorticity formulations</td>
</tr>
</tbody>
</table>

<p>Another useful identity is</p>

\[
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
\nabla\left(\frac{|\mathbf{u}|^2}{2}\right)
-
\mathbf{u}\times\boldsymbol{\omega}
\]

<p>
For irrotational flow, the vorticity term vanishes.
</p>

\[
\boxed{
(\mathbf{u}\cdot\nabla)\mathbf{u}
=
\nabla\left(\frac{|\mathbf{u}|^2}{2}\right)
}
\]

<p>
This identity is useful in deriving Bernoulli-type
equations for potential flow.
</p>


<h2>22. Practice questions</h2>

<h3>Question 1 — Calculate curl</h3>

\[
\mathbf{u}=(-3y,3x,0)
\]

<details>
<summary>Show solution</summary>

\[
\omega_z=v_x-u_y
\]

\[
=3-(-3)=6
\]

\[
\boxed{\boldsymbol{\omega}=(0,0,6)\ \mathrm{s^{-1}}}
\]

</details>

<h3>Question 2 — Shear flow</h3>

\[
u=5y,\qquad v=0
\]

<p>Calculate divergence and vorticity.</p>

<details>
<summary>Show solution</summary>

\[
\nabla\cdot\mathbf{u}=0
\]

\[
\omega_z=0-5
\]

\[
\boxed{\omega_z=-5\ \mathrm{s^{-1}}}
\]

</details>

<h3>Question 3 — Potential flow</h3>

\[
\Phi=x^2-y^2
\]

<p>Calculate the velocity, divergence and vorticity.</p>

<details>
<summary>Show solution</summary>

\[
u=2x,\qquad v=-2y
\]

\[
\nabla\cdot\mathbf{u}=2-2=0
\]

\[
\omega_z=0-0=0
\]

<p>The field is incompressible and irrotational.</p>

</details>

<h3>Question 4 — Circulation</h3>

<p>
A fluid rotates as a rigid body with angular
velocity 3 rad/s. Find the circulation around
a counterclockwise circular path of radius 2 m.
</p>

<details>
<summary>Show solution</summary>

\[
\Gamma=2\pi\Omega R^2
\]

\[
=2\pi(3)(2^2)
\]

\[
\boxed{\Gamma=24\pi\ \mathrm{m^2/s}}
\]

</details>

<h3>Question 5 — Streamfunction</h3>

\[
\psi=3x^2+2y^2
\]

<p>Calculate velocity and vorticity.</p>

<details>
<summary>Show solution</summary>

\[
u=\psi_y=4y
\]

\[
v=-\psi_x=-6x
\]

\[
\omega_z=v_x-u_y
\]

\[
=-6-4
\]

\[
\boxed{\omega_z=-10\ \mathrm{s^{-1}}}
\]

</details>

<h3>Question 6 — Vortex shedding</h3>

<p>
For a cylinder of diameter 0.5 m in a current
of 2 m/s, assume a Strouhal number of 0.2.
Calculate the shedding frequency.
</p>

<details>
<summary>Show solution</summary>

\[
f_s=\frac{St\,U}{D}
\]

\[
=\frac{0.2(2)}{0.5}
\]

\[
\boxed{f_s=0.8\ \mathrm{Hz}}
\]

<p>The assumed Strouhal number must be appropriate
for the actual flow regime.</p>

</details>

<h3>Question 7 — Conceptual examination question</h3>

<p>Can an incompressible flow have nonzero vorticity?</p>

<details>
<summary>Show solution</summary>

<p>Yes. Incompressibility requires</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Irrotationality requires</p>

\[
\nabla\times\mathbf{u}=0
\]

<p>
These are independent conditions. Rigid-body
rotation is an example of incompressible flow
with nonzero vorticity.
</p>

</details>

<div class="exam-tip">
<h3>Common examination mistakes</h3>
<ul>
<li>Confusing divergence with curl.</li>
<li>Forgetting the factor of two between vorticity and local angular velocity.</li>
<li>Assuming curved streamlines always imply nonzero vorticity.</li>
<li>Assuming incompressible flow must be irrotational.</li>
<li>Applying Stokes' theorem across a singularity.</li>
<li>Mixing streamfunction sign conventions.</li>
<li>Using Cartesian curl formulas directly in cylindrical coordinates.</li>
<li>Neglecting the assumptions of the constant-density vorticity equation.</li>
</ul>
</div>

<div class="chapter-summary">
<h3>Chapter summary</h3>

\[
\boldsymbol{\omega}
=
\nabla\times\mathbf{u}
\]

\[
\boldsymbol{\Omega}
=
\frac12\boldsymbol{\omega}
\]

\[
\omega_z=v_x-u_y
\]

\[
\Gamma=\oint_C\mathbf{u}\cdot d\mathbf{l}
\]

\[
\Gamma=
\int_S\boldsymbol{\omega}\cdot\hat{\mathbf{n}}\,dA
\]

\[
\mathbf{u}=\nabla\Phi
\Rightarrow
\nabla\times\mathbf{u}=0
\]

\[
\nabla^2\psi=-\omega_z
\]

</div>

`
);


/* =========================================================
   END OF PART 1B

   Part 1C will be appended below:
   Chapter 9: Ordinary differential equations
   Chapter 10: Partial differential equations
   Chapter 11: Fourier analysis
   Chapter 12: Numerical root finding
========================================================= */

registerLesson("Mathematical Foundations", "Vectors", String.raw`
# Chapter 5 — Vectors and Vector Operations

## Learning objectives

- Understand scalars and vectors.
- Resolve vectors into Cartesian components.
- Calculate dot and cross products.
- Apply vector operations to fluid velocity and hydrodynamic forces.

## 5.1 Scalars and vectors

A scalar has magnitude only. Examples include pressure, density, temperature and speed.

A vector has both magnitude and direction. Examples include velocity, acceleration and force.

$$
\mathbf{u}=u\mathbf{i}+v\mathbf{j}+w\mathbf{k}
$$

Here, $u$, $v$ and $w$ are velocity components in the $x$, $y$ and $z$ directions.

## 5.2 Vector magnitude

$$
|\mathbf{u}|=\sqrt{u^2+v^2+w^2}
$$

### Worked example

Consider a three-dimensional fluid velocity:

$$
\mathbf{u}=3\mathbf{i}+4\mathbf{j}+2\mathbf{k}
$$

The magnitude is:

$$
|\mathbf{u}|=\sqrt{9+16+4}
=\sqrt{29}=5.385\ \mathrm{m/s}
$$

## 5.3 Unit vectors

A unit vector describes direction and has magnitude one.

$$
\hat{\mathbf{u}}=\frac{\mathbf{u}}{|\mathbf{u}|}
$$

## 5.4 Resolving vectors

For a velocity making an angle $\theta$ with the horizontal:

$$
u=U\cos\theta
$$

$$
v=U\sin\theta
$$

This is particularly important when calculating wave loading on inclined structural members.

## 5.5 Dot product

$$
\mathbf{A}\cdot\mathbf{B}
=A_xB_x+A_yB_y+A_zB_z
$$

Alternatively:

$$
\mathbf{A}\cdot\mathbf{B}
=|\mathbf{A}||\mathbf{B}|\cos\theta
$$

The result is a scalar.

### Engineering application: normal velocity

For a surface with unit normal $\mathbf{n}$:

$$
u_n=\mathbf{u}\cdot\mathbf{n}
$$

The normal component of the velocity vector is:

$$
\mathbf{u}_n=(\mathbf{u}\cdot\mathbf{n})\mathbf{n}
$$

For a cylindrical structural member with axial unit vector $\mathbf{t}$, the velocity perpendicular to its axis is:

$$
\mathbf{u}_{\perp}
=\mathbf{u}-(\mathbf{u}\cdot\mathbf{t})\mathbf{t}
$$

This projection is important when applying Morison's equation to inclined braces.

## 5.6 Cross product

$$
\mathbf{A}\times\mathbf{B}
=
\begin{vmatrix}
\mathbf{i}&\mathbf{j}&\mathbf{k}\\
A_x&A_y&A_z\\
B_x&B_y&B_z
\end{vmatrix}
$$

The result is a vector perpendicular to both original vectors.

Its magnitude is:

$$
|\mathbf{A}\times\mathbf{B}|
=|\mathbf{A}||\mathbf{B}|\sin\theta
$$

### Engineering application: overturning moment

$$
\mathbf{M}=\mathbf{r}\times\mathbf{F}
$$

Suppose a horizontal force of 100 kN acts 20 m above the seabed.

$$
\mathbf{r}=20\mathbf{k}
$$

$$
\mathbf{F}=100000\mathbf{i}
$$

Therefore:

$$
\mathbf{M}=2000000\mathbf{j}\ \mathrm{N\,m}
$$

The overturning moment magnitude is 2 MN m.

## Practice questions

1. Calculate the magnitude of the vector (6,8,0).
2. Resolve a 5 m/s velocity inclined at 30 degrees.
3. Calculate the dot product of (2,3,4) and (1,0,2).
4. Calculate the moment produced by a 50 kN horizontal force acting 15 m above the seabed.

## Answers

1. 10
2. Horizontal: 4.330 m/s; vertical: 2.5 m/s.
3. 10
4. 750 kN m in magnitude.

`);

registerLesson("Mathematical Foundations", "Partial derivatives", String.raw`
# Chapter 6 — Partial Derivatives

## Learning objectives

- Understand functions of multiple variables.
- Calculate partial derivatives.
- Distinguish spatial and temporal changes.
- Derive the material derivative.

## 6.1 Why partial derivatives are necessary

Fluid properties generally depend on position and time.

$$
u=u(x,y,z,t)
$$

A partial derivative measures the change with respect to one variable while holding the others constant.

## 6.2 Partial differentiation

Consider:

$$
f(x,y)=3x^2y+2y^3
$$

Differentiating with respect to x:

$$
\frac{\partial f}{\partial x}=6xy
$$

Differentiating with respect to y:

$$
\frac{\partial f}{\partial y}=3x^2+6y^2
$$

## 6.3 Second-order partial derivatives

$$
\frac{\partial^2f}{\partial x^2}=6y
$$

$$
\frac{\partial^2f}{\partial y^2}=12y
$$

Mixed derivatives are:

$$
\frac{\partial^2f}{\partial y\partial x}=6x
$$

For sufficiently smooth functions, the order of mixed differentiation can be interchanged.

## 6.4 Spatial and temporal derivatives

Consider a velocity field:

$$
u(x,t)=2x+3t
$$

Assuming consistent SI units:

$$
\frac{\partial u}{\partial x}=2
$$

$$
\frac{\partial u}{\partial t}=3
$$

The first derivative represents spatial variation. The second represents local acceleration.

## 6.5 Material derivative

A moving fluid particle experiences changes caused by both time variation and movement through a spatially varying field.

Using the chain rule:

$$
\frac{Df}{Dt}
=
\frac{\partial f}{\partial t}
+
\frac{\partial f}{\partial x}\frac{dx}{dt}
+
\frac{\partial f}{\partial y}\frac{dy}{dt}
+
\frac{\partial f}{\partial z}\frac{dz}{dt}
$$

Since:

$$
\frac{dx}{dt}=u,\quad
\frac{dy}{dt}=v,\quad
\frac{dz}{dt}=w
$$

We obtain:

$$
\boxed{
\frac{Df}{Dt}
=
\frac{\partial f}{\partial t}
+
u\frac{\partial f}{\partial x}
+
v\frac{\partial f}{\partial y}
+
w\frac{\partial f}{\partial z}
}
$$

In vector notation:

$$
\frac{D}{Dt}
=
\frac{\partial}{\partial t}
+\mathbf{u}\cdot\nabla
$$

## 6.6 Fluid acceleration

$$
\mathbf{a}
=
\frac{\partial\mathbf{u}}{\partial t}
+
(\mathbf{u}\cdot\nabla)\mathbf{u}
$$

The first term is local acceleration.

The second term is convective acceleration.

A steady flow can therefore have non-zero acceleration.

## 6.7 Worked example

Consider:

$$
u(x,t)=2x+3t
$$

For one-dimensional motion:

$$
\frac{Du}{Dt}
=
\frac{\partial u}{\partial t}
+
u\frac{\partial u}{\partial x}
$$

Substituting:

$$
\frac{Du}{Dt}=3+2(2x+3t)
$$

$$
\frac{Du}{Dt}=3+4x+6t
$$

At x = 1 m and t = 2 s:

$$
\frac{Du}{Dt}=19\ \mathrm{m/s^2}
$$

## 6.8 Application to wave mechanics

For a simplified sinusoidal velocity:

$$
u=U_0\cos(kx-\omega t)
$$

The local acceleration is:

$$
\frac{\partial u}{\partial t}
=
U_0\omega\sin(kx-\omega t)
$$

The spatial derivative is:

$$
\frac{\partial u}{\partial x}
=
-U_0k\sin(kx-\omega t)
$$

Local acceleration is particularly important in linear wave theory and hydrodynamic inertia loading.

## Practice questions

1. Differentiate $x^2y+4xy^2$ with respect to x and y.
2. Calculate the local acceleration for $u=5\sin(2t)$.
3. Explain how a steady flow can accelerate.
4. Calculate the material acceleration for $u=3x$ at x = 2 m.

## Answers

1. $2xy+4y^2$ and $x^2+8xy$.
2. $10\cos(2t)$.
3. A particle can move through regions of different velocity.
4. 18 m/s squared.

`);

registerLesson("Mathematical Foundations", "Gradient and divergence", String.raw`
# Chapter 7 — Gradient and Divergence

## Learning objectives

- Understand the differential operator.
- Calculate gradients and divergence.
- Interpret pressure-gradient forces.
- Derive the incompressible continuity equation.

## 7.1 The nabla operator

In Cartesian coordinates:

$$
\nabla=
\mathbf{i}\frac{\partial}{\partial x}
+
\mathbf{j}\frac{\partial}{\partial y}
+
\mathbf{k}\frac{\partial}{\partial z}
$$

This operator is used throughout fluid mechanics and CFD.

## 7.2 Gradient

The gradient converts a scalar field into a vector field.

$$
\nabla f=
\begin{pmatrix}
\partial f/\partial x\\
\partial f/\partial y\\
\partial f/\partial z
\end{pmatrix}
$$

It points in the direction of the greatest local increase in the scalar field.

### Worked example

$$
f(x,y,z)=x^2+3y^2+2z
$$

$$
\nabla f=(2x,6y,2)
$$

At (1,2,3):

$$
\nabla f=(2,12,2)
$$

## 7.3 Pressure gradient

Pressure forces per unit fluid volume are represented by:

$$
\mathbf{F}_p=-\nabla p
$$

Pressure-induced acceleration is:

$$
\mathbf{a}_p=-\frac{1}{\rho}\nabla p
$$

The negative sign indicates that pressure forces act towards decreasing pressure.

## 7.4 Hydrostatic equilibrium

For a stationary fluid with z positive upwards:

$$
0=-\frac{1}{\rho}\frac{\partial p}{\partial z}-g
$$

Rearranging:

$$
\frac{\partial p}{\partial z}=-\rho g
$$

For constant density, integration gives:

$$
p=p_0-\rho gz
$$

If depth h is measured positively downwards:

$$
p=p_0+\rho gh
$$

## 7.5 Divergence

Divergence converts a vector field into a scalar field.

For fluid velocity:

$$
\mathbf{u}=(u,v,w)
$$

$$
\nabla\cdot\mathbf{u}
=
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
$$

Divergence measures the local volumetric expansion rate of a fluid element.

- Positive divergence: local expansion.
- Negative divergence: local compression.
- Zero divergence: no local volumetric expansion.

## 7.6 Conservation of mass

The general differential continuity equation is:

$$
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf{u})=0
$$

Expanding the second term:

$$
\frac{\partial\rho}{\partial t}
+
\mathbf{u}\cdot\nabla\rho
+
\rho\nabla\cdot\mathbf{u}=0
$$

Therefore:

$$
\frac{D\rho}{Dt}
+
\rho\nabla\cdot\mathbf{u}=0
$$

For incompressible motion:

$$
\frac{D\rho}{Dt}=0
$$

Hence:

$$
\boxed{\nabla\cdot\mathbf{u}=0}
$$

## 7.7 Worked example

Consider:

$$
u=2x,\qquad v=-2y,\qquad w=0
$$

Calculate divergence:

$$
\nabla\cdot\mathbf{u}=2-2+0=0
$$

This velocity field satisfies the incompressible continuity equation.

## 7.8 Laplacian operator

The Laplacian of a scalar is:

$$
\nabla^2f=\nabla\cdot(\nabla f)
$$

In Cartesian coordinates:

$$
\nabla^2f=
\frac{\partial^2f}{\partial x^2}
+
\frac{\partial^2f}{\partial y^2}
+
\frac{\partial^2f}{\partial z^2}
$$

Important applications include:

- Viscous momentum diffusion.
- Heat transfer.
- Pollutant diffusion.
- Potential flow.
- Pressure equations in CFD.

For incompressible, irrotational flow represented by a velocity potential:

$$
\mathbf{u}=\nabla\phi
$$

Continuity requires:

$$
\boxed{\nabla^2\phi=0}
$$

This is Laplace's equation, a fundamental governing equation in linear wave mechanics.

## Practice questions

1. Calculate the gradient of $p=1000x+2000z$.
2. Calculate the divergence of $(3x,-2y,-z)$.
3. Calculate the Laplacian of $f=x^2+y^2+z^2$.
4. Explain the negative sign in the pressure-gradient force.

## Answers

1. $(1000,0,2000)$.
2. Zero.
3. Six.
4. The pressure force acts towards decreasing pressure.

`);

registerLesson("Mathematical Foundations", "Curl", String.raw`
# Chapter 8 — Curl and Vorticity

## Learning objectives

- Calculate the curl of a vector field.
- Understand fluid rotation.
- Distinguish rotational and irrotational flows.
- Connect vorticity to wave mechanics and CFD.

## 8.1 Curl

Curl measures the local rotational tendency of a vector field.

$$
\nabla\times\mathbf{u}
=
\begin{vmatrix}
\mathbf{i}&\mathbf{j}&\mathbf{k}\\
\partial/\partial x&
\partial/\partial y&
\partial/\partial z\\
u&v&w
\end{vmatrix}
$$

Expanding:

$$
\nabla\times\mathbf{u}
=
\begin{pmatrix}
\partial w/\partial y-\partial v/\partial z\\
\partial u/\partial z-\partial w/\partial x\\
\partial v/\partial x-\partial u/\partial y
\end{pmatrix}
$$

## 8.2 Vorticity

Vorticity is defined as the curl of the fluid velocity.

$$
\boxed{\boldsymbol{\omega}=\nabla\times\mathbf{u}}
$$

Its SI unit is inverse seconds.

The local angular velocity of an infinitesimal fluid element is:

$$
\boldsymbol{\Omega}=\frac{1}{2}\boldsymbol{\omega}
$$

## 8.3 Two-dimensional flow

For:

$$
\mathbf{u}=(u(x,y),v(x,y),0)
$$

The only potentially non-zero vorticity component is:

$$
\omega_z=
\frac{\partial v}{\partial x}
-
\frac{\partial u}{\partial y}
$$

## 8.4 Worked example: solid-body rotation

Consider:

$$
u=-\Omega y
$$

$$
v=\Omega x
$$

Differentiating:

$$
\frac{\partial v}{\partial x}=\Omega
$$

$$
\frac{\partial u}{\partial y}=-\Omega
$$

Therefore:

$$
\omega_z=\Omega-(-\Omega)=2\Omega
$$

If the angular velocity is 3 rad/s:

$$
\omega_z=6\ \mathrm{s^{-1}}
$$

## 8.5 Irrotational flow

A flow is irrotational when:

$$
\nabla\times\mathbf{u}=0
$$

In a simply connected region, an irrotational velocity field can be represented using a scalar velocity potential:

$$
\mathbf{u}=\nabla\phi
$$

Because:

$$
\nabla\times(\nabla\phi)=0
$$

For incompressible potential flow:

$$
\nabla\cdot\mathbf{u}=0
$$

Consequently:

$$
\nabla^2\phi=0
$$

These relationships form the mathematical foundation of Airy wave theory.

## 8.6 Free vortex

Consider an ideal free vortex:

$$
u_\theta=\frac{\Gamma}{2\pi r}
$$

The flow follows circular streamlines, but its vorticity is zero away from the vortex centre.

This demonstrates that curved streamlines do not necessarily imply local fluid-element rotation.

## 8.7 Circulation

Circulation around a closed contour C is:

$$
\Gamma=\oint_C\mathbf{u}\cdot d\mathbf{l}
$$

Using Stokes' theorem:

$$
\Gamma=
\int_S
(\nabla\times\mathbf{u})\cdot\mathbf{n}\,dS
$$

Therefore:

$$
\Gamma=
\int_S\boldsymbol{\omega}\cdot\mathbf{n}\,dS
$$

Circulation is related to the total vorticity flux through the enclosed surface.

## 8.8 Application to hydrodynamic loading

Flow around offshore structural members can generate separated shear layers and alternating vortices.

These vortices may produce fluctuating forces and vortex-induced vibrations.

The Strouhal number is:

$$
St=\frac{f_sD}{U}
$$

Rearranging:

$$
f_s=\frac{StU}{D}
$$

For an illustrative cylindrical member:

- Diameter: 4 m.
- Current velocity: 2 m/s.
- Assumed Strouhal number: 0.2.

$$
f_s=\frac{0.2(2)}{4}=0.1\ \mathrm{Hz}
$$

The shedding period is:

$$
T_s=\frac{1}{f_s}=10\ \mathrm{s}
$$

The actual Strouhal number depends on flow conditions and geometry.

## 8.9 Application to CFD

Vorticity fields help engineers investigate:

- Flow separation.
- Wake formation.
- Shear layers.
- Vortex shedding.
- Turbulent flow structures.
- Offshore structural loading.

## Practice questions

1. Calculate the vorticity of $u=-4y$, $v=4x$.
2. Calculate the vorticity of $u=3y$, $v=0$.
3. Explain why curved streamlines do not necessarily imply non-zero vorticity.
4. Calculate the vortex shedding frequency for D = 2 m, U = 3 m/s and St = 0.2.

## Answers

1. 8 inverse seconds.
2. -3 inverse seconds.
3. Vorticity describes local fluid-element rotation, not simply streamline curvature.
4. 0.3 Hz.

`);


registerLesson("Mathematical Foundations", "Ordinary differential equations", String.raw`

<h2>Chapter 9 — Ordinary Differential Equations</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the physical meaning of differential equations.</li>
<li>Solve separable and first-order linear equations.</li>
<li>Solve second-order oscillatory equations.</li>
<li>Understand initial and boundary conditions.</li>
<li>Apply ODEs to engineering fluid mechanics.</li>
</ul>
</div>

<h2>9.1 What is a differential equation?</h2>

<p>A differential equation describes a relationship between an unknown function and its derivatives. Instead of specifying the value of a quantity directly, it specifies how that quantity changes.</p>

<p>For example, Newton's second law states:</p>

\[
F=m\frac{dv}{dt}
\]

<p>If the force is known, solving this equation determines the velocity as a function of time.</p>

<h2>9.2 Classification</h2>

<table>
<thead>
<tr><th>Type</th><th>Example</th></tr>
</thead>
<tbody>
<tr><td>First order</td><td>\(dy/dx=3x\)</td></tr>
<tr><td>Second order</td><td>\(d^2y/dx^2=-4y\)</td></tr>
<tr><td>Linear</td><td>\(dy/dx+2y=x\)</td></tr>
<tr><td>Nonlinear</td><td>\(dy/dx=y^2\)</td></tr>
</tbody>
</table>

<p>The order is determined by the highest derivative appearing in the equation.</p>

<h2>9.3 Separation of variables</h2>

<p>Consider exponential decay:</p>

\[
\frac{dy}{dt}=-ky
\]

<div class="derivation">
<h3>Step-by-step solution</h3>

<p>Step 1: Separate the variables.</p>

\[
\frac{dy}{y}=-k\,dt
\]

<p>Step 2: Integrate both sides.</p>

\[
\int\frac{1}{y}\,dy=-k\int dt
\]

\[
\ln|y|=-kt+C
\]

<p>Step 3: Remove the logarithm.</p>

\[
y=Ae^{-kt}
\]

<p>Step 4: Apply the initial condition.</p>

\[
y(0)=y_0
\]

\[
A=y_0
\]

<p>Final solution:</p>

\[
\boxed{y(t)=y_0e^{-kt}}
\]

</div>

<h2>9.4 First-order linear equations</h2>

<p>The general form is:</p>

\[
\frac{dy}{dx}+P(x)y=Q(x)
\]

<p>The integrating factor is:</p>

\[
\mu(x)=e^{\int P(x)\,dx}
\]

<p>Multiplying the original equation by this factor gives:</p>

\[
\frac{d}{dx}(\mu y)=\mu Q
\]

<p>Integrating:</p>

\[
\boxed{
y=\frac{1}{\mu}
\left(\int\mu Q\,dx+C\right)
}
\]

<div class="worked-example">

<h3>Worked example: particle settling with linear drag</h3>

<p>Consider a small spherical particle settling vertically in a stationary fluid under Stokes drag. Neglect added mass and history forces.</p>

<p>Taking downward velocity as positive:</p>

\[
m\frac{dv}{dt}
=(\rho_p-\rho_f)Vg-3\pi\mu dv
\]

<p>Define the terminal velocity and response time:</p>

\[
v_t=\frac{(\rho_p-\rho_f)gd^2}{18\mu}
\]

\[
\tau=\frac{\rho_p d^2}{18\mu}
\]

<p>The governing equation becomes:</p>

\[
\frac{dv}{dt}+\frac{v}{\tau}
=\frac{v_t}{\tau}
\]

<p>For a particle initially at rest:</p>

\[
\boxed{
v(t)=v_t(1-e^{-t/\tau})
}
\]

<p>At one response time:</p>

\[
v(\tau)=0.632v_t
\]

<p>At three response times:</p>

\[
v(3\tau)=0.950v_t
\]

<p>The particle approaches terminal velocity asymptotically.</p>

</div>

<div class="warning">
<p>Stokes drag is appropriate only when the particle Reynolds number is sufficiently small. It is not a general settling-velocity model for large sediment particles.</p>
</div>

<h2>9.5 Second-order differential equations</h2>

<p>Consider an undamped mass-spring system:</p>

\[
m\frac{d^2x}{dt^2}+kx=0
\]

<p>Divide by mass:</p>

\[
\frac{d^2x}{dt^2}+\omega_n^2x=0
\]

<p>where:</p>

\[
\omega_n=\sqrt{\frac{k}{m}}
\]

<p>Assume an exponential trial solution:</p>

\[
x=e^{rt}
\]

<p>Substituting gives the characteristic equation:</p>

\[
r^2+\omega_n^2=0
\]

\[
r=\pm i\omega_n
\]

<p>The real-valued general solution is:</p>

\[
\boxed{
x(t)=A\cos(\omega_nt)+B\sin(\omega_nt)
}
\]

<h2>9.6 Damped and forced oscillations</h2>

<p>A simplified model of structural vibration under hydrodynamic loading is:</p>

\[
m\ddot{x}+c\dot{x}+kx=F(t)
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(m\)</td><td>Effective mass</td><td>kg</td></tr>
<tr><td>\(c\)</td><td>Damping coefficient</td><td>N s/m</td></tr>
<tr><td>\(k\)</td><td>Stiffness</td><td>N/m</td></tr>
<tr><td>\(F\)</td><td>External force</td><td>N</td></tr>
</table>

<p>The damping ratio is:</p>

\[
\zeta=\frac{c}{2\sqrt{km}}
\]

<ul>
<li>Underdamped: \(\zeta&lt;1\).</li>
<li>Critically damped: \(\zeta=1\).</li>
<li>Overdamped: \(\zeta&gt;1\).</li>
</ul>

<p>For harmonic forcing:</p>

\[
F(t)=F_0\cos(\omega t)
\]

<p>The steady-state displacement amplitude is:</p>

\[
X=
\frac{F_0}
{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}
\]

<p>This relationship is important when assessing structural response to periodic wave loading.</p>

<h2>9.7 Practice questions</h2>

<details>
<summary>Question 1 — Solve dy/dt = -3y with y(0) = 10.</summary>
\[
y=10e^{-3t}
\]
</details>

<details>
<summary>Question 2 — Find the natural frequency for m = 1000 kg and k = 4000 N/m.</summary>
\[
\omega_n=\sqrt{4000/1000}=2\ \mathrm{rad/s}
\]
\[
T_n=\frac{2\pi}{2}=3.142\ \mathrm{s}
\]
</details>

<details>
<summary>Question 3 — What fraction of terminal velocity is reached after two response times?</summary>
\[
\frac{v}{v_t}=1-e^{-2}=0.8647
\]
<p>Approximately 86.5%.</p>
</details>

<div class="chapter-summary">
<h3>Chapter summary</h3>
<p>ODEs describe systems with one independent variable. They are essential for particle motion, transient flow, structural oscillation and simplified engineering models.</p>
</div>

`);

registerLesson("Mathematical Foundations", "Partial differential equations", String.raw`

<h2>Chapter 10 — Partial Differential Equations</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand the difference between ODEs and PDEs.</li>
<li>Classify fundamental PDEs.</li>
<li>Understand diffusion, advection and wave propagation.</li>
<li>Apply separation of variables.</li>
<li>Understand the mathematical structure of CFD.</li>
</ul>
</div>

<h2>10.1 Introduction</h2>

<p>A partial differential equation contains derivatives of a function with respect to multiple independent variables.</p>

<p>For example, pollutant concentration may depend on three spatial coordinates and time:</p>

\[
C=C(x,y,z,t)
\]

<p>A PDE describes how this concentration changes throughout the fluid domain.</p>

<h2>10.2 Classification of PDEs</h2>

<table>
<tr><th>Classification</th><th>Example</th><th>Physical behaviour</th></tr>
<tr><td>Elliptic</td><td>\(\nabla^2\phi=0\)</td><td>Spatial equilibrium</td></tr>
<tr><td>Parabolic</td><td>\(C_t=DC_{xx}\)</td><td>Diffusion</td></tr>
<tr><td>Hyperbolic</td><td>\(\eta_{tt}=c^2\eta_{xx}\)</td><td>Wave propagation</td></tr>
</table>

<h2>10.3 Laplace's equation</h2>

\[
\boxed{\nabla^2\phi=0}
\]

<p>In two dimensions:</p>

\[
\frac{\partial^2\phi}{\partial x^2}
+
\frac{\partial^2\phi}{\partial z^2}=0
\]

<p>For incompressible, irrotational flow:</p>

\[
\mathbf{u}=\nabla\phi
\]

<p>Conservation of mass requires:</p>

\[
\nabla\cdot\mathbf{u}=0
\]

<p>Substituting the velocity potential:</p>

\[
\nabla\cdot\nabla\phi=0
\]

\[
\nabla^2\phi=0
\]

<p>This is the governing equation used in linear water-wave theory.</p>

<h2>10.4 Separation of variables</h2>

<p>Assume that the velocity potential can be expressed as:</p>

\[
\phi(x,z)=X(x)Z(z)
\]

<p>Substitute into Laplace's equation:</p>

\[
X''Z+XZ''=0
\]

<p>Divide by \(XZ\), where nonzero:</p>

\[
\frac{X''}{X}+\frac{Z''}{Z}=0
\]

<p>Because the first term depends only on x and the second only on z, introduce a separation constant:</p>

\[
\frac{X''}{X}=-k^2
\]

\[
\frac{Z''}{Z}=k^2
\]

<p>The resulting ODEs are:</p>

\[
X''+k^2X=0
\]

\[
Z''-k^2Z=0
\]

<p>The solutions are:</p>

\[
X=A\cos(kx)+B\sin(kx)
\]

\[
Z=C\cosh(kz)+D\sinh(kz)
\]

<p>This explains why trigonometric functions appear horizontally and hyperbolic functions appear vertically in linear wave theory.</p>

<h2>10.5 The diffusion equation</h2>

<p>Diffusion transports a substance from regions of high concentration towards regions of low concentration.</p>

<p>Fick's law in one dimension is:</p>

\[
J=-D\frac{\partial C}{\partial x}
\]

<p>Conservation of the substance requires:</p>

\[
\frac{\partial C}{\partial t}
=-\frac{\partial J}{\partial x}
\]

<p>Substituting Fick's law, assuming constant diffusivity:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
=D\frac{\partial^2C}{\partial x^2}
}
\]

<p>The diffusivity D has units of square metres per second.</p>

<h2>10.6 The advection equation</h2>

<p>Advection describes transport by the bulk motion of a fluid.</p>

<p>For a constant one-dimensional velocity U:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+U\frac{\partial C}{\partial x}=0
}
\]

<p>The solution for an initial distribution \(C_0(x)\) is:</p>

\[
C(x,t)=C_0(x-Ut)
\]

<p>The concentration profile translates without changing its shape.</p>

<h2>10.7 Advection-diffusion equation</h2>

<p>Combining advection and diffusion for constant coefficients:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+U\frac{\partial C}{\partial x}
=D\frac{\partial^2C}{\partial x^2}
}
\]

<p>For incompressible flow with constant isotropic diffusivity:</p>

\[
\frac{\partial C}{\partial t}
+\mathbf{u}\cdot\nabla C
=D\nabla^2C
\]

<div class="worked-example">

<h3>Worked example: pollutant dispersion</h3>

<p>Assume an instantaneous point release in an infinite one-dimensional domain with constant velocity and diffusivity.</p>

\[
C(x,t)=
\frac{M'}{\sqrt{4\pi Dt}}
\exp\left[-\frac{(x-Ut)^2}{4Dt}\right]
\]

<p>Here \(M'\) is the released mass per unit cross-sectional area when C is volumetric mass concentration.</p>

<p>For U = 0.5 m/s, D = 0.2 square metres per second and t = 100 s:</p>

<p>The centre of the pollutant cloud is:</p>

\[
x_c=Ut=50\ \mathrm{m}
\]

<p>The standard deviation is:</p>

\[
\sigma=\sqrt{2Dt}
=\sqrt{40}=6.325\ \mathrm{m}
\]

<p>Advection determines the centre of the cloud, while diffusion determines its spreading.</p>

</div>

<h2>10.8 The wave equation</h2>

\[
\boxed{
\frac{\partial^2\eta}{\partial t^2}
=c^2\frac{\partial^2\eta}{\partial x^2}
}
\]

<p>A possible travelling-wave solution is:</p>

\[
\eta=a\cos(kx-\omega t)
\]

<p>Differentiating twice with respect to time:</p>

\[
\eta_{tt}=-\omega^2\eta
\]

<p>Differentiating twice with respect to space:</p>

\[
\eta_{xx}=-k^2\eta
\]

<p>Substitution gives:</p>

\[
\omega^2=c^2k^2
\]

\[
\boxed{c=\frac{\omega}{k}}
\]

<p>This constant-speed wave equation is appropriate for ideal non-dispersive waves, including the linear shallow-water limit. General finite-depth gravity waves are dispersive.</p>

<h2>10.9 Initial and boundary conditions</h2>

<table>
<tr><th>Condition</th><th>Example</th></tr>
<tr><td>Initial</td><td>\(C(x,0)=C_0(x)\)</td></tr>
<tr><td>Dirichlet</td><td>\(C(0,t)=10\)</td></tr>
<tr><td>Neumann</td><td>\(\partial C/\partial x=0\)</td></tr>
<tr><td>Robin</td><td>\(aC+b\partial C/\partial n=g\)</td></tr>
</table>

<p>Governing equations alone are generally insufficient to determine a unique physical solution. Appropriate initial and boundary conditions must also be specified.</p>

<h2>10.10 Connection to Navier-Stokes equations</h2>

<p>For an incompressible Newtonian fluid with constant properties:</p>

\[
\frac{\partial\mathbf{u}}{\partial t}
+(\mathbf{u}\cdot\nabla)\mathbf{u}
=-\frac{1}{\rho}\nabla p
+\nu\nabla^2\mathbf{u}
+\mathbf{g}
\]

\[
\nabla\cdot\mathbf{u}=0
\]

<p>These coupled nonlinear PDEs form the basis of many CFD simulations.</p>

<h2>10.11 Practice questions</h2>

<details>
<summary>Question 1 — Calculate the diffusion standard deviation after 50 seconds when D = 0.1 square metres per second.</summary>
\[
\sigma=\sqrt{2(0.1)(50)}=3.162\ \mathrm{m}
\]
</details>

<details>
<summary>Question 2 — How far does a pollutant cloud travel in 60 seconds at 0.8 m/s?</summary>
\[
x=Ut=48\ \mathrm{m}
\]
</details>

<details>
<summary>Question 3 — Classify Laplace's equation.</summary>
<p>Elliptic.</p>
</details>

<div class="chapter-summary">
<h3>Chapter summary</h3>
<p>PDEs describe spatially and temporally varying fields. Laplace, diffusion, advection and wave equations are fundamental building blocks for engineering fluid mechanics.</p>
</div>

`);

registerLesson("Mathematical Foundations", "Fourier analysis", String.raw`

<h2>Chapter 11 — Fourier Analysis</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand complex numbers and Euler's formula.</li>
<li>Represent periodic signals using harmonics.</li>
<li>Calculate Fourier coefficients.</li>
<li>Understand frequency spectra and FFTs.</li>
<li>Connect Fourier analysis to random ocean waves.</li>
</ul>
</div>

<h2>11.1 Complex numbers</h2>

<p>A complex number has real and imaginary components:</p>

\[
z=a+ib
\]

\[
i^2=-1
\]

<p>Its magnitude is:</p>

\[
|z|=\sqrt{a^2+b^2}
\]

<p>Its phase angle is:</p>

\[
\theta=\operatorname{atan2}(b,a)
\]

<h2>11.2 Euler's formula</h2>

\[
\boxed{
e^{i\theta}=\cos\theta+i\sin\theta
}
\]

<p>Consequently:</p>

\[
\cos\theta=\frac{e^{i\theta}+e^{-i\theta}}{2}
\]

\[
\sin\theta=\frac{e^{i\theta}-e^{-i\theta}}{2i}
\]

<p>Complex notation simplifies differentiation and manipulation of oscillatory functions.</p>

<h2>11.3 Harmonic waves</h2>

\[
\eta(x,t)=a\cos(kx-\omega t+\epsilon)
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(a\)</td><td>Amplitude</td><td>m</td></tr>
<tr><td>\(k\)</td><td>Wavenumber</td><td>rad/m</td></tr>
<tr><td>\(\omega\)</td><td>Angular frequency</td><td>rad/s</td></tr>
<tr><td>\(\epsilon\)</td><td>Phase</td><td>rad</td></tr>
</table>

<p>Using complex notation:</p>

\[
\eta=\operatorname{Re}
\left\{ae^{i(kx-\omega t+\epsilon)}\right\}
\]

<p>The physical surface elevation is the real part of the complex expression.</p>

<h2>11.4 Fourier series</h2>

<p>A sufficiently regular periodic function can be represented as a sum of sinusoidal harmonics.</p>

\[
f(t)=\frac{a_0}{2}
+\sum_{n=1}^{\infty}
\left[
a_n\cos(n\omega_0t)
+b_n\sin(n\omega_0t)
\right]
\]

<p>The fundamental angular frequency is:</p>

\[
\omega_0=\frac{2\pi}{T}
\]

<p>The Fourier coefficients are:</p>

\[
a_n=\frac{2}{T}
\int_0^T f(t)\cos(n\omega_0t)\,dt
\]

\[
b_n=\frac{2}{T}
\int_0^T f(t)\sin(n\omega_0t)\,dt
\]

\[
a_0=\frac{2}{T}\int_0^T f(t)\,dt
\]

<h2>11.5 Orthogonality</h2>

<p>Different harmonics are orthogonal over a complete fundamental period.</p>

\[
\int_0^T
\cos(m\omega_0t)\cos(n\omega_0t)\,dt=0
\]

<p>when m and n are distinct positive integers.</p>

<p>For identical positive harmonics:</p>

\[
\int_0^T\cos^2(n\omega_0t)\,dt
=\frac{T}{2}
\]

<p>This property allows individual Fourier coefficients to be extracted from a combined signal.</p>

<div class="worked-example">

<h3>Worked example: decomposing a wave signal</h3>

\[
\eta(t)=2\cos(0.5t)+0.5\sin(1.5t)
\]

<p>The fundamental angular frequency is 0.5 rad/s.</p>

<p>The second component is the third harmonic:</p>

\[
1.5=3(0.5)
\]

<p>The nonzero coefficients are:</p>

\[
a_1=2,\qquad b_3=0.5
\]

<p>The mean surface elevation is zero.</p>

<p>The mean-square surface elevation is:</p>

\[
\overline{\eta^2}
=\frac{2^2}{2}+\frac{0.5^2}{2}
=2.125\ \mathrm{m^2}
\]

<p>The RMS elevation is:</p>

\[
\eta_{\mathrm{RMS}}=\sqrt{2.125}
=1.458\ \mathrm{m}
\]

</div>

<h2>11.6 Fourier transform</h2>

<p>The Fourier transform represents a signal in the frequency domain.</p>

\[
\hat{f}(\omega)=
\int_{-\infty}^{\infty}
f(t)e^{-i\omega t}\,dt
\]

<p>The inverse transform reconstructs the original signal:</p>

\[
f(t)=\frac{1}{2\pi}
\int_{-\infty}^{\infty}
\hat{f}(\omega)e^{i\omega t}\,d\omega
\]

<h2>11.7 Discrete Fourier transform</h2>

<p>Computers process sampled data using the discrete Fourier transform:</p>

\[
X_k=\sum_{n=0}^{N-1}
x_n e^{-i2\pi kn/N}
\]

<p>The Fast Fourier Transform (FFT) efficiently computes this transform.</p>

<p>Typical computational complexity:</p>

<ul>
<li>Direct DFT: \(O(N^2)\).</li>
<li>FFT: \(O(N\log N)\).</li>
</ul>

<h2>11.8 Sampling and frequency resolution</h2>

\[
f_s=\frac{1}{\Delta t}
\]

\[
f_{\mathrm{Nyquist}}=\frac{f_s}{2}
\]

\[
\Delta f=\frac{f_s}{N}
\]

<p>For a sampling frequency of 10 Hz and 1000 samples:</p>

\[
f_{\mathrm{Nyquist}}=5\ \mathrm{Hz}
\]

\[
\Delta f=0.01\ \mathrm{Hz}
\]

<p>Sampling too slowly can cause aliasing. A finite recording duration also limits frequency resolution.</p>

<h2>11.9 Random ocean waves</h2>

<p>An irregular linear sea surface can be approximated as a superposition of many harmonic components:</p>

\[
\eta(t)=\sum_{j=1}^{N}
a_j\cos(\omega_jt+\epsilon_j)
\]

<p>For a one-sided angular-frequency spectrum:</p>

\[
a_j=\sqrt{2S(\omega_j)\Delta\omega}
\]

<p>The spectral moments are:</p>

\[
m_n=\int_0^\infty
\omega^nS(\omega)\,d\omega
\]

<p>The spectral significant wave height is:</p>

\[
\boxed{H_{m0}=4\sqrt{m_0}}
\]

<p>Under common linear random-sea assumptions, this approximates the significant wave height defined from individual waves.</p>

<h2>11.10 Python implementation</h2>

<pre><code>import numpy as np
import matplotlib.pyplot as plt

fs = 10.0
N = 1000

t = np.arange(N) / fs

eta = (
    2.0 * np.cos(2*np.pi*0.2*t)
    + 0.5 * np.sin(2*np.pi*0.8*t)
)

frequency = np.fft.rfftfreq(N, d=1/fs)
amplitude = np.abs(np.fft.rfft(eta)) / N

# Convert to one-sided amplitude spectrum
amplitude[1:-1] *= 2

plt.plot(frequency, amplitude)
plt.xlabel("Frequency (Hz)")
plt.ylabel("Amplitude (m)")
plt.title("Wave amplitude spectrum")
plt.grid()
plt.show()
</code></pre>

<p>The spectrum should identify peaks at 0.2 Hz and 0.8 Hz, with amplitudes of 2 m and 0.5 m respectively.</p>

<h2>11.11 Practice questions</h2>

<details>
<summary>Question 1 — Convert a frequency of 0.25 Hz to angular frequency.</summary>
\[
\omega=2\pi f=1.571\ \mathrm{rad/s}
\]
</details>

<details>
<summary>Question 2 — Calculate significant wave height when m0 = 0.81 square metres.</summary>
\[
H_{m0}=4\sqrt{0.81}=3.6\ \mathrm{m}
\]
</details>

<details>
<summary>Question 3 — Find the Nyquist frequency for a sampling interval of 0.2 seconds.</summary>
\[
f_s=5\ \mathrm{Hz}
\]
\[
f_{\mathrm{Nyquist}}=2.5\ \mathrm{Hz}
\]
</details>

<div class="chapter-summary">
<h3>Chapter summary</h3>
<p>Fourier analysis connects time-domain signals to their frequency components. It is essential for wave spectra, turbulence analysis, vortex shedding and CFD post-processing.</p>
</div>

`);

registerLesson("Mathematical Foundations", "Numerical root finding", String.raw`

<h2>Chapter 12 — Numerical Root Finding</h2>

<div class="learning-objectives">
<h3>Learning objectives</h3>
<ul>
<li>Understand nonlinear equations and numerical roots.</li>
<li>Apply bisection, Newton-Raphson and secant methods.</li>
<li>Understand convergence and numerical tolerance.</li>
<li>Solve the finite-depth wave dispersion relation.</li>
<li>Implement a robust numerical solver in Python.</li>
</ul>
</div>

<h2>12.1 Why numerical methods are necessary</h2>

<p>Many engineering equations cannot be rearranged into a simple explicit solution.</p>

<p>For example, the linear gravity-wave dispersion relation is:</p>

\[
\omega^2=gk\tanh(kh)
\]

<p>The unknown wavenumber k appears both outside and inside a hyperbolic function.</p>

<p>Define a residual function:</p>

\[
f(k)=gk\tanh(kh)-\omega^2
\]

<p>The objective is to find k such that:</p>

\[
f(k)=0
\]

<h2>12.2 Bisection method</h2>

<p>Suppose a continuous function has opposite signs at two endpoints:</p>

\[
f(a)f(b)&lt;0
\]

<p>At least one root lies between a and b.</p>

<p>Calculate the midpoint:</p>

\[
c=\frac{a+b}{2}
\]

<p>Retain the half interval containing the sign change and repeat.</p>

<p>After n bisections, the interval width is:</p>

\[
L_n=\frac{b-a}{2^n}
\]

<p>Bisection is reliable when a valid continuous sign-changing bracket exists, but convergence is relatively slow.</p>

<h2>12.3 Newton-Raphson method</h2>

<p>Expand the function using a first-order Taylor approximation:</p>

\[
f(x+\Delta x)
\approx f(x)+f'(x)\Delta x
\]

<p>At the estimated root:</p>

\[
0=f(x)+f'(x)\Delta x
\]

<p>Rearrange:</p>

\[
\Delta x=-\frac{f(x)}{f'(x)}
\]

<p>Therefore:</p>

\[
\boxed{
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}
}
\]

<div class="worked-example">

<h3>Worked example: calculating the square root of two</h3>

\[
f(x)=x^2-2
\]

\[
f'(x)=2x
\]

<p>Choose an initial estimate of 1.</p>

\[
x_1=1-\frac{1-2}{2}=1.5
\]

\[
x_2=1.5-\frac{2.25-2}{3}
=1.416667
\]

<table>
<tr><th>Iteration</th><th>Estimate</th></tr>
<tr><td>0</td><td>1.000000</td></tr>
<tr><td>1</td><td>1.500000</td></tr>
<tr><td>2</td><td>1.416667</td></tr>
<tr><td>3</td><td>1.414216</td></tr>
<tr><td>4</td><td>1.414214</td></tr>
</table>

</div>

<h2>12.4 Secant method</h2>

<p>The secant method approximates the derivative using two previous estimates:</p>

\[
f'(x_n)\approx
\frac{f(x_n)-f(x_{n-1})}
{x_n-x_{n-1}}
\]

<p>Substituting into Newton's method:</p>

\[
\boxed{
x_{n+1}=x_n-
f(x_n)
\frac{x_n-x_{n-1}}
{f(x_n)-f(x_{n-1})}
}
\]

<p>This avoids the need for an analytical derivative, but does not guarantee convergence.</p>

<h2>12.5 Solving the wave dispersion relation</h2>

<p>The dispersion relation is:</p>

\[
\omega^2=gk\tanh(kh)
\]

<p>Define:</p>

\[
f(k)=gk\tanh(kh)-\omega^2
\]

<p>Differentiate using the product rule:</p>

\[
f'(k)=g\tanh(kh)
+gkh\operatorname{sech}^2(kh)
\]

<p>Newton's iteration becomes:</p>

\[
\boxed{
k_{n+1}=k_n-
\frac{gk_n\tanh(k_nh)-\omega^2}
{g\tanh(k_nh)+gk_nh\operatorname{sech}^2(k_nh)}
}
\]

<h2>12.6 Initial estimates</h2>

<p>In deep water:</p>

\[
\tanh(kh)\approx1
\]

\[
k_{\mathrm{deep}}\approx\frac{\omega^2}{g}
\]

<p>In shallow water:</p>

\[
\tanh(kh)\approx kh
\]

\[
k_{\mathrm{shallow}}\approx
\frac{\omega}{\sqrt{gh}}
\]

<p>These approximations provide useful starting estimates.</p>

<h2>12.7 Robust Python implementation</h2>

<pre><code>import math

def wave_number(T, h, g=9.81,
                rtol=1e-10, max_iter=200):

    if not all(math.isfinite(x) and x > 0
               for x in (T, h, g, rtol)):
        raise ValueError(
            "Inputs must be finite and positive"
        )

    omega = 2 * math.pi / T

    def residual(k):
        return g * k * math.tanh(k*h) - omega**2

    lower = 0.0

    upper = max(
        omega**2 / g,
        omega / math.sqrt(g*h)
    )

    # Establish a valid root bracket
    while residual(upper) < 0:
        upper *= 2

    # Bisection iteration
    for _ in range(max_iter):

        k = (lower + upper) / 2
        error = residual(k)

        if abs(error) <= rtol * omega**2:
            return k

        if error > 0:
            upper = k
        else:
            lower = k

    raise RuntimeError("Solver did not converge")


T = 10.0
h = 40.0

k = wave_number(T, h)
wavelength = 2 * math.pi / k
phase_velocity = wavelength / T

print("Wavenumber:", k)
print("Wavelength:", wavelength)
print("Phase velocity:", phase_velocity)
</code></pre>

<p>The bisection implementation is selected for reliability. For positive depth and frequency, the dispersion residual increases monotonically with positive wavenumber and has a unique positive root.</p>

<h2>12.8 Convergence and numerical accuracy</h2>

<p>Two common convergence measures are:</p>

<p>Residual error:</p>

\[
|f(x_n)|&lt;\varepsilon_f
\]

<p>Change between iterations:</p>

\[
|x_{n+1}-x_n|&lt;\varepsilon_x
\]

<p>These tolerances measure different quantities. A small change between iterations does not necessarily imply a small residual.</p>

<table>
<tr><th>Method</th><th>Typical convergence</th><th>Derivative needed?</th></tr>
<tr><td>Bisection</td><td>Linear</td><td>No</td></tr>
<tr><td>Newton-Raphson</td><td>Locally quadratic for simple roots</td><td>Yes</td></tr>
<tr><td>Secant</td><td>Locally superlinear</td><td>No</td></tr>
</table>

<h2>12.9 Engineering applications</h2>

<ul>
<li>Wave dispersion relations.</li>
<li>Nonlinear particle settling equations.</li>
<li>Colebrook pipe-friction equation.</li>
<li>Critical and normal flow depths.</li>
<li>Nonlinear structural equilibrium.</li>
<li>Implicit CFD calculations.</li>
</ul>

<h2>12.10 Practice questions</h2>

<details>
<summary>Question 1 — Perform one Newton iteration for f(x) = x squared minus 9, starting at x = 4.</summary>
\[
x_1=4-\frac{16-9}{8}=3.125
\]
</details>

<details>
<summary>Question 2 — Calculate the deep-water wavenumber for a period of 8 seconds.</summary>
\[
\omega=\frac{2\pi}{8}=0.7854
\]
\[
k=\frac{\omega^2}{9.81}
=0.06288\ \mathrm{m^{-1}}
\]
</details>

<details>
<summary>Question 3 — Why can Newton's method fail?</summary>
<p>A poor initial estimate, a nearly zero derivative, discontinuities or unsuitable function behaviour can prevent convergence.</p>
</details>

<details>
<summary>Question 4 — How many bisections reduce an interval of width 1 to a width below 0.000001?</summary>
\[
\frac{1}{2^n}&lt;10^{-6}
\]
\[
n&gt;\log_2(10^6)
\]
<p>At least 20 bisections.</p>
</details>

<div class="chapter-summary">
<h3>Chapter summary</h3>
<p>Numerical root finding enables engineers to solve implicit nonlinear equations. Reliable implementations require input validation, convergence criteria and physically meaningful solutions.</p>
</div>

`);
