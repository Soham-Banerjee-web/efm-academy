registerLesson(
"Examinations and Revision",
"Mathematical formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Recall essential mathematical identities.</li>
<li>Select appropriate differentiation and integration methods.</li>
<li>Perform vector calculus operations.</li>
<li>Recognise and solve common differential equations.</li>
<li>Apply Fourier analysis and numerical root finding.</li>
<li>Avoid common mathematical examination mistakes.</li>
</ul>
</div>

<h2>1.1 Essential mathematical constants</h2>

<table>
<tr><th>Constant</th><th>Value</th></tr>
<tr><td>\(\pi\)</td><td>3.14159265</td></tr>
<tr><td>\(e\)</td><td>2.71828183</td></tr>
<tr><td>\(g\)</td><td>9.81 m/s²</td></tr>
<tr><td>\(\kappa\), von Kármán constant</td><td>Approximately 0.40–0.41</td></tr>
</table>

<h2>1.2 Trigonometric functions</h2>

\[
\sin\theta=\frac{\mathrm{opposite}}{\mathrm{hypotenuse}}
\]

\[
\cos\theta=\frac{\mathrm{adjacent}}{\mathrm{hypotenuse}}
\]

\[
\tan\theta=\frac{\sin\theta}{\cos\theta}
\]

<h3>Fundamental identities</h3>

\[
\sin^2\theta+\cos^2\theta=1
\]

\[
1+\tan^2\theta=\sec^2\theta
\]

\[
\sin(A\pm B)=
\sin A\cos B\pm\cos A\sin B
\]

\[
\cos(A\pm B)=
\cos A\cos B\mp\sin A\sin B
\]

<h3>Double-angle identities</h3>

\[
\sin2\theta=2\sin\theta\cos\theta
\]

\[
\cos2\theta=\cos^2\theta-\sin^2\theta
\]

\[
\sin^2\theta=\frac{1-\cos2\theta}{2}
\]

\[
\cos^2\theta=\frac{1+\cos2\theta}{2}
\]

<h3>Angle conversion</h3>

\[
\boxed{
\theta_{\mathrm{rad}}
=\frac{\pi}{180}\theta_{\mathrm{deg}}
}
\]

<div class="exam-tip">
<p>Use radians when differentiating
trigonometric functions or calculating
wave phase.</p>
</div>

<h2>1.3 Wave phase relationships</h2>

\[
\psi=\omega t-kx
\]

\[
\omega=\frac{2\pi}{T}
\]

\[
k=\frac{2\pi}{\lambda}
\]

\[
|\Delta\psi|=k|\Delta x|
\]

<p>For a sinusoidal surface elevation:</p>

\[
\eta=a\sin\psi
\]

\[
\frac{\partial\eta}{\partial t}
=a\omega\cos\psi
\]

\[
\frac{\partial\eta}{\partial x}
=-ak\cos\psi
\]

\[
\frac{\partial^2\eta}{\partial t^2}
=-a\omega^2\sin\psi
\]

\[
\frac{\partial^2\eta}{\partial x^2}
=-ak^2\sin\psi
\]

<h2>1.4 Hyperbolic functions</h2>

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
\coth x=\frac{\cosh x}{\sinh x}
\]

\[
\operatorname{sech}x=\frac1{\cosh x}
\]

<h3>Identities</h3>

\[
\cosh^2x-\sinh^2x=1
\]

\[
1-\tanh^2x=\operatorname{sech}^2x
\]

\[
\sinh2x=2\sinh x\cosh x
\]

\[
\cosh2x=\cosh^2x+\sinh^2x
\]

<h3>Derivatives</h3>

\[
\frac{d}{dx}\sinh x=\cosh x
\]

\[
\frac{d}{dx}\cosh x=\sinh x
\]

\[
\frac{d}{dx}\tanh x
=\operatorname{sech}^2x
\]

<h3>Important limiting approximations</h3>

<table>
<tr><th>Small positive x</th><th>Large positive x</th></tr>
<tr>
<td>\(\sinh x\approx x\)</td>
<td>\(\sinh x\approx e^x/2\)</td>
</tr>
<tr>
<td>\(\cosh x\approx1\)</td>
<td>\(\cosh x\approx e^x/2\)</td>
</tr>
<tr>
<td>\(\tanh x\approx x\)</td>
<td>\(\tanh x\approx1\)</td>
</tr>
</table>

<p>These approximations are essential
for deriving shallow-water and
deep-water wave relationships.</p>

<h2>1.5 Differentiation rules</h2>

<table>
<tr><th>Function</th><th>Derivative</th></tr>
<tr><td>\(x^n\)</td><td>\(nx^{n-1}\)</td></tr>
<tr><td>\(e^{ax}\)</td><td>\(ae^{ax}\)</td></tr>
<tr><td>\(\ln x\)</td><td>\(1/x\)</td></tr>
<tr><td>\(\sin ax\)</td><td>\(a\cos ax\)</td></tr>
<tr><td>\(\cos ax\)</td><td>\(-a\sin ax\)</td></tr>
<tr><td>\(\sinh ax\)</td><td>\(a\cosh ax\)</td></tr>
<tr><td>\(\cosh ax\)</td><td>\(a\sinh ax\)</td></tr>
</table>

<h3>Product rule</h3>

\[
\boxed{
\frac{d}{dx}(uv)=u'v+uv'
}
\]

<h3>Quotient rule</h3>

\[
\boxed{
\frac{d}{dx}\left(\frac uv\right)
=\frac{u'v-uv'}{v^2}
}
\]

<h3>Chain rule</h3>

\[
\boxed{
\frac{dy}{dx}
=\frac{dy}{du}\frac{du}{dx}
}
\]

<div class="worked-example">

<h3>Example: differentiating wave velocity</h3>

\[
u=A\sin(\omega t-kx)
\]

<p>Holding x constant:</p>

\[
\boxed{
\frac{\partial u}{\partial t}
=A\omega\cos(\omega t-kx)
}
\]

<p>Holding t constant:</p>

\[
\boxed{
\frac{\partial u}{\partial x}
=-Ak\cos(\omega t-kx)
}
\]

</div>

<h2>1.6 Integration formula sheet</h2>

<table>
<tr><th>Integrand</th><th>Indefinite integral</th></tr>
<tr><td>\(x^n,\ n\ne-1\)</td><td>\(\frac{x^{n+1}}{n+1}+C\)</td></tr>
<tr><td>\(1/x\)</td><td>\(\ln|x|+C\)</td></tr>
<tr><td>\(e^{ax}\)</td><td>\(\frac{e^{ax}}a+C\)</td></tr>
<tr><td>\(\sin ax\)</td><td>\(-\frac{\cos ax}{a}+C\)</td></tr>
<tr><td>\(\cos ax\)</td><td>\(\frac{\sin ax}{a}+C\)</td></tr>
<tr><td>\(\sinh ax\)</td><td>\(\frac{\cosh ax}{a}+C\)</td></tr>
<tr><td>\(\cosh ax\)</td><td>\(\frac{\sinh ax}{a}+C\)</td></tr>
</table>

<p>The parameter a must be nonzero
in the corresponding integral formulas.</p>

<h3>Integration by substitution</h3>

\[
\int f(g(x))g'(x)\,dx
=\int f(u)\,du
\]

<h3>Integration by parts</h3>

\[
\boxed{
\int u\,dv=uv-\int v\,du
}
\]

<h3>Important offshore engineering integrals</h3>

\[
\int z\cosh(kz)\,dz
=
\frac{z\sinh(kz)}k
-
\frac{\cosh(kz)}{k^2}
+C
\]

\[
\int\cosh^2(kz)\,dz
=
\frac z2+\frac{\sinh(2kz)}{4k}+C
\]

\[
\int\sinh^2(kz)\,dz
=
-\frac z2+\frac{\sinh(2kz)}{4k}+C
\]

\[
\int ze^{kz}\,dz
=
e^{kz}
\left(
\frac zk-\frac1{k^2}
\right)+C
\]

<p>These expressions are particularly
useful for wave energy, distributed
hydrodynamic loading and overturning
moment calculations.</p>

<h2>1.7 Partial fractions</h2>

<p>An important identity for the
Rouse concentration derivation is:</p>

\[
\boxed{
\frac{h}{z(h-z)}
=
\frac1z+\frac1{h-z}
}
\]

<p>Therefore:</p>

\[
\int\frac{h}{z(h-z)}\,dz
=
\ln z-\ln(h-z)+C
\]

<p>For elevations between the bed
and free surface:</p>

\[
\boxed{
\int\frac{h}{z(h-z)}\,dz
=
\ln\left(\frac z{h-z}\right)+C
}
\]

<h2>1.8 Taylor series</h2>

\[
f(x+\epsilon)
=
f(x)+\epsilon f'(x)
+\frac{\epsilon^2}{2}f''(x)
+\cdots
\]

<h3>First-order approximation</h3>

\[
\boxed{
f(x+\epsilon)\approx
f(x)+\epsilon f'(x)
}
\]

<h3>Common expansions</h3>

\[
e^x=1+x+\frac{x^2}{2!}+\cdots
\]

\[
\sin x=x-\frac{x^3}{3!}+\cdots
\]

\[
\cos x=1-\frac{x^2}{2!}+\cdots
\]

\[
\sinh x=x+\frac{x^3}{3!}+\cdots
\]

\[
\cosh x=1+\frac{x^2}{2!}+\cdots
\]

<h3>Wave boundary condition application</h3>

\[
\phi(x,\eta,t)
=
\phi(x,0,t)
+\eta\phi_z(x,0,t)
+\cdots
\]

<p>For small-amplitude waves,
products of first-order perturbations
are second-order quantities.</p>

<h2>1.9 Vector operations</h2>

\[
\mathbf a=(a_x,a_y,a_z)
\]

\[
|\mathbf a|=
\sqrt{a_x^2+a_y^2+a_z^2}
\]

<h3>Dot product</h3>

\[
\boxed{
\mathbf a\cdot\mathbf b
=a_xb_x+a_yb_y+a_zb_z
}
\]

\[
\mathbf a\cdot\mathbf b
=|\mathbf a||\mathbf b|\cos\theta
\]

<h3>Cross product</h3>

\[
\mathbf a\times\mathbf b
=
\begin{pmatrix}
a_yb_z-a_zb_y\\
a_zb_x-a_xb_z\\
a_xb_y-a_yb_x
\end{pmatrix}
\]

<h3>Unit vector</h3>

\[
\widehat{\mathbf a}
=\frac{\mathbf a}{|\mathbf a|}
\]

<h3>Projection onto a structural member</h3>

\[
\mathbf u_\parallel
=(\mathbf u\cdot\widehat{\mathbf s})
\widehat{\mathbf s}
\]

\[
\boxed{
\mathbf u_\perp
=
\mathbf u-
(\mathbf u\cdot\widehat{\mathbf s})
\widehat{\mathbf s}
}
\]

<p>Use the normal velocity component
when applying cross-flow Morison
loading to an inclined slender member.</p>

<h3>Moment of a force</h3>

\[
\boxed{\mathbf M=\mathbf r\times\mathbf F}
\]

\[
|\mathbf M|=rF\sin\theta
\]

<h2>1.10 Gradient</h2>

\[
\boxed{
\nabla f=
\left(
\frac{\partial f}{\partial x},
\frac{\partial f}{\partial y},
\frac{\partial f}{\partial z}
\right)
}
\]

<p>The gradient points in the direction
of greatest local increase of a scalar.</p>

<h2>1.11 Divergence</h2>

\[
\boxed{
\nabla\cdot\mathbf u
=
\frac{\partial u}{\partial x}
+
\frac{\partial v}{\partial y}
+
\frac{\partial w}{\partial z}
}
\]

<p>For incompressible flow:</p>

\[
\nabla\cdot\mathbf u=0
\]

<h2>1.12 Curl and vorticity</h2>

\[
\boxed{
\boldsymbol\omega=\nabla\times\mathbf u
}
\]

\[
\nabla\times\mathbf u=
\begin{pmatrix}
w_y-v_z\\
u_z-w_x\\
v_x-u_y
\end{pmatrix}
\]

<p>For irrotational flow:</p>

\[
\nabla\times\mathbf u=0
\]

<p>In a simply connected domain,
a velocity potential can then be defined:</p>

\[
\mathbf u=\nabla\phi
\]

<h2>1.13 Laplacian</h2>

\[
\boxed{
\nabla^2f=
\frac{\partial^2f}{\partial x^2}
+
\frac{\partial^2f}{\partial y^2}
+
\frac{\partial^2f}{\partial z^2}
}
\]

<p>For incompressible potential flow:</p>

\[
\nabla^2\phi=0
\]

<h2>1.14 Material derivative</h2>

\[
\boxed{
\frac D{Dt}
=
\frac{\partial}{\partial t}
+
\mathbf u\cdot\nabla
}
\]

<p>In Cartesian coordinates:</p>

\[
\frac D{Dt}
=
\frac{\partial}{\partial t}
+u\frac{\partial}{\partial x}
+v\frac{\partial}{\partial y}
+w\frac{\partial}{\partial z}
\]

<p>Fluid acceleration:</p>

\[
\boxed{
\mathbf a=
\frac{\partial\mathbf u}{\partial t}
+
(\mathbf u\cdot\nabla)\mathbf u
}
\]

<h2>1.15 Integral theorems</h2>

<h3>Divergence theorem</h3>

\[
\boxed{
\int_V\nabla\cdot\mathbf F\,dV
=
\oint_S\mathbf F\cdot\mathbf n\,dA
}
\]

<h3>Stokes theorem</h3>

\[
\boxed{
\int_S(\nabla\times\mathbf F)
\cdot\mathbf n\,dA
=
\oint_{\partial S}\mathbf F\cdot d\mathbf l
}
\]

<p>Use consistent outward-normal
and boundary-orientation conventions.</p>

<h2>1.16 Ordinary differential equations</h2>

<h3>Separable equation</h3>

\[
\frac{dy}{dx}=f(x)g(y)
\]

\[
\int\frac{dy}{g(y)}
=
\int f(x)\,dx+C
\]

<p>Check separately for constant solutions
where g(y) equals zero.</p>

<h3>First-order linear equation</h3>

\[
\frac{dy}{dx}+P(x)y=Q(x)
\]

<p>Integrating factor:</p>

\[
\mu(x)=e^{\int P(x)\,dx}
\]

<p>General solution:</p>

\[
\boxed{
y=\frac1\mu
\left[
\int\mu Q\,dx+C
\right]
}
\]

<h3>Second-order constant-coefficient equation</h3>

\[
ay''+by'+cy=0
\]

<p>Characteristic equation:</p>

\[
ar^2+br+c=0
\]

<table>
<tr><th>Root type</th><th>General solution</th></tr>
<tr>
<td>Distinct real roots</td>
<td>\(C_1e^{r_1x}+C_2e^{r_2x}\)</td>
</tr>
<tr>
<td>Repeated root</td>
<td>\((C_1+C_2x)e^{rx}\)</td>
</tr>
<tr>
<td>Complex roots \(\alpha\pm i\beta\)</td>
<td>\(e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)\)</td>
</tr>
</table>

<h2>1.17 Exponential relaxation</h2>

\[
\frac{dy}{dt}
=-\frac{y-y_\infty}{\tau}
\]

\[
\boxed{
y(t)=y_\infty+
(y_0-y_\infty)e^{-t/\tau}
}
\]

<p>Applications include first-order
particle relaxation and simplified
transient transport models.</p>

<h2>1.18 Oscillating systems</h2>

\[
m\ddot x+c\dot x+kx=F(t)
\]

\[
\omega_n=\sqrt{\frac km}
\]

\[
\zeta=\frac{c}{2\sqrt{km}}
\]

<p>For an underdamped system:</p>

\[
\omega_d=\omega_n\sqrt{1-\zeta^2}
\]

<p>For harmonic forcing of amplitude F0:</p>

\[
\boxed{
X=
\frac{F_0}
{\sqrt{(k-m\omega^2)^2+(c\omega)^2}}
}
\]

<p>This is the steady harmonic
response amplitude where a finite
steady response exists.</p>

<h2>1.19 Partial differential equations</h2>

<table>
<tr><th>Equation</th><th>Typical application</th></tr>
<tr>
<td>\(\nabla^2\phi=0\)</td>
<td>Potential flow.</td>
</tr>
<tr>
<td>\(C_t=D C_{xx}\)</td>
<td>Diffusion.</td>
</tr>
<tr>
<td>\(C_t+UC_x=0\)</td>
<td>Advection.</td>
</tr>
<tr>
<td>\(C_t+UC_x=DC_{xx}\)</td>
<td>Pollutant transport.</td>
</tr>
<tr>
<td>\(\eta_{tt}=c^2\eta_{xx}\)</td>
<td>Linear nondispersive waves.</td>
</tr>
<tr>
<td>\(\nabla^2p=f\)</td>
<td>Pressure Poisson equation.</td>
</tr>
</table>

<h3>Pure advection solution</h3>

\[
C(x,t)=C_0(x-Ut)
\]

<h3>One-dimensional Gaussian diffusion</h3>

\[
C(x,t)=
\frac{M}{\sqrt{4\pi Dt}}
\exp\left(-\frac{x^2}{4Dt}\right)
\]

<p>Here M is the spatial integral
of concentration for an instantaneous
point release in an infinite domain.</p>

<h3>Gaussian advection-diffusion</h3>

\[
\boxed{
C(x,t)=
\frac{M}{\sqrt{4\pi Dt}}
\exp\left[
-\frac{(x-Ut)^2}{4Dt}
\right]
}
\]

<p>These solutions assume constant
coefficients and an infinite domain.</p>

<h2>1.20 Complex numbers</h2>

\[
i^2=-1
\]

\[
e^{i\theta}=\cos\theta+i\sin\theta
\]

\[
|a+ib|=\sqrt{a^2+b^2}
\]

<p>Phase angle:</p>

\[
\theta=\operatorname{atan2}(b,a)
\]

<p>Complex notation simplifies harmonic
wave and vibration calculations.</p>

<h2>1.21 Fourier series</h2>

\[
f(t)=\frac{a_0}{2}
+\sum_{n=1}^{\infty}
[a_n\cos(n\omega_0t)
+b_n\sin(n\omega_0t)]
\]

\[
\omega_0=\frac{2\pi}{T}
\]

\[
a_n=\frac2T
\int_0^T f(t)\cos(n\omega_0t)\,dt
\]

\[
b_n=\frac2T
\int_0^T f(t)\sin(n\omega_0t)\,dt
\]

<h2>1.22 Fourier transform</h2>

<p>Using the frequency-in-hertz convention:</p>

\[
F(f)=
\int_{-\infty}^{\infty}
x(t)e^{-i2\pi ft}\,dt
\]

\[
x(t)=
\int_{-\infty}^{\infty}
F(f)e^{i2\pi ft}\,df
\]

<h3>Sampling relationships</h3>

\[
f_s=\frac1{\Delta t}
\]

\[
f_{\mathrm{Nyquist}}=\frac{f_s}{2}
\]

\[
\Delta f=\frac{f_s}{N}
\]

<p>To avoid aliasing of a band-limited
signal, the sampling frequency must
exceed twice its highest frequency.</p>

<h2>1.23 Numerical root finding</h2>

<h3>Bisection method</h3>

\[
x_m=\frac{x_L+x_R}{2}
\]

<p>Maintain a continuous-function bracket
with opposite signs at its endpoints.</p>

<h3>Newton-Raphson method</h3>

\[
\boxed{
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}
}
\]

<h3>Secant method</h3>

\[
x_{n+1}
=
x_n-
f(x_n)
\frac{x_n-x_{n-1}}
{f(x_n)-f(x_{n-1})}
\]

<h3>Wave dispersion application</h3>

\[
f(k)=gk\tanh(kh)-\omega^2
\]

\[
f'(k)=
g\tanh(kh)
+gkh\operatorname{sech}^2(kh)
\]

\[
\boxed{
k_{n+1}
=
k_n-
\frac{gk_n\tanh(k_nh)-\omega^2}
{g\tanh(k_nh)+gk_nh\operatorname{sech}^2(k_nh)}
}
\]

<h2>1.24 Numerical integration</h2>

<h3>Trapezoidal rule</h3>

\[
\int_a^b f(x)\,dx
\approx
\sum_{i=0}^{N-1}
\frac{f_i+f_{i+1}}2
(x_{i+1}-x_i)
\]

<h3>Composite Simpson rule</h3>

\[
I\approx\frac{\Delta x}{3}
[f_0+4f_1+2f_2+\cdots+4f_{N-1}+f_N]
\]

<p>Composite Simpson integration requires
uniform spacing and an even number
of intervals.</p>

<h2>1.25 Cycle averages</h2>

\[
\overline f=\frac1T\int_0^T f(t)\,dt
\]

\[
f_{\mathrm{RMS}}
=\sqrt{\frac1T\int_0^T f^2(t)\,dt}
\]

\[
\overline{\sin\omega t}=0
\]

\[
\overline{\sin^2\omega t}
=\frac12
\]

\[
\overline{\cos^2\omega t}
=\frac12
\]

<p>For a sinusoid with amplitude A:</p>

\[
\boxed{f_{\mathrm{RMS}}=\frac A{\sqrt2}}
\]

<h2>1.26 Mathematical method selection</h2>

<table>
<tr><th>Problem</th><th>Recommended method</th></tr>
<tr><td>Derivative of a wave function</td><td>Chain rule.</td></tr>
<tr><td>Integral containing elevation times force</td><td>Integration by parts.</td></tr>
<tr><td>Rouse concentration derivation</td><td>Separation and partial fractions.</td></tr>
<tr><td>Wave dispersion equation</td><td>Bracketed root finding or Newton iteration.</td></tr>
<tr><td>Velocity from potential</td><td>Gradient.</td></tr>
<tr><td>Incompressibility check</td><td>Divergence.</td></tr>
<tr><td>Irrotationality check</td><td>Curl.</td></tr>
<tr><td>Force on an inclined member</td><td>Vector projection.</td></tr>
<tr><td>Overturning moment</td><td>Cross product and integration.</td></tr>
<tr><td>Random wave frequency analysis</td><td>Fourier analysis.</td></tr>
</table>

<h2>1.27 Interactive differentiation practice</h2>

<div class="worked-example">

<p>Consider the wave function:</p>

\[
\eta=a\sin(\omega t-kx)
\]

<label>Amplitude (m)</label>
<input id="revMathA" type="number" value="2" step="0.1">

<label>Angular frequency (rad/s)</label>
<input id="revMathW" type="number" value="0.6" step="0.1">

<label>Wavenumber (rad/m)</label>
<input id="revMathK" type="number" value="0.05" step="0.01">

<label>Position (m)</label>
<input id="revMathX" type="number" value="10">

<label>Time (s)</label>
<input id="revMathT" type="number" value="2">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const a=get('revMathA');
const w=get('revMathW');
const k=get('revMathK');
const x=get('revMathX');
const t=get('revMathT');
const p=w*t-k*x;

document.getElementById('revMathResult').textContent=[
'Phase: '+p.toFixed(6)+' rad',
'Elevation: '+(a*Math.sin(p)).toFixed(6)+' m',
'Time derivative: '+(a*w*Math.cos(p)).toFixed(6)+' m/s',
'Spatial derivative: '+(-a*k*Math.cos(p)).toFixed(6),
'Second time derivative: '+(-a*w*w*Math.sin(p)).toFixed(6)+' m/s²'
].join('\n');
">Evaluate derivatives</button>

<pre id="revMathResult">Results appear here.</pre>

</div>

<h2>1.28 Rapid revision questions</h2>

<details>
<summary>Differentiate cosh(k(z+h)) with respect to z.</summary>

\[
k\sinh(k(z+h))
\]

</details>

<details>
<summary>Integrate z exp(kz).</summary>

\[
e^{kz}
\left(
\frac zk-\frac1{k^2}
\right)+C
\]

</details>

<details>
<summary>Find the divergence of u = 2x, v = -2y, w = 0.</summary>

\[
\nabla\cdot\mathbf u=2-2+0=0
\]

<p>The velocity field satisfies
incompressible continuity.</p>

</details>

<details>
<summary>Find the normal component of a 2 m/s
velocity incident at 30 degrees to a member axis.</summary>

\[
U_\perp=U\sin30^\circ
\]

\[
\boxed{U_\perp=1\ \mathrm{m/s}}
\]

</details>

<details>
<summary>What is the average of cos² over one complete period?</summary>

\[
\boxed{\frac12}
\]

</details>

<div class="chapter-summary">

<h3>Mathematics examination checklist</h3>

<ul>
<li>Define coordinates before differentiating.</li>
<li>Check whether derivatives are partial or total.</li>
<li>Apply the chain rule to wave phase.</li>
<li>Convert degrees to radians where required.</li>
<li>Include integration constants.</li>
<li>Apply boundary and initial conditions.</li>
<li>Check dimensions and limiting behaviour.</li>
<li>Verify numerical convergence.</li>
</ul>

</div>

`);
registerLesson(
"Examinations and Revision",
"Fluid mechanics formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Recall fluid properties and their dimensions.</li>
<li>Solve hydrostatic pressure and force problems.</li>
<li>Apply mass, momentum and energy conservation.</li>
<li>Identify appropriate flow simplifications.</li>
<li>Calculate pipe and open-channel flow parameters.</li>
<li>Recall boundary-layer and turbulence relationships.</li>
</ul>
</div>

<h2>2.1 Fluid properties</h2>

<table>
<tr><th>Property</th><th>Equation</th><th>SI unit</th></tr>
<tr>
<td>Density</td>
<td>\(\rho=m/V\)</td>
<td>kg/m³</td>
</tr>
<tr>
<td>Specific weight</td>
<td>\(\gamma=\rho g\)</td>
<td>N/m³</td>
</tr>
<tr>
<td>Specific gravity</td>
<td>\(SG=\rho/\rho_{\mathrm{ref}}\)</td>
<td>Dimensionless</td>
</tr>
<tr>
<td>Dynamic viscosity</td>
<td>\(\mu=\tau/(du/dy)\)</td>
<td>Pa·s</td>
</tr>
<tr>
<td>Kinematic viscosity</td>
<td>\(\nu=\mu/\rho\)</td>
<td>m²/s</td>
</tr>
<tr>
<td>Bulk modulus</td>
<td>\(K=-V\,dp/dV\)</td>
<td>Pa</td>
</tr>
<tr>
<td>Surface tension</td>
<td>\(\sigma=F/L\)</td>
<td>N/m</td>
</tr>
</table>

<h3>Representative fluid properties</h3>

<table>
<tr><th>Fluid</th><th>Density</th><th>Kinematic viscosity</th></tr>
<tr>
<td>Freshwater near 20°C</td>
<td>998 kg/m³</td>
<td>Approximately 1.0 × 10⁻⁶ m²/s</td>
</tr>
<tr>
<td>Seawater</td>
<td>Approximately 1025 kg/m³</td>
<td>Approximately 1.1 × 10⁻⁶ m²/s</td>
</tr>
<tr>
<td>Air near 20°C and 1 atm</td>
<td>Approximately 1.2 kg/m³</td>
<td>Approximately 1.5 × 10⁻⁵ m²/s</td>
</tr>
</table>

<p>Use the fluid properties specified
in the examination question when available.</p>

<h2>2.2 Newtonian viscosity</h2>

\[
\boxed{
\tau=\mu\frac{du}{dy}
}
\]

<p>This simple shear relationship
applies to Newtonian fluids.</p>

<p>General incompressible Newtonian
viscous stress tensor:</p>

\[
\tau_{ij}
=
\mu
\left(
\frac{\partial u_i}{\partial x_j}
+
\frac{\partial u_j}{\partial x_i}
\right)
\]

<h2>2.3 Hydrostatic pressure</h2>

<p>For an upward-positive vertical coordinate:</p>

\[
\boxed{
\frac{dp}{dz}=-\rho g
}
\]

<p>For constant density and depth h
below the free surface:</p>

\[
p=p_0+\rho gh
\]

\[
\boxed{p_{\mathrm{gauge}}=\rho gh}
\]

<p>For variable density:</p>

\[
p(z)=p(z_0)+g\int_z^{z_0}\rho(\zeta)\,d\zeta
\]

<h2>2.4 Hydrostatic force</h2>

\[
\boxed{F=\rho gA\overline h}
\]

<p>Here A is the submerged plane area
and h-bar is its centroid depth.</p>

<h3>Centre of pressure</h3>

\[
\boxed{
h_{cp}
=
\overline h+
\frac{I_G\sin^2\theta}
{A\overline h}
}
\]

<p>Here theta is the inclination of
the plane to the horizontal and IG
is its centroidal second moment
of area about an axis parallel
to the free surface.</p>

<p>The expression assumes gauge pressure
with atmospheric pressure at the
free surface.</p>

<h3>Common second moments of area</h3>

\[
I_{\mathrm{rectangle}}=\frac{bh^3}{12}
\]

\[
I_{\mathrm{circle}}=\frac{\pi D^4}{64}
\]

<h3>Vertical rectangular gate from free surface</h3>

\[
\boxed{F=\frac12\rho gbH^2}
\]

\[
\boxed{h_{cp}=\frac{2H}{3}}
\]

\[
\boxed{M_{\mathrm{bottom}}=\frac16\rho gbH^3}
\]

<svg viewBox="0 0 700 310" width="100%">

<rect x="50" y="35" width="250" height="240"
fill="#3b82f6" fill-opacity=".12"/>

<path d="M50 35H300"
stroke="#2563eb" stroke-width="3"/>

<path d="M300 35V275"
stroke="currentColor" stroke-width="5"/>

<path d="M300 35L530 275H300Z"
fill="#2563eb" fill-opacity=".15"
stroke="#2563eb" stroke-width="2"/>

<g stroke="#2563eb" stroke-width="2">
<path d="M350 95H300"/>
<path d="M410 150H300"/>
<path d="M470 215H300"/>
<path d="M530 275H300"/>
</g>

<path d="M300 195H560"
stroke="#dc2626" stroke-width="3"/>

<circle cx="300" cy="195" r="5" fill="#dc2626"/>

<g fill="currentColor" font-size="15">
<text x="70" y="25">Free surface</text>
<text x="130" y="150">Water depth H</text>
<text x="440" y="120">Pressure distribution</text>
<text x="565" y="200">F</text>
<text x="310" y="185">Centre of pressure</text>
<text x="535" y="280">ρgH</text>
<text x="350" y="305" text-anchor="middle">
Hydrostatic loading on a vertical gate
</text>
</g>

</svg>

<h2>2.5 Buoyancy</h2>

\[
\boxed{F_B=\rho_f gV_{\mathrm{displaced}}}
\]

<p>For a freely floating body in
static vertical equilibrium:</p>

\[
W=F_B
\]

\[
mg=\rho_f gV_{\mathrm{displaced}}
\]

<h3>Apparent submerged weight</h3>

\[
\boxed{
W'=(\rho_p-\rho_f)gV
}
\]

<p>This is important for sediment
settling and submerged structures.</p>

<h2>2.6 Mass conservation</h2>

<p>General differential continuity:</p>

\[
\boxed{
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf u)=0
}
\]

<p>For incompressible flow:</p>

\[
\boxed{\nabla\cdot\mathbf u=0}
\]

<h3>Volume discharge</h3>

\[
Q=\int_A\mathbf u\cdot\mathbf n\,dA
\]

<p>For uniform normal velocity:</p>

\[
\boxed{Q=UA}
\]

<h3>Steady incompressible streamtube</h3>

\[
\boxed{A_1U_1=A_2U_2}
\]

<h3>Mass flow rate</h3>

\[
\boxed{\dot m=\rho Q}
\]

<h2>2.7 Reynolds transport theorem</h2>

<p>For an extensive system property B
with corresponding property per unit mass b:</p>

\[
\boxed{
\frac{dB_{\mathrm{system}}}{dt}
=
\frac{\partial}{\partial t}
\int_{CV}\rho b\,dV
+
\oint_{CS}\rho b
(\mathbf u\cdot\mathbf n)\,dA
}
\]

<p>This expression uses a fixed
control volume.</p>

<h2>2.8 Momentum conservation</h2>

\[
\boxed{
\sum\mathbf F
=
\frac{\partial}{\partial t}
\int_{CV}\rho\mathbf u\,dV
+
\oint_{CS}
\rho\mathbf u
(\mathbf u\cdot\mathbf n)\,dA
}
\]

<p>For steady flow with uniform
inlet and outlet velocity profiles:</p>

\[
\boxed{
\sum\mathbf F=
\sum_{\mathrm{out}}\dot m\mathbf U
-
\sum_{\mathrm{in}}\dot m\mathbf U
}
\]

<h3>Momentum correction factor</h3>

\[
\beta_m=
\frac{\int_Au^2\,dA}{AU^2}
\]

<p>For fully developed laminar
circular-pipe flow:</p>

\[
\beta_m=\frac43
\]

<p>For a uniform velocity profile:</p>

\[
\beta_m=1
\]

<h3>Jet force</h3>

<p>For a steady jet whose normal
velocity component is reduced to zero:</p>

\[
\boxed{F=\rho QU}
\]

<p>Include pressure and other external
forces whenever they are significant.</p>

<h2>2.9 Bernoulli equation</h2>

\[
\boxed{
\frac p{\rho g}
+
\frac{U^2}{2g}
+
z
=\mathrm{constant}
}
\]

<h3>Required assumptions</h3>

<ul>
<li>Steady flow.</li>
<li>Constant density.</li>
<li>Negligible viscous energy losses.</li>
<li>Conservative body forces.</li>
<li>Application along a streamline.</li>
</ul>

<p>For irrotational flow satisfying
the other assumptions, the constant
can be shared throughout the connected
flow region.</p>

<h3>Pressure form</h3>

\[
p+\frac12\rho U^2+\rho gz
=\mathrm{constant}
\]

<h3>Dynamic pressure</h3>

\[
\boxed{q=\frac12\rho U^2}
\]

<h3>Stagnation pressure</h3>

<p>For incompressible, lossless deceleration
to rest at the same elevation:</p>

\[
\boxed{p_s=p+\frac12\rho U^2}
\]

<h2>2.10 Extended energy equation</h2>

\[
\boxed{
\frac{p_1}{\rho g}
+\alpha_1\frac{U_1^2}{2g}
+z_1+h_p
=
\frac{p_2}{\rho g}
+\alpha_2\frac{U_2^2}{2g}
+z_2+h_t+h_L
}
\]

<p>Here hp is pump head, ht is turbine
head and hL is energy loss.</p>

<h3>Kinetic energy correction factor</h3>

\[
\alpha=
\frac{\int_Au^3\,dA}{AU^3}
\]

<p>For fully developed laminar
circular-pipe flow:</p>

\[
\alpha=2
\]

<h3>Pump input power</h3>

\[
\boxed{
P_{\mathrm{input}}=
\frac{\rho gQh_p}{\eta_p}
}
\]

<h3>Turbine output power</h3>

\[
\boxed{
P_{\mathrm{output}}=
\eta_t\rho gQh_t
}
\]

<h2>2.11 Torricelli equation</h2>

\[
\boxed{U=\sqrt{2gh}}
\]

<p>Applies to ideal discharge from
a large reservoir through a small
opening, with equal gas pressure
at the free surface and outlet.</p>

<p>For a real orifice:</p>

\[
\boxed{Q=C_dA_o\sqrt{2gh}}
\]

<h2>2.12 Pipe flow</h2>

\[
A=\frac{\pi D^2}{4}
\]

\[
U=\frac{4Q}{\pi D^2}
\]

\[
Re_D=\frac{UD}{\nu}
\]

<table>
<tr><th>Pipe Reynolds number</th><th>Typical regime</th></tr>
<tr><td>Below 2300</td><td>Laminar.</td></tr>
<tr><td>2300–4000</td><td>Transitional.</td></tr>
<tr><td>Above 4000</td><td>Usually turbulent.</td></tr>
</table>

<p>These thresholds are approximate
and depend on disturbances and
inlet conditions.</p>

<h2>2.13 Darcy-Weisbach equation</h2>

\[
\boxed{
h_f=f_D\frac LD\frac{U^2}{2g}
}
\]

\[
\boxed{
\Delta p=f_D\frac LD\frac{\rho U^2}{2}
}
\]

<h3>Laminar circular-pipe flow</h3>

\[
\boxed{f_D=\frac{64}{Re_D}}
\]

<h3>Colebrook equation</h3>

\[
\boxed{
\frac1{\sqrt{f_D}}
=
-2\log_{10}
\left(
\frac{\epsilon}{3.7D}
+
\frac{2.51}{Re_D\sqrt{f_D}}
\right)
}
\]

<p>Used for turbulent pipe flow.</p>

<h3>Minor losses</h3>

\[
h_m=K\frac{U^2}{2g}
\]

\[
h_L=
\sum h_f+\sum h_m
\]

<div class="warning">
<p>Darcy and Fanning friction factors
are different:</p>

\[
f_D=4f_F
\]

<p>Do not substitute a Fanning factor
directly into the Darcy-Weisbach
equation.</p>
</div>

<h2>2.14 Open-channel flow</h2>

\[
R_h=\frac{A}{P_w}
\]

\[
D_h=\frac{A}{T_w}
\]

<p>Rh is hydraulic radius and Dh is
hydraulic depth. Pw is wetted perimeter
and Tw is free-surface width.</p>

<h3>Froude number</h3>

\[
\boxed{
Fr=\frac U{\sqrt{gD_h}}
}
\]

<p>For a rectangular channel:</p>

\[
Fr=\frac U{\sqrt{gh}}
\]

<h3>Manning equation</h3>

\[
\boxed{
U=\frac1nR_h^{2/3}S_f^{1/2}
}
\]

\[
Q=\frac AnR_h^{2/3}S_f^{1/2}
\]

<p>For steady uniform flow, friction
slope equals bed slope.</p>

<h3>Chezy equation</h3>

\[
U=C\sqrt{R_hS_f}
\]

<h2>2.15 Specific energy</h2>

<p>For a rectangular channel with
unit-width discharge q:</p>

\[
q=Uh
\]

\[
\boxed{
E=h+\frac{q^2}{2gh^2}
}
\]

<h3>Critical depth</h3>

\[
\boxed{
h_c=\left(\frac{q^2}{g}\right)^{1/3}
}
\]

\[
E_{\min}=\frac32h_c
\]

<p>These formulas use a uniform
velocity approximation.</p>

<h2>2.16 Hydraulic jump</h2>

<p>For a rectangular channel,
the conjugate-depth relationship is:</p>

\[
\boxed{
\frac{h_2}{h_1}
=
\frac12
\left[
\sqrt{1+8Fr_1^2}-1
\right]
}
\]

<p>Specific energy loss:</p>

\[
\boxed{
\Delta E=
\frac{(h_2-h_1)^3}{4h_1h_2}
}
\]

<p>A hydraulic jump transitions
from supercritical to subcritical
flow while dissipating energy.</p>

<h2>2.17 Euler equation</h2>

\[
\boxed{
\rho\frac{D\mathbf u}{Dt}
=
-\nabla p+\rho\mathbf g
}
\]

<p>Used when viscous forces can
be neglected.</p>

<h2>2.18 Navier-Stokes equations</h2>

<p>For an incompressible Newtonian
fluid with constant viscosity:</p>

\[
\boxed{
\rho
\left[
\frac{\partial\mathbf u}{\partial t}
+
(\mathbf u\cdot\nabla)\mathbf u
\right]
=
-\nabla p
+\mu\nabla^2\mathbf u
+\rho\mathbf g
}
\]

<p>Together with:</p>

\[
\nabla\cdot\mathbf u=0
\]

<table>
<tr><th>Term</th><th>Physical meaning</th></tr>
<tr><td>\(\rho\mathbf u_t\)</td><td>Local acceleration.</td></tr>
<tr><td>\(\rho(\mathbf u\cdot\nabla)\mathbf u\)</td><td>Convective acceleration.</td></tr>
<tr><td>\(-\nabla p\)</td><td>Pressure-gradient force per volume.</td></tr>
<tr><td>\(\mu\nabla^2\mathbf u\)</td><td>Viscous force per volume.</td></tr>
<tr><td>\(\rho\mathbf g\)</td><td>Gravitational force per volume.</td></tr>
</table>

<h2>2.19 Governing equation selection</h2>

<table>
<tr><th>Flow condition</th><th>Useful simplification</th></tr>
<tr>
<td>Stationary fluid</td>
<td>Hydrostatic balance.</td>
</tr>
<tr>
<td>Inviscid flow</td>
<td>Euler equation.</td>
</tr>
<tr>
<td>Incompressible and irrotational flow</td>
<td>Laplace equation for potential.</td>
</tr>
<tr>
<td>Very small Reynolds number</td>
<td>Stokes flow approximation.</td>
</tr>
<tr>
<td>Thin attached viscous layer</td>
<td>Boundary-layer equations.</td>
</tr>
<tr>
<td>General viscous incompressible flow</td>
<td>Navier-Stokes and continuity.</td>
</tr>
</table>

<h2>2.20 Potential flow</h2>

\[
\mathbf u=\nabla\phi
\]

\[
\boxed{\nabla^2\phi=0}
\]

<h3>Unsteady Bernoulli equation</h3>

\[
\boxed{
\frac{\partial\phi}{\partial t}
+
\frac12|\nabla\phi|^2
+
\frac p\rho
+gz=F(t)
}
\]

<p>The arbitrary function F(t) can
be absorbed into the potential
through an appropriate gauge choice.</p>

<h2>2.21 Fully developed laminar flows</h2>

<h3>Plane Couette flow</h3>

\[
u(y)=U\frac yh
\]

\[
\tau=\mu\frac Uh
\]

<p>Assumes one stationary plate,
one moving plate and no pressure gradient.</p>

<h3>Plane Poiseuille flow</h3>

<p>For stationary plates at y = 0 and y = h:</p>

\[
\boxed{
u(y)=
-\frac1{2\mu}\frac{dp}{dx}y(h-y)
}
\]

<h3>Circular Hagen-Poiseuille flow</h3>

\[
\boxed{
u(r)=\frac{\Delta p}{4\mu L}(R^2-r^2)
}
\]

\[
\boxed{
Q=\frac{\pi R^4\Delta p}{8\mu L}
}
\]

\[
U_{\max}=2U_{\mathrm{mean}}
\]

<p>These solutions assume steady,
fully developed, laminar Newtonian flow.</p>

<h2>2.22 Dimensionless numbers</h2>

<table>
<tr><th>Number</th><th>Equation</th><th>Interpretation</th></tr>
<tr>
<td>Reynolds</td>
<td>\(Re=UL/\nu\)</td>
<td>Inertia versus viscosity.</td>
</tr>
<tr>
<td>Froude</td>
<td>\(Fr=U/\sqrt{gL}\)</td>
<td>Inertia versus gravity.</td>
</tr>
<tr>
<td>Weber</td>
<td>\(We=\rho U^2L/\sigma\)</td>
<td>Inertia versus surface tension.</td>
</tr>
<tr>
<td>Euler</td>
<td>\(Eu=\Delta p/(\rho U^2)\)</td>
<td>Pressure versus inertia.</td>
</tr>
<tr>
<td>Mach</td>
<td>\(Ma=U/c_s\)</td>
<td>Flow speed versus sound speed.</td>
</tr>
<tr>
<td>Strouhal</td>
<td>\(St=fL/U\)</td>
<td>Unsteadiness.</td>
</tr>
<tr>
<td>Keulegan-Carpenter</td>
<td>\(KC=U_mT/D\)</td>
<td>Oscillatory excursion relative to diameter.</td>
</tr>
<tr>
<td>Péclet</td>
<td>\(Pe=UL/D_c\)</td>
<td>Advection versus diffusion.</td>
</tr>
<tr>
<td>Richardson</td>
<td>\(Ri=g'L/U^2\)</td>
<td>Buoyancy versus inertia.</td>
</tr>
<tr>
<td>Schmidt</td>
<td>\(Sc=\nu/D_c\)</td>
<td>Momentum versus scalar diffusivity.</td>
</tr>
</table>

<p>Characteristic length and velocity
must be chosen consistently with
the physical problem.</p>

<h2>2.23 Buckingham Pi theorem</h2>

<p>For n dimensional variables involving
r independent fundamental dimensions:</p>

\[
\boxed{N_\pi=n-r}
\]

<p>For drag on a body:</p>

\[
C_D=\frac{F_D}{\frac12\rho U^2A}
\]

<p>For a fixed geometry in incompressible
steady flow, the drag coefficient
may primarily depend on Reynolds number.</p>

<p>Roughness, turbulence, free surfaces
and other effects can introduce
additional dimensionless parameters.</p>

<h2>2.24 Froude model scaling</h2>

<p>Define prototype-to-model length ratio:</p>

\[
\lambda_L=\frac{L_p}{L_m}
\]

<p>For equal gravitational acceleration
and Froude similarity:</p>

\[
\lambda_U=\lambda_L^{1/2}
\]

\[
\lambda_T=\lambda_L^{1/2}
\]

\[
\lambda_Q=\lambda_L^{5/2}
\]

\[
\lambda_F=\lambda_\rho\lambda_L^3
\]

\[
\lambda_M=\lambda_\rho\lambda_L^4
\]

<p>Here lambda-rho is the prototype-to-model
density ratio.</p>

<h2>2.25 Boundary-layer equations</h2>

<p>For steady, two-dimensional,
incompressible boundary-layer flow:</p>

\[
u_x+v_y=0
\]

\[
\boxed{
u u_x+v u_y
=
-\frac1\rho p_x+\nu u_{yy}
}
\]

<p>For a zero-pressure-gradient
laminar flat-plate boundary layer:</p>

\[
Re_x=\frac{U_\infty x}{\nu}
\]

\[
\boxed{
\delta_{99}\approx\frac{5x}{\sqrt{Re_x}}
}
\]

\[
\delta^*=\frac{1.7208x}{\sqrt{Re_x}}
\]

\[
\theta_m=\frac{0.664x}{\sqrt{Re_x}}
\]

\[
C_{f,x}=\frac{0.664}{\sqrt{Re_x}}
\]

\[
\overline C_f=\frac{1.328}{\sqrt{Re_L}}
\]

<h2>2.26 Boundary-layer integral quantities</h2>

\[
\delta^*=
\int_0^\infty
\left(1-\frac u{U_e}\right)dy
\]

\[
\theta_m=
\int_0^\infty
\frac u{U_e}
\left(1-\frac u{U_e}\right)dy
\]

\[
H_s=\frac{\delta^*}{\theta_m}
\]

<h3>Wall shear stress</h3>

\[
\tau_w=\mu
\left.\frac{\partial u}{\partial y}\right|_w
\]

<h3>Separation criterion</h3>

<p>At the classical steady
two-dimensional separation point:</p>

\[
\tau_w=0
\]

<p>An adverse pressure gradient
can promote separation.</p>

<h2>2.27 Oscillatory boundary layer</h2>

\[
\omega=\frac{2\pi}{T}
\]

\[
\boxed{
\delta_s=\sqrt{\frac{2\nu}{\omega}}
}
\]

<p>This is the Stokes oscillatory
viscous penetration depth, not
a universal 99-percent boundary-layer
thickness.</p>

<h2>2.28 Wall coordinates</h2>

\[
u_*=\sqrt{\frac{|\tau_w|}{\rho}}
\]

\[
u^+=\frac u{u_*}
\]

\[
\boxed{y^+=\frac{u_*y}{\nu}}
\]

<h3>Viscous sublayer</h3>

\[
u^+\approx y^+
\]

<h3>Logarithmic layer</h3>

\[
u^+=\frac1\kappa\ln y^++B
\]

<p>For a smooth wall, B is commonly
approximately 5, depending on
the adopted convention.</p>

<h2>2.29 Turbulence</h2>

<h3>Reynolds decomposition</h3>

\[
u_i=\overline u_i+u_i'
\]

\[
\overline{u_i'}=0
\]

<h3>Turbulent kinetic energy</h3>

\[
\boxed{
k_t=\frac12
\overline{u'^2+v'^2+w'^2}
}
\]

<h3>Reynolds stress</h3>

\[
\boxed{
\tau_{ij}^{R}
=-\rho\overline{u_i'u_j'}
}
\]

<h3>RANS momentum equation</h3>

\[
\rho
\left[
\frac{\partial\overline u_i}{\partial t}
+
\overline u_j
\frac{\partial\overline u_i}{\partial x_j}
\right]
=
-\frac{\partial\overline p}{\partial x_i}
+
\mu\nabla^2\overline u_i
-
\rho\frac{\partial\overline{u_i'u_j'}}{\partial x_j}
+\rho g_i
\]

<h3>Boussinesq eddy-viscosity closure</h3>

\[
-\overline{u_i'u_j'}
=
2\nu_tS_{ij}
-\frac23k_t\delta_{ij}
\]

\[
S_{ij}=
\frac12
\left(
\frac{\partial\overline u_i}{\partial x_j}
+
\frac{\partial\overline u_j}{\partial x_i}
\right)
\]

<h2>2.30 Turbulence scales</h2>

<h3>Kolmogorov length scale</h3>

\[
\eta_K=\left(\frac{\nu^3}{\varepsilon}\right)^{1/4}
\]

<h3>Kolmogorov time scale</h3>

\[
\tau_K=\left(\frac{\nu}{\varepsilon}\right)^{1/2}
\]

<h3>Kolmogorov velocity scale</h3>

\[
u_K=(\nu\varepsilon)^{1/4}
\]

<h3>Turbulent kinetic energy spectrum</h3>

\[
E(k_w)=C_K\varepsilon^{2/3}k_w^{-5/3}
\]

<p>This scaling applies within
the idealised inertial subrange
of sufficiently high-Reynolds-number
turbulence.</p>

<h2>2.31 Interactive fluid mechanics calculator</h2>

<div class="worked-example">

<label>Density (kg/m³)</label>
<input id="revFluidRho" type="number" value="1000">

<label>Kinematic viscosity (m²/s)</label>
<input id="revFluidNu" type="number" value="0.000001" step="0.0000001">

<label>Velocity (m/s)</label>
<input id="revFluidU" type="number" value="2" step="0.1">

<label>Characteristic length (m)</label>
<input id="revFluidL" type="number" value="0.5" step="0.1">

<label>Water depth (m)</label>
<input id="revFluidH" type="number" value="3" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rho=get('revFluidRho');
const nu=get('revFluidNu');
const U=get('revFluidU');
const L=get('revFluidL');
const h=get('revFluidH');
const out=document.getElementById('revFluidResult');

if(!(rho&gt;0 &amp;&amp; nu&gt;0 &amp;&amp; L&gt;0
&amp;&amp; h&gt;0 &amp;&amp; U&gt;=0)){
out.textContent='Enter valid positive fluid and geometric parameters.';
return;
}

const Re=U*L/nu;
const Fr=U/Math.sqrt(9.81*h);

out.textContent=[
'Reynolds number: '+Re.toExponential(5),
'Froude number: '+Fr.toFixed(6),
'Dynamic pressure: '+(0.5*rho*U*U).toFixed(4)+' Pa',
'Hydrostatic gauge pressure: '+(rho*9.81*h).toFixed(4)+' Pa',
'Velocity head: '+(U*U/(2*9.81)).toFixed(6)+' m',
'Dynamic viscosity: '+(rho*nu).toExponential(5)+' Pa·s',
'Rectangular open-channel regime: '+(Math.abs(Fr-1)&lt;1e-6?'Critical':Fr&lt;1?'Subcritical':'Supercritical')
].join('\n');
">Calculate fluid parameters</button>

<pre id="revFluidResult">Results appear here.</pre>

</div>

<h2>2.32 Rapid examination questions</h2>

<details>
<summary>Calculate gauge pressure at 20 m
depth in seawater of density 1025 kg/m³.</summary>

\[
p=1025(9.81)(20)
\]

\[
\boxed{p=201105\ \mathrm{Pa}}
\]

</details>

<details>
<summary>Calculate Reynolds number for water
flowing at 2 m/s through a 0.1 m pipe.</summary>

\[
Re=\frac{2(0.1)}{10^{-6}}
\]

\[
\boxed{Re=200000}
\]

<p>The pipe flow is normally turbulent.</p>

</details>

<details>
<summary>Find the hydrostatic force on a vertical
gate 2 m wide and 3 m deep, starting at the free surface.</summary>

\[
F=\frac12(1000)(9.81)(2)(3^2)
\]

\[
\boxed{F=88290\ \mathrm N}
\]

\[
h_{cp}=\frac{2(3)}3=2\ \mathrm m
\]

</details>

<details>
<summary>Calculate the critical depth for a
unit-width discharge of 4 m²/s.</summary>

\[
h_c=
\left(\frac{4^2}{9.81}\right)^{1/3}
\]

\[
\boxed{h_c\approx1.177\ \mathrm m}
\]

</details>

<details>
<summary>Why is Bernoulli generally unsuitable
across a hydraulic jump without a loss term?</summary>

<p>A hydraulic jump dissipates mechanical
energy through turbulence and mixing.</p>

<p>Momentum conservation remains applicable,
but the energy equation must include
the head loss.</p>

</details>

<div class="chapter-summary">

<h3>Fluid mechanics examination checklist</h3>

<ul>
<li>Draw the control volume.</li>
<li>Define pressure and coordinate conventions.</li>
<li>Identify all external forces.</li>
<li>Check whether flow is steady.</li>
<li>Check whether density is constant.</li>
<li>Identify significant viscous losses.</li>
<li>Choose the correct characteristic length.</li>
<li>Distinguish force on fluid from force on structure.</li>
<li>Report units and physical interpretation.</li>
</ul>

</div>

`);
registerLesson(
"Examinations and Revision",
"CFD formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Recall governing conservation equations.</li>
<li>Apply finite-difference and finite-volume discretisation.</li>
<li>Calculate numerical stability restrictions.</li>
<li>Understand pressure-velocity coupling.</li>
<li>Select appropriate turbulence models.</li>
<li>Evaluate mesh and time-step convergence.</li>
<li>Distinguish numerical verification from physical validation.</li>
</ul>
</div>

<h2>3.1 Governing equations</h2>

<h3>Continuity</h3>

\[
\frac{\partial\rho}{\partial t}
+
\nabla\cdot(\rho\mathbf u)=0
\]

<h3>Incompressible continuity</h3>

\[
\boxed{\nabla\cdot\mathbf u=0}
\]

<h3>Incompressible Navier-Stokes</h3>

\[
\boxed{
\frac{\partial\mathbf u}{\partial t}
+
(\mathbf u\cdot\nabla)\mathbf u
=
-\frac1\rho\nabla p
+\nu\nabla^2\mathbf u
+\mathbf g
}
\]

<h3>General scalar transport equation</h3>

\[
\boxed{
\frac{\partial(\rho\varphi)}{\partial t}
+
\nabla\cdot(\rho\mathbf u\varphi)
=
\nabla\cdot(\Gamma\nabla\varphi)
+
S_\varphi
}
\]

<p>The equation represents transient
storage, convection, diffusion
and source terms.</p>

<h2>3.2 Finite-difference approximations</h2>

<p>For uniform grid spacing delta-x:</p>

<h3>Forward difference</h3>

\[
f'_i\approx\frac{f_{i+1}-f_i}{\Delta x}
\]

\[
\mathrm{Error}=O(\Delta x)
\]

<h3>Backward difference</h3>

\[
f'_i\approx\frac{f_i-f_{i-1}}{\Delta x}
\]

\[
\mathrm{Error}=O(\Delta x)
\]

<h3>Central difference</h3>

\[
\boxed{
f'_i\approx
\frac{f_{i+1}-f_{i-1}}{2\Delta x}
}
\]

\[
\mathrm{Error}=O(\Delta x^2)
\]

<h3>Second derivative</h3>

\[
\boxed{
f''_i\approx
\frac{f_{i+1}-2f_i+f_{i-1}}
{\Delta x^2}
}
\]

\[
\mathrm{Error}=O(\Delta x^2)
\]

<svg viewBox="0 0 700 200" width="100%">

<path d="M50 100H650"
stroke="currentColor" stroke-width="2"/>

<g fill="#2563eb">
<circle cx="150" cy="100" r="7"/>
<circle cx="350" cy="100" r="7"/>
<circle cx="550" cy="100" r="7"/>
</g>

<g stroke="currentColor" stroke-width="1.5">
<path d="M150 140H350"/>
<path d="M350 140H550"/>
<path d="M150 130V150"/>
<path d="M350 130V150"/>
<path d="M550 130V150"/>
</g>

<g fill="currentColor" text-anchor="middle" font-size="16">
<text x="150" y="80">i − 1</text>
<text x="350" y="80">i</text>
<text x="550" y="80">i + 1</text>
<text x="250" y="165">Δx</text>
<text x="450" y="165">Δx</text>
<text x="350" y="195">Uniform finite-difference stencil</text>
</g>

</svg>

<h2>3.3 Taylor-series derivation</h2>

\[
f_{i+1}
=
f_i+\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i
+\frac{\Delta x^3}{6}f'''_i+\cdots
\]

\[
f_{i-1}
=
f_i-\Delta x f'_i
+\frac{\Delta x^2}{2}f''_i
-\frac{\Delta x^3}{6}f'''_i+\cdots
\]

<p>Subtracting the expansions produces
the central first-derivative formula.</p>

<p>Adding them produces the central
second-derivative formula.</p>

<h2>3.4 Finite-volume conservation</h2>

<p>Integrate scalar transport over
a fixed control volume:</p>

\[
\frac{d}{dt}\int_V\rho\varphi\,dV
+
\oint_S\rho\varphi
\mathbf u\cdot\mathbf n\,dA
=
\oint_S\Gamma\nabla\varphi
\cdot\mathbf n\,dA
+
\int_VS_\varphi\,dV
\]

<p>Approximate using face fluxes:</p>

\[
\boxed{
\frac{d(\rho_P\varphi_PV_P)}{dt}
+
\sum_fF_f\varphi_f
=
\sum_f\Gamma_f
(\nabla\varphi)_f\cdot\mathbf S_f
+
S_PV_P
}
\]

\[
F_f=\rho_f\mathbf u_f\cdot\mathbf S_f
\]

<p>The area vector points outwards
from the control volume.</p>

<h3>Algebraic equation</h3>

\[
\boxed{
a_P\varphi_P=
\sum_Na_N\varphi_N+b_P
}
\]

<h2>3.5 Face interpolation</h2>

<h3>Central interpolation</h3>

<p>For a midpoint face on a uniform grid:</p>

\[
\varphi_f=\frac{\varphi_P+\varphi_N}{2}
\]

<h3>First-order upwind</h3>

\[
\varphi_f=
\begin{cases}
\varphi_P,&amp;F_f\ge0\\
\varphi_N,&amp;F_f&lt;0
\end{cases}
\]

<p>Upwind selects the value from
the upstream cell.</p>

<table>
<tr><th>Scheme</th><th>Advantages</th><th>Limitations</th></tr>
<tr>
<td>First-order upwind</td>
<td>Robust and often bounded.</td>
<td>Numerical diffusion.</td>
</tr>
<tr>
<td>Central difference</td>
<td>Second-order on suitable grids.</td>
<td>May oscillate in convection-dominated problems.</td>
</tr>
<tr>
<td>Higher-order limited schemes</td>
<td>Improved accuracy with controlled oscillations.</td>
<td>More complex and problem dependent.</td>
</tr>
</table>

<h2>3.6 Boundary conditions</h2>

<h3>Dirichlet condition</h3>

\[
\boxed{\varphi=\varphi_b}
\]

<h3>Neumann condition</h3>

\[
\boxed{
\frac{\partial\varphi}{\partial n}=g_b
}
\]

<h3>Robin condition</h3>

\[
a\varphi+b\frac{\partial\varphi}{\partial n}=c
\]

<h3>No-slip wall</h3>

\[
\mathbf u=\mathbf U_{\mathrm{wall}}
\]

<h3>Impermeable slip wall</h3>

\[
(\mathbf u-\mathbf U_{\mathrm{wall}})
\cdot\mathbf n=0
\]

<p>A free-slip condition additionally
requires appropriate tangential
stress conditions.</p>

<h3>Ghost-cell Dirichlet condition</h3>

<p>For a boundary halfway between
interior and ghost-cell centres:</p>

\[
\boxed{
\varphi_G=2\varphi_b-\varphi_P
}
\]

<h2>3.7 Pressure Poisson equation</h2>

<p>Take the divergence of incompressible
Navier-Stokes with constant density,
constant viscosity and uniform gravity.</p>

\[
\boxed{
\nabla^2p
=
-\rho\nabla\cdot
[(\mathbf u\cdot\nabla)\mathbf u]
}
\]

<p>This relationship follows because
the divergence of velocity is zero.</p>

<h2>3.8 Projection method</h2>

<p>Calculate an intermediate velocity
without the new pressure correction:</p>

\[
\mathbf u^*
=
\mathbf u^n+\Delta t\,\mathbf R^n
\]

<p>Correct velocity:</p>

\[
\mathbf u^{n+1}
=
\mathbf u^*-\frac{\Delta t}{\rho}\nabla p
\]

<p>Impose incompressibility:</p>

\[
\nabla\cdot\mathbf u^{n+1}=0
\]

<p>Therefore:</p>

\[
\boxed{
\nabla^2p
=
\frac{\rho}{\Delta t}
\nabla\cdot\mathbf u^*
}
\]

<p>The exact pressure variable and
boundary conditions depend on the
chosen projection formulation.</p>

<h2>3.9 SIMPLE, PISO and PIMPLE</h2>

<table>
<tr><th>Algorithm</th><th>Typical use</th></tr>
<tr>
<td>SIMPLE</td>
<td>Iterative steady pressure-velocity coupling.</td>
</tr>
<tr>
<td>PISO</td>
<td>Transient pressure-velocity correction.</td>
</tr>
<tr>
<td>PIMPLE</td>
<td>Combines outer iteration and multiple pressure corrections.</td>
</tr>
</table>

<h3>Under-relaxation</h3>

\[
\boxed{
\varphi^{k+1}
=
\varphi^k+
\alpha(\varphi_{\mathrm{solved}}-\varphi^k)
}
\]

\[
0&lt;\alpha\le1
\]

<p>Smaller relaxation factors can
improve iterative robustness but
may slow convergence.</p>

<h2>3.10 Time integration</h2>

<p>For an ordinary differential equation:</p>

\[
\frac{dy}{dt}=F(t,y)
\]

<h3>Forward Euler</h3>

\[
y^{n+1}=y^n+\Delta tF(t_n,y^n)
\]

<p>Explicit, first-order accurate.</p>

<h3>Backward Euler</h3>

\[
y^{n+1}
=
y^n+\Delta tF(t_{n+1},y^{n+1})
\]

<p>Implicit, first-order accurate.</p>

<h3>Crank-Nicolson</h3>

\[
y^{n+1}
=
y^n+\frac{\Delta t}{2}
[F(t_n,y^n)+F(t_{n+1},y^{n+1})]
\]

<p>Implicit, second-order accurate
for sufficiently smooth solutions.</p>

<h3>Second-order backward differentiation</h3>

<p>For constant time-step size:</p>

\[
\boxed{
\frac{dy}{dt}\bigg|_{n+1}
\approx
\frac{3y^{n+1}-4y^n+y^{n-1}}
{2\Delta t}
}
\]

<h3>Fourth-order Runge-Kutta</h3>

\[
k_1=F(t_n,y_n)
\]

\[
k_2=
F\left(t_n+\frac{\Delta t}{2},
y_n+\frac{\Delta t}{2}k_1\right)
\]

\[
k_3=
F\left(t_n+\frac{\Delta t}{2},
y_n+\frac{\Delta t}{2}k_2\right)
\]

\[
k_4=F(t_n+\Delta t,y_n+\Delta tk_3)
\]

\[
\boxed{
y_{n+1}
=
y_n+\frac{\Delta t}{6}
(k_1+2k_2+2k_3+k_4)
}
\]

<h2>3.11 Courant number</h2>

\[
\boxed{
Co=\frac{|U|\Delta t}{\Delta x}
}
\]

<p>The Courant number compares
the distance travelled by a fluid
disturbance in one time step with
the grid spacing.</p>

<p>For explicit first-order upwind
advection in one dimension:</p>

\[
0\le Co\le1
\]

<h3>Time-step selection</h3>

\[
\boxed{
\Delta t\le
\frac{Co_{\mathrm{target}}\Delta x}{|U|}
}
\]

<p>General multidimensional finite-volume
solvers use local face-flux-based
Courant numbers.</p>

<h2>3.12 Diffusion number</h2>

\[
\boxed{
Fo=\frac{D\Delta t}{\Delta x^2}
}
\]

<p>For explicit one-dimensional
central-difference diffusion:</p>

\[
Fo\le\frac12
\]

<p>For two-dimensional diffusion
with uniform isotropic diffusivity:</p>

\[
D\Delta t
\left(
\frac1{\Delta x^2}
+\frac1{\Delta y^2}
\right)
\le\frac12
\]

<p>For equal grid spacing:</p>

\[
Fo\le\frac14
\]

<p>In three dimensions with equal spacing:</p>

\[
Fo\le\frac16
\]

<h2>3.13 Explicit advection discretisation</h2>

<p>For positive constant velocity U:</p>

\[
C_t+UC_x=0
\]

<p>First-order upwind:</p>

\[
\boxed{
C_i^{n+1}
=
C_i^n-Co(C_i^n-C_{i-1}^n)
}
\]

<p>Equivalently:</p>

\[
C_i^{n+1}
=
(1-Co)C_i^n+CoC_{i-1}^n
\]

<p>For Courant number between zero
and one, this is a convex combination
of neighbouring values.</p>

<h2>3.14 Explicit diffusion discretisation</h2>

\[
C_t=DC_{xx}
\]

\[
\boxed{
C_i^{n+1}
=
C_i^n+
Fo(C_{i+1}^n-2C_i^n+C_{i-1}^n)
}
\]

<p>Rearranging:</p>

\[
C_i^{n+1}
=
FoC_{i-1}^n
+(1-2Fo)C_i^n
+FoC_{i+1}^n
\]

<p>Nonnegative coefficients require:</p>

\[
0\le Fo\le\frac12
\]

<h2>3.15 Explicit advection-diffusion</h2>

<p>For positive constant U, first-order
upwind advection and central diffusion:</p>

\[
C_i^{n+1}
=
C_i^n
-Co(C_i^n-C_{i-1}^n)
+
Fo(C_{i+1}^n-2C_i^n+C_{i-1}^n)
\]

<p>A sufficient monotonicity condition is:</p>

\[
\boxed{Co+2Fo\le1}
\]

<p>Therefore:</p>

\[
\boxed{
\Delta t\le
\frac1{|U|/\Delta x+2D/\Delta x^2}
}
\]

<h2>3.16 Von Neumann stability analysis</h2>

<p>Assume a Fourier error mode:</p>

\[
e_j^n=G^ne^{ij\theta}
\]

<p>Stability requires that the
amplification factor satisfies:</p>

\[
\boxed{|G|\le1}
\]

<p>For the explicit diffusion scheme:</p>

\[
G=1-4Fo\sin^2(\theta/2)
\]

<p>For first-order upwind advection
with positive velocity:</p>

\[
G=1-Co(1-e^{-i\theta})
\]

<p>For forward-time central-space
pure advection:</p>

\[
G=1-iCo\sin\theta
\]

\[
|G|=\sqrt{1+Co^2\sin^2\theta}
\]

<p>The last scheme is unstable
for nonzero Courant number and
nontrivial Fourier modes.</p>

<h2>3.17 Consistency, stability and convergence</h2>

<table>
<tr><th>Property</th><th>Meaning</th></tr>
<tr>
<td>Consistency</td>
<td>The discretised equation approaches the governing equation as grid and time-step sizes decrease.</td>
</tr>
<tr>
<td>Stability</td>
<td>Numerical perturbations remain appropriately controlled.</td>
</tr>
<tr>
<td>Convergence</td>
<td>The numerical solution approaches the exact mathematical solution.</td>
</tr>
<tr>
<td>Conservation</td>
<td>Discrete flux balances preserve the conserved quantities.</td>
</tr>
<tr>
<td>Boundedness</td>
<td>The numerical solution respects appropriate bounds.</td>
</tr>
</table>

<p>For suitable well-posed linear
initial-value problems, the Lax
equivalence theorem connects
consistency, stability and convergence.</p>

<h2>3.18 Cell Péclet number</h2>

\[
\boxed{
Pe_{\Delta x}=\frac{|U|\Delta x}{D}
}
\]

<p>Large cell Péclet numbers indicate
convection-dominated cell transport.</p>

<p>For the standard one-dimensional
steady central-difference convection-diffusion
discretisation, nonnegative neighbour
coefficients require approximately:</p>

\[
Pe_{\Delta x}\le2
\]

<h2>3.19 Numerical diffusion</h2>

<p>For one-dimensional first-order
upwind advection with forward Euler
time integration, the leading modified
equation contains:</p>

\[
\boxed{
D_{\mathrm{num}}
=
\frac{|U|\Delta x}{2}(1-Co)
}
\]

<p>This artificial diffusion can
smear sharp concentration gradients,
vortices and interfaces.</p>

<p>The expression is specific to
the stated discretisation and
constant-coefficient problem.</p>

<h2>3.20 Mesh quality</h2>

<table>
<tr><th>Quantity</th><th>Engineering significance</th></tr>
<tr>
<td>Aspect ratio</td>
<td>Cell stretching and directional resolution.</td>
</tr>
<tr>
<td>Skewness</td>
<td>Deviation from ideal cell or face geometry.</td>
</tr>
<tr>
<td>Non-orthogonality</td>
<td>Misalignment between face normals and cell-centre connections.</td>
</tr>
<tr>
<td>Cell volume</td>
<td>Must remain positive for a valid mesh.</td>
</tr>
<tr>
<td>Expansion ratio</td>
<td>Controls changes in neighbouring cell sizes.</td>
</tr>
<tr>
<td>Near-wall spacing</td>
<td>Determines wall treatment suitability.</td>
</tr>
</table>

<p>Mesh quality limits depend on
the solver, numerical schemes
and physical application.</p>

<h2>3.21 Wall resolution</h2>

\[
\boxed{
y^+=\frac{u_*y}{\nu}
}
\]

\[
u_*=\sqrt{\frac{|\tau_w|}{\rho}}
\]

<p>Required first cell-centre distance:</p>

\[
\boxed{
y=\frac{y^+\nu}{u_*}
}
\]

<p>Using an estimated skin-friction
coefficient:</p>

\[
\tau_w=\frac12\rho U^2C_f
\]

\[
u_*=U\sqrt{\frac{C_f}{2}}
\]

<p>Typical modelling approaches:</p>

<table>
<tr><th>Wall treatment</th><th>Indicative target</th></tr>
<tr>
<td>Wall-resolved low-Re RANS</td>
<td>First cell-centre y+ around 1.</td>
</tr>
<tr>
<td>Conventional log-law wall functions</td>
<td>Often y+ above 30 within the valid logarithmic region.</td>
</tr>
</table>

<p>Follow the requirements of the
specific turbulence model and
wall-function implementation.</p>

<h2>3.22 Turbulence model equations</h2>

<h3>Turbulent kinetic energy</h3>

\[
k_t=\frac12\overline{u_i'u_i'}
\]

<h3>Standard k-epsilon eddy viscosity</h3>

\[
\boxed{
\nu_t=C_\mu\frac{k_t^2}{\varepsilon}
}
\]

<p>For the standard model:</p>

\[
C_\mu=0.09
\]

<h3>Standard k-omega eddy viscosity</h3>

\[
\boxed{
\nu_t=\frac{k_t}{\omega_t}
}
\]

<p>The SST model modifies this
relationship using a shear-stress limiter.</p>

<h3>Inlet turbulence quantities</h3>

<p>Assuming approximately isotropic
velocity fluctuations:</p>

\[
\boxed{
k_t=\frac32(UI)^2
}
\]

<p>Here I is turbulence intensity
expressed as a fraction.</p>

\[
\varepsilon=
C_\mu^{3/4}\frac{k_t^{3/2}}{\ell_t}
\]

\[
\omega_t=
\frac{\sqrt{k_t}}
{C_\mu^{1/4}\ell_t}
\]

<p>These are commonly used inlet
estimates based on a specified
turbulence length scale.</p>

<h2>3.23 Turbulence model selection</h2>

<table>
<tr><th>Method</th><th>Typical application</th></tr>
<tr>
<td>Laminar</td>
<td>Flows where turbulent transport is negligible.</td>
</tr>
<tr>
<td>Standard k-epsilon</td>
<td>Many fully turbulent free-shear and industrial flows.</td>
</tr>
<tr>
<td>k-omega SST</td>
<td>Wall-bounded flows with adverse pressure gradients and separation.</td>
</tr>
<tr>
<td>Reynolds stress model</td>
<td>Strong turbulence anisotropy.</td>
</tr>
<tr>
<td>URANS</td>
<td>Time-dependent averaged flow structures.</td>
</tr>
<tr>
<td>LES</td>
<td>Resolution of large turbulent eddies.</td>
</tr>
<tr>
<td>DNS</td>
<td>Resolution of all dynamically relevant turbulence scales.</td>
</tr>
</table>

<p>No turbulence model is universally
accurate for all flow configurations.</p>

<h2>3.24 Hydrodynamic force extraction</h2>

<p>Let n point outward from the
solid body into the fluid.</p>

<p>The fluid stress tensor is:</p>

\[
\boldsymbol\sigma=-p\mathbf I+\boldsymbol\tau
\]

<p>The force exerted by the fluid
on the body is:</p>

\[
\boxed{
\mathbf F=
\int_S
(-p\mathbf n+\boldsymbol\tau\cdot\mathbf n)
\,dA
}
\]

<p>Moment about reference point r0:</p>

\[
\boxed{
\mathbf M=
\int_S
(\mathbf r-\mathbf r_0)
\times
(\boldsymbol\sigma\cdot\mathbf n)
\,dA
}
\]

<h3>Force coefficients</h3>

\[
C_D=\frac{F_D}{\frac12\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
\]

\[
C_L=\frac{F_L}{\frac12\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}}
\]

\[
C_M=\frac{M}{\frac12\rho U_{\mathrm{ref}}^2A_{\mathrm{ref}}L_{\mathrm{ref}}}
\]

<p>Reference area, length, velocity
and force directions must be
documented explicitly.</p>

<h2>3.25 Vortex shedding</h2>

\[
\boxed{St=\frac{f_sD}{U}}
\]

\[
f_s=\frac{StU}{D}
\]

\[
T_s=\frac1{f_s}
\]

<p>To resolve periodic shedding,
choose a time step sufficiently
small relative to the shedding period.</p>

<p>For a target N samples per period:</p>

\[
\Delta t_{\mathrm{sample}}\le\frac{T_s}{N}
\]

<p>Sampling interval and numerical
solver time step are not necessarily
the same quantity.</p>

<h2>3.26 Residuals</h2>

<p>For a linear algebraic system:</p>

\[
\mathbf A\mathbf x=\mathbf b
\]

<p>The residual vector is:</p>

\[
\boxed{
\mathbf r=\mathbf b-\mathbf A\mathbf x
}
\]

<p>A small algebraic residual indicates
that the discretised equations have
been solved to the selected tolerance.</p>

<p>It does not independently demonstrate
mesh independence, physical accuracy
or correct boundary conditions.</p>

<h2>3.27 Richardson extrapolation</h2>

<p>Assume an asymptotic discretisation
error model:</p>

\[
\phi(h)=\phi_0+Ch^p
\]

<p>For fine and coarse grid sizes:</p>

\[
r=\frac{h_2}{h_1}
\]

\[
r&gt;1
\]

<p>For known convergence order p:</p>

\[
\boxed{
\phi_{\mathrm{ext}}
=
\phi_1+
\frac{\phi_1-\phi_2}{r^p-1}
}
\]

<h2>3.28 Observed convergence order</h2>

<p>For three grids with equal
refinement ratio:</p>

\[
h_1&lt;h_2&lt;h_3
\]

\[
r=\frac{h_2}{h_1}=\frac{h_3}{h_2}
\]

<p>For suitable monotonic asymptotic
convergence:</p>

\[
\boxed{
p=
\frac{
\ln\left|
\frac{\phi_3-\phi_2}{\phi_2-\phi_1}
\right|
}{\ln r}
}
\]

<p>Oscillatory or non-asymptotic
convergence requires more careful
analysis.</p>

<h2>3.29 Grid convergence index</h2>

\[
e_a=
\left|
\frac{\phi_1-\phi_2}{\phi_1}
\right|
\]

\[
\boxed{
GCI_{\mathrm{fine}}
=
F_s\frac{e_a}{r^p-1}\times100\%
}
\]

<p>A safety factor of 1.25 is commonly
used for a suitable three-grid study.</p>

<p>GCI estimates discretisation
uncertainty under its underlying
convergence assumptions.</p>

<div class="worked-example">

<h3>Worked grid convergence example</h3>

<p>Consider drag coefficients:</p>

\[
C_{D,1}=1.20
\]

\[
C_{D,2}=1.24
\]

\[
C_{D,3}=1.40
\]

<p>For refinement ratio:</p>

\[
r=2
\]

<p>Observed order:</p>

\[
p=
\frac{\ln(0.16/0.04)}{\ln2}
\]

\[
\boxed{p=2}
\]

<p>Richardson extrapolation:</p>

\[
C_{D,\mathrm{ext}}
=
1.20+\frac{1.20-1.24}{4-1}
\]

\[
\boxed{C_{D,\mathrm{ext}}=1.18667}
\]

<p>Fine-grid convergence index:</p>

\[
GCI=
1.25
\frac{|1.20-1.24|/1.20}{4-1}
\times100\%
\]

\[
\boxed{GCI\approx1.389\%}
\]

</div>

<h2>3.30 Verification and validation</h2>

<table>
<tr><th>Process</th><th>Question answered</th></tr>
<tr>
<td>Code verification</td>
<td>Does the implementation correctly solve the intended equations?</td>
</tr>
<tr>
<td>Solution verification</td>
<td>How large are numerical errors in this particular simulation?</td>
</tr>
<tr>
<td>Validation</td>
<td>Does the mathematical model represent the physical system adequately?</td>
</tr>
<tr>
<td>Calibration</td>
<td>How should uncertain model parameters be adjusted using data?</td>
</tr>
</table>

<h3>Common error measures</h3>

\[
MAE=\frac1N\sum_{i=1}^N|y_i-\widehat y_i|
\]

\[
RMSE=
\sqrt{
\frac1N
\sum_{i=1}^N(y_i-\widehat y_i)^2
}
\]

\[
e_{\mathrm{relative}}
=
\frac{|y_{\mathrm{numerical}}-y_{\mathrm{reference}}|}
{|y_{\mathrm{reference}}|}
\]

<p>Relative error requires a nonzero
reference value.</p>

<h2>3.31 OpenFOAM command reference</h2>

<table>
<tr><th>Command</th><th>Purpose</th></tr>
<tr><td><code>foamVersion</code></td><td>Identify installed version.</td></tr>
<tr><td><code>blockMesh</code></td><td>Generate block-structured mesh.</td></tr>
<tr><td><code>snappyHexMesh -overwrite</code></td><td>Generate geometry-conforming mesh.</td></tr>
<tr><td><code>checkMesh</code></td><td>Evaluate mesh validity and quality.</td></tr>
<tr><td><code>decomposePar</code></td><td>Prepare parallel subdomains.</td></tr>
<tr><td><code>reconstructPar</code></td><td>Reconstruct parallel results.</td></tr>
<tr><td><code>paraFoam</code></td><td>Open results in ParaView.</td></tr>
</table>

<p>Solver names and available options
depend on the installed OpenFOAM
distribution and version.</p>

<h3>Standard case organisation</h3>

<pre><code>
case/
├── 0/
│   ├── U
│   ├── p
│   └── turbulence fields
├── constant/
│   ├── polyMesh/
│   └── physical properties
└── system/
    ├── controlDict
    ├── fvSchemes
    └── fvSolution
</code></pre>

<h3>Common field dimensions</h3>

<table>
<tr><th>Field</th><th>Dimensions</th></tr>
<tr><td>Velocity U</td><td>[0 1 -1 0 0 0 0]</td></tr>
<tr><td>Dynamic pressure</td><td>[1 -1 -2 0 0 0 0]</td></tr>
<tr><td>Kinematic pressure</td><td>[0 2 -2 0 0 0 0]</td></tr>
<tr><td>Kinematic viscosity</td><td>[0 2 -1 0 0 0 0]</td></tr>
<tr><td>Turbulent kinetic energy</td><td>[0 2 -2 0 0 0 0]</td></tr>
<tr><td>Dissipation rate epsilon</td><td>[0 2 -3 0 0 0 0]</td></tr>
<tr><td>Specific dissipation rate omega</td><td>[0 0 -1 0 0 0 0]</td></tr>
</table>

<div class="warning">

<p>Some incompressible OpenFOAM solvers
store pressure divided by density:</p>

\[
p_{\mathrm{kin}}=\frac{p_{\mathrm{dynamic}}}{\rho}
\]

<p>Inspect the actual field dimensions
and solver formulation before
interpreting pressure values or
calculating forces.</p>

</div>

<h2>3.32 Interactive numerical stability calculator</h2>

<div class="worked-example">

<label>Velocity magnitude (m/s)</label>
<input id="revCfdU" type="number" value="2" step="0.1">

<label>Grid spacing (m)</label>
<input id="revCfdDx" type="number" value="0.01" step="0.001">

<label>Diffusivity (m²/s)</label>
<input id="revCfdD" type="number" value="0.0001" step="0.00001">

<label>Time step (s)</label>
<input id="revCfdDt" type="number" value="0.002" step="0.001">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const U=get('revCfdU');
const dx=get('revCfdDx');
const D=get('revCfdD');
const dt=get('revCfdDt');
const out=document.getElementById('revCfdResult');

if(!(U&gt;=0 &amp;&amp; dx&gt;0
&amp;&amp; D&gt;=0 &amp;&amp; dt&gt;0)){
out.textContent='Enter valid numerical parameters.';
return;
}

const Co=U*dt/dx;
const Fo=D*dt/(dx*dx);
const combined=Co+2*Fo;
const denom=U/dx+2*D/(dx*dx);

out.textContent=[
'Courant number: '+Co.toFixed(6),
'Diffusion number: '+Fo.toFixed(6),
'Combined stability parameter: '+combined.toFixed(6),
'Upwind advection: '+(Co&lt;=1?'Within limit':'Exceeds limit'),
'Explicit 1D diffusion: '+(Fo&lt;=0.5?'Within limit':'Exceeds limit'),
'Combined scheme: '+(combined&lt;=1?'Within monotonicity limit':'Exceeds monotonicity limit'),
'Combined time-step limit: '+(denom&gt;0?(1/denom).toExponential(6)+' s':'No restriction from these terms')
].join('\n');

const bar=document.getElementById('revCfdBar');
bar.setAttribute('width',Math.min(560,combined*280));
bar.setAttribute('fill',combined&lt;=1?'#0d9488':'#dc2626');
">Evaluate numerical stability</button>

<pre id="revCfdResult">Results appear here.</pre>

<svg viewBox="0 0 700 140" width="100%">

<rect x="70" y="40" width="560" height="30"
rx="5" fill="currentColor" opacity=".08"/>

<rect id="revCfdBar" x="70" y="40"
width="0" height="30" rx="5" fill="#0d9488"/>

<path d="M350 25V85"
stroke="currentColor" stroke-width="2"
stroke-dasharray="5 4"/>

<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="70" y="95">0</text>
<text x="350" y="95">1</text>
<text x="630" y="95">2</text>
<text x="210" y="20">Within limit</text>
<text x="490" y="20">Beyond limit</text>
<text x="350" y="130">Co + 2Fo</text>
</g>

</svg>

<p>This calculator applies to the
specified one-dimensional explicit
upwind advection and central diffusion
schemes, not every CFD algorithm.</p>

</div>

<h2>3.33 Interactive grid convergence calculator</h2>

<div class="worked-example">

<label>Fine-grid result</label>
<input id="revGciFine" type="number" value="1.20" step="0.01">

<label>Medium-grid result</label>
<input id="revGciMedium" type="number" value="1.24" step="0.01">

<label>Coarse-grid result</label>
<input id="revGciCoarse" type="number" value="1.40" step="0.01">

<label>Uniform refinement ratio</label>
<input id="revGciRatio" type="number" value="2" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const f=get('revGciFine');
const m=get('revGciMedium');
const c=get('revGciCoarse');
const r=get('revGciRatio');
const out=document.getElementById('revGciResult');
const e21=m-f;
const e32=c-m;

if(!(r&gt;1) || f===0 || e21===0 || e32===0){
out.textContent='Invalid refinement ratio or degenerate grid results.';
return;
}

if(e21*e32&lt;=0){
out.textContent='Oscillatory convergence detected. Simple monotonic GCI is not appropriate.';
return;
}

const p=Math.log(Math.abs(e32/e21))/Math.log(r);

if(!(p&gt;0)){
out.textContent='Positive observed convergence order not established.';
return;
}

const ext=f+(f-m)/(Math.pow(r,p)-1);
const gci=1.25*Math.abs((f-m)/f)/(Math.pow(r,p)-1)*100;

out.textContent=[
'Observed order: '+p.toFixed(6),
'Extrapolated result: '+ext.toFixed(6),
'Fine-grid GCI: '+gci.toFixed(6)+' %',
'Note: asymptotic convergence must still be assessed.'
].join('\n');
">Calculate convergence metrics</button>

<pre id="revGciResult">Results appear here.</pre>

</div>

<h2>3.34 Python numerical revision toolkit</h2>

<pre><code class="language-python">
import numpy as np


def courant_number(U, dt, dx):
    return abs(U)*dt/dx


def diffusion_number(D, dt, dx):
    return D*dt/dx**2


def explicit_transport_dt(U, D, dx):
    rate = abs(U)/dx + 2*D/dx**2
    return np.inf if rate == 0 else 1/rate


def first_cell_distance(y_plus, nu, u_star):
    return y_plus*nu/u_star


def richardson_extrapolation(fine, coarse, r, p):
    return fine + (fine-coarse)/(r**p-1)


def grid_convergence(fine, medium, coarse, r):

    if r &lt;= 1 or fine == 0:
        raise ValueError("Invalid grid inputs")

    e21 = medium-fine
    e32 = coarse-medium

    if e21*e32 &lt;= 0:
        raise ValueError("Non-monotonic or degenerate results")

    p = np.log(abs(e32/e21))/np.log(r)

    if p &lt;= 0:
        raise ValueError("Positive convergence order not established")

    ext = richardson_extrapolation(
        fine, medium, r, p
    )

    gci = (
        1.25*abs((fine-medium)/fine)
        /(r**p-1)*100
    )

    return p, ext, gci


print("Courant:", courant_number(2, 0.002, 0.01))

print("Diffusion:", diffusion_number(
    1e-4, 0.002, 0.01
))

print("Maximum time step:", explicit_transport_dt(
    2, 1e-4, 0.01
))

print("Grid convergence:", grid_convergence(
    1.20, 1.24, 1.40, 2
))
</code></pre>

<h2>3.35 Rapid examination questions</h2>

<details>
<summary>Calculate the Courant number for U = 5 m/s,
grid spacing 0.02 m and time step 0.001 s.</summary>

\[
Co=\frac{5(0.001)}{0.02}
\]

\[
\boxed{Co=0.25}
\]

</details>

<details>
<summary>Find the maximum explicit diffusion
time step for D = 0.001 m²/s and grid spacing 0.01 m.</summary>

\[
\Delta t_{\max}
=
\frac{\Delta x^2}{2D}
\]

\[
=\frac{0.01^2}{2(0.001)}
\]

\[
\boxed{\Delta t_{\max}=0.05\ \mathrm s}
\]

</details>

<details>
<summary>Calculate the first cell-centre distance
for y+ = 1, viscosity 10⁻⁶ m²/s and shear velocity 0.05 m/s.</summary>

\[
y=\frac{10^{-6}}{0.05}
\]

\[
\boxed{y=2\times10^{-5}\ \mathrm m}
\]

<p>This corresponds to 20 micrometres.</p>

</details>

<details>
<summary>Why can a CFD simulation have small
residuals but inaccurate drag coefficients?</summary>

<p>Residuals measure algebraic convergence,
not physical accuracy.</p>

<p>Errors may arise from mesh resolution,
turbulence modelling, boundary conditions,
time-step size, geometry or force
reference quantities.</p>

</details>

<details>
<summary>Why is forward-time central-space
pure advection unstable?</summary>

\[
G=1-iCo\sin\theta
\]

\[
|G|=\sqrt{1+Co^2\sin^2\theta}
\]

<p>Nontrivial modes can have amplification
factors greater than one, causing
numerical errors to grow.</p>

</details>

<details>
<summary>What is the difference between
numerical diffusion and physical diffusion?</summary>

<p>Physical diffusion arises from
the physical transport equations.</p>

<p>Numerical diffusion is introduced
by discretisation and may artificially
smooth the computed solution.</p>

</details>

<div class="chapter-summary">

<h3>CFD examination checklist</h3>

<ul>
<li>Write the governing equation.</li>
<li>State the physical assumptions.</li>
<li>Identify the discretisation scheme.</li>
<li>Define grid and time-step sizes.</li>
<li>Determine formal accuracy.</li>
<li>Check numerical stability.</li>
<li>Specify initial and boundary conditions.</li>
<li>Check discrete conservation.</li>
<li>Assess mesh and time-step sensitivity.</li>
<li>Monitor physical quantities as well as residuals.</li>
<li>Distinguish verification from validation.</li>
</ul>

</div>

`);