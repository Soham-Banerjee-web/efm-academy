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
registerLesson(
"Examinations and Revision",
"Buoyancy-driven flows formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Calculate buoyancy and reduced gravity.</li>
<li>Apply the Boussinesq approximation.</li>
<li>Analyse jets, plumes and thermals.</li>
<li>Solve emptying-box and filling-box problems.</li>
<li>Understand gravity currents and stratification.</li>
<li>Evaluate convection, instability and mixing.</li>
</ul>
</div>

<h2>5.1 Density differences</h2>

\[
\Delta\rho=\rho_h-\rho_l
\]

<p>Here rho-h is the heavier fluid
density and rho-l is the lighter
fluid density.</p>

<h3>Reduced gravity</h3>

\[
\boxed{
g'=g\frac{\Delta\rho}{\rho_0}
}
\]

<p>Reduced gravity represents the
effective gravitational acceleration
associated with a density difference.</p>

<h3>Signed buoyancy</h3>

\[
\boxed{
b=-g\frac{\rho-\rho_0}{\rho_0}
}
\]

<p>With upward-positive coordinates,
positive buoyancy corresponds to fluid
lighter than the reference environment.</p>

<h3>Atwood number</h3>

\[
A_t=\frac{\rho_h-\rho_l}{\rho_h+\rho_l}
\]

<h2>5.2 Equation of state</h2>

<p>A linear temperature-salinity
approximation is:</p>

\[
\rho\approx\rho_0
[1-\alpha(T-T_0)+\beta(S-S_0)]
\]

\[
\alpha=
-\frac1{\rho_0}
\left(\frac{\partial\rho}{\partial T}\right)_S
\]

\[
\beta=
\frac1{\rho_0}
\left(\frac{\partial\rho}{\partial S}\right)_T
\]

<p>For a small temperature difference:</p>

\[
|g'|\approx g\alpha|\Delta T|
\]

<p>The salinity coefficient must be
consistent with the salinity units.</p>

<h2>5.3 Boussinesq approximation</h2>

<p>The density variation is assumed
small relative to the reference density:</p>

\[
\frac{|\Delta\rho|}{\rho_0}\ll1
\]

<p>Density variations are neglected
in inertia but retained in buoyancy.</p>

\[
\boxed{\nabla\cdot\mathbf u=0}
\]

\[
\boxed{
\frac{D\mathbf u}{Dt}
=
-\frac1{\rho_0}\nabla p'
+\nu\nabla^2\mathbf u
+b\mathbf e_z
}
\]

<p>Here p-prime is pressure after
subtracting the reference hydrostatic
pressure distribution.</p>

<h3>Buoyancy transport</h3>

\[
\boxed{
\frac{Db}{Dt}
=
\kappa_b\nabla^2b+S_b
}
\]

<h2>5.4 Important dimensionless numbers</h2>

<table>
<tr><th>Number</th><th>Equation</th><th>Meaning</th></tr>
<tr>
<td>Reynolds</td>
<td>\(Re=UL/\nu\)</td>
<td>Inertia versus viscosity.</td>
</tr>
<tr>
<td>Densimetric Froude</td>
<td>\(Fr_d=U/\sqrt{g'L}\)</td>
<td>Inertia versus buoyancy.</td>
</tr>
<tr>
<td>Bulk Richardson</td>
<td>\(Ri=g'L/U^2\)</td>
<td>Buoyancy versus inertia.</td>
</tr>
<tr>
<td>Prandtl</td>
<td>\(Pr=\nu/\kappa_T\)</td>
<td>Momentum versus thermal diffusion.</td>
</tr>
<tr>
<td>Grashof</td>
<td>\(Gr=g'L^3/\nu^2\)</td>
<td>Buoyancy relative to viscous effects.</td>
</tr>
<tr>
<td>Rayleigh</td>
<td>\(Ra=g'L^3/(\nu\kappa_T)\)</td>
<td>Thermal convection tendency.</td>
</tr>
</table>

\[
\boxed{Ri=Fr_d^{-2}}
\]

\[
Ra=Gr\,Pr
\]

<h2>5.5 Emptying-box flow</h2>

<p>Consider a reservoir of constant
horizontal area A draining through
an opening of area Ao.</p>

<p>For a gravity-driven pressure head h:</p>

\[
Q=C_dA_o\sqrt{2gh}
\]

<p>For an analogous reduced-gravity
draining model:</p>

\[
\boxed{Q=C_dA_o\sqrt{2g'h}}
\]

<p>Volume conservation gives:</p>

\[
A\frac{dh}{dt}
=-C_dA_o\sqrt{2g'h}
\]

<p>Separate variables:</p>

\[
\frac{dh}{\sqrt h}
=
-\frac{C_dA_o\sqrt{2g'}}A\,dt
\]

<p>Integrate using h = h0 at t = 0:</p>

\[
2\sqrt h-2\sqrt{h_0}
=
-\frac{C_dA_o\sqrt{2g'}}A t
\]

\[
\boxed{
h(t)=
\left[
\sqrt{h_0}
-\frac{C_dA_o\sqrt{2g'}}{2A}t
\right]^2
}
\]

<p>The solution is valid until the
reservoir empties.</p>

<h3>Emptying time</h3>

\[
\boxed{
t_e=
\frac{2A\sqrt{h_0}}
{C_dA_o\sqrt{2g'}}
}
\]

<p>Actual exchange flows through multiple
openings require the appropriate pressure
balance and effective opening area.</p>

<h2>5.6 Two-opening displacement ventilation</h2>

<p>For idealised upper and lower
openings with negligible other losses:</p>

\[
\frac1{A_e^2}
=
\frac1{(C_{d1}A_1)^2}
+
\frac1{(C_{d2}A_2)^2}
\]

<p>The effective area Ae includes
the opening discharge coefficients.</p>

\[
\boxed{Q=A_e\sqrt{2g'H_b}}
\]

<p>Hb is the effective vertical
buoyancy-head length.</p>

<h2>5.7 Integral fluxes</h2>

<p>For an axisymmetric vertical flow:</p>

<h3>Volume flux</h3>

\[
Q=\int_Aw\,dA
\]

<h3>Kinematic momentum flux</h3>

\[
M=\int_Aw^2\,dA
\]

<h3>Buoyancy flux</h3>

\[
B=\int_Abw\,dA
\]

<table>
<tr><th>Flux</th><th>SI unit</th></tr>
<tr><td>Q</td><td>m³/s</td></tr>
<tr><td>M</td><td>m⁴/s²</td></tr>
<tr><td>B</td><td>m⁴/s³</td></tr>
</table>

<h2>5.8 Top-hat jet and plume model</h2>

<p>For uniform velocity W and buoyancy
b within a circular radius R:</p>

\[
Q=\pi R^2W
\]

\[
M=\pi R^2W^2
\]

\[
B=\pi R^2Wb
\]

<p>Consequently:</p>

\[
\boxed{W=\frac MQ}
\]

\[
\boxed{R=\frac{Q}{\sqrt{\pi M}}}
\]

\[
\boxed{b=\frac BQ}
\]

<h3>Entrainment hypothesis</h3>

\[
u_e=\alpha_eW
\]

<p>Volume conservation:</p>

\[
\frac{dQ}{dz}=2\pi R\alpha_eW
\]

\[
\boxed{
\frac{dQ}{dz}
=2\alpha_e\sqrt{\pi M}
}
\]

<h3>Momentum conservation</h3>

\[
\boxed{
\frac{dM}{dz}=\frac{BQ}{M}
}
\]

<h3>Buoyancy conservation</h3>

<p>For a homogeneous ambient fluid
without buoyancy sources or losses:</p>

\[
\boxed{\frac{dB}{dz}=0}
\]

<p>Numerical prefactors depend on
the assumed radial profiles and
entrainment-coefficient convention.</p>

<h2>5.9 Pure turbulent jet</h2>

<p>For negligible buoyancy:</p>

\[
B=0
\]

\[
M=M_0
\]

<p>Integrating the entrainment equation:</p>

\[
Q=Q_0+2\alpha_e\sqrt{\pi M_0}z
\]

<p>Far from the source, the
axisymmetric jet scalings are:</p>

\[
\boxed{Q\propto z}
\]

\[
\boxed{W\propto z^{-1}}
\]

\[
\boxed{R\propto z}
\]

<h2>5.10 Pure turbulent plume</h2>

<p>For a buoyancy-driven plume in
a homogeneous environment:</p>

\[
B=B_0
\]

<p>The classical similarity scalings are:</p>

\[
\boxed{Q\propto B_0^{1/3}z^{5/3}}
\]

\[
\boxed{M\propto B_0^{2/3}z^{4/3}}
\]

\[
\boxed{W\propto B_0^{1/3}z^{-1/3}}
\]

\[
\boxed{R\propto z}
\]

\[
\boxed{b\propto B_0^{2/3}z^{-5/3}}
\]

<h3>Top-hat similarity coefficients</h3>

<p>Using the integral equations above
and a point-source idealisation:</p>

\[
R=\frac65\alpha_e z
\]

\[
W=
\left(
\frac{25B_0}{48\pi\alpha_e^2}
\right)^{1/3}z^{-1/3}
\]

\[
Q=\pi R^2W
\]

<h2>5.11 Jet-plume comparison</h2>

<svg viewBox="0 0 720 350" width="100%">

<path d="M80 310L20 40H260L200 310Z"
fill="#2563eb" fill-opacity=".13"
stroke="#2563eb" stroke-width="2"/>

<path d="M440 310L310 40H690L560 310Z"
fill="#f97316" fill-opacity=".13"
stroke="#f97316" stroke-width="2"/>

<g stroke="currentColor" stroke-width="2">
<path d="M140 310V70 M500 310V70"/>
<path d="M130 85L140 70L150 85"/>
<path d="M490 85L500 70L510 85"/>
</g>

<g fill="currentColor" font-size="15" text-anchor="middle">
<text x="140" y="25">Momentum-driven jet</text>
<text x="500" y="25">Buoyancy-driven plume</text>
<text x="140" y="150">W ∝ z⁻¹</text>
<text x="500" y="150">W ∝ z⁻¹/³</text>
<text x="140" y="185">M = constant</text>
<text x="500" y="185">B = constant</text>
<text x="140" y="340">Momentum source</text>
<text x="500" y="340">Buoyancy source</text>
</g>

</svg>

<table>
<tr><th>Quantity</th><th>Pure jet</th><th>Pure plume</th></tr>
<tr><td>Volume flux</td><td>\(Q\propto z\)</td><td>\(Q\propto z^{5/3}\)</td></tr>
<tr><td>Momentum flux</td><td>Constant</td><td>\(M\propto z^{4/3}\)</td></tr>
<tr><td>Velocity</td><td>\(W\propto z^{-1}\)</td><td>\(W\propto z^{-1/3}\)</td></tr>
<tr><td>Radius</td><td>\(R\propto z\)</td><td>\(R\propto z\)</td></tr>
</table>

<h2>5.12 Forced plumes</h2>

<p>A forced plume possesses both
initial momentum and buoyancy.</p>

<p>The characteristic momentum-to-buoyancy
transition length is:</p>

\[
\boxed{
L_M=\frac{M_0^{3/4}}{|B_0|^{1/2}}
}
\]

<p>Near the source, momentum may dominate.
Farther downstream, buoyancy may dominate.</p>

<h2>5.13 Thermals</h2>

<p>A thermal is a finite buoyant
fluid release rather than a
continuously supplied plume.</p>

<p>Define total buoyancy:</p>

\[
\mathcal B=\int_Vb\,dV
\]

<p>For an idealised turbulent thermal
with conserved total buoyancy:</p>

\[
R\propto z
\]

\[
\boxed{z\propto\mathcal B^{1/4}t^{1/2}}
\]

\[
W\propto t^{-1/2}
\]

<p>These are similarity scalings.
Their prefactors depend on entrainment,
geometry and added-mass assumptions.</p>

<h2>5.14 Filling-box model</h2>

<p>Consider a plume supplying an upper
buoyant layer in a closed enclosure.</p>

<p>Let h be the interface height
above the floor and A the floor area.</p>

\[
V_{\mathrm{upper}}=A(H-h)
\]

<p>Volume conservation:</p>

\[
-A\frac{dh}{dt}=Q_p(h)
\]

<p>For an ideal pure plume:</p>

\[
Q_p(h)=C_pB_0^{1/3}h^{5/3}
\]

\[
\boxed{
\frac{dh}{dt}
=
-\frac{C_pB_0^{1/3}}A h^{5/3}
}
\]

<p>Integrating:</p>

\[
\boxed{
h(t)=
\left[
h_0^{-2/3}
+
\frac{2C_pB_0^{1/3}}{3A}t
\right]^{-3/2}
}
\]

<p>This simple interface model assumes
a sharp interface and neglects the
details of the evolving stratification.</p>

<h2>5.15 Stable stratification</h2>

<p>With z positive upwards:</p>

\[
\boxed{
N^2=-\frac g{\rho_0}\frac{d\rho}{dz}
}
\]

<p>N is the Brunt-Väisälä or
buoyancy frequency.</p>

<table>
<tr><th>Condition</th><th>Interpretation</th></tr>
<tr><td>\(N^2&gt;0\)</td><td>Stable stratification.</td></tr>
<tr><td>\(N^2=0\)</td><td>Neutral stratification.</td></tr>
<tr><td>\(N^2&lt;0\)</td><td>Unstable density stratification.</td></tr>
</table>

<h3>Buoyancy oscillation</h3>

\[
\frac{d^2\zeta}{dt^2}+N^2\zeta=0
\]

\[
\boxed{T_N=\frac{2\pi}{N}}
\]

<h2>5.16 Plumes in stratified environments</h2>

<p>For constant stable ambient
buoyancy frequency:</p>

\[
\boxed{
\frac{dB}{dz}=-N^2Q
}
\]

<p>Entrainment progressively reduces
the plume's buoyancy relative to
the surrounding fluid.</p>

<p>A characteristic rise-height scale is:</p>

\[
\boxed{
L_N=\left(\frac{B_0}{N^3}\right)^{1/4}
}
\]

<p>Actual neutral-buoyancy and maximum
rise heights differ by model-dependent
coefficients.</p>

<h2>5.17 Internal gravity waves</h2>

<p>For a uniformly stratified,
nonrotating, inviscid Boussinesq fluid:</p>

\[
\boxed{
\omega^2=
N^2\frac{k_h^2}{k_h^2+m^2}
}
\]

<p>Here kh is horizontal wavenumber
and m is vertical wavenumber.</p>

\[
0&lt;\omega\le N
\]

<h3>Two-layer long internal waves</h3>

<p>Under the Boussinesq and rigid-lid
approximations:</p>

\[
\boxed{
c_i=
\sqrt{
g'\frac{h_1h_2}{h_1+h_2}
}
}
\]

<h2>5.18 Gravity currents</h2>

<p>A dense gravity current spreads
beneath a lighter ambient fluid.</p>

<svg viewBox="0 0 720 260" width="100%">
<rect x="30" y="35" width="660" height="195"
fill="#60a5fa" opacity=".12"/>
<path d="M30 230V135H330
C420 135 450 100 500 130
C540 145 560 195 580 230Z"
fill="#2563eb" fill-opacity=".4"
stroke="#2563eb" stroke-width="2"/>
<path d="M30 230H690"
stroke="currentColor" stroke-width="3"/>
<path d="M540 95H660L645 85M660 95L645 105"
stroke="#dc2626" stroke-width="3" fill="none"/>
<path d="M160 135V230 M150 135H170 M150 230H170"
stroke="currentColor" stroke-width="2"/>
<g fill="currentColor" font-size="15">
<text x="80" y="65">Lighter ambient fluid</text>
<text x="60" y="185">Dense fluid</text>
<text x="180" y="185">h</text>
<text x="575" y="80">Front speed U</text>
<text x="450" y="250">Gravity-current head</text>
</g>
</svg>

<h3>Front velocity</h3>

\[
\boxed{U_f=Fr_f\sqrt{g'h}}
\]

<p>The front Froude number depends
on current geometry, ambient depth
and the adopted front condition.</p>

<h3>Slumping phase</h3>

<p>When the front speed is approximately
constant:</p>

\[
x_f\approx U_ft
\]

<h3>Fixed-volume planar inertial current</h3>

<p>For volume per unit width qv:</p>

\[
q_v\sim hx_f
\]

\[
\frac{dx_f}{dt}
\sim\sqrt{\frac{g'q_v}{x_f}}
\]

\[
\boxed{
x_f\propto(g'q_v)^{1/3}t^{2/3}
}
\]

<h3>Fixed-volume axisymmetric inertial current</h3>

\[
\boxed{
R_f\propto(g'V)^{1/4}t^{1/2}
}
\]

<p>These scaling laws are not universal
across viscous, entraining or continuously
supplied gravity currents.</p>

<h2>5.19 Shear instability</h2>

<h3>Gradient Richardson number</h3>

\[
\boxed{
Ri_g=
\frac{N^2}{(dU/dz)^2}
}
\]

<p>For ideal inviscid parallel
stratified shear flow, Ri-g greater
than one-quarter everywhere is a
sufficient condition for linear stability
under the Miles-Howard theorem.</p>

<p>Values below one-quarter permit,
but do not guarantee, instability.</p>

<h2>5.20 Rayleigh-Taylor instability</h2>

<p>Occurs when a heavier fluid lies
above a lighter fluid in a gravitational field.</p>

<p>For two ideal inviscid semi-infinite
fluids without surface tension:</p>

\[
\boxed{\sigma=\sqrt{A_tgk}}
\]

<p>The disturbance grows as:</p>

\[
\eta(t)\propto e^{\sigma t}
\]

<h2>5.21 Rayleigh-Bénard convection</h2>

\[
\boxed{
Ra=\frac{g\alpha\Delta TH^3}
{\nu\kappa_T}
}
\]

<p>For an ideal horizontal layer heated
from below, with rigid isothermal
upper and lower boundaries:</p>

\[
Ra_c\approx1708
\]

<p>The critical value changes with
the boundary conditions.</p>

<h3>Nusselt number</h3>

\[
\boxed{
Nu=\frac{q''H}{k_T\Delta T}
}
\]

<p>Nu compares total heat transport
with conductive heat transport.</p>

<h2>5.22 Stratified turbulence and mixing</h2>

<h3>Ozmidov length</h3>

\[
\boxed{
L_O=\left(\frac{\varepsilon}{N^3}\right)^{1/2}
}
\]

<h3>Buoyancy Reynolds number</h3>

\[
\boxed{
Re_b=\frac{\varepsilon}{\nu N^2}
}
\]

<h3>Osborn diffusivity estimate</h3>

\[
\boxed{
K_\rho=\Gamma\frac{\varepsilon}{N^2}
}
\]

<p>A flux coefficient Gamma near 0.2
is frequently used as an estimate,
but it is not universal.</p>

<h3>Mixing efficiency</h3>

<p>When irreversible mixing and dissipation
are the relevant energy sinks:</p>

\[
\eta_m=\frac{\Gamma}{1+\Gamma}
\]

<h2>5.23 Interactive gravity-current calculator</h2>

<div class="worked-example">

<label>Heavy fluid density (kg/m³)</label>
<input id="revBuoyHeavy" type="number" value="1044">

<label>Light fluid density (kg/m³)</label>
<input id="revBuoyLight" type="number" value="999.4" step="0.1">

<label>Current depth (m)</label>
<input id="revBuoyH" type="number" value="0.1" step="0.01">

<label>Front Froude number</label>
<input id="revBuoyFr" type="number" value="1" step="0.1">

<label>Travel distance (m)</label>
<input id="revBuoyL" type="number" value="0.625" step="0.001">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rh=get('revBuoyHeavy');
const rl=get('revBuoyLight');
const h=get('revBuoyH');
const Fr=get('revBuoyFr');
const L=get('revBuoyL');
const out=document.getElementById('revBuoyResult');

if(!(rh&gt;rl &amp;&amp; rl&gt;0 &amp;&amp; h&gt;0
&amp;&amp; Fr&gt;0 &amp;&amp; L&gt;=0)){
out.textContent='Enter valid heavy and light fluid parameters.';
return;
}

const gp=9.81*(rh-rl)/rl;
const U=Fr*Math.sqrt(gp*h);

out.textContent=[
'Density difference: '+(rh-rl).toFixed(4)+' kg/m³',
'Relative density difference: '+((rh-rl)/rl*100).toFixed(4)+' %',
'Reduced gravity: '+gp.toFixed(6)+' m/s²',
'Estimated front speed: '+U.toFixed(6)+' m/s',
'Estimated travel time: '+(L/U).toFixed(4)+' s',
'Bulk Richardson number: '+(1/(Fr*Fr)).toFixed(4),
'Atwood number: '+((rh-rl)/(rh+rl)).toFixed(6)
].join('\n');
">Calculate gravity-current properties</button>

<pre id="revBuoyResult">Results appear here.</pre>

<p>The travel time assumes a constant
front speed and prescribed current depth.
It is not a complete lock-exchange simulation.</p>

</div>

<h2>5.24 Worked examination example</h2>

<div class="worked-example">

<p>A dense fluid of density 1020 kg/m³
flows beneath freshwater of density
1000 kg/m³. The current depth is 0.2 m.
Assume a front Froude number of 1.</p>

<h3>Reduced gravity</h3>

\[
g'=9.81\frac{1020-1000}{1000}
\]

\[
\boxed{g'=0.1962\ \mathrm{m/s^2}}
\]

<h3>Front speed</h3>

\[
U_f=\sqrt{0.1962(0.2)}
\]

\[
\boxed{U_f=0.1981\ \mathrm{m/s}}
\]

<h3>Travel time over 2 m</h3>

\[
t=\frac2{0.1981}
\]

\[
\boxed{t\approx10.10\ \mathrm s}
\]

</div>

<h2>5.25 Rapid examination questions</h2>

<details>
<summary>What is the main assumption
of the Boussinesq approximation?</summary>
<p>Relative density variations are small
and are retained in buoyancy while
being neglected in inertia.</p>
</details>

<details>
<summary>What is conserved in a pure jet
and a pure plume?</summary>
<p>In the ideal homogeneous-ambient model,
a pure jet conserves momentum flux,
while a pure plume conserves buoyancy flux.</p>
</details>

<details>
<summary>Calculate the buoyancy frequency
when density decreases upwards at
0.5 kg/m³ per metre and rho0 = 1000 kg/m³.</summary>
\[
N^2=-\frac{9.81}{1000}(-0.5)
\]
\[
\boxed{N=0.0700\ \mathrm{s^{-1}}}
\]
</details>

<details>
<summary>How does gravity-current speed
change when reduced gravity quadruples?</summary>
\[
U_f\propto\sqrt{g'}
\]
<p>The speed doubles if depth and front
Froude number remain unchanged.</p>
</details>

<div class="chapter-summary">
<h3>Buoyancy-driven flows examination checklist</h3>
<ul>
<li>Convert densities into consistent SI units.</li>
<li>Define the reference density.</li>
<li>Distinguish signed buoyancy from positive reduced gravity.</li>
<li>Check the Boussinesq approximation.</li>
<li>Distinguish jets, plumes and thermals.</li>
<li>Identify the conserved fluxes.</li>
<li>State the entrainment convention.</li>
<li>Check the ambient stratification.</li>
<li>Identify the gravity-current propagation regime.</li>
<li>Distinguish scaling laws from exact solutions.</li>
</ul>
</div>

`);
registerLesson(
"Examinations and Revision",
"Hydrodynamic loading formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Identify the dominant hydrodynamic loading regime.</li>
<li>Calculate drag, lift and inertia forces.</li>
<li>Apply Morison's equation to structural members.</li>
<li>Calculate base shear and overturning moments.</li>
<li>Account for wave phase differences.</li>
<li>Understand vortex shedding, diffraction and structural response.</li>
<li>Recognise fatigue and reliability relationships.</li>
</ul>
</div>

<h2>6.1 Fundamental loading parameters</h2>

<table>
<tr><th>Parameter</th><th>Equation</th><th>Meaning</th></tr>
<tr><td>Reynolds number</td><td>\(Re=UD/\nu\)</td><td>Inertia versus viscosity.</td></tr>
<tr><td>Keulegan-Carpenter number</td><td>\(KC=U_mT/D\)</td><td>Oscillatory excursion relative to diameter.</td></tr>
<tr><td>Frequency parameter</td><td>\(\beta=D^2/(\nu T)\)</td><td>Oscillatory viscous effects.</td></tr>
<tr><td>Diffraction parameter</td><td>\(kD=2\pi D/\lambda\)</td><td>Structure size relative to wavelength.</td></tr>
<tr><td>Strouhal number</td><td>\(St=f_sD/U\)</td><td>Vortex shedding frequency.</td></tr>
</table>

<p>For the same characteristic velocity,
diameter and period:</p>

\[
\boxed{Re=KC\,\beta}
\]

<h2>6.2 Loading regime selection</h2>

<table>
<tr><th>Condition</th><th>Typical approach</th></tr>
<tr><td>Steady current</td><td>Drag-based loading.</td></tr>
<tr><td>Slender member, small KC</td><td>Inertia may dominate.</td></tr>
<tr><td>Slender member, large KC</td><td>Drag may dominate.</td></tr>
<tr><td>Slender member, oscillatory flow</td><td>Morison equation.</td></tr>
<tr><td>Large structure relative to wavelength</td><td>Diffraction and radiation analysis.</td></tr>
<tr><td>Breaking waves or impact</td><td>Suitable impulsive loading model.</td></tr>
</table>

<p>A commonly used preliminary slender-body
criterion is D/lambda below approximately 0.2.
The actual suitability of Morison loading
depends on geometry and flow conditions.</p>

<h2>6.3 Drag force</h2>

\[
\boxed{
F_D=\frac12\rho C_DA_{\mathrm{ref}}U|U|
}
\]

<p>For a circular cylinder in
normal cross-flow, per unit length:</p>

\[
\boxed{
f_D=\frac12\rho C_DD\,u|u|
}
\]

<p>Units of distributed force: N/m.</p>

<h3>Drag coefficient</h3>

\[
C_D=
\frac{|F_D|}
{\frac12\rho A_{\mathrm{ref}}U^2}
\]

<p>Drag coefficients depend on Reynolds
number, surface roughness, oscillatory
flow conditions and structural geometry.</p>

<h2>6.4 Lift force</h2>

\[
\boxed{
F_L=\frac12\rho C_LA_{\mathrm{ref}}U^2
}
\]

<p>Lift acts perpendicular to the
reference flow direction.</p>

<p>For oscillating lift:</p>

\[
F_L(t)=F_{L,m}\sin(2\pi f_st+\epsilon)
\]

<p>This harmonic representation is
an idealisation of the fluctuating force.</p>

<h2>6.5 Vortex shedding</h2>

\[
\boxed{
f_s=St\frac UD
}
\]

\[
T_s=\frac1{f_s}
\]

<p>A Strouhal number near 0.2 is a
common preliminary estimate for
circular cylinders in suitable
Reynolds-number regimes.</p>

<h3>Reduced velocity</h3>

\[
\boxed{
U_r=\frac{U}{f_nD}
}
\]

<p>Vortex-induced vibration may become
important when the shedding frequency
approaches a structural natural frequency.</p>

<h2>6.6 Added mass</h2>

\[
m_a=C_A\rho V
\]

<p>For a circular cylinder per unit length:</p>

\[
\boxed{
m_a'=C_A\rho\frac{\pi D^2}{4}
}
\]

<p>For an ideal circular cylinder
in unbounded potential flow:</p>

\[
C_A=1
\]

<h3>Inertia coefficient</h3>

\[
\boxed{C_M=1+C_A}
\]

<p>This relationship uses the conventional
decomposition into Froude-Krylov and
added-mass contributions.</p>

<h2>6.7 Morison equation</h2>

<p>For a fixed slender circular cylinder
subjected to normal flow:</p>

\[
\boxed{
f=
\frac12\rho C_DD\,u|u|
+
\rho C_M\frac{\pi D^2}{4}\dot u
}
\]

<h3>Drag component</h3>

\[
f_D=\frac12\rho C_DD\,u|u|
\]

<h3>Inertia component</h3>

\[
f_I=\rho C_M\frac{\pi D^2}{4}\dot u
\]

<h3>Moving cylinder formulation</h3>

\[
f=
\frac12\rho C_DD
(u-\dot x)|u-\dot x|
+
\rho C_MA_c\dot u
-
\rho C_AA_c\ddot x
\]

\[
A_c=\frac{\pi D^2}{4}
\]

<p>The moving-member expression assumes
the conventional relative-velocity
drag and added-mass formulation.</p>

<h2>6.8 Drag-to-inertia ratio</h2>

<p>For harmonic velocity:</p>

\[
u=U_m\sin\psi
\]

\[
\dot u=\omega U_m\cos\psi
\]

<p>Maximum drag magnitude:</p>

\[
f_{D,m}=\frac12\rho C_DDU_m^2
\]

<p>Maximum inertia magnitude:</p>

\[
f_{I,m}=
\rho C_M\frac{\pi D^2}{4}\omega U_m
\]

<p>Taking their ratio:</p>

\[
\boxed{
\frac{f_{D,m}}{f_{I,m}}
=
\frac{C_D}{\pi^2C_M}KC
}
\]

<p>Equal component amplitudes occur when:</p>

\[
KC=\frac{\pi^2C_M}{C_D}
\]

<div class="warning">
<p>The maximum drag and inertia forces
do not occur at the same phase.
Do not simply add their individual maxima
and report the result as the actual
maximum combined force.</p>
</div>

<h2>6.9 Wave kinematics for loading</h2>

\[
\psi=\omega t-kx
\]

\[
\omega^2=gk\tanh(kd)
\]

\[
\boxed{
u=
a\omega
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\sin\psi
}
\]

\[
\boxed{
\dot u=
a\omega^2
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\cos\psi
}
\]

\[
w=
a\omega
\frac{\sinh[k(z+d)]}{\sinh(kd)}
\cos\psi
\]

\[
\dot w=
-a\omega^2
\frac{\sinh[k(z+d)]}{\sinh(kd)}
\sin\psi
\]

<h2>6.10 Combined wave and current loading</h2>

<p>For an engineering superposition
with a prescribed steady current:</p>

\[
u_{\mathrm{total}}=U_c+u_w
\]

\[
\boxed{
f_D=
\frac12\rho C_DD
(U_c+u_w)|U_c+u_w|
}
\]

<p>For a steady spatially uniform current
and linear wave acceleration:</p>

\[
f_I=\rho C_MA_c\dot u_w
\]

<p>The nonlinear drag term must be
evaluated using the combined velocity.</p>

\[
(U_c+u_w)|U_c+u_w|
\ne
U_c|U_c|+u_w|u_w|
\]

<p>Strong currents may also modify
the wave dispersion and kinematics.
Simple superposition does not account
for those interactions.</p>

<h2>6.11 Inclined structural members</h2>

<p>Define the member tangent:</p>

\[
\widehat{\mathbf s}
=
\frac{\mathbf r_2-\mathbf r_1}
{|\mathbf r_2-\mathbf r_1|}
\]

<p>Normal velocity:</p>

\[
\boxed{
\mathbf u_n=
\mathbf u-
(\mathbf u\cdot\widehat{\mathbf s})
\widehat{\mathbf s}
}
\]

<p>Normal acceleration:</p>

\[
\boxed{
\mathbf a_n=
\mathbf a-
(\mathbf a\cdot\widehat{\mathbf s})
\widehat{\mathbf s}
}
\]

<h3>Vector Morison loading</h3>

\[
\boxed{
\mathbf f=
\frac12\rho C_DD|\mathbf u_n|\mathbf u_n
+
\rho C_MA_c\mathbf a_n
}
\]

<p>This is the cross-flow approximation.
Axial drag and end effects are excluded.</p>

<svg viewBox="0 0 700 330" width="100%">

<path d="M190 270L510 70"
stroke="#64748b" stroke-width="24"
stroke-linecap="round"/>

<path d="M350 170H620L605 160M620 170L605 180"
stroke="#2563eb" stroke-width="4" fill="none"/>

<path d="M350 170L544 49L526 49M544 49L536 65"
stroke="#16a34a" stroke-width="3" fill="none"/>

<path d="M350 170L426 291L408 282M426 291L426 273"
stroke="#dc2626" stroke-width="3" fill="none"/>

<path d="M544 49L620 170L426 291"
stroke="currentColor" stroke-dasharray="6 5" fill="none"/>

<g fill="currentColor" font-size="16">
<text x="540" y="155">Total velocity u</text>
<text x="390" y="75">Parallel component</text>
<text x="440" y="285">Normal component</text>
<text x="100" y="280">Member axis</text>
</g>

</svg>

<h3>Scalar inclination relationship</h3>

<p>For angle theta between the flow
direction and the member axis:</p>

\[
\boxed{U_n=U\sin\theta}
\]

<p>The drag magnitude varies as:</p>

\[
f_D\propto\sin^2\theta
\]

<p>The force component along the original
flow direction, for purely normal drag,
varies as:</p>

\[
\boxed{f_{D,x}\propto\sin^3\theta}
\]

<p>Distinguish normal force magnitude
from its global horizontal component.</p>

<h2>6.12 Base shear</h2>

<p>For a distributed horizontal load:</p>

\[
\boxed{
F_x(t)=\int_L f_x(s,t)\,ds
}
\]

<p>For multiple members:</p>

\[
\boxed{
F_{\mathrm{base}}(t)
=
\sum_j\int_{L_j}f_{x,j}(s,t)\,ds
}
\]

<p>All member forces must be evaluated
at the same global time.</p>

<h2>6.13 Overturning moment</h2>

\[
\boxed{
\mathbf M_O=
\int_L
(\mathbf r-\mathbf r_O)\times\mathbf f\,ds
}
\]

<p>For horizontal force in the x direction
on a vertical column, taking moments
about its seabed base:</p>

\[
\boxed{
M_y(t)=
\int_{-d}^{0}
(z+d)f_x(z,t)\,dz
}
\]

<p>For general three-dimensional
loading, retain the complete cross product.</p>

<h2>6.14 Uniform current loading</h2>

<p>For a vertical cylinder in a
depth-uniform steady current:</p>

\[
f_D=\frac12\rho C_DDU_c^2
\]

\[
\boxed{
F_D=\frac12\rho C_DDU_c^2d
}
\]

\[
\boxed{
M_D=\frac14\rho C_DDU_c^2d^2
}
\]

<p>The resultant acts at mid-depth
for uniform distributed loading.</p>

<h2>6.15 Integrated linear-wave loading</h2>

<p>For a vertical cylinder extending
from the seabed to still-water level,
define:</p>

\[
C(z)=\frac{\cosh[k(z+d)]}{\sinh(kd)}
\]

\[
K_D=\frac12\rho C_DDa^2\omega^2
\]

\[
K_I=\rho C_MA_ca\omega^2
\]

<p>The distributed horizontal force is:</p>

\[
f_x=
K_DC^2(z)\sin\psi|\sin\psi|
+
K_IC(z)\cos\psi
\]

<h3>Integrated inertia force</h3>

\[
\int_{-d}^{0}C(z)\,dz=\frac1k
\]

\[
\boxed{
F_I(t)=\frac{K_I}{k}\cos\psi
}
\]

<h3>Integrated drag force</h3>

\[
\int_{-d}^{0}C^2(z)\,dz
=
\frac{
d/2+\sinh(2kd)/(4k)
}
{\sinh^2(kd)}
\]

\[
\boxed{
F_D(t)=
K_D
\frac{
d/2+\sinh(2kd)/(4k)
}
{\sinh^2(kd)}
\sin\psi|\sin\psi|
}
\]

<h2>6.16 Integrated overturning moment</h2>

<p>Introduce the seabed-based coordinate:</p>

\[
y=z+d
\]

<p>Thus y varies from zero to d.</p>

<h3>Inertia moment integral</h3>

\[
J_I=
\int_0^d
y\frac{\cosh(ky)}{\sinh(kd)}\,dy
\]

\[
\boxed{
J_I=
\frac dk-
\frac{\cosh(kd)-1}
{k^2\sinh(kd)}
}
\]

\[
\boxed{M_I=K_IJ_I\cos\psi}
\]

<h3>Drag moment integral</h3>

\[
J_D=
\int_0^d
y\frac{\cosh^2(ky)}{\sinh^2(kd)}\,dy
\]

\[
\boxed{
J_D=
\frac{
d^2/4+
d\sinh(2kd)/(4k)
-
[\cosh(2kd)-1]/(8k^2)
}
{\sinh^2(kd)}
}
\]

\[
\boxed{
M_D=
K_DJ_D\sin\psi|\sin\psi|
}
\]

<h3>Combined overturning moment</h3>

\[
\boxed{
M(t)=M_D(t)+M_I(t)
}
\]

<p>These closed-form expressions assume
a fixed vertical cylinder, linear
regular-wave kinematics, constant
coefficients, no current and integration
to still-water level.</p>

<h2>6.17 Maximum combined harmonic loading</h2>

<p>Consider the idealised loading function:</p>

\[
F(\psi)=A\sin\psi|\sin\psi|+B\cos\psi
\]

<p>For positive component amplitudes A and B,
the maximum absolute force is:</p>

\[
\boxed{
F_{\max}=
\begin{cases}
A+\dfrac{B^2}{4A},&amp;0\le B\le2A,\ A&gt;0\\
B,&amp;B&gt;2A
\end{cases}
}
\]

<p>For pure inertia, A = 0 and
the maximum magnitude is B.</p>

<p>For several structural members with
different phases, a phase sweep is
generally more convenient.</p>

<h2>6.18 Jacket structure loading</h2>

<p>For each member j:</p>

\[
\mathbf r_j(s)=
\mathbf r_{j,1}+s\widehat{\mathbf s}_j
\]

\[
\psi_j(s,t)=
\omega t-\mathbf k\cdot\mathbf r_j(s)
\]

\[
\mathbf F_j(t)=
\int_0^{L_j}\mathbf f_j(s,t)\,ds
\]

\[
\mathbf M_j(t)=
\int_0^{L_j}
[\mathbf r_j(s)-\mathbf r_O]
\times\mathbf f_j(s,t)\,ds
\]

\[
\boxed{
\mathbf F_{\mathrm{total}}(t)
=\sum_j\mathbf F_j(t)
}
\]

\[
\boxed{
\mathbf M_{\mathrm{total}}(t)
=\sum_j\mathbf M_j(t)
}
\]

<h3>Phase difference between members</h3>

\[
\Delta\psi=-\mathbf k\cdot\Delta\mathbf r
\]

<p>For two identical harmonic inertia
loads separated by phase difference delta:</p>

\[
F_1+F_2=
2F_0\cos(\Delta\psi/2)
\cos(\psi+\Delta\psi/2)
\]

<p>The combined amplitude is:</p>

\[
\boxed{
2F_0|\cos(\Delta\psi/2)|
}
\]

<p>This simple expression does not apply
directly to nonlinear drag harmonics.</p>

<h2>6.19 Structural member classification</h2>

<table>
<tr><th>Member</th><th>Loading considerations</th></tr>
<tr>
<td>Vertical column</td>
<td>Horizontal wave velocity acts normally to the axis.</td>
</tr>
<tr>
<td>Horizontal member parallel to waves</td>
<td>Horizontal cross-flow loading vanishes, but vertical kinematics and axial effects may remain.</td>
</tr>
<tr>
<td>Horizontal transverse member</td>
<td>Horizontal wave velocity acts normally to the member.</td>
</tr>
<tr>
<td>Diagonal brace</td>
<td>Project velocity and acceleration onto the normal plane.</td>
</tr>
</table>

<div class="exam-tip">
<p>Never assume all horizontal members
have zero hydrodynamic loading.
Their orientation and the velocity
components determine the result.</p>
</div>

<h2>6.20 Diffraction and radiation</h2>

<p>For large offshore structures,
the incident wave field may be
significantly disturbed by the body.</p>

<p>Decompose the potential:</p>

\[
\phi=
\phi_{\mathrm{incident}}
+
\phi_{\mathrm{diffraction}}
+
\phi_{\mathrm{radiation}}
\]

<p>Linear dynamic pressure:</p>

\[
p'=-\rho\phi_t
\]

<p>Pressure force on the body:</p>

\[
\boxed{
\mathbf F=-\int_Sp'\mathbf n\,dS
}
\]

<p>The normal points outward from
the solid body into the fluid.</p>

<h2>6.21 Wave-induced structural response</h2>

<p>A single-degree-of-freedom model:</p>

\[
(m+m_a)\ddot x+c\dot x+k_sx=F(t)
\]

\[
\omega_n=\sqrt{\frac{k_s}{m+m_a}}
\]

\[
\zeta=
\frac{c}{2\sqrt{k_s(m+m_a)}}
\]

<p>For harmonic excitation:</p>

\[
\boxed{
X=
\frac{F_0}
{\sqrt{
[k_s-(m+m_a)\omega^2]^2+
(c\omega)^2
}}
}
\]

<h3>Dynamic amplification factor</h3>

\[
r=\frac{\omega}{\omega_n}
\]

\[
\boxed{
DAF=
\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}
}
\]

<h2>6.22 Slamming and impulsive loading</h2>

<p>A simplified engineering impact
force representation is:</p>

\[
F_s=\frac12\rho C_sA_sU_n^2
\]

<p>The coefficient Cs and effective
impact area depend strongly on
geometry and impact conditions.</p>

<h3>Impulse</h3>

\[
\boxed{
I=\int_{t_1}^{t_2}F(t)\,dt
}
\]

<p>Short-duration loading may require
a transient structural response analysis
rather than a static force calculation.</p>

<h2>6.23 Fatigue</h2>

<p>A simplified S-N curve:</p>

\[
\boxed{
N=C(\Delta\sigma)^{-m}
}
\]

<p>Here N is the number of cycles to
failure at stress range delta-sigma.</p>

<h3>Miner's cumulative damage rule</h3>

\[
\boxed{
D_f=\sum_i\frac{n_i}{N_i}
}
\]

<p>The nominal failure criterion is
often Df = 1, subject to applicable
design factors and fatigue standards.</p>

<h2>6.24 Structural reliability</h2>

<p>Define the limit-state function:</p>

\[
g(\mathbf X)=R-S
\]

<p>Failure occurs when:</p>

\[
g(\mathbf X)\le0
\]

\[
P_f=P[g(\mathbf X)\le0]
\]

<p>For independent normally distributed
resistance and load effect:</p>

\[
\boxed{
\beta_R=
\frac{\mu_R-\mu_S}
{\sqrt{\sigma_R^2+\sigma_S^2}}
}
\]

\[
\boxed{P_f=\Phi(-\beta_R)}
\]

<p>This closed-form relationship
requires the stated distribution
and independence assumptions.</p>

<h2>6.25 Interactive Morison loading calculator</h2>

<div class="worked-example">

<label>Fluid density (kg/m³)</label>
<input id="revHydroRho" type="number" value="1025">

<label>Member diameter (m)</label>
<input id="revHydroD" type="number" value="4" step="0.1">

<label>Velocity amplitude (m/s)</label>
<input id="revHydroU" type="number" value="2" step="0.1">

<label>Wave period (s)</label>
<input id="revHydroT" type="number" value="10">

<label>Drag coefficient</label>
<input id="revHydroCd" type="number" value="1" step="0.1">

<label>Inertia coefficient</label>
<input id="revHydroCm" type="number" value="2" step="0.1">

<label>Angle between member and flow (degrees)</label>
<input id="revHydroAngle" type="number" value="90">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rho=get('revHydroRho');
const D=get('revHydroD');
const U=get('revHydroU');
const T=get('revHydroT');
const Cd=get('revHydroCd');
const Cm=get('revHydroCm');
const angle=get('revHydroAngle');
const out=document.getElementById('revHydroResult');

if(!(rho&gt;0 &amp;&amp; D&gt;0 &amp;&amp; U&gt;=0
&amp;&amp; T&gt;0 &amp;&amp; Cd&gt;=0 &amp;&amp; Cm&gt;=0
&amp;&amp; angle&gt;=0 &amp;&amp; angle&lt;=180)){
out.textContent='Invalid loading parameters.';
return;
}

const s=Math.sin(angle*Math.PI/180);
const Un=U*s;
const w=2*Math.PI/T;
const A=0.5*rho*Cd*D*Un*Un;
const B=rho*Cm*Math.PI*D*D/4*w*Un;
const peak=A&gt;0 &amp;&amp; B&lt;=2*A
? A+B*B/(4*A):B;

out.textContent=[
'Normal velocity amplitude: '+Un.toFixed(5)+' m/s',
'Normal KC number: '+(Un*T/D).toFixed(5),
'Normal drag amplitude: '+(A/1000).toFixed(5)+' kN/m',
'Normal inertia amplitude: '+(B/1000).toFixed(5)+' kN/m',
'Drag-to-inertia amplitude ratio: '+(B&gt;0?(A/B).toFixed(5):'Undefined'),
'Peak combined normal load: '+(peak/1000).toFixed(5)+' kN/m',
'Peak load along incident flow: '+(peak*s/1000).toFixed(5)+' kN/m'
].join('\n');

const pts=[];
const scale=Math.max(A+B,1);

for(let i=0;i&lt;=240;i++){
const p=2*Math.PI*i/240;
const v=A*Math.sin(p)*Math.abs(Math.sin(p))+B*Math.cos(p);
pts.push((50+600*i/240)+','+(130-100*v/scale));
}

document.getElementById('revHydroCurve')
.setAttribute('points',pts.join(' '));
">Calculate loading</button>

<pre id="revHydroResult">Results appear here.</pre>

<svg viewBox="0 0 700 290" width="100%">
<path d="M50 25V240H650 M50 130H650"
stroke="currentColor" fill="none"/>
<polyline id="revHydroCurve"
points="" stroke="#2563eb"
stroke-width="3" fill="none"/>
<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="50" y="260">0°</text>
<text x="200" y="260">90°</text>
<text x="350" y="260">180°</text>
<text x="500" y="260">270°</text>
<text x="650" y="260">360°</text>
<text x="350" y="285">Wave phase</text>
<text x="350" y="18">Combined normal force, normalised</text>
</g>
</svg>

<p>This calculator assumes fixed-direction
harmonic flow and a fixed slender member.
It does not include vertical wave motion,
currents or structural interference.</p>

</div>

<h2>6.26 Worked examination example</h2>

<div class="worked-example">

<p>A vertical cylinder has diameter 4 m
and submerged length 40 m. It experiences
a uniform steady current of 1 m/s.</p>

\[
\rho=1025\ \mathrm{kg/m^3}
\]

\[
C_D=1
\]

<h3>Distributed drag</h3>

\[
f_D=\frac12(1025)(1)(4)(1)^2
\]

\[
\boxed{f_D=2050\ \mathrm{N/m}}
\]

<h3>Base shear</h3>

\[
F_D=2050(40)
\]

\[
\boxed{F_D=82\ \mathrm{kN}}
\]

<h3>Overturning moment</h3>

\[
M_D=2050\frac{40^2}{2}
\]

\[
\boxed{M_D=1.64\ \mathrm{MN\,m}}
\]

<h3>Four identical columns</h3>

<p>Neglecting shielding and assuming
identical current exposure:</p>

\[
\boxed{F_{\mathrm{total}}=328\ \mathrm{kN}}
\]

\[
\boxed{M_{\mathrm{total}}=6.56\ \mathrm{MN\,m}}
\]

<p>These values include vertical-column
loading only, not the complete jacket.</p>

</div>

<h2>6.27 Rapid examination questions</h2>

<details>
<summary>What happens to drag if current
velocity doubles?</summary>
\[
F_D\propto U^2
\]
<p>Drag increases fourfold if the
drag coefficient remains constant.</p>
</details>

<details>
<summary>What happens to uniform-current
overturning moment if water depth doubles?</summary>
\[
M_D\propto d^2
\]
<p>It increases fourfold for the same
diameter, current and drag coefficient.</p>
</details>

<details>
<summary>Why must the phase of each
jacket member be considered?</summary>
<p>Members at different positions experience
different wave phases. Their instantaneous
forces may reinforce or partially cancel.</p>
</details>

<details>
<summary>Why is the inertia force zero
at maximum harmonic velocity?</summary>
\[
u=U_m\sin\psi
\]
\[
\dot u=\omega U_m\cos\psi
\]
<p>At maximum velocity, the local
harmonic acceleration is zero.</p>
</details>

<div class="chapter-summary">
<h3>Hydrodynamic loading examination checklist</h3>
<ul>
<li>Calculate Re, KC and relative structure size.</li>
<li>Check whether Morison theory is appropriate.</li>
<li>Define the structural coordinate system.</li>
<li>Use consistent wave kinematics.</li>
<li>Project velocity and acceleration correctly.</li>
<li>Include drag and inertia where required.</li>
<li>Integrate distributed forces over member length.</li>
<li>Use the correct moment reference point.</li>
<li>Include phase differences between members.</li>
<li>Sum instantaneous loads before finding maxima.</li>
<li>Check units: N/m, N and N·m.</li>
<li>Document coefficient and shielding assumptions.</li>
</ul>
</div>

`);
registerLesson(
"Examinations and Revision",
"Sediment transport formula sheet",
String.raw`

<div class="learning-objectives">
<h3>Revision objectives</h3>
<ul>
<li>Recall advection and diffusion equations.</li>
<li>Calculate particle settling velocity.</li>
<li>Identify sediment transport regimes.</li>
<li>Calculate bed shear stress and Shields parameter.</li>
<li>Estimate bedload and suspended sediment transport.</li>
<li>Apply the Rouse concentration profile.</li>
<li>Calculate sediment-driven bed evolution.</li>
</ul>
</div>

<h2>7.1 Fundamental sediment properties</h2>

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>ρ</td><td>Fluid density</td><td>kg/m³</td></tr>
<tr><td>ρs</td><td>Particle density</td><td>kg/m³</td></tr>
<tr><td>dp</td><td>Particle diameter</td><td>m</td></tr>
<tr><td>ν</td><td>Fluid kinematic viscosity</td><td>m²/s</td></tr>
<tr><td>ws</td><td>Settling velocity</td><td>m/s</td></tr>
<tr><td>u*</td><td>Shear velocity</td><td>m/s</td></tr>
<tr><td>τb</td><td>Bed shear stress</td><td>Pa</td></tr>
<tr><td>θ</td><td>Shields parameter</td><td>Dimensionless</td></tr>
<tr><td>p</td><td>Bed porosity</td><td>Dimensionless</td></tr>
</table>

<h3>Relative particle density</h3>

\[
s=\frac{\rho_s}{\rho}
\]

<h3>Submerged relative density</h3>

\[
\boxed{R=s-1}
\]

<h2>7.2 Advection</h2>

<p>For constant one-dimensional velocity:</p>

\[
\boxed{
\frac{\partial C}{\partial t}
+
U\frac{\partial C}{\partial x}=0
}
\]

<p>Solution:</p>

\[
C(x,t)=C_0(x-Ut)
\]

<p>Advection transports a concentration
distribution without changing its
shape in this idealised model.</p>

<h2>7.3 Diffusion</h2>

<h3>Fick's first law</h3>

\[
\boxed{
J=-D\frac{\partial C}{\partial x}
}
\]

<h3>Fick's second law</h3>

\[
\boxed{
\frac{\partial C}{\partial t}
=
D\frac{\partial^2C}{\partial x^2}
}
\]

<p>These expressions assume constant
diffusivity in the second equation.</p>

<h3>Diffusion length scale</h3>

\[
\boxed{\sigma_x=\sqrt{2Dt}}
\]

<h2>7.4 Advection-diffusion equation</h2>

\[
\boxed{
\frac{\partial C}{\partial t}
+
\nabla\cdot(\mathbf uC)
=
\nabla\cdot(\mathbf D\nabla C)+S_C
}
\]

<p>For constant one-dimensional velocity
and diffusivity:</p>

\[
C_t+UC_x=DC_{xx}
\]

<h3>Instantaneous point release</h3>

<p>For an infinite one-dimensional
domain with constant cross-sectional
area A and released mass M:</p>

\[
\boxed{
C(x,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left[
-\frac{(x-Ut)^2}{4Dt}
\right]
}
\]

<p>Plume centre:</p>

\[
x_c=Ut
\]

<p>Plume variance:</p>

\[
\sigma_x^2=2Dt
\]

<p>Maximum concentration:</p>

\[
C_{\max}=\frac{M}{A\sqrt{4\pi Dt}}
\]

<h2>7.5 Transport with first-order decay</h2>

\[
C_t+UC_x=DC_{xx}-k_dC
\]

<p>For the instantaneous release solution:</p>

\[
\boxed{
C(x,t)=
\frac{Me^{-k_dt}}{A\sqrt{4\pi Dt}}
\exp\left[
-\frac{(x-Ut)^2}{4Dt}
\right]
}
\]

\[
t_{1/2}=\frac{\ln2}{k_d}
\]

<h2>7.6 Dimensionless transport parameters</h2>

\[
\boxed{Pe=\frac{UL}{D}}
\]

\[
Sc=\frac{\nu}{D}
\]

\[
Da=\frac{k_dL}{U}
\]

<table>
<tr><th>Parameter</th><th>Interpretation</th></tr>
<tr><td>Large Pe</td><td>Advection dominates at the selected scale.</td></tr>
<tr><td>Small Pe</td><td>Diffusion dominates at the selected scale.</td></tr>
<tr><td>Large Da</td><td>Reaction is fast relative to advective transport.</td></tr>
</table>

<h2>7.7 Particle forces</h2>

<p>For a spherical particle:</p>

\[
V_p=\frac{\pi d_p^3}{6}
\]

\[
A_p=\frac{\pi d_p^2}{4}
\]

<h3>Particle weight</h3>

\[
W=\rho_sgV_p
\]

<h3>Buoyancy</h3>

\[
F_B=\rho gV_p
\]

<h3>Submerged weight</h3>

\[
\boxed{
W'=(\rho_s-\rho)gV_p
}
\]

<h3>Drag force</h3>

\[
F_D=\frac12\rho C_DA_pw_s^2
\]

<h2>7.8 Terminal settling velocity</h2>

<p>At terminal velocity:</p>

\[
W'=F_D
\]

\[
(\rho_s-\rho)g\frac{\pi d_p^3}{6}
=
\frac12\rho C_D\frac{\pi d_p^2}{4}w_s^2
\]

<p>Rearranging:</p>

\[
\boxed{
w_s=
\sqrt{\frac{4Rgd_p}{3C_D}}
}
\]

<p>The drag coefficient generally depends
on particle Reynolds number:</p>

\[
\boxed{Re_p=\frac{w_sd_p}{\nu}}
\]

<h2>7.9 Stokes settling</h2>

<p>For a rigid sphere in creeping flow:</p>

\[
C_D=\frac{24}{Re_p}
\]

\[
\boxed{
w_s=\frac{Rgd_p^2}{18\nu}
}
\]

<p>Check that the calculated particle
Reynolds number is much smaller than one.
Otherwise, the Stokes approximation
is not appropriate.</p>

<h2>7.10 Transitional settling</h2>

<p>A common rigid-sphere correlation is
the Schiller-Naumann relationship:</p>

\[
\boxed{
C_D=
\frac{24}{Re_p}
(1+0.15Re_p^{0.687})
}
\]

<p>It is commonly used up to particle
Reynolds numbers of approximately 1000.</p>

<p>Since Cd depends on settling velocity,
solve the terminal force balance iteratively.</p>

<h2>7.11 High-Reynolds-number settling</h2>

<p>When an approximately constant
drag coefficient is appropriate:</p>

\[
\boxed{
w_s\propto\sqrt{d_p}
}
\]

<p>For a rigid smooth sphere,
Cd near 0.44 is a common approximation
over part of the high-Reynolds-number
subcritical regime.</p>

<p>It is not valid across all Reynolds
numbers or particle shapes.</p>

<h2>7.12 Dimensionless grain diameter</h2>

\[
\boxed{
D_*=d_p
\left(
\frac{Rg}{\nu^2}
\right)^{1/3}
}
\]

<h3>Archimedes number</h3>

\[
Ar=\frac{Rgd_p^3}{\nu^2}
\]

\[
Ar=D_*^3
\]

<p>The terminal force balance can be
written as:</p>

\[
\boxed{
C_DRe_p^2=\frac43Ar
}
\]

<h2>7.13 Ferguson-Church settling relationship</h2>

\[
\boxed{
w_s=
\frac{Rgd_p^2}
{C_1\nu+\sqrt{0.75C_2Rgd_p^3}}
}
\]

<p>C1 and C2 depend on particle shape
and the adopted calibration.</p>

<p>Illustrative values for natural
sediment are C1 = 18 and C2 = 1.</p>

<p>Do not automatically apply a natural
sediment correlation to deformable
liquid droplets.</p>

<h2>7.14 Hindered settling</h2>

<p>A commonly used empirical model
for concentrated particle suspensions:</p>

\[
\boxed{
w_h=w_{s0}(1-C_v)^n
}
\]

<p>Here Cv is the volumetric solids
concentration and n is an empirical
exponent dependent on settling regime.</p>

<h2>7.15 Droplet settling</h2>

<p>For liquid droplets, deformation
and internal circulation may affect drag.</p>

<h3>Bond or Eötvös number</h3>

\[
\boxed{
Bo=\frac{|\rho_p-\rho|gd_p^2}{\sigma}
}
\]

<h3>Weber number</h3>

\[
\boxed{
We=\frac{\rho w_s^2d_p}{\sigma}
}
\]

<p>Large deformation-related parameters
may invalidate a rigid-sphere model.</p>

<div class="warning">
<p>Mercury droplets are not automatically
equivalent to rigid spherical sediment
particles. Surface tension, deformation,
breakup and interfacial conditions may
need to be considered.</p>
</div>

<h2>7.16 Settling time and transport distance</h2>

<p>For constant settling velocity:</p>

\[
\boxed{t_s=\frac h{w_s}}
\]

<p>For a uniform horizontal current:</p>

\[
\boxed{L_s=\frac{Uh}{w_s}}
\]

<p>These estimates neglect turbulent
mixing, resuspension, particle interactions
and spatially varying velocities.</p>

<h2>7.17 River hydraulics</h2>

\[
Q=UA
\]

\[
R_h=\frac A{P_w}
\]

\[
U=\frac1nR_h^{2/3}S_f^{1/2}
\]

<h3>Mean boundary shear stress</h3>

<p>For steady uniform open-channel flow:</p>

\[
\boxed{\tau_b\approx\rho gR_hS_f}
\]

<p>For a wide rectangular channel:</p>

\[
\boxed{\tau_b\approx\rho ghS_f}
\]

<p>The total boundary shear may include
form drag as well as grain-related stress.</p>

<h3>Shear velocity</h3>

\[
\boxed{
u_*=\sqrt{\frac{\tau_b}{\rho}}
}
\]

<h2>7.18 Shields parameter</h2>

\[
\boxed{
\theta=
\frac{\tau_b}
{(\rho_s-\rho)gd_p}
}
\]

<p>Equivalent expression:</p>

\[
\boxed{
\theta=\frac{u_*^2}{Rgd_p}
}
\]

<h3>Critical Shields parameter</h3>

<p>A commonly used Soulsby-Whitehouse
approximation is:</p>

\[
\boxed{
\theta_c=
\frac{0.30}{1+1.2D_*}
+
0.055[1-e^{-0.020D_*}]
}
\]

<h3>Critical shear stress</h3>

\[
\boxed{
\tau_c=
\theta_c(\rho_s-\rho)gd_p
}
\]

<h3>Critical shear velocity</h3>

\[
\boxed{
u_{*,c}=\sqrt{\theta_cRgd_p}
}
\]

<h2>7.19 Sediment mobility</h2>

<table>
<tr><th>Condition</th><th>Interpretation</th></tr>
<tr><td>\(\theta&lt;\theta_c\)</td><td>Below estimated initiation threshold.</td></tr>
<tr><td>\(\theta\approx\theta_c\)</td><td>Near incipient motion.</td></tr>
<tr><td>\(\theta&gt;\theta_c\)</td><td>Motion is expected under the model assumptions.</td></tr>
</table>

<p>Actual entrainment is affected by
turbulent fluctuations, packing,
grain exposure, bed slope and cohesion.</p>

<h2>7.20 Bedload transport</h2>

<p>Dimensionless volumetric bedload
transport per unit width:</p>

\[
\boxed{
\Phi_b=
\frac{q_b}{\sqrt{Rgd_p^3}}
}
\]

<h3>Meyer-Peter and Müller relationship</h3>

\[
\boxed{
\Phi_b=
8(\theta-\theta_c)^{3/2}
}
\]

<p>Apply only when theta exceeds
the selected threshold.</p>

\[
\boxed{
q_b=
8\sqrt{Rgd_p^3}
\max(\theta-\theta_c,0)^{3/2}
}
\]

<p>The original classical coefficient
and threshold are empirical.
Alternative calibrations exist.</p>

<h3>Mass transport per unit width</h3>

\[
q_{b,m}=\rho_sq_b
\]

<p>Here qb is the solid-volume transport
rate, excluding pore volume.</p>

<h2>7.21 Bedload and suspended load</h2>

<svg viewBox="0 0 720 300" width="100%">

<rect x="30" y="30" width="660" height="220"
fill="#3b82f6" opacity=".1"/>

<path d="M30 250H690V280H30Z"
fill="#a16207" opacity=".45"/>

<path d="M30 30H690" stroke="#2563eb" stroke-width="3"/>

<g fill="#a16207">
<circle cx="70" cy="240" r="6"/>
<circle cx="140" cy="235" r="6"/>
<circle cx="210" cy="225" r="6"/>
<circle cx="280" cy="240" r="6"/>
<circle cx="350" cy="230" r="6"/>
<circle cx="420" cy="238" r="6"/>
<circle cx="490" cy="220" r="6"/>
<circle cx="560" cy="235" r="6"/>
<circle cx="630" cy="240" r="6"/>
<circle cx="100" cy="100" r="3"/>
<circle cx="160" cy="160" r="3"/>
<circle cx="220" cy="80" r="3"/>
<circle cx="300" cy="140" r="3"/>
<circle cx="380" cy="110" r="3"/>
<circle cx="460" cy="180" r="3"/>
<circle cx="540" cy="90" r="3"/>
<circle cx="600" cy="150" r="3"/>
</g>

<g stroke="#a16207" fill="none" stroke-width="2"
stroke-dasharray="4 3">
<path d="M70 240Q105 190 140 235"/>
<path d="M140 235Q175 185 210 225"/>
<path d="M210 225Q245 180 280 240"/>
</g>

<path d="M70 55H240L225 45M240 55L225 65"
stroke="#2563eb" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="15">
<text x="250" y="60">Mean flow</text>
<text x="320" y="100">Suspended sediment</text>
<text x="310" y="210">Saltation and bedload</text>
<text x="360" y="295" text-anchor="middle">Sediment bed</text>
</g>

</svg>

<h2>7.22 Vertical sediment equilibrium</h2>

<p>Let z be elevation above the bed,
with z = 0 at the bed and z = h
at the free surface.</p>

<p>Downward settling flux:</p>

\[
J_s=-w_sC
\]

<p>Turbulent diffusion flux:</p>

\[
J_d=-\varepsilon_s\frac{dC}{dz}
\]

<p>At equilibrium with zero net
vertical sediment flux:</p>

\[
-w_sC-\varepsilon_s\frac{dC}{dz}=0
\]

\[
\boxed{
\varepsilon_s\frac{dC}{dz}=-w_sC
}
\]

<h2>7.23 Sediment diffusivity</h2>

<p>Using a parabolic diffusivity model:</p>

\[
\boxed{
\varepsilon_s=
\beta_s\kappa u_*z
\left(1-\frac zh\right)
}
\]

<p>Here beta-s is the ratio of sediment
diffusivity to the adopted momentum
eddy viscosity.</p>

<h2>7.24 Rouse number</h2>

\[
\boxed{
P=\frac{w_s}{\beta_s\kappa u_*}
}
\]

<p>For beta-s equal to one:</p>

\[
P=\frac{w_s}{\kappa u_*}
\]

<table>
<tr><th>Rouse number</th><th>Qualitative interpretation</th></tr>
<tr><td>Small</td><td>Relatively well-mixed suspension.</td></tr>
<tr><td>Intermediate</td><td>Strong vertical concentration variation.</td></tr>
<tr><td>Large</td><td>Particles concentrated close to the bed.</td></tr>
</table>

<p>Specific numerical transport-mode
thresholds are approximate and
convention dependent.</p>

<h2>7.25 Rouse concentration profile</h2>

<p>Substitute the diffusivity model
into the vertical flux balance:</p>

\[
\frac1C\frac{dC}{dz}
=
-\frac{w_s}
{\beta_s\kappa u_*z(1-z/h)}
\]

\[
\frac{dC}{C}
=
-P\frac{h}{z(h-z)}dz
\]

<p>Use partial fractions:</p>

\[
\frac{h}{z(h-z)}
=
\frac1z+\frac1{h-z}
\]

<p>Integrate:</p>

\[
\ln C=
-P\ln\left(\frac z{h-z}\right)+K
\]

<p>Apply reference concentration Ca
at elevation a:</p>

\[
\boxed{
\frac{C(z)}{C_a}
=
\left[
\frac{h-z}{z}
\frac{a}{h-a}
\right]^P
}
\]

<p>The model is applied above a
nonzero reference elevation.
Do not evaluate it directly at z = 0.</p>

<h2>7.26 Suspended sediment transport</h2>

<p>For volumetric concentration C:</p>

\[
\boxed{
q_s=\int_a^h u(z)C(z)\,dz
}
\]

<p>Units: m²/s of solid-volume
transport per unit width.</p>

<p>For mass concentration Cm:</p>

\[
q_{s,m}=\int_a^h u(z)C_m(z)\,dz
\]

<p>Units: kg/(m·s).</p>

<h3>Total sediment transport</h3>

\[
\boxed{q_t=q_b+q_s}
\]

<p>Ensure bedload and suspended-load
definitions do not double-count
transport in the near-bed layer.</p>

<h2>7.27 Near-bed velocity profile</h2>

<p>For an ideal logarithmic region:</p>

\[
\boxed{
u(z)=\frac{u_*}{\kappa}
\ln\left(\frac z{z_0}\right)
}
\]

<p>For fully rough conditions,
a commonly used estimate is:</p>

\[
z_0\approx\frac{k_s}{30}
\]

<p>The relationship is not valid
throughout the entire water column
or inside the roughness elements.</p>

<h2>7.28 Deposition and erosion</h2>

<p>A simple deposition flux model is:</p>

\[
\boxed{D_s=w_sC_b}
\]

<p>For volumetric concentration,
the flux has units of m/s.</p>

<p>One empirical cohesive-sediment
erosion formulation is:</p>

\[
E_s=
M_e\max\left(
\frac{\tau_b}{\tau_{ce}}-1,0
\right)
\]

<p>The erosion coefficient Me must
have units consistent with the
selected mass or volume flux.</p>

<h2>7.29 Exner equation</h2>

<p>For bed elevation zb, porosity p
and solid-volume bedload transport qb:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_b}{\partial x}=0
}
\]

<p>With suspended sediment exchange:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_b}{\partial x}
=
D_s-E_s
}
\]

<p>Here Ds and Es are solid-volume
exchange fluxes per unit bed area.</p>

<p>For total-load equilibrium models,
the transport divergence may instead
be expressed using total sediment
transport, with the appropriate
storage assumptions.</p>

<h3>Finite-volume bed update</h3>

\[
\boxed{
z_{b,i}^{n+1}
=
z_{b,i}^n
-
\frac{\Delta t}{(1-p)\Delta x}
(q_{i+1/2}-q_{i-1/2})
}
\]

<h2>7.30 Morphodynamic interpretation</h2>

<table>
<tr><th>Transport gradient</th><th>Bed response</th></tr>
<tr><td>\(\partial q_b/\partial x&gt;0\)</td><td>Erosion.</td></tr>
<tr><td>\(\partial q_b/\partial x&lt;0\)</td><td>Deposition.</td></tr>
<tr><td>\(\partial q_b/\partial x=0\)</td><td>No bed change from bedload divergence.</td></tr>
</table>

<p>These interpretations assume
no additional sediment exchange terms.</p>

<h2>7.31 Interactive sediment revision calculator</h2>

<div class="worked-example">

<label>Fluid density (kg/m³)</label>
<input id="revSedRho" type="number" value="1000">

<label>Particle density (kg/m³)</label>
<input id="revSedRhos" type="number" value="2650">

<label>Particle diameter (mm)</label>
<input id="revSedD" type="number" value="0.5" step="0.1">

<label>Kinematic viscosity (m²/s)</label>
<input id="revSedNu" type="number" value="0.000001" step="0.0000001">

<label>Bed shear stress (Pa)</label>
<input id="revSedTau" type="number" value="1" step="0.1">

<label>Water depth (m)</label>
<input id="revSedH" type="number" value="2" step="0.1">

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const rho=get('revSedRho');
const rhos=get('revSedRhos');
const d=get('revSedD')/1000;
const nu=get('revSedNu');
const tau=get('revSedTau');
const h=get('revSedH');
const out=document.getElementById('revSedResult');

if(!(rho&gt;0 &amp;&amp; rhos&gt;rho &amp;&amp; d&gt;0
&amp;&amp; nu&gt;0 &amp;&amp; tau&gt;0 &amp;&amp; h&gt;0)){
out.textContent='Enter valid settling-particle and flow parameters.';
return;
}

const g=9.81;
const R=rhos/rho-1;
const Dstar=d*Math.cbrt(R*g/(nu*nu));
const theta=tau/((rhos-rho)*g*d);
const tc=0.30/(1+1.2*Dstar)
+0.055*(1-Math.exp(-0.020*Dstar));
const us=Math.sqrt(tau/rho);

const ws=R*g*d*d/
(18*nu+Math.sqrt(0.75*R*g*d*d*d));

const Re=ws*d/nu;
const P=ws/(0.41*us);
const qb=8*Math.sqrt(R*g*d*d*d)
*Math.pow(Math.max(theta-tc,0),1.5);

out.textContent=[
'Relative submerged density: '+R.toFixed(6),
'Dimensionless grain diameter: '+Dstar.toFixed(5),
'Estimated settling velocity: '+ws.toFixed(6)+' m/s',
'Particle Reynolds number: '+Re.toFixed(5),
'Shear velocity: '+us.toFixed(6)+' m/s',
'Shields parameter: '+theta.toFixed(6),
'Critical Shields parameter: '+tc.toFixed(6),
'Critical bed shear: '+(tc*(rhos-rho)*g*d).toFixed(6)+' Pa',
'Estimated mobility: '+(theta&gt;tc?'Above threshold':'Below threshold'),
'Rouse number: '+P.toFixed(6),
'Estimated bedload: '+qb.toExponential(6)+' m²/s',
'Still-water settling time: '+(h/ws).toFixed(4)+' s'
].join('\n');

const pts=[];
const ar=0.05;
for(let i=0;i&lt;=200;i++){
const zr=ar+(0.999-ar)*i/200;
const cr=Math.pow((1-zr)/zr*ar/(1-ar),P);
pts.push((60+500*cr)+','+(250-220*zr));
}

document.getElementById('revSedRouseCurve')
.setAttribute('points',pts.join(' '));
">Calculate sediment properties</button>

<pre id="revSedResult">Results appear here.</pre>

<svg viewBox="0 0 650 310" width="100%">

<path d="M60 30V250H560"
stroke="currentColor" stroke-width="2" fill="none"/>

<path d="M60 140H560 M310 30V250"
stroke="currentColor" opacity=".15"/>

<polyline id="revSedRouseCurve"
points="" stroke="#2563eb" stroke-width="3" fill="none"/>

<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="60" y="270">0</text>
<text x="310" y="270">0.5</text>
<text x="560" y="270">1</text>
<text x="35" y="255">0</text>
<text x="35" y="145">0.5</text>
<text x="35" y="35">1</text>
<text x="310" y="300">Normalised concentration C/Ca</text>
<text x="35" y="18">z/h</text>
</g>

</svg>

<p>The calculator combines an illustrative
natural-sediment settling correlation,
a Shields threshold approximation,
a classical bedload power law and a
Rouse profile with beta-s = 1.</p>

<p>This combination is for revision
and sensitivity analysis, not a
calibrated sediment transport model.</p>

</div>

<h2>7.32 Worked examination example</h2>

<div class="worked-example">

<p>Consider quartz sediment with:</p>

\[
\rho_s=2650\ \mathrm{kg/m^3}
\]

\[
\rho=1000\ \mathrm{kg/m^3}
\]

\[
d_p=0.5\ \mathrm{mm}
\]

\[
\tau_b=1\ \mathrm{Pa}
\]

<h3>Step 1: Convert particle diameter</h3>

\[
d_p=0.0005\ \mathrm m
\]

<h3>Step 2: Shear velocity</h3>

\[
u_*=\sqrt{\frac1{1000}}
\]

\[
\boxed{u_*=0.03162\ \mathrm{m/s}}
\]

<h3>Step 3: Shields parameter</h3>

\[
\theta=
\frac1{(2650-1000)(9.81)(0.0005)}
\]

\[
\boxed{\theta=0.1236}
\]

<h3>Step 4: Mobility</h3>

<p>Assume an illustrative critical
Shields parameter of 0.047:</p>

\[
0.1236&gt;0.047
\]

<p>The applied shear exceeds the
selected threshold.</p>

<h3>Step 5: Bedload estimate</h3>

\[
q_b=
8\sqrt{1.65(9.81)(0.0005)^3}
(0.1236-0.047)^{3/2}
\]

\[
\boxed{
q_b\approx7.6\times10^{-6}\ \mathrm{m^2/s}
}
\]

</div>

<h2>7.33 Worked morphodynamic example</h2>

<div class="worked-example">

<p>Consider a 10 m long bed control volume
with porosity 0.4.</p>

\[
q_{\mathrm{in}}=0.0002\ \mathrm{m^2/s}
\]

\[
q_{\mathrm{out}}=0.0001\ \mathrm{m^2/s}
\]

<p>Assume no suspended sediment exchange.</p>

\[
\frac{dz_b}{dt}
=
-\frac{q_{\mathrm{out}}-q_{\mathrm{in}}}
{(1-p)L}
\]

\[
=
-\frac{0.0001-0.0002}{0.6(10)}
\]

\[
=1.667\times10^{-5}\ \mathrm{m/s}
\]

<p>For 24 hours at constant transport rates:</p>

\[
\Delta z_b=
1.667\times10^{-5}(86400)
\]

\[
\boxed{\Delta z_b=1.44\ \mathrm m}
\]

<p>The positive value represents deposition.
Such a large bed change would normally
alter the flow and sediment transport,
so constant rates over 24 hours may
not be physically realistic.</p>

</div>

<h2>7.34 Rapid examination questions</h2>

<details>
<summary>Why must Stokes settling be checked
using particle Reynolds number?</summary>
<p>Stokes drag assumes creeping flow.
At larger particle Reynolds numbers,
inertial effects alter the drag relationship.</p>
</details>

<details>
<summary>What happens to the Stokes settling
velocity when particle diameter doubles?</summary>
\[
w_s\propto d_p^2
\]
<p>Settling velocity increases fourfold,
provided the creeping-flow approximation
remains valid.</p>
</details>

<details>
<summary>Calculate the Rouse number for
ws = 0.005 m/s and u* = 0.023 m/s.</summary>
\[
P=\frac{0.005}{0.41(0.023)}
\]
\[
\boxed{P\approx0.530}
\]
<p>This indicates a relatively
well-suspended particle population
under the adopted diffusivity model.</p>
</details>

<details>
<summary>What happens to pollutant plume
width when diffusion time quadruples?</summary>
\[
\sigma_x=\sqrt{2Dt}
\]
<p>The standard deviation doubles.</p>
</details>

<details>
<summary>What happens when more sediment
enters a bed control volume than leaves it?</summary>
<p>In the absence of other sediment
exchange terms, the bed aggrades
through deposition.</p>
</details>

<div class="chapter-summary">
<h3>Sediment transport examination checklist</h3>
<ul>
<li>Convert particle diameter from millimetres to metres.</li>
<li>Calculate submerged relative density.</li>
<li>Choose an appropriate settling correlation.</li>
<li>Check particle Reynolds number.</li>
<li>Consider particle shape and droplet deformation.</li>
<li>Calculate shear stress and shear velocity.</li>
<li>Distinguish total stress from grain-related stress.</li>
<li>Compare Shields parameter with the critical value.</li>
<li>Calculate bedload only within the model's applicability.</li>
<li>Use the correct Rouse coordinate system.</li>
<li>Distinguish mass and volume concentration.</li>
<li>Apply the correct Exner sign convention.</li>
<li>Check whether predicted bed changes are physically realistic.</li>
</ul>
</div>

`);
registerLesson(
"Examinations and Revision",
"Mock examinations",
String.raw`

<div class="learning-objectives">
<h3>EFM Academy Examination Centre</h3>
<p>Complete these examinations under timed conditions
before consulting the worked solutions.</p>
<ul>
<li>Show every important mathematical step.</li>
<li>State physical assumptions.</li>
<li>Use consistent SI units.</li>
<li>Explain the physical meaning of your results.</li>
<li>Check the validity of engineering approximations.</li>
</ul>
</div>

<h2>8.1 Examination timer</h2>

<div class="worked-example">

<label>Examination duration (minutes)</label>
<input id="examDuration" type="number"
min="1" max="300" value="120">

<h2 id="examClock"
style="font-size:3rem;text-align:center;
font-variant-numeric:tabular-nums">
02:00:00
</h2>

<button onclick="
clearInterval(window.efmExamTimer);
const minutes=Number(
document.getElementById('examDuration').value
);
if(!Number.isFinite(minutes)||minutes&lt;=0)return;
window.efmExamEnd=Date.now()+minutes*60000;
const update=()=>{
const el=document.getElementById('examClock');
if(!el){
clearInterval(window.efmExamTimer);
return;
}
const s=Math.max(0,Math.ceil(
(window.efmExamEnd-Date.now())/1000
));
const h=Math.floor(s/3600);
const m=Math.floor(s%3600/60);
el.textContent=[h,m,s%60]
.map(v=>String(v).padStart(2,'0')).join(':');
if(s===0){
clearInterval(window.efmExamTimer);
el.textContent='Time expired';
}
};
update();
window.efmExamTimer=setInterval(update,250);
">Start examination</button>

<button onclick="
clearInterval(window.efmExamTimer);
document.getElementById('examClock')
.textContent='Stopped';
">Stop</button>

<button onclick="
clearInterval(window.efmExamTimer);
document.getElementById('examClock')
.textContent='Ready';
">Reset</button>

<p>The timer is a study aid.
Reloading the page resets the examination.</p>

</div>

<h2>8.2 General examination instructions</h2>

<p>Unless otherwise specified, use:</p>

\[
g=9.81\ \mathrm{m/s^2}
\]

\[
\rho_w=1000\ \mathrm{kg/m^3}
\]

\[
\rho_{\mathrm{sea}}=1025\ \mathrm{kg/m^3}
\]

\[
\nu_w=10^{-6}\ \mathrm{m^2/s}
\]

\[
\kappa=0.41
\]

<p>Numerical root finding is permitted
unless a question specifically requests
an analytical derivation.</p>

<hr>

<h2>8.3 Paper A — Mathematical foundations</h2>

<p><strong>Duration:</strong> 90 minutes.
<strong>Total:</strong> 60 marks.</p>

<h3>A1. Trigonometry and hyperbolic functions [10 marks]</h3>

<p>Consider the wave function:</p>

\[
\eta(x,t)=2\sin(0.5t-0.04x)
\]

<ol>
<li>Determine amplitude, period and wavelength. [4]</li>
<li>Determine phase velocity. [2]</li>
<li>Prove that \(\cosh^2q-\sinh^2q=1\). [4]</li>
</ol>

<h3>A2. Differentiation and integration [10 marks]</h3>

<p>Consider:</p>

\[
u(z,t)=3e^{0.05z}\sin(0.6t)
\]

<ol>
<li>Calculate the partial derivative with respect to time. [3]</li>
<li>Calculate the partial derivative with respect to z. [3]</li>
<li>Integrate u from z = -20 m to z = 0. [4]</li>
</ol>

<h3>A3. Vector calculus [10 marks]</h3>

<p>A two-dimensional velocity field is:</p>

\[
\mathbf u=(2x,-2y,0)
\]

<ol>
<li>Calculate the divergence. [3]</li>
<li>Calculate the curl. [3]</li>
<li>Determine whether the field is incompressible and irrotational. [2]</li>
<li>Find a velocity potential. [2]</li>
</ol>

<h3>A4. Ordinary differential equations [10 marks]</h3>

<p>A particle obeys:</p>

\[
\frac{dv}{dt}+2v=6
\]

<p>The initial velocity is zero.</p>

<ol>
<li>Solve the equation using an integrating factor. [6]</li>
<li>Determine the terminal velocity. [2]</li>
<li>Find the time required to reach 95% of terminal velocity. [2]</li>
</ol>

<h3>A5. Partial differential equations [10 marks]</h3>

<p>Consider the diffusion equation:</p>

\[
\frac{\partial C}{\partial t}
=
D\frac{\partial^2C}{\partial x^2}
\]

<p>On a domain from x = 0 to x = L,
the concentration vanishes at both boundaries.</p>

<ol>
<li>Introduce a separated solution. [3]</li>
<li>Derive the spatial eigenfunctions. [4]</li>
<li>Determine the temporal decay factors. [3]</li>
</ol>

<h3>A6. Fourier analysis and numerical methods [10 marks]</h3>

<p>A measured signal is:</p>

\[
s(t)=3\sin(2\pi t)+2\cos(6\pi t)
\]

<ol>
<li>Identify its frequencies and amplitudes. [3]</li>
<li>State the theoretical Nyquist sampling requirement. [2]</li>
<li>Perform two Newton-Raphson iterations for
\(x^2-2=0\), starting from x = 1. [5]</li>
</ol>

<hr>

<h2>8.4 Paper B — Fluid mechanics fundamentals</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>B1. Hydrostatics [20 marks]</h3>

<p>A vertical rectangular gate is 3 m wide
and 4 m high. Its upper edge is at the
free surface of freshwater.</p>

<ol>
<li>Derive the hydrostatic pressure distribution. [5]</li>
<li>Calculate the total hydrostatic force. [7]</li>
<li>Determine the centre of pressure. [5]</li>
<li>Calculate the moment about the upper edge. [3]</li>
</ol>

<h3>B2. Continuity and Bernoulli equation [20 marks]</h3>

<p>Water flows through a horizontal pipe
with diameters 0.2 m and 0.1 m.
The upstream velocity is 2 m/s.</p>

<p>Neglect energy losses.</p>

<ol>
<li>Calculate the discharge. [5]</li>
<li>Calculate the downstream velocity. [5]</li>
<li>Calculate the pressure difference. [6]</li>
<li>State four assumptions of the Bernoulli model. [4]</li>
</ol>

<h3>B3. Momentum conservation [20 marks]</h3>

<p>A free water jet of diameter 0.1 m
and speed 10 m/s strikes a stationary
vertical plate normally.</p>

<p>The jet leaves parallel to the plate.</p>

<ol>
<li>Calculate the mass flow rate. [5]</li>
<li>Derive the horizontal momentum balance. [7]</li>
<li>Calculate the force on the plate. [5]</li>
<li>Explain the direction of the reaction force. [3]</li>
</ol>

<h3>B4. Navier-Stokes equations [20 marks]</h3>

<p>Consider steady, incompressible,
fully developed laminar flow between
two stationary parallel plates at
y = 0 and y = h.</p>

<p>A constant pressure gradient drives the flow.</p>

<ol>
<li>Simplify the x-momentum equation. [5]</li>
<li>Apply the no-slip boundary conditions. [4]</li>
<li>Derive the velocity profile. [7]</li>
<li>Determine the maximum and mean velocities. [4]</li>
</ol>

<h3>B5. Dimensional analysis and boundary layers [20 marks]</h3>

<p>A 1:25 geometric scale model of an
offshore structure is tested in water.</p>

<p>The prototype characteristic velocity
is 5 m/s.</p>

<ol>
<li>Derive the Froude velocity scaling. [5]</li>
<li>Calculate the model velocity. [4]</li>
<li>Determine the model-to-prototype Reynolds number ratio. [5]</li>
<li>Explain why Reynolds and Froude similarity
cannot generally both be satisfied using the same fluid. [6]</li>
</ol>

<hr>

<h2>8.5 Paper C — Computational fluid dynamics</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>C1. Finite differences [20 marks]</h3>

<p>Consider:</p>

\[
\phi(x)=x^3
\]

<ol>
<li>Derive the forward first-derivative approximation
using Taylor expansion. [5]</li>
<li>Derive the central first-derivative approximation. [5]</li>
<li>Evaluate both at x = 2 using spacing 0.1. [6]</li>
<li>Compare the errors with the exact derivative. [4]</li>
</ol>

<h3>C2. Finite-volume conservation [20 marks]</h3>

<p>A control volume of 0.01 m³ contains
a scalar at concentration 2 kg/m³.</p>

<p>The inlet scalar mass flux is 0.06 kg/s,
the outlet scalar mass flux is 0.04 kg/s,
and the time step is 0.1 s.</p>

<ol>
<li>Write the integral scalar conservation equation. [6]</li>
<li>Derive an explicit update. [6]</li>
<li>Calculate the new concentration. [5]</li>
<li>Explain how finite-volume fluxes ensure
global conservation. [3]</li>
</ol>

<h3>C3. Numerical stability [20 marks]</h3>

<p>For a one-dimensional advection problem:</p>

\[
U=2\ \mathrm{m/s}
\]

\[
\Delta x=0.01\ \mathrm m
\]

\[
\Delta t=0.002\ \mathrm s
\]

\[
D=10^{-4}\ \mathrm{m^2/s}
\]

<ol>
<li>Calculate the Courant number. [4]</li>
<li>Calculate the diffusion number. [4]</li>
<li>Determine whether explicit first-order upwind
advection with central diffusion satisfies
the monotonicity condition. [6]</li>
<li>Calculate the largest permitted time step
under that condition. [6]</li>
</ol>

<h3>C4. Pressure-velocity coupling [20 marks]</h3>

<ol>
<li>Explain why incompressible pressure requires
special treatment. [5]</li>
<li>Derive a pressure Poisson equation
using a projection method. [7]</li>
<li>Explain the difference between SIMPLE
and PISO. [4]</li>
<li>Explain the purpose of Rhie-Chow
interpolation on collocated meshes. [4]</li>
</ol>

<h3>C5. Verification and validation [20 marks]</h3>

<p>A CFD drag coefficient is calculated
on three systematically refined meshes.</p>

<table>
<tr><th>Mesh</th><th>Relative spacing</th><th>Drag coefficient</th></tr>
<tr><td>Coarse</td><td>4</td><td>1.28</td></tr>
<tr><td>Medium</td><td>2</td><td>1.16</td></tr>
<tr><td>Fine</td><td>1</td><td>1.13</td></tr>
</table>

<ol>
<li>Calculate the observed convergence order. [6]</li>
<li>Estimate the extrapolated drag coefficient. [6]</li>
<li>Calculate the fine-grid GCI using
a safety factor of 1.25. [5]</li>
<li>Explain the difference between
verification and validation. [3]</li>
</ol>

<hr>

<h2>8.6 Paper D — Wave mechanics</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>D1. Linear wave theory derivation [25 marks]</h3>

<p>Assume a two-dimensional inviscid,
incompressible and irrotational flow
above a horizontal seabed.</p>

\[
\eta=a\sin(\omega t-kx)
\]

<ol>
<li>Derive Laplace's equation for velocity potential. [5]</li>
<li>State the seabed and exact free-surface
boundary conditions. [6]</li>
<li>Linearise the free-surface conditions. [5]</li>
<li>Derive the velocity potential and
dispersion relationship. [9]</li>
</ol>

<h3>D2. Deep-water wave kinematics [25 marks]</h3>

<p>A regular deep-water wave has:</p>

\[
H=4\ \mathrm m,\qquad T=10\ \mathrm s
\]

<ol>
<li>Calculate angular frequency, wavenumber
and wavelength. [6]</li>
<li>Calculate phase and group velocities. [4]</li>
<li>Calculate horizontal velocity amplitude
at z = -20 m. [5]</li>
<li>Calculate horizontal acceleration amplitude
at the same elevation. [5]</li>
<li>Calculate dynamic pressure amplitude. [5]</li>
</ol>

<h3>D3. Finite-depth dispersion and phase [25 marks]</h3>

<p>A wave of period 10 s propagates
through water of depth 40 m.</p>

<ol>
<li>Write the finite-depth dispersion equation. [4]</li>
<li>Solve numerically for wavenumber. [7]</li>
<li>Calculate wavelength and classify
the water-depth regime. [5]</li>
<li>Calculate group velocity. [5]</li>
<li>Calculate the phase difference between
two columns 30 m apart along the wave direction. [4]</li>
</ol>

<h3>D4. Energy and random waves [25 marks]</h3>

<p>A regular wave of height 3 m
has group velocity 8 m/s.</p>

<ol>
<li>Calculate mean wave energy per unit area. [5]</li>
<li>Calculate wave energy flux. [5]</li>
<li>Calculate the wave height when group velocity
decreases to 5 m/s, assuming energy-flux conservation. [5]</li>
</ol>

<p>A separate random sea has spectral moments:</p>

\[
m_0=0.5625\ \mathrm{m^2}
\]

\[
m_2=0.01\ \mathrm{m^2/s^2}
\]

<ol start="4">
<li>Calculate spectral significant wave height. [5]</li>
<li>Calculate the spectral zero-crossing period estimate. [5]</li>
</ol>

<hr>

<h2>8.7 Paper E — Buoyancy-driven flows</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>E1. Reduced gravity and gravity currents [25 marks]</h3>

<p>A dense saline current of density
1040 kg/m³ propagates into freshwater
of density 1000 kg/m³.</p>

<p>Current depth is 0.15 m and the
front Froude number is 0.8.</p>

<ol>
<li>Calculate reduced gravity. [5]</li>
<li>Discuss the Boussinesq approximation. [5]</li>
<li>Calculate front velocity. [5]</li>
<li>Calculate the travel time over 2 m. [5]</li>
<li>Calculate the bulk Richardson number
based on the current depth. [5]</li>
</ol>

<h3>E2. Emptying-box flow [25 marks]</h3>

<p>A constant-area reservoir has:</p>

\[
A=2\ \mathrm{m^2}
\]

\[
A_o=0.01\ \mathrm{m^2}
\]

\[
C_d=0.6,\qquad h_0=1\ \mathrm m
\]

<p>The effective reduced gravity
is 0.2 m/s².</p>

<ol>
<li>Derive the discharge expression
for the idealised reduced-gravity model. [5]</li>
<li>Formulate the governing ODE. [5]</li>
<li>Solve for the fluid depth as a function of time. [8]</li>
<li>Calculate the total emptying time. [7]</li>
</ol>

<h3>E3. Turbulent jets and plumes [25 marks]</h3>

<p>Use an axisymmetric top-hat model
with entrainment velocity alpha times W.</p>

<ol>
<li>Define volume, momentum and buoyancy fluxes. [6]</li>
<li>Derive the integral entrainment equation. [5]</li>
<li>Derive the far-field pure-jet velocity scaling. [5]</li>
<li>Derive the pure-plume volume and
velocity similarity exponents. [9]</li>
</ol>

<h3>E4. Stratification and mixing [25 marks]</h3>

<p>A stably stratified water column has:</p>

\[
\frac{d\rho}{dz}=-0.8\ \mathrm{kg/m^4}
\]

\[
\rho_0=1000\ \mathrm{kg/m^3}
\]

\[
\frac{dU}{dz}=0.1\ \mathrm{s^{-1}}
\]

\[
\varepsilon=10^{-6}\ \mathrm{m^2/s^3}
\]

<ol>
<li>Calculate the buoyancy frequency. [5]</li>
<li>Calculate the buoyancy oscillation period. [5]</li>
<li>Calculate the gradient Richardson number
and interpret it. [5]</li>
<li>Calculate the Ozmidov length. [5]</li>
<li>Estimate turbulent diffusivity using
a flux coefficient of 0.2. [5]</li>
</ol>

<hr>

<h2>8.8 Paper F — Hydrodynamic loading</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>F1. Morison equation [25 marks]</h3>

<p>A fixed circular cylinder of diameter 2 m
experiences a spatially uniform harmonic flow.</p>

\[
U_m=1.5\ \mathrm{m/s}
\]

\[
T=8\ \mathrm s
\]

\[
C_D=1,\qquad C_M=2
\]

<p>Use seawater density and kinematic
viscosity of \(10^{-6}\ \mathrm{m^2/s}\).</p>

<ol>
<li>Calculate Reynolds and KC numbers. [5]</li>
<li>Calculate the maximum distributed drag. [5]</li>
<li>Calculate the maximum distributed inertia. [5]</li>
<li>Calculate the actual maximum combined load. [7]</li>
<li>Identify the dominant component. [3]</li>
</ol>

<h3>F2. Steady current loading on a jacket [25 marks]</h3>

<p>A jacket has four vertical circular
columns, each of diameter 4 m and
submerged length 40 m.</p>

<p>A uniform current of 1.2 m/s acts
in the positive x direction.</p>

\[
C_D=1.1
\]

<p>Neglect shielding and other members.</p>

<ol>
<li>Calculate distributed drag on one column. [5]</li>
<li>Calculate the base shear on one column. [5]</li>
<li>Derive the seabed overturning moment. [7]</li>
<li>Calculate the total four-column moment. [5]</li>
<li>Explain the limitations of this model. [3]</li>
</ol>

<h3>F3. Inclined members and wave phase [25 marks]</h3>

<p>A slender brace is inclined at 30 degrees
to a horizontal incident flow of 2 m/s.</p>

\[
D=1\ \mathrm m,\qquad C_D=1
\]

<ol>
<li>Calculate the normal flow velocity. [5]</li>
<li>Calculate the normal drag per unit length. [5]</li>
<li>Calculate the drag component along
the original flow direction. [5]</li>
</ol>

<p>Two identical vertical members experience
harmonic inertia loads of amplitude 100 kN.
Their separation along the wave direction
is 30 m and wavelength is 150 m.</p>

<ol start="4">
<li>Calculate their phase difference. [5]</li>
<li>Calculate their combined inertia amplitude. [5]</li>
</ol>

<h3>F4. Vortex shedding and structural response [25 marks]</h3>

<p>A circular cylinder has:</p>

\[
D=1\ \mathrm m,\qquad U=5\ \mathrm{m/s}
\]

\[
St=0.2,\qquad f_n=1.2\ \mathrm{Hz}
\]

\[
\zeta=0.05
\]

<ol>
<li>Calculate the vortex shedding frequency. [5]</li>
<li>Calculate reduced velocity. [5]</li>
<li>Calculate the frequency ratio. [5]</li>
<li>Calculate the dynamic amplification factor
for prescribed harmonic excitation. [5]</li>
<li>Explain why this calculation alone
cannot fully predict vortex-induced vibration. [5]</li>
</ol>

<hr>

<h2>8.9 Paper G — Sediment transport</h2>

<p><strong>Duration:</strong> 120 minutes.
<strong>Total:</strong> 100 marks.</p>

<h3>G1. Pollutant advection and diffusion [20 marks]</h3>

<p>A pollutant mass of 100 kg is
instantaneously released into an idealised
one-dimensional river of cross-sectional
area 20 m².</p>

\[
U=0.5\ \mathrm{m/s}
\]

\[
D=0.2\ \mathrm{m^2/s}
\]

<ol>
<li>Write the advection-diffusion equation. [4]</li>
<li>Determine the plume centre after 100 s. [4]</li>
<li>Determine the plume standard deviation. [4]</li>
<li>Calculate the maximum concentration. [5]</li>
<li>State three limitations of the model. [3]</li>
</ol>

<h3>G2. Particle settling [20 marks]</h3>

<p>A spherical quartz particle of
diameter 0.02 mm settles in freshwater.</p>

\[
\rho_s=2650\ \mathrm{kg/m^3}
\]

<ol>
<li>Derive the Stokes settling relationship
from the terminal force balance. [7]</li>
<li>Calculate settling velocity. [5]</li>
<li>Calculate particle Reynolds number
and assess validity. [4]</li>
<li>Calculate the time to settle through 2 m. [4]</li>
</ol>

<h3>G3. Sediment inception and bedload [20 marks]</h3>

<p>A wide river has depth 2 m,
energy slope 0.0002 and quartz
sediment diameter 1 mm.</p>

<p>Use a critical Shields parameter of 0.047.</p>

<ol>
<li>Calculate bed shear stress. [4]</li>
<li>Calculate shear velocity. [4]</li>
<li>Calculate Shields parameter. [4]</li>
<li>Assess sediment mobility. [3]</li>
<li>Calculate bedload transport using the
classical Meyer-Peter and Müller relationship. [5]</li>
</ol>

<h3>G4. Suspended sediment [20 marks]</h3>

<p>A sediment suspension has:</p>

\[
w_s=0.01\ \mathrm{m/s}
\]

\[
u_*=0.05\ \mathrm{m/s}
\]

\[
h=2\ \mathrm m,\qquad a=0.1\ \mathrm m
\]

\[
C_a=0.002
\]

<p>Assume sediment diffusivity equals
momentum eddy viscosity.</p>

<ol>
<li>Write the vertical equilibrium flux balance. [4]</li>
<li>Derive the Rouse concentration profile. [8]</li>
<li>Calculate the Rouse number. [4]</li>
<li>Calculate concentration at mid-depth. [4]</li>
</ol>

<h3>G5. Morphodynamics [20 marks]</h3>

<p>A bed control volume is 20 m long
and has porosity 0.4.</p>

\[
q_{\mathrm{in}}=0.0001\ \mathrm{m^2/s}
\]

\[
q_{\mathrm{out}}=0.00016\ \mathrm{m^2/s}
\]

<ol>
<li>Derive the one-dimensional Exner equation
from solid-volume conservation. [8]</li>
<li>Calculate the bed elevation change
after one hour. [6]</li>
<li>Identify erosion or deposition. [2]</li>
<li>Explain why sediment transport and
hydrodynamics must generally be coupled. [4]</li>
</ol>

<hr>

<h2>8.10 Examination self-assessment</h2>

<div class="worked-example">

<label>Marks obtained</label>
<input id="examMarks" type="number"
value="70" min="0">

<label>Total available marks</label>
<input id="examTotal" type="number"
value="100" min="1">

<button onclick="
const m=Number(document.getElementById('examMarks').value);
const t=Number(document.getElementById('examTotal').value);
const out=document.getElementById('examAssessment');
if(!(t&gt;0 &amp;&amp; m&gt;=0 &amp;&amp; m&lt;=t)){
out.textContent='Enter valid marks.';
return;
}
const p=100*m/t;
let feedback;
if(p&gt;=85)feedback='Strong mastery. Focus on speed and precision.';
else if(p&gt;=70)feedback='Good understanding. Review lost marks.';
else if(p&gt;=60)feedback='Developing understanding. Practise derivations.';
else if(p&gt;=50)feedback='Revisit weaker topics and repeat the paper.';
else feedback='Return to the relevant teaching chapters.';
out.textContent=p.toFixed(1)+'% — '+feedback;
">Evaluate performance</button>

<p id="examAssessment">Enter your examination marks.</p>

<p>These feedback bands are EFM Academy
study indicators, not official university
classification or progression rules.</p>

</div>

<div class="chapter-summary">
<h3>Post-examination review</h3>
<ul>
<li>Identify questions where the governing equation was incorrect.</li>
<li>Separate conceptual errors from arithmetic errors.</li>
<li>Review missing assumptions and units.</li>
<li>Repeat incorrect derivations without consulting notes.</li>
<li>Reattempt the paper after targeted revision.</li>
</ul>
</div>

`);
registerLesson(
"Examinations and Revision",
"Worked examination solutions",
String.raw`

<div class="learning-objectives">
<h3>Worked Solutions and Marking Guidance</h3>
<p>This chapter accompanies the seven
EFM Academy mock examination papers.</p>
<ul>
<li>Compare your mathematical approach with the worked solution.</li>
<li>Identify where assumptions or intermediate steps were missing.</li>
<li>Accept alternative mathematically valid approaches.</li>
<li>Repeat incorrect questions independently.</li>
</ul>
</div>

<h2>9.1 How to use the solutions</h2>

<p>Complete the examination before
opening the relevant solutions.</p>

<p>Numerical answers may differ slightly
because of rounding. Marks should
primarily reflect correct physical
reasoning, mathematical methods,
assumptions and units.</p>

<hr>

<h2>9.2 Paper A — Mathematical foundations</h2>

<details>
<summary>A1 — Trigonometry and hyperbolic functions [10 marks]</summary>

<h3>Step 1: Identify wave parameters</h3>

\[
\eta=2\sin(0.5t-0.04x)
\]

<p>Compare with:</p>

\[
\eta=a\sin(\omega t-kx)
\]

\[
a=2\ \mathrm m
\]

\[
\omega=0.5\ \mathrm{rad/s}
\]

\[
k=0.04\ \mathrm{rad/m}
\]

\[
T=\frac{2\pi}{0.5}
\]

\[
\boxed{T=12.566\ \mathrm s}
\]

\[
\lambda=\frac{2\pi}{0.04}
\]

\[
\boxed{\lambda=157.080\ \mathrm m}
\]

<h3>Step 2: Phase velocity</h3>

\[
c=\frac{\omega}{k}
=\frac{0.5}{0.04}
\]

\[
\boxed{c=12.5\ \mathrm{m/s}}
\]

<h3>Step 3: Hyperbolic identity</h3>

\[
\cosh q=\frac{e^q+e^{-q}}2
\]

\[
\sinh q=\frac{e^q-e^{-q}}2
\]

\[
\cosh^2q-\sinh^2q
=
\frac{
(e^q+e^{-q})^2-
(e^q-e^{-q})^2
}{4}
\]

<p>Expand both squares:</p>

\[
=
\frac{
e^{2q}+2+e^{-2q}
-e^{2q}+2-e^{-2q}
}{4}
\]

\[
\boxed{\cosh^2q-\sinh^2q=1}
\]

<div class="exam-tip">
<p>Do not confuse angular frequency
with frequency measured in hertz.</p>
</div>

</details>

<details>
<summary>A2 — Differentiation and integration [10 marks]</summary>

\[
u=3e^{0.05z}\sin(0.6t)
\]

<h3>Time derivative</h3>

<p>Treat z as constant and apply
the chain rule.</p>

\[
\boxed{
\frac{\partial u}{\partial t}
=1.8e^{0.05z}\cos(0.6t)
}
\]

<h3>Spatial derivative</h3>

<p>Treat time as constant.</p>

\[
\boxed{
\frac{\partial u}{\partial z}
=0.15e^{0.05z}\sin(0.6t)
}
\]

<h3>Depth integration</h3>

\[
I=\int_{-20}^{0}
3e^{0.05z}\sin(0.6t)\,dz
\]

<p>Take the time-dependent term
outside the integral.</p>

\[
I=3\sin(0.6t)
\int_{-20}^{0}e^{0.05z}\,dz
\]

\[
I=
\frac3{0.05}\sin(0.6t)
[e^{0.05z}]_{-20}^{0}
\]

\[
I=60(1-e^{-1})\sin(0.6t)
\]

\[
\boxed{
I=37.927\sin(0.6t)\ \mathrm{m^2/s}
}
\]

<p>This integral represents volume
flux per unit width if u is a
horizontal velocity.</p>

</details>

<details>
<summary>A3 — Vector calculus [10 marks]</summary>

\[
\mathbf u=(2x,-2y,0)
\]

<h3>Divergence</h3>

\[
\nabla\cdot\mathbf u
=
\frac{\partial(2x)}{\partial x}
+
\frac{\partial(-2y)}{\partial y}
\]

\[
=2-2
\]

\[
\boxed{\nabla\cdot\mathbf u=0}
\]

<h3>Curl</h3>

\[
\nabla\times\mathbf u
=
\left(
0,0,
\frac{\partial v}{\partial x}
-\frac{\partial u}{\partial y}
\right)
\]

\[
\boxed{\nabla\times\mathbf u=\mathbf0}
\]

<p>The velocity field is both
incompressible and irrotational.</p>

<h3>Velocity potential</h3>

\[
\frac{\partial\phi}{\partial x}=2x
\]

<p>Integrating:</p>

\[
\phi=x^2+f(y,z)
\]

<p>Use the second velocity component:</p>

\[
\frac{\partial\phi}{\partial y}=-2y
\]

\[
f=-y^2+g(z)
\]

<p>The vertical velocity is zero,
so g is constant.</p>

\[
\boxed{\phi=x^2-y^2+C}
\]

<h3>Verification</h3>

\[
\nabla^2\phi=2-2=0
\]

</details>

<details>
<summary>A4 — Ordinary differential equations [10 marks]</summary>

\[
\frac{dv}{dt}+2v=6
\]

<h3>Integrating factor</h3>

\[
\mu(t)=e^{\int2\,dt}=e^{2t}
\]

<p>Multiply the equation by the
integrating factor:</p>

\[
e^{2t}\frac{dv}{dt}+2e^{2t}v
=6e^{2t}
\]

\[
\frac{d}{dt}(ve^{2t})=6e^{2t}
\]

<p>Integrate:</p>

\[
ve^{2t}=3e^{2t}+C
\]

\[
v=3+Ce^{-2t}
\]

<p>Apply v(0) = 0:</p>

\[
C=-3
\]

\[
\boxed{v=3(1-e^{-2t})}
\]

<h3>Terminal velocity</h3>

\[
\boxed{v_\infty=3\ \mathrm{m/s}}
\]

<h3>Time to reach 95%</h3>

\[
0.95=1-e^{-2t}
\]

\[
e^{-2t}=0.05
\]

\[
t=-\frac{\ln(0.05)}2
\]

\[
\boxed{t=1.498\ \mathrm s}
\]

</details>

<details>
<summary>A5 — Partial differential equations [10 marks]</summary>

\[
C_t=DC_{xx}
\]

<p>Assume a separated solution:</p>

\[
C(x,t)=X(x)G(t)
\]

<p>Substitute:</p>

\[
XG'=DX''G
\]

<p>Divide by DXG:</p>

\[
\frac{G'}{DG}=\frac{X''}{X}
\]

<p>The left side depends only on
time and the right side only on space.
Both must equal a constant.</p>

\[
\frac{G'}{DG}=\frac{X''}{X}=-\lambda
\]

<h3>Spatial equation</h3>

\[
X''+\lambda X=0
\]

\[
X=A\sin(\sqrt\lambda x)
+B\cos(\sqrt\lambda x)
\]

<p>At x = 0:</p>

\[
X(0)=0\Rightarrow B=0
\]

<p>At x = L:</p>

\[
\sin(\sqrt\lambda L)=0
\]

\[
\sqrt\lambda L=n\pi
\]

\[
\boxed{
\lambda_n=\left(\frac{n\pi}{L}\right)^2
}
\]

\[
\boxed{
X_n=\sin\left(\frac{n\pi x}{L}\right)
}
\]

<h3>Temporal equation</h3>

\[
G'=-D\lambda_nG
\]

\[
\boxed{
G_n=e^{-D(n\pi/L)^2t}
}
\]

<h3>General solution</h3>

\[
\boxed{
C(x,t)=
\sum_{n=1}^{\infty}
A_n\sin\left(\frac{n\pi x}{L}\right)
e^{-D(n\pi/L)^2t}
}
\]

<p>The initial concentration determines
the Fourier coefficients.</p>

\[
A_n=\frac2L\int_0^L
C(x,0)\sin\left(\frac{n\pi x}{L}\right)dx
\]

</details>

<details>
<summary>A6 — Fourier analysis and numerical methods [10 marks]</summary>

\[
s(t)=3\sin(2\pi t)+2\cos(6\pi t)
\]

<p>The frequencies are:</p>

\[
\boxed{f_1=1\ \mathrm{Hz},\quad f_2=3\ \mathrm{Hz}}
\]

<p>The corresponding amplitudes
are 3 and 2.</p>

<h3>Sampling requirement</h3>

\[
f_s&gt;2f_{\max}
\]

\[
\boxed{f_s&gt;6\ \mathrm{Hz}}
\]

<p>In practice, sample sufficiently
above the theoretical limit and
apply appropriate anti-alias filtering.</p>

<h3>Newton-Raphson method</h3>

\[
F(x)=x^2-2
\]

\[
F'(x)=2x
\]

\[
x_{n+1}
=x_n-\frac{x_n^2-2}{2x_n}
\]

<p>Starting from x0 = 1:</p>

\[
x_1=1-\frac{1-2}{2}
\]

\[
\boxed{x_1=1.5}
\]

\[
x_2=1.5-\frac{2.25-2}{3}
\]

\[
\boxed{x_2=1.416667}
\]

<p>The exact positive root is:</p>

\[
\sqrt2=1.414214
\]

</details>

<hr>

<h2>9.3 Paper B — Fluid mechanics fundamentals</h2>

<details>
<summary>B1 — Hydrostatics [20 marks]</summary>

<p>Let y be depth measured downwards
from the free surface.</p>

<h3>Pressure distribution</h3>

\[
\frac{dp}{dy}=\rho g
\]

<p>Using zero gauge pressure at y = 0:</p>

\[
\boxed{p=\rho gy}
\]

<h3>Resultant force</h3>

<p>A horizontal strip has area:</p>

\[
dA=b\,dy
\]

\[
dF=\rho gyb\,dy
\]

\[
F=\rho gb\int_0^H y\,dy
\]

\[
F=\frac12\rho gbH^2
\]

\[
F=\frac12(1000)(9.81)(3)(4)^2
\]

\[
\boxed{F=235440\ \mathrm N}
\]

\[
\boxed{F=235.44\ \mathrm{kN}}
\]

<h3>Moment about upper edge</h3>

\[
M=\int_0^H y\,dF
\]

\[
M=\rho gb\int_0^H y^2\,dy
\]

\[
M=\frac{\rho gbH^3}{3}
\]

\[
\boxed{M=627.84\ \mathrm{kN\,m}}
\]

<h3>Centre of pressure</h3>

\[
y_{cp}=\frac MF
\]

\[
y_{cp}=\frac{2H}{3}
\]

\[
\boxed{y_{cp}=2.667\ \mathrm m}
\]

<svg viewBox="0 0 650 300" width="100%">
<path d="M100 30H500" stroke="#2563eb"
stroke-width="3"/>
<path d="M250 30V260" stroke="#64748b"
stroke-width="10"/>
<path d="M250 30L450 260H250Z"
fill="#2563eb" fill-opacity=".15"
stroke="#2563eb" stroke-width="2"/>
<g stroke="#2563eb" stroke-width="2">
<path d="M290 75H250"/>
<path d="M330 120H250"/>
<path d="M370 165H250"/>
<path d="M410 210H250"/>
<path d="M450 260H250"/>
</g>
<path d="M250 183H100L115 173M100 183L115 193"
stroke="#dc2626" stroke-width="4" fill="none"/>
<g fill="currentColor" font-size="15">
<text x="110" y="20">Free surface</text>
<text x="300" y="100">p = ρgy</text>
<text x="105" y="165">Resultant force</text>
<text x="260" y="180">Centre of pressure</text>
<text x="300" y="285">Triangular pressure distribution</text>
</g>
</svg>

</details>

<details>
<summary>B2 — Continuity and Bernoulli equation [20 marks]</summary>

<h3>Discharge</h3>

\[
A_1=\frac{\pi(0.2)^2}{4}
\]

\[
Q=A_1U_1
\]

\[
\boxed{Q=0.062832\ \mathrm{m^3/s}}
\]

<h3>Downstream velocity</h3>

\[
A_1U_1=A_2U_2
\]

\[
U_2=U_1\left(\frac{D_1}{D_2}\right)^2
\]

\[
U_2=2\left(\frac{0.2}{0.1}\right)^2
\]

\[
\boxed{U_2=8\ \mathrm{m/s}}
\]

<h3>Pressure difference</h3>

<p>For a horizontal lossless pipe:</p>

\[
p_1+\frac12\rho U_1^2
=
p_2+\frac12\rho U_2^2
\]

\[
p_1-p_2
=\frac12\rho(U_2^2-U_1^2)
\]

\[
=\frac12(1000)(64-4)
\]

\[
\boxed{p_1-p_2=30\ \mathrm{kPa}}
\]

<h3>Assumptions</h3>

<ul>
<li>Steady flow.</li>
<li>Incompressible fluid.</li>
<li>Negligible mechanical energy losses.</li>
<li>Application along an appropriate streamline,
or a justified one-dimensional approximation.</li>
<li>No intervening pump or turbine work.</li>
</ul>

</details>

<details>
<summary>B3 — Momentum conservation [20 marks]</summary>

<h3>Jet area</h3>

\[
A=\frac{\pi(0.1)^2}{4}
=0.007854\ \mathrm{m^2}
\]

<h3>Mass flow rate</h3>

\[
\dot m=\rho AU
\]

\[
\boxed{\dot m=78.540\ \mathrm{kg/s}}
\]

<h3>Horizontal momentum balance</h3>

\[
\sum F_x
=\dot m(U_{\mathrm{out},x}-U_{\mathrm{in},x})
\]

<p>The jet leaves parallel to the plate,
so its outgoing horizontal component
normal to the plate is zero.</p>

\[
F_{\mathrm{plate\ on\ fluid}}
=\dot m(0-10)
\]

\[
F_{\mathrm{plate\ on\ fluid}}
=-785.398\ \mathrm N
\]

<p>By Newton's third law:</p>

\[
\boxed{
F_{\mathrm{fluid\ on\ plate}}
=785.398\ \mathrm N
}
\]

<p>The force on the plate acts in
the incident jet direction.</p>

<p>Atmospheric gauge pressure at
the free jet boundaries is zero.</p>

</details>

<details>
<summary>B4 — Navier-Stokes equations [20 marks]</summary>

<p>Assume fully developed parallel flow:</p>

\[
\mathbf u=(u(y),0,0)
\]

<p>Steady flow eliminates the time derivative.
Fully developed flow eliminates streamwise
velocity gradients.</p>

<p>The x-momentum equation becomes:</p>

\[
0=-\frac{dp}{dx}
+\mu\frac{d^2u}{dy^2}
\]

\[
\frac{d^2u}{dy^2}
=\frac1\mu\frac{dp}{dx}
\]

<p>Integrate twice:</p>

\[
u=\frac1{2\mu}\frac{dp}{dx}y^2
+C_1y+C_2
\]

<p>At y = 0:</p>

\[
u(0)=0\Rightarrow C_2=0
\]

<p>At y = h:</p>

\[
0=\frac1{2\mu}\frac{dp}{dx}h^2+C_1h
\]

\[
C_1=-\frac h{2\mu}\frac{dp}{dx}
\]

<p>Define the positive driving gradient:</p>

\[
G=-\frac{dp}{dx}
\]

\[
\boxed{
u(y)=\frac{G}{2\mu}y(h-y)
}
\]

<h3>Maximum velocity</h3>

\[
\frac{du}{dy}=\frac G{2\mu}(h-2y)
\]

\[
y_{\max}=\frac h2
\]

\[
\boxed{u_{\max}=\frac{Gh^2}{8\mu}}
\]

<h3>Mean velocity</h3>

\[
\overline u=\frac1h\int_0^h u(y)\,dy
\]

\[
\overline u=
\frac{G}{2\mu h}
\left[\frac{hy^2}{2}-\frac{y^3}{3}\right]_0^h
\]

\[
\boxed{\overline u=\frac{Gh^2}{12\mu}}
\]

\[
\boxed{u_{\max}=\frac32\overline u}
\]

</details>

<details>
<summary>B5 — Dimensional analysis and boundary layers [20 marks]</summary>

<h3>Geometric scale</h3>

\[
\lambda_L=\frac{L_m}{L_p}=\frac1{25}
\]

<p>Froude similarity requires:</p>

\[
\frac{U_m}{\sqrt{gL_m}}
=
\frac{U_p}{\sqrt{gL_p}}
\]

\[
\frac{U_m}{U_p}
=\sqrt{\frac{L_m}{L_p}}
\]

\[
\boxed{\lambda_U=\lambda_L^{1/2}}
\]

\[
U_m=5\sqrt{\frac1{25}}
\]

\[
\boxed{U_m=1\ \mathrm{m/s}}
\]

<h3>Reynolds number ratio</h3>

\[
Re=\frac{UL}{\nu}
\]

<p>For the same fluid:</p>

\[
\frac{Re_m}{Re_p}
=
\lambda_U\lambda_L
\]

\[
=\frac15\frac1{25}
\]

\[
\boxed{\frac{Re_m}{Re_p}=\frac1{125}}
\]

<h3>Similarity conflict</h3>

<p>Froude similarity requires:</p>

\[
\lambda_U=\lambda_L^{1/2}
\]

<p>Reynolds similarity with the same
fluid requires:</p>

\[
\lambda_U=\lambda_L^{-1}
\]

<p>These conditions are incompatible
for a non-unit geometric scale.</p>

<p>Free-surface physical models often
prioritise Froude similarity while
assessing Reynolds-related scale effects.</p>

</details>

<hr>

<h2>9.4 Paper C — Computational fluid dynamics</h2>

<details>
<summary>C1 — Finite differences [20 marks]</summary>

<h3>Forward difference</h3>

<p>Taylor expansion:</p>

\[
\phi(x+h)=
\phi(x)+h\phi'(x)
+\frac{h^2}{2}\phi''(x)+O(h^3)
\]

<p>Rearranging:</p>

\[
\boxed{
\phi'(x)\approx
\frac{\phi(x+h)-\phi(x)}h
}
\]

<p>The approximation has first-order
truncation error.</p>

<h3>Central difference</h3>

\[
\phi(x-h)=
\phi(x)-h\phi'(x)
+\frac{h^2}{2}\phi''(x)
-\frac{h^3}{6}\phi'''(x)+O(h^4)
\]

<p>Subtract the backward expansion
from the forward expansion:</p>

\[
\phi(x+h)-\phi(x-h)
=2h\phi'(x)+O(h^3)
\]

\[
\boxed{
\phi'(x)\approx
\frac{\phi(x+h)-\phi(x-h)}{2h}
}
\]

<p>The approximation has second-order
truncation error.</p>

<h3>Numerical calculation</h3>

\[
\phi(x)=x^3,\qquad x=2,\qquad h=0.1
\]

<p>Exact derivative:</p>

\[
\phi'(2)=3(2)^2=12
\]

<p>Forward difference:</p>

\[
\frac{2.1^3-2^3}{0.1}
=\frac{9.261-8}{0.1}
\]

\[
\boxed{\phi'_F=12.61}
\]

<p>Central difference:</p>

\[
\frac{2.1^3-1.9^3}{0.2}
=\frac{9.261-6.859}{0.2}
\]

\[
\boxed{\phi'_C=12.01}
\]

<table>
<tr><th>Method</th><th>Derivative</th><th>Absolute error</th></tr>
<tr><td>Exact</td><td>12</td><td>0</td></tr>
<tr><td>Forward</td><td>12.61</td><td>0.61</td></tr>
<tr><td>Central</td><td>12.01</td><td>0.01</td></tr>
</table>

</details>

<details>
<summary>C2 — Finite-volume conservation [20 marks]</summary>

<p>For a conserved scalar without
internal sources:</p>

\[
\frac{d}{dt}\int_V C\,dV
+
\int_S\mathbf J\cdot\mathbf n\,dS=0
\]

<p>For the fixed control volume:</p>

\[
V\frac{dC}{dt}
=\dot m_{\mathrm{in}}-\dot m_{\mathrm{out}}
\]

<h3>Explicit update</h3>

\[
V\frac{C^{n+1}-C^n}{\Delta t}
=
\dot m_{\mathrm{in}}-\dot m_{\mathrm{out}}
\]

\[
\boxed{
C^{n+1}=C^n+
\frac{\Delta t}{V}
(\dot m_{\mathrm{in}}-\dot m_{\mathrm{out}})
}
\]

<h3>Numerical result</h3>

\[
C^{n+1}
=2+\frac{0.1}{0.01}(0.06-0.04)
\]

\[
\boxed{C^{n+1}=2.2\ \mathrm{kg/m^3}}
\]

<h3>Conservation check</h3>

<p>Initial scalar mass:</p>

\[
M^n=0.01(2)=0.02\ \mathrm{kg}
\]

<p>Net scalar mass entering:</p>

\[
\Delta M=0.1(0.02)=0.002\ \mathrm{kg}
\]

\[
M^{n+1}=0.022\ \mathrm{kg}
\]

<p>Adjacent finite volumes share
equal and opposite numerical fluxes.
Internal fluxes cancel when the
cell equations are summed.</p>

</details>

<details>
<summary>C3 — Numerical stability [20 marks]</summary>

<h3>Courant number</h3>

\[
Co=\frac{U\Delta t}{\Delta x}
\]

\[
Co=\frac{2(0.002)}{0.01}
\]

\[
\boxed{Co=0.4}
\]

<h3>Diffusion number</h3>

\[
r=\frac{D\Delta t}{\Delta x^2}
\]

\[
r=\frac{10^{-4}(0.002)}{0.01^2}
\]

\[
\boxed{r=0.002}
\]

<h3>Combined monotonicity condition</h3>

<p>For positive velocity, explicit
upwind advection and central diffusion:</p>

\[
C_i^{n+1}
=
(Co+r)C_{i-1}^n
+(1-Co-2r)C_i^n
+rC_{i+1}^n
\]

<p>Nonnegative coefficients require:</p>

\[
Co+2r\le1
\]

\[
0.4+2(0.002)=0.404
\]

\[
\boxed{0.404&lt;1}
\]

<p>The specified time step satisfies
the monotonicity condition.</p>

<h3>Maximum time step</h3>

\[
\Delta t
\left(
\frac U{\Delta x}
+\frac{2D}{\Delta x^2}
\right)\le1
\]

\[
\Delta t_{\max}
=
\frac1{
U/\Delta x+2D/\Delta x^2
}
\]

\[
=\frac1{200+2}
\]

\[
\boxed{
\Delta t_{\max}=0.0049505\ \mathrm s
}
\]

</details>

<details>
<summary>C4 — Pressure-velocity coupling [20 marks]</summary>

<h3>Physical explanation</h3>

<p>In incompressible flow, pressure
acts as a constraint that ensures
the velocity field satisfies continuity.</p>

\[
\nabla\cdot\mathbf u=0
\]

<p>Pressure is not independently
obtained from an incompressible
equation of state.</p>

<h3>Projection method</h3>

<p>First calculate a provisional
velocity field without the new
pressure correction.</p>

\[
\mathbf u^*=
\mathbf u^n+
\Delta t\mathbf R^n
\]

<p>Here R contains the selected
non-pressure momentum terms.</p>

<p>Apply the pressure correction:</p>

\[
\mathbf u^{n+1}
=
\mathbf u^*
-\frac{\Delta t}{\rho}\nabla p
\]

<p>Take the divergence:</p>

\[
\nabla\cdot\mathbf u^{n+1}
=
\nabla\cdot\mathbf u^*
-\frac{\Delta t}{\rho}\nabla^2p
\]

<p>Enforce incompressibility:</p>

\[
0=
\nabla\cdot\mathbf u^*
-\frac{\Delta t}{\rho}\nabla^2p
\]

\[
\boxed{
\nabla^2p=
\frac{\rho}{\Delta t}
\nabla\cdot\mathbf u^*
}
\]

<p>The pressure boundary conditions
and reference pressure must be
consistent with the velocity correction.</p>

<h3>SIMPLE versus PISO</h3>

<table>
<tr><th>SIMPLE</th><th>PISO</th></tr>
<tr><td>Iterative pressure correction.</td>
<td>Multiple pressure-velocity corrections.</td></tr>
<tr><td>Commonly used for steady calculations.</td>
<td>Commonly used for transient calculations.</td></tr>
<tr><td>Often requires under-relaxation.</td>
<td>Often reduces splitting error within a time step.</td></tr>
</table>

<h3>Rhie-Chow interpolation</h3>

<p>On collocated grids, naive face
velocity interpolation may allow
alternating pressure values without
an appropriate velocity response.</p>

<p>Rhie-Chow-type interpolation
couples face fluxes to pressure
differences, suppressing spurious
checkerboard pressure modes.</p>

</details>

<details>
<summary>C5 — Verification and validation [20 marks]</summary>

<p>Define fine, medium and coarse
solutions respectively:</p>

\[
\phi_1=1.13,\quad
\phi_2=1.16,\quad
\phi_3=1.28
\]

\[
r=2
\]

<h3>Observed convergence order</h3>

\[
p=
\frac{
\ln\left|
\frac{\phi_3-\phi_2}{\phi_2-\phi_1}
\right|
}{\ln r}
\]

\[
p=\frac{\ln(0.12/0.03)}{\ln2}
\]

\[
\boxed{p=2}
\]

<h3>Richardson extrapolation</h3>

\[
\phi_{\mathrm{ext}}
=
\phi_1+
\frac{\phi_1-\phi_2}{r^p-1}
\]

\[
=1.13+\frac{1.13-1.16}{4-1}
\]

\[
\boxed{\phi_{\mathrm{ext}}=1.12}
\]

<h3>Fine-grid convergence index</h3>

\[
e_a=
\left|
\frac{\phi_1-\phi_2}{\phi_1}
\right|
\]

\[
GCI_{\mathrm{fine}}
=
\frac{1.25e_a}{r^p-1}\times100\%
\]

\[
=
\frac{1.25(0.03/1.13)}3\times100\%
\]

\[
\boxed{GCI_{\mathrm{fine}}\approx1.106\%}
\]

<h3>Interpretation</h3>

<p>Verification assesses whether
the mathematical equations have
been solved correctly.</p>

<p>Validation assesses whether the
mathematical model adequately
represents physical reality.</p>

<p>Grid convergence alone does not
establish physical accuracy.</p>

</details>

<hr>

<h2>9.5 Paper D — Wave mechanics</h2>

<details>
<summary>D1 — Linear wave theory derivation [25 marks]</summary>

<h3>Step 1: Governing equation</h3>

<p>Irrotational motion permits:</p>

\[
\mathbf u=\nabla\phi
\]

<p>Incompressibility requires:</p>

\[
\nabla\cdot\mathbf u=0
\]

\[
\boxed{\phi_{xx}+\phi_{zz}=0}
\]

<h3>Step 2: Boundary conditions</h3>

<p>Impermeable horizontal seabed:</p>

\[
\phi_z=0\quad\text{at }z=-d
\]

<p>Exact kinematic condition:</p>

\[
\eta_t+\phi_x\eta_x=\phi_z
\quad\text{at }z=\eta
\]

<p>Exact dynamic condition:</p>

\[
\phi_t+\frac12
(\phi_x^2+\phi_z^2)+g\eta=0
\quad\text{at }z=\eta
\]

<h3>Step 3: Linearisation</h3>

<p>For sufficiently small amplitude,
neglect products of first-order
quantities and evaluate the conditions
at the mean free surface.</p>

\[
\boxed{\eta_t=\phi_z\quad\text{at }z=0}
\]

\[
\boxed{\phi_t+g\eta=0\quad\text{at }z=0}
\]

<h3>Step 4: Separate the velocity potential</h3>

\[
\psi=\omega t-kx
\]

\[
\phi=F(z)\cos\psi
\]

<p>Substitute into Laplace's equation:</p>

\[
F''-k^2F=0
\]

\[
F=A\cosh[k(z+d)]
+B\sinh[k(z+d)]
\]

<p>The seabed condition gives B = 0.</p>

\[
\phi=A\cosh[k(z+d)]\cos\psi
\]

<h3>Step 5: Dynamic condition</h3>

\[
\phi_t=
-A\omega\cosh[k(z+d)]\sin\psi
\]

<p>At z = 0:</p>

\[
-A\omega\cosh(kd)\sin\psi
+ga\sin\psi=0
\]

\[
A=\frac{ga}{\omega\cosh(kd)}
\]

\[
\boxed{
\phi=
\frac{ga}{\omega}
\frac{\cosh[k(z+d)]}{\cosh(kd)}
\cos\psi
}
\]

<h3>Step 6: Kinematic condition</h3>

\[
\eta_t=a\omega\cos\psi
\]

\[
\phi_z=
\frac{gak}{\omega}
\frac{\sinh[k(z+d)]}{\cosh(kd)}
\cos\psi
\]

<p>At z = 0:</p>

\[
a\omega=
\frac{gak}{\omega}\tanh(kd)
\]

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

<div class="exam-tip">
<p>Full derivation marks require the
physical boundary conditions,
not merely the final dispersion equation.</p>
</div>

</details>

<details>
<summary>D2 — Deep-water wave kinematics [25 marks]</summary>

\[
H=4\ \mathrm m,\quad a=2\ \mathrm m
\]

\[
T=10\ \mathrm s
\]

<h3>Angular frequency</h3>

\[
\omega=\frac{2\pi}{10}
\]

\[
\boxed{\omega=0.628319\ \mathrm{rad/s}}
\]

<h3>Wavenumber</h3>

\[
k=\frac{\omega^2}{g}
\]

\[
\boxed{k=0.040243\ \mathrm{m^{-1}}}
\]

<h3>Wavelength</h3>

\[
\lambda=\frac{2\pi}{k}
\]

\[
\boxed{\lambda=156.13\ \mathrm m}
\]

<h3>Phase and group velocities</h3>

\[
c=\frac{\omega}{k}
\]

\[
\boxed{c=15.613\ \mathrm{m/s}}
\]

\[
\boxed{c_g=7.807\ \mathrm{m/s}}
\]

<h3>Velocity amplitude at z = -20 m</h3>

\[
u_m=a\omega e^{kz}
\]

\[
u_m=2(0.628319)e^{-0.80486}
\]

\[
\boxed{u_m\approx0.562\ \mathrm{m/s}}
\]

<h3>Acceleration amplitude</h3>

\[
\dot u_m=\omega u_m
\]

\[
\boxed{\dot u_m\approx0.353\ \mathrm{m/s^2}}
\]

<h3>Dynamic pressure amplitude</h3>

\[
p'_m=\rho gae^{kz}
\]

\[
p'_m=1025(9.81)(2)e^{-0.80486}
\]

\[
\boxed{p'_m\approx8.99\ \mathrm{kPa}}
\]

<p>These are amplitudes, not necessarily
simultaneous instantaneous values.</p>

</details>

<details>
<summary>D3 — Finite-depth dispersion and phase [25 marks]</summary>

\[
T=10\ \mathrm s,\qquad d=40\ \mathrm m
\]

\[
\omega=0.628319\ \mathrm{rad/s}
\]

<h3>Dispersion residual</h3>

\[
F(k)=9.81k\tanh(40k)-0.394784
\]

<p>Use Newton-Raphson iteration:</p>

\[
F'(k)=
9.81[\tanh(40k)+40k\operatorname{sech}^2(40k)]
\]

\[
k_{n+1}=k_n-\frac{F(k_n)}{F'(k_n)}
\]

<p>Starting with the deep-water estimate,
the iteration converges approximately to:</p>

\[
\boxed{k\approx0.04293\ \mathrm{m^{-1}}}
\]

<h3>Wavelength</h3>

\[
\lambda=\frac{2\pi}{k}
\]

\[
\boxed{\lambda\approx146.37\ \mathrm m}
\]

<h3>Water-depth regime</h3>

\[
\frac d\lambda\approx0.273
\]

<p>The wave is in intermediate water.</p>

<h3>Group velocity</h3>

\[
c=\frac{\omega}{k}\approx14.637\ \mathrm{m/s}
\]

\[
c_g=
\frac c2
\left(1+\frac{2kd}{\sinh(2kd)}\right)
\]

\[
\boxed{c_g\approx8.942\ \mathrm{m/s}}
\]

<h3>Phase difference</h3>

\[
|\Delta\psi|=k(30)
\]

\[
|\Delta\psi|\approx1.288\ \mathrm{rad}
\]

\[
\boxed{|\Delta\psi|\approx73.8^\circ}
\]

<h3>Python verification</h3>

<pre><code class="language-python">import numpy as np
from scipy.optimize import brentq

g = 9.81
T = 10.0
d = 40.0

omega = 2*np.pi/T

def residual(k):
    return g*k*np.tanh(k*d)-omega**2

k = brentq(residual, 1e-12, 1.0)

wavelength = 2*np.pi/k
c = omega/k

cg = c/2 * (
    1 + 2*k*d/np.sinh(2*k*d)
)

phase = np.degrees(k*30)

print("k:", k)
print("Wavelength:", wavelength)
print("Group velocity:", cg)
print("Phase difference:", phase)
</code></pre>

</details>

<details>
<summary>D4 — Energy and random waves [25 marks]</summary>

<h3>Regular-wave energy</h3>

\[
E=\frac18\rho gH^2
\]

\[
E=\frac18(1025)(9.81)(3)^2
\]

\[
\boxed{E=11312.16\ \mathrm{J/m^2}}
\]

<h3>Energy flux</h3>

\[
P=Ec_g
\]

\[
P=11312.15625(8)
\]

\[
\boxed{P=90.497\ \mathrm{kW/m}}
\]

<h3>Shoaling</h3>

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

\[
H_2=3\sqrt{\frac85}
\]

\[
\boxed{H_2=3.795\ \mathrm m}
\]

<h3>Random-sea significant wave height</h3>

\[
H_{m0}=4\sqrt{m_0}
\]

\[
=4\sqrt{0.5625}
\]

\[
\boxed{H_{m0}=3\ \mathrm m}
\]

<h3>Zero-crossing period estimate</h3>

\[
T_{m02}=\sqrt{\frac{m_0}{m_2}}
\]

\[
=\sqrt{\frac{0.5625}{0.01}}
\]

\[
\boxed{T_{m02}=7.5\ \mathrm s}
\]

</details>

<hr>

<h2>9.6 Paper E — Buoyancy-driven flows</h2>

<details>
<summary>E1 — Reduced gravity and gravity currents [25 marks]</summary>

<h3>Reduced gravity</h3>

\[
g'=9.81\frac{1040-1000}{1000}
\]

\[
\boxed{g'=0.3924\ \mathrm{m/s^2}}
\]

<h3>Boussinesq approximation</h3>

\[
\frac{\Delta\rho}{\rho_0}
=\frac{40}{1000}=0.04
\]

<p>The relative density difference
is 4%. A Boussinesq approximation
may be reasonable for a preliminary
model, but its suitability depends
on the required accuracy.</p>

<h3>Front velocity</h3>

\[
U_f=Fr_f\sqrt{g'h}
\]

\[
=0.8\sqrt{0.3924(0.15)}
\]

\[
\boxed{U_f=0.1941\ \mathrm{m/s}}
\]

<h3>Travel time</h3>

\[
t=\frac2{U_f}
\]

\[
\boxed{t\approx10.30\ \mathrm s}
\]

<h3>Bulk Richardson number</h3>

\[
Ri=\frac{g'h}{U_f^2}
\]

\[
Ri=\frac1{Fr_f^2}
\]

\[
\boxed{Ri=1.5625}
\]

</details>

<details>
<summary>E2 — Emptying-box flow [25 marks]</summary>

<h3>Discharge</h3>

<p>Equate the ideal effective
buoyancy head to velocity head:</p>

\[
g'h=\frac{U^2}{2}
\]

\[
U=\sqrt{2g'h}
\]

<p>Introduce the discharge coefficient:</p>

\[
Q=C_dA_o\sqrt{2g'h}
\]

<h3>Volume conservation</h3>

\[
V=Ah
\]

\[
\frac{dV}{dt}=-Q
\]

\[
A\frac{dh}{dt}
=-C_dA_o\sqrt{2g'h}
\]

<h3>Separate and integrate</h3>

\[
h^{-1/2}dh
=
-\frac{C_dA_o\sqrt{2g'}}A\,dt
\]

\[
2\sqrt h=
-\frac{C_dA_o\sqrt{2g'}}A t
+2\sqrt{h_0}
\]

\[
\boxed{
h(t)=
\left[
\sqrt{h_0}
-\frac{C_dA_o\sqrt{2g'}}{2A}t
\right]^2
}
\]

<h3>Emptying time</h3>

<p>Set h = 0:</p>

\[
t_e=
\frac{2A\sqrt{h_0}}
{C_dA_o\sqrt{2g'}}
\]

\[
t_e=
\frac{2(2)\sqrt1}
{0.6(0.01)\sqrt{2(0.2)}}
\]

\[
\boxed{t_e\approx1054.1\ \mathrm s}
\]

\[
\boxed{t_e\approx17.57\ \mathrm{min}}
\]

<p>The solution terminates at the
emptying time. Squaring the expression
beyond that point would produce an
unphysical increase in depth.</p>

</details>

<details>
<summary>E3 — Turbulent jets and plumes [25 marks]</summary>

<h3>Integral flux definitions</h3>

\[
Q=\pi R^2W
\]

\[
M=\pi R^2W^2
\]

\[
B=\pi R^2Wb
\]

<h3>Entrainment equation</h3>

<p>The entrained volume per unit
vertical distance equals the
circumference multiplied by the
entrainment velocity.</p>

\[
\frac{dQ}{dz}=2\pi R\alpha W
\]

<p>From the momentum definition:</p>

\[
RW=\sqrt{\frac M\pi}
\]

\[
\boxed{
\frac{dQ}{dz}=2\alpha\sqrt{\pi M}
}
\]

<h3>Pure jet</h3>

<p>In a homogeneous environment,
with negligible buoyancy:</p>

\[
M=M_0
\]

\[
\frac{dQ}{dz}=\mathrm{constant}
\]

<p>Far from the source:</p>

\[
Q\propto z
\]

\[
W=\frac MQ
\]

\[
\boxed{W\propto z^{-1}}
\]

<h3>Pure plume</h3>

<p>For conserved positive buoyancy flux:</p>

\[
B=B_0
\]

\[
\frac{dQ}{dz}\propto M^{1/2}
\]

\[
\frac{dM}{dz}=\frac{B_0Q}{M}
\]

<p>Assume power-law solutions:</p>

\[
Q\propto z^q,\qquad M\propto z^m
\]

<p>From entrainment:</p>

\[
q-1=\frac m2
\]

<p>From momentum conservation:</p>

\[
m-1=q-m
\]

\[
q=2m-1
\]

<p>Substitute into the first equation:</p>

\[
2m-2=\frac m2
\]

\[
\frac32m=2
\]

\[
m=\frac43
\]

\[
q=\frac53
\]

<p>Therefore:</p>

\[
\boxed{Q\propto z^{5/3}}
\]

\[
\boxed{M\propto z^{4/3}}
\]

\[
W=\frac MQ\propto z^{4/3-5/3}
\]

\[
\boxed{W\propto z^{-1/3}}
\]

</details>

<details>
<summary>E4 — Stratification and mixing [25 marks]</summary>

<h3>Buoyancy frequency</h3>

\[
N^2=-\frac g{\rho_0}\frac{d\rho}{dz}
\]

\[
N^2=-\frac{9.81}{1000}(-0.8)
\]

\[
N^2=0.007848\ \mathrm{s^{-2}}
\]

\[
\boxed{N=0.08859\ \mathrm{s^{-1}}}
\]

<h3>Buoyancy period</h3>

\[
T_N=\frac{2\pi}{N}
\]

\[
\boxed{T_N\approx70.93\ \mathrm s}
\]

<h3>Gradient Richardson number</h3>

\[
Ri_g=\frac{N^2}{(dU/dz)^2}
\]

\[
=\frac{0.007848}{0.1^2}
\]

\[
\boxed{Ri_g=0.7848}
\]

<p>The local value exceeds one-quarter.
This indicates strong stabilising
stratification relative to the
specified shear.</p>

<p>For the ideal Miles-Howard stability
criterion, the condition must hold
throughout the relevant flow domain.</p>

<h3>Ozmidov length</h3>

\[
L_O=\sqrt{\frac{\varepsilon}{N^3}}
\]

\[
\boxed{L_O\approx0.0379\ \mathrm m}
\]

<h3>Turbulent diffusivity</h3>

\[
K_\rho=\Gamma\frac{\varepsilon}{N^2}
\]

\[
K_\rho=
\frac{0.2(10^{-6})}{0.007848}
\]

\[
\boxed{
K_\rho\approx2.548\times10^{-5}\ \mathrm{m^2/s}
}
\]

</details>

<hr>

<h2>9.7 Paper F — Hydrodynamic loading</h2>

<details>
<summary>F1 — Morison equation [25 marks]</summary>

\[
D=2\ \mathrm m,\quad U_m=1.5\ \mathrm{m/s}
\]

\[
T=8\ \mathrm s
\]

<h3>Reynolds number</h3>

\[
Re=\frac{U_mD}{\nu}
\]

\[
\boxed{Re=3\times10^6}
\]

<h3>Keulegan-Carpenter number</h3>

\[
KC=\frac{U_mT}{D}
\]

\[
\boxed{KC=6}
\]

<h3>Drag amplitude</h3>

\[
A=\frac12\rho C_DDU_m^2
\]

\[
A=\frac12(1025)(1)(2)(1.5)^2
\]

\[
\boxed{A=2306.25\ \mathrm{N/m}}
\]

<h3>Inertia amplitude</h3>

\[
\omega=\frac{2\pi}{8}
\]

\[
B=\rho C_M\frac{\pi D^2}{4}\omega U_m
\]

\[
B=1025(2)\pi
\left(\frac{2\pi}{8}\right)(1.5)
\]

\[
\boxed{B\approx7587.26\ \mathrm{N/m}}
\]

<h3>Combined maximum</h3>

\[
f=A\sin\psi|\sin\psi|+B\cos\psi
\]

<p>On the positive sine half-cycle:</p>

\[
f=A\sin^2\psi+B\cos\psi
\]

\[
\frac{df}{d\psi}
=
\sin\psi(2A\cos\psi-B)
\]

<p>An interior maximum is possible when:</p>

\[
\cos\psi=\frac{B}{2A}
\]

<p>Here:</p>

\[
B&gt;2A
\]

<p>Consequently, the maximum magnitude
occurs at the pure-inertia phase.</p>

\[
\boxed{f_{\max}\approx7.587\ \mathrm{kN/m}}
\]

<h3>Dominant component</h3>

\[
\frac AB\approx0.304
\]

<p>Inertia dominates under the
prescribed coefficients and flow.</p>

</details>

<details>
<summary>F2 — Steady current loading on a jacket [25 marks]</summary>

\[
D=4\ \mathrm m,\quad d=40\ \mathrm m
\]

\[
U=1.2\ \mathrm{m/s},\quad C_D=1.1
\]

<h3>Distributed drag</h3>

\[
f_D=\frac12\rho C_DDU^2
\]

\[
=\frac12(1025)(1.1)(4)(1.2)^2
\]

\[
\boxed{f_D=3247.2\ \mathrm{N/m}}
\]

<h3>Base shear per column</h3>

\[
F=f_Dd
\]

\[
\boxed{F=129.888\ \mathrm{kN}}
\]

<h3>Overturning moment</h3>

<p>Let y denote elevation above
the seabed.</p>

\[
M=\int_0^d yf_D\,dy
\]

\[
M=f_D\left[\frac{y^2}{2}\right]_0^d
\]

\[
M=\frac12f_Dd^2
\]

\[
M=\frac12(3247.2)(40)^2
\]

\[
\boxed{M=2.59776\ \mathrm{MN\,m}}
\]

<h3>Total four-column loading</h3>

\[
F_{\mathrm{total}}=4F
\]

\[
\boxed{F_{\mathrm{total}}=519.552\ \mathrm{kN}}
\]

\[
M_{\mathrm{total}}=4M
\]

\[
\boxed{M_{\mathrm{total}}=10.39104\ \mathrm{MN\,m}}
\]

<h3>Limitations</h3>

<ul>
<li>Uniform steady current.</li>
<li>Constant drag coefficient.</li>
<li>No wave-induced acceleration.</li>
<li>No shielding or wake interference.</li>
<li>No diagonal or horizontal brace loading.</li>
<li>Fixed structural members.</li>
</ul>

<p>The result is a four-column
estimate, not the complete jacket load.</p>

</details>

<details>
<summary>F3 — Inclined members and wave phase [25 marks]</summary>

<h3>Normal velocity</h3>

\[
U_n=U\sin\theta
\]

\[
U_n=2\sin30^\circ
\]

\[
\boxed{U_n=1\ \mathrm{m/s}}
\]

<h3>Normal drag</h3>

\[
f_n=\frac12\rho C_DDU_n^2
\]

\[
=\frac12(1025)(1)(1)(1)^2
\]

\[
\boxed{f_n=512.5\ \mathrm{N/m}}
\]

<h3>Global flow-direction component</h3>

\[
f_x=f_n\sin\theta
\]

\[
\boxed{f_x=256.25\ \mathrm{N/m}}
\]

<p>The force magnitude normal to the
member differs from the component
along the incident flow direction.</p>

<h3>Phase difference</h3>

\[
|\Delta\psi|=\frac{2\pi}{\lambda}\Delta x
\]

\[
=\frac{2\pi}{150}(30)
\]

\[
\boxed{|\Delta\psi|=72^\circ}
\]

<h3>Combined harmonic inertia</h3>

\[
F_{\mathrm{combined},m}
=
2F_0|\cos(\Delta\psi/2)|
\]

\[
=2(100)\cos36^\circ
\]

\[
\boxed{F_{\mathrm{combined},m}=161.803\ \mathrm{kN}}
\]

<p>The combined amplitude is smaller
than 200 kN because the two members
do not experience peak loading
simultaneously.</p>

</details>

<details>
<summary>F4 — Vortex shedding and structural response [25 marks]</summary>

<h3>Shedding frequency</h3>

\[
f_s=St\frac UD
\]

\[
=0.2\frac51
\]

\[
\boxed{f_s=1\ \mathrm{Hz}}
\]

<h3>Reduced velocity</h3>

\[
U_r=\frac{U}{f_nD}
\]

\[
\boxed{U_r=4.167}
\]

<h3>Frequency ratio</h3>

\[
r=\frac{f_s}{f_n}
\]

\[
\boxed{r=0.8333}
\]

<h3>Dynamic amplification</h3>

\[
DAF=
\frac1{\sqrt{(1-r^2)^2+(2\zeta r)^2}}
\]

\[
=
\frac1{\sqrt{
(1-0.8333^2)^2+
[2(0.05)(0.8333)]^2
}}
\]

\[
\boxed{DAF\approx3.16}
\]

<h3>Interpretation</h3>

<p>The prescribed excitation frequency
is approaching the structural
natural frequency, so dynamic
amplification is significant.</p>

<p>However, actual vortex-induced
vibration involves fluid-structure
interaction, changing lift forces,
possible lock-in, added mass,
hydrodynamic damping and nonlinear
structural response.</p>

<p>A fixed-frequency oscillator model
does not capture all these effects.</p>

</details>

<hr>

<h2>9.8 Paper G — Sediment transport</h2>

<details>
<summary>G1 — Pollutant advection and diffusion [20 marks]</summary>

<h3>Governing equation</h3>

\[
C_t+UC_x=DC_{xx}
\]

<p>For an instantaneous release
in an infinite uniform domain:</p>

\[
C(x,t)=
\frac{M}{A\sqrt{4\pi Dt}}
\exp\left[
-\frac{(x-Ut)^2}{4Dt}
\right]
\]

<h3>Plume centre</h3>

\[
x_c=Ut
\]

\[
\boxed{x_c=50\ \mathrm m}
\]

<h3>Standard deviation</h3>

\[
\sigma_x=\sqrt{2Dt}
\]

\[
=\sqrt{2(0.2)(100)}
\]

\[
\boxed{\sigma_x=6.325\ \mathrm m}
\]

<h3>Maximum concentration</h3>

<p>The exponential equals one
at the plume centre.</p>

\[
C_{\max}
=
\frac{100}{20\sqrt{4\pi(0.2)(100)}}
\]

\[
\boxed{C_{\max}\approx0.3154\ \mathrm{kg/m^3}}
\]

<p>Equivalently:</p>

\[
C_{\max}\approx315.4\ \mathrm{mg/L}
\]

<h3>Limitations</h3>

<ul>
<li>Constant flow velocity and diffusivity.</li>
<li>Instantaneous cross-sectionally mixed release.</li>
<li>Infinite one-dimensional domain.</li>
<li>No reactions, settling or adsorption.</li>
<li>No spatial variation in river geometry.</li>
</ul>

</details>

<details>
<summary>G2 — Particle settling [20 marks]</summary>

<h3>Terminal force balance</h3>

<p>Submerged particle weight:</p>

\[
W'=(\rho_s-\rho)g\frac{\pi d_p^3}{6}
\]

<p>Stokes drag:</p>

\[
F_D=3\pi\mu d_pw_s
\]

<p>At terminal velocity:</p>

\[
(\rho_s-\rho)g\frac{\pi d_p^3}{6}
=
3\pi\mu d_pw_s
\]

\[
\boxed{
w_s=
\frac{(\rho_s-\rho)gd_p^2}{18\mu}
}
\]

<p>Using dynamic viscosity equal to
density times kinematic viscosity:</p>

\[
\boxed{
w_s=\frac{Rgd_p^2}{18\nu}
}
\]

<h3>Diameter conversion</h3>

\[
d_p=0.02\ \mathrm{mm}
=2\times10^{-5}\ \mathrm m
\]

\[
R=\frac{2650-1000}{1000}=1.65
\]

<h3>Settling velocity</h3>

\[
w_s=
\frac{1.65(9.81)(2\times10^{-5})^2}
{18(10^{-6})}
\]

\[
\boxed{w_s=3.597\times10^{-4}\ \mathrm{m/s}}
\]

<h3>Particle Reynolds number</h3>

\[
Re_p=\frac{w_sd_p}{\nu}
\]

\[
\boxed{Re_p=0.007194}
\]

<p>The Reynolds number is much
smaller than one, supporting
the creeping-flow approximation.</p>

<h3>Settling time</h3>

\[
t_s=\frac2{w_s}
\]

\[
\boxed{t_s\approx5560\ \mathrm s}
\]

\[
\boxed{t_s\approx92.7\ \mathrm{min}}
\]

</details>

<details>
<summary>G3 — Sediment inception and bedload [20 marks]</summary>

<h3>Bed shear stress</h3>

<p>For a wide channel:</p>

\[
\tau_b=\rho ghS_f
\]

\[
=1000(9.81)(2)(0.0002)
\]

\[
\boxed{\tau_b=3.924\ \mathrm{Pa}}
\]

<h3>Shear velocity</h3>

\[
u_*=\sqrt{\frac{\tau_b}{\rho}}
\]

\[
\boxed{u_*=0.06264\ \mathrm{m/s}}
\]

<h3>Shields parameter</h3>

\[
\theta=
\frac{3.924}{(2650-1000)(9.81)(0.001)}
\]

\[
\boxed{\theta=0.24242}
\]

<h3>Mobility</h3>

\[
\theta&gt;\theta_c
\]

\[
0.24242&gt;0.047
\]

<p>The sediment is mobile under
the adopted threshold model.</p>

<h3>Bedload transport</h3>

\[
q_b=
8\sqrt{Rgd_p^3}
(\theta-\theta_c)^{3/2}
\]

\[
q_b=
8\sqrt{1.65(9.81)(0.001)^3}
(0.24242-0.047)^{3/2}
\]

\[
\boxed{
q_b\approx8.79\times10^{-5}\ \mathrm{m^2/s}
}
\]

<p>The result assumes that the
calculated boundary shear represents
the stress relevant to grain motion.</p>

</details>

<details>
<summary>G4 — Suspended sediment [20 marks]</summary>

<h3>Vertical flux equilibrium</h3>

\[
-w_sC-\varepsilon_s\frac{dC}{dz}=0
\]

\[
\varepsilon_s=
\kappa u_*z(1-z/h)
\]

<p>Therefore:</p>

\[
\frac1C\frac{dC}{dz}
=
-\frac{w_s}{\kappa u_*z(1-z/h)}
\]

<p>Define:</p>

\[
P=\frac{w_s}{\kappa u_*}
\]

\[
\frac{dC}{C}
=
-P\frac h{z(h-z)}dz
\]

<h3>Partial fraction expansion</h3>

\[
\frac h{z(h-z)}
=
\frac1z+\frac1{h-z}
\]

<p>Integrate:</p>

\[
\ln C=-P[\ln z-\ln(h-z)]+K
\]

<p>Apply the reference condition
C(a) = Ca:</p>

\[
\ln\left(\frac C{C_a}\right)
=
P\ln\left[
\frac{h-z}{z}\frac a{h-a}
\right]
\]

\[
\boxed{
\frac C{C_a}
=
\left[
\frac{h-z}{z}
\frac a{h-a}
\right]^P
}
\]

<h3>Rouse number</h3>

\[
P=\frac{0.01}{0.41(0.05)}
\]

\[
\boxed{P=0.487805}
\]

<h3>Mid-depth concentration</h3>

<p>At z = 1 m:</p>

\[
C=
0.002
\left[
\frac{2-1}{1}
\frac{0.1}{2-0.1}
\right]^{0.487805}
\]

\[
C=0.002(1/19)^{0.487805}
\]

\[
\boxed{C\approx4.76\times10^{-4}}
\]

<p>The concentration is a
dimensionless solid-volume fraction.</p>

</details>

<details>
<summary>G5 — Morphodynamics [20 marks]</summary>

<h3>Solid-volume conservation</h3>

<p>Consider a bed control volume
of length dx and unit width.</p>

<p>The change in solid sediment
volume is:</p>

\[
(1-p)\Delta x\frac{\partial z_b}{\partial t}
\]

<p>The net sediment transport
entering the control volume is:</p>

\[
q_{\mathrm{in}}-q_{\mathrm{out}}
\]

<p>Equating these quantities:</p>

\[
(1-p)\Delta x
\frac{\partial z_b}{\partial t}
=
q_{\mathrm{in}}-q_{\mathrm{out}}
\]

<p>Divide by control-volume length
and take the differential limit:</p>

\[
\boxed{
(1-p)\frac{\partial z_b}{\partial t}
+
\frac{\partial q_b}{\partial x}=0
}
\]

<h3>Numerical calculation</h3>

\[
\frac{dz_b}{dt}
=
-\frac{q_{\mathrm{out}}-q_{\mathrm{in}}}
{(1-p)L}
\]

\[
=
-\frac{0.00016-0.0001}{0.6(20)}
\]

\[
\boxed{
\frac{dz_b}{dt}=-5\times10^{-6}\ \mathrm{m/s}
}
\]

<p>After one hour:</p>

\[
\Delta z_b=-5\times10^{-6}(3600)
\]

\[
\boxed{\Delta z_b=-0.018\ \mathrm m}
\]

<p>The bed erodes by 18 mm.</p>

<h3>Hydrodynamic coupling</h3>

<p>Changes in bed elevation alter
water depth, velocity, hydraulic
resistance and bed shear stress.</p>

<p>These changes affect subsequent
sediment transport. Consequently,
the flow and bed evolution are
generally coupled processes.</p>

</details>

<hr>

<h2>9.9 Examination answer summary</h2>

<table>
<tr><th>Question</th><th>Key numerical results</th></tr>
<tr><td>A1</td><td>T = 12.566 s; wavelength = 157.08 m; c = 12.5 m/s.</td></tr>
<tr><td>A2</td><td>Depth integral = 37.927 sin(0.6t) m²/s.</td></tr>
<tr><td>A3</td><td>Divergence and curl both zero.</td></tr>
<tr><td>A4</td><td>Terminal velocity = 3 m/s; t95 = 1.498 s.</td></tr>
<tr><td>A6</td><td>Frequencies 1 and 3 Hz; Newton result 1.416667.</td></tr>
<tr><td>B1</td><td>235.44 kN; centre of pressure 2.667 m.</td></tr>
<tr><td>B2</td><td>Q = 0.062832 m³/s; U2 = 8 m/s; pressure difference 30 kPa.</td></tr>
<tr><td>B3</td><td>Plate force = 785.398 N.</td></tr>
<tr><td>B5</td><td>Model speed = 1 m/s; Reynolds ratio = 1/125.</td></tr>
<tr><td>C1</td><td>Forward = 12.61; central = 12.01.</td></tr>
<tr><td>C2</td><td>Updated concentration = 2.2 kg/m³.</td></tr>
<tr><td>C3</td><td>Co = 0.4; r = 0.002; maximum dt = 0.0049505 s.</td></tr>
<tr><td>C5</td><td>Order = 2; extrapolated Cd = 1.12; GCI = 1.106%.</td></tr>
<tr><td>D2</td><td>Wavelength = 156.13 m; velocity amplitude = 0.562 m/s.</td></tr>
<tr><td>D3</td><td>Wavenumber approximately 0.04293; phase difference approximately 73.8 degrees.</td></tr>
<tr><td>D4</td><td>Power = 90.497 kW/m; Hm0 = 3 m; Tm02 = 7.5 s.</td></tr>
<tr><td>E1</td><td>Reduced gravity = 0.3924 m/s²; speed = 0.1941 m/s.</td></tr>
<tr><td>E2</td><td>Emptying time = 1054.1 s.</td></tr>
<tr><td>E4</td><td>N = 0.08859 per second; Ri = 0.7848.</td></tr>
<tr><td>F1</td><td>KC = 6; maximum combined load approximately 7.587 kN/m.</td></tr>
<tr><td>F2</td><td>Total base shear = 519.552 kN; moment = 10.39104 MN m.</td></tr>
<tr><td>F3</td><td>Normal drag = 512.5 N/m; combined inertia = 161.803 kN.</td></tr>
<tr><td>F4</td><td>Shedding frequency = 1 Hz; DAF = 3.16.</td></tr>
<tr><td>G1</td><td>Centre = 50 m; spread = 6.325 m; peak concentration = 0.3154 kg/m³.</td></tr>
<tr><td>G2</td><td>Settling velocity = 0.0003597 m/s; Re = 0.007194.</td></tr>
<tr><td>G3</td><td>Shields parameter = 0.24242; bedload approximately 0.0000879 m²/s.</td></tr>
<tr><td>G4</td><td>Rouse number = 0.487805; mid-depth concentration approximately 0.000475.</td></tr>
<tr><td>G5</td><td>Bed erosion = 18 mm.</td></tr>
</table>

<h2>9.10 Interactive revision progress tracker</h2>

<p>Enter your marks from each completed
mock examination.</p>

<div class="worked-example">

<table>
<tr><th>Subject</th><th>Marks obtained</th><th>Total</th></tr>
<tr><td>Mathematics</td><td><input id="scoreA" type="number" min="0" max="60" placeholder="Marks"></td><td>60</td></tr>
<tr><td>Fluid fundamentals</td><td><input id="scoreB" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
<tr><td>CFD</td><td><input id="scoreC" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
<tr><td>Wave mechanics</td><td><input id="scoreD" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
<tr><td>Buoyancy flows</td><td><input id="scoreE" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
<tr><td>Hydrodynamic loading</td><td><input id="scoreF" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
<tr><td>Sediment transport</td><td><input id="scoreG" type="number" min="0" max="100" placeholder="Marks"></td><td>100</td></tr>
</table>

<button onclick="
const names=[
'Mathematics',
'Fluid fundamentals',
'CFD',
'Wave mechanics',
'Buoyancy flows',
'Hydrodynamic loading',
'Sediment transport'
];
const ids=['A','B','C','D','E','F','G'];
const totals=[60,100,100,100,100,100,100];
const results=[];
const out=document.getElementById('examProgressResult');

for(let i=0;i&lt;ids.length;i++){
const raw=document.getElementById('score'+ids[i]).value;
if(raw.trim()==='')continue;
const value=Number(raw);
if(!Number.isFinite(value)||value&lt;0||value&gt;totals[i]){
out.textContent='Invalid marks for '+names[i];
return;
}
results.push({
name:names[i],
score:value,
total:totals[i],
percent:100*value/totals[i]
});
}

if(results.length===0){
out.textContent='Enter at least one examination result.';
return;
}

const average=results.reduce((s,r)=>s+r.percent,0)/results.length;
const ranked=[...results].sort((a,b)=>a.percent-b.percent);
const sum=results.reduce((s,r)=>s+r.score,0);
const total=results.reduce((s,r)=>s+r.total,0);

out.textContent=[
'Completed papers: '+results.length+'/7',
'Total marks: '+sum+'/'+total,
'Equal-subject average: '+average.toFixed(2)+'%',
'Marks-weighted average: '+(100*sum/total).toFixed(2)+'%',
'',
'Revision priorities:',
...ranked.map((r,i)=>
(i+1)+'. '+r.name+': '+r.percent.toFixed(1)+'%'
)
].join('\n');

const chart=document.getElementById('examProgressChart');
chart.replaceChildren();

const ns='http://www.w3.org/2000/svg';

results.forEach((r,i)=>{
const y=20+i*48;
const label=document.createElementNS(ns,'text');
label.setAttribute('x','10');
label.setAttribute('y',y+15);
label.setAttribute('fill','currentColor');
label.setAttribute('font-size','12');
label.textContent=r.name;
chart.appendChild(label);

const bg=document.createElementNS(ns,'rect');
bg.setAttribute('x','180');
bg.setAttribute('y',y);
bg.setAttribute('width','350');
bg.setAttribute('height','22');
bg.setAttribute('rx','4');
bg.setAttribute('fill','#94a3b8');
bg.setAttribute('opacity','.2');
chart.appendChild(bg);

const bar=document.createElementNS(ns,'rect');
bar.setAttribute('x','180');
bar.setAttribute('y',y);
bar.setAttribute('width',350*r.percent/100);
bar.setAttribute('height','22');
bar.setAttribute('rx','4');
bar.setAttribute('fill',
r.percent&gt;=70?'#16a34a':
r.percent&gt;=50?'#d97706':'#dc2626'
);
chart.appendChild(bar);

const score=document.createElementNS(ns,'text');
score.setAttribute('x','545');
score.setAttribute('y',y+15);
score.setAttribute('fill','currentColor');
score.setAttribute('font-size','13');
score.textContent=r.percent.toFixed(1)+'%';
chart.appendChild(score);
});
">Analyse revision performance</button>

<pre id="examProgressResult">
Enter your completed examination marks.
</pre>

<svg id="examProgressChart"
viewBox="0 0 620 360" width="100%">
</svg>

<p>These marks are for personal revision
only. They are not an official MSc
classification or academic prediction.</p>

</div>

<h2>9.11 Final examination preparation strategy</h2>

<table>
<tr><th>Stage</th><th>Study activity</th></tr>
<tr><td>Foundation</td><td>Review governing equations, units and mathematical prerequisites.</td></tr>
<tr><td>Derivation</td><td>Reproduce important derivations without notes.</td></tr>
<tr><td>Application</td><td>Complete numerical problems and engineering examples.</td></tr>
<tr><td>Timed assessment</td><td>Complete the mock examination independently.</td></tr>
<tr><td>Error analysis</td><td>Identify mathematical and conceptual mistakes.</td></tr>
<tr><td>Targeted revision</td><td>Return to the weakest chapters.</td></tr>
<tr><td>Reassessment</td><td>Repeat the paper under timed conditions.</td></tr>
</table>

<h2>9.12 Examination readiness checklist</h2>

<div class="worked-example">

<p><label><input type="checkbox">
I can identify the governing equations
for each engineering problem.</label></p>

<p><label><input type="checkbox">
I can explain the assumptions behind
each important equation.</label></p>

<p><label><input type="checkbox">
I can perform differentiation and
integration without relying entirely
on memorised results.</label></p>

<p><label><input type="checkbox">
I can derive the linear wave
dispersion relationship.</label></p>

<p><label><input type="checkbox">
I can calculate drag, inertia,
base shear and overturning moment.</label></p>

<p><label><input type="checkbox">
I can derive the principal jet
and plume similarity scalings.</label></p>

<p><label><input type="checkbox">
I can calculate reduced gravity
and gravity-current velocity.</label></p>

<p><label><input type="checkbox">
I can assess settling regimes
and sediment mobility.</label></p>

<p><label><input type="checkbox">
I can derive the Rouse profile
and Exner equation.</label></p>

<p><label><input type="checkbox">
I understand numerical stability,
conservation and pressure coupling.</label></p>

<p><label><input type="checkbox">
I can distinguish CFD verification
from physical validation.</label></p>

<p><label><input type="checkbox">
I have completed timed practice
and reviewed my mistakes.</label></p>

<p>Checklist selections are temporary
and reset when the chapter is reloaded.</p>

</div>

<div class="chapter-summary">

<h3>EFM Academy — Curriculum completion</h3>

<p>The planned curriculum connects
mathematical foundations, fundamental
fluid mechanics, numerical modelling,
wave mechanics, buoyancy-driven flows,
hydrodynamic loading and sediment transport.</p>

<p>The objective is not simply to
memorise equations, but to understand
their physical origins, mathematical
derivations, assumptions and limitations.</p>

<p>Use the teaching chapters,
interactive calculators, worked examples
and examination resources together.</p>

</div>

`);
registerLesson(
"Examinations and Revision",
"Wave mechanics formula sheet",
String.raw`

<div class="learning-objectives">
<h3>CIVE70076 — Wave Mechanics Revision Handbook</h3>
<p>A consolidated reference for wave mechanics
equations, mathematical relationships, assumptions,
engineering applications and examination preparation.</p>

<ul>
<li>Wave parameters and water-depth regimes.</li>
<li>Small-amplitude wave theory (SAWT).</li>
<li>Velocity potential and boundary conditions.</li>
<li>Dispersion, particle kinematics and pressure.</li>
<li>Wave energy, group velocity and shoaling.</li>
<li>Nonlinear waves and random sea states.</li>
<li>Wave spectra and statistical analysis.</li>
</ul>
</div>

<h2>4.1 Notation and coordinate system</h2>

<p>The horizontal coordinate x increases in the
direction of wave propagation. The vertical
coordinate z increases upwards.</p>

\[
z=0:\quad \text{Still water level}
\]

\[
z=-d:\quad \text{Seabed}
\]

\[
\psi=\omega t-kx
\]

<table>
<tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>\(H\)</td><td>Wave height</td><td>m</td></tr>
<tr><td>\(a\)</td><td>Wave amplitude</td><td>m</td></tr>
<tr><td>\(T\)</td><td>Wave period</td><td>s</td></tr>
<tr><td>\(f\)</td><td>Wave frequency</td><td>Hz</td></tr>
<tr><td>\(\omega\)</td><td>Angular frequency</td><td>rad/s</td></tr>
<tr><td>\(\lambda\)</td><td>Wavelength</td><td>m</td></tr>
<tr><td>\(k\)</td><td>Wavenumber</td><td>rad/m</td></tr>
<tr><td>\(d\)</td><td>Still water depth</td><td>m</td></tr>
<tr><td>\(\eta\)</td><td>Surface elevation</td><td>m</td></tr>
<tr><td>\(\phi\)</td><td>Velocity potential</td><td>m²/s</td></tr>
<tr><td>\(u,w\)</td><td>Horizontal and vertical velocities</td><td>m/s</td></tr>
<tr><td>\(c\)</td><td>Phase velocity</td><td>m/s</td></tr>
<tr><td>\(c_g\)</td><td>Group velocity</td><td>m/s</td></tr>
<tr><td>\(\rho\)</td><td>Fluid density</td><td>kg/m³</td></tr>
<tr><td>\(g\)</td><td>Gravitational acceleration</td><td>m/s²</td></tr>
</table>

<h2>4.2 Fundamental wave relationships</h2>

\[
\boxed{H=2a}
\]

\[
\boxed{f=\frac1T}
\]

\[
\boxed{\omega=2\pi f=\frac{2\pi}{T}}
\]

\[
\boxed{k=\frac{2\pi}{\lambda}}
\]

\[
\boxed{c=\frac{\omega}{k}=\frac{\lambda}{T}}
\]

\[
\boxed{\eta=a\sin(\omega t-kx)}
\]

<h3>Wave steepness</h3>

\[
\epsilon=ka=\frac{\pi H}{\lambda}
\]

<p>Linear wave theory requires sufficiently
small wave steepness and small relative
amplitude.</p>

\[
ka\ll1,\qquad \frac ad\ll1
\]

<h3>Phase difference</h3>

\[
\Delta\psi=\omega\Delta t-k\Delta x
\]

<p>At the same instant:</p>

\[
\boxed{|\Delta\psi|=k|\Delta x|}
\]

<p>For two structural members separated
along the wave propagation direction,
this phase difference determines whether
their hydrodynamic loads reinforce or
partially cancel each other.</p>

<h2>4.3 Mathematical identities</h2>

<table>
<tr><th>Function</th><th>Definition</th></tr>
<tr><td>\(\sinh x\)</td><td>\(\frac{e^x-e^{-x}}2\)</td></tr>
<tr><td>\(\cosh x\)</td><td>\(\frac{e^x+e^{-x}}2\)</td></tr>
<tr><td>\(\tanh x\)</td><td>\(\frac{\sinh x}{\cosh x}\)</td></tr>
<tr><td>\(\operatorname{sech}x\)</td><td>\(\frac1{\cosh x}\)</td></tr>
</table>

\[
\cosh^2x-\sinh^2x=1
\]

\[
\sinh(2x)=2\sinh x\cosh x
\]

\[
\frac{d}{dx}\sinh x=\cosh x
\]

\[
\frac{d}{dx}\cosh x=\sinh x
\]

\[
\frac{d}{dx}\tanh x=\operatorname{sech}^2x
\]

<h3>Shallow-water approximations</h3>

\[
\sinh x\approx x
\]

\[
\cosh x\approx1
\]

\[
\tanh x\approx x
\]

<h3>Deep-water approximations</h3>

<p>For large positive x:</p>

\[
\sinh x\approx\frac{e^x}{2}
\]

\[
\cosh x\approx\frac{e^x}{2}
\]

\[
\tanh x\approx1
\]

<h2>4.4 Small-amplitude wave theory assumptions</h2>

<div class="definition">

<ul>
<li>Fluid is incompressible.</li>
<li>Fluid is inviscid.</li>
<li>Flow is irrotational.</li>
<li>Wave amplitude and steepness are sufficiently small.</li>
<li>The seabed is horizontal and impermeable.</li>
<li>Atmospheric pressure is constant at the free surface.</li>
<li>Surface tension is neglected for gravity waves.</li>
<li>No background current is included in the basic model.</li>
</ul>

</div>

<h2>4.5 Governing equations</h2>

<h3>Continuity</h3>

\[
\nabla\cdot\mathbf u=0
\]

<h3>Irrotationality</h3>

\[
\nabla\times\mathbf u=\mathbf0
\]

<h3>Velocity potential</h3>

\[
\boxed{\mathbf u=\nabla\phi}
\]

\[
u=\frac{\partial\phi}{\partial x}
\]

\[
w=\frac{\partial\phi}{\partial z}
\]

<h3>Laplace equation</h3>

\[
\boxed{\nabla^2\phi=0}
\]

<p>For two-dimensional wave motion:</p>

\[
\boxed{
\frac{\partial^2\phi}{\partial x^2}
+
\frac{\partial^2\phi}{\partial z^2}=0
}
\]

<h3>Unsteady Bernoulli equation</h3>

\[
\frac{\partial\phi}{\partial t}
+\frac12|\nabla\phi|^2
+\frac p\rho+gz=F(t)
\]

<p>The arbitrary time-dependent function
can be absorbed into the potential gauge.</p>

<h2>4.6 Boundary conditions</h2>

<h3>Seabed boundary condition</h3>

\[
\boxed{
\phi_z=0\quad\text{at }z=-d
}
\]

<h3>Exact kinematic free-surface condition</h3>

\[
\boxed{
\eta_t+\phi_x\eta_x=\phi_z
\quad\text{at }z=\eta
}
\]

<h3>Exact dynamic free-surface condition</h3>

<p>Using atmospheric gauge pressure
and a suitable potential gauge:</p>

\[
\boxed{
\phi_t+\frac12(\phi_x^2+\phi_z^2)
+g\eta=0
\quad\text{at }z=\eta
}
\]

<h3>Linearised kinematic condition</h3>

\[
\boxed{\eta_t=\phi_z\quad\text{at }z=0}
\]

<h3>Linearised dynamic condition</h3>

\[
\boxed{\phi_t+g\eta=0\quad\text{at }z=0}
\]

<h3>Combined free-surface condition</h3>

<p>Differentiate the linear dynamic
condition with respect to time:</p>

\[
\phi_{tt}+g\eta_t=0
\]

<p>Substitute the kinematic condition:</p>

\[
\boxed{
\phi_{tt}+g\phi_z=0
\quad\text{at }z=0
}
\]

<div class="exam-tip">
<h3>Important examination distinction</h3>

<p>The exact boundary conditions apply
at the moving free surface z = eta.
The linearised conditions apply at
the mean free surface z = 0.</p>

</div>

<h2>4.7 Linear wave velocity potential</h2>

<p>Using the phase convention:</p>

\[
\eta=a\sin\psi
\]

\[
\psi=\omega t-kx
\]

<p>The finite-depth velocity potential is:</p>

\[
\boxed{
\phi=
\frac{ag}{\omega}
\frac{\cosh[k(z+d)]}{\cosh(kd)}
\cos\psi
}
\]

<p>Using the dispersion relationship,
an equivalent expression is:</p>

\[
\boxed{
\phi=
\frac{a\omega}{k}
\frac{\cosh[k(z+d)]}{\sinh(kd)}
\cos\psi
}
\]

<h3>Derivation sequence</h3>

<div class="derivation">

<ol>
<li>Apply continuity and irrotationality.</li>
<li>Obtain Laplace's equation.</li>
<li>Assume a separated harmonic solution.</li>
<li>Apply the impermeable seabed condition.</li>
<li>Apply the linear dynamic condition.</li>
<li>Apply the linear kinematic condition.</li>
<li>Obtain the dispersion relationship.</li>
</ol>

\[
\phi=F(z)\cos\psi
\]

\[
F''-k^2F=0
\]

\[
F=A\cosh[k(z+d)]+B\sinh[k(z+d)]
\]

<p>The seabed condition gives B = 0.</p>

\[
A=\frac{ag}{\omega\cosh(kd)}
\]

</div>

<h2>4.8 Dispersion relationship</h2>

\[
\boxed{\omega^2=gk\tanh(kd)}
\]

<p>For prescribed wave period and depth,
solve this nonlinear equation for k.</p>

<h3>Water-depth classification</h3>

<table>
<tr>
<th>Regime</th>
<th>Relative depth</th>
<th>Dimensionless depth</th>
</tr>
<tr>
<td>Shallow water</td>
<td>\(d/\lambda\le1/20\)</td>
<td>\(kd\le\pi/10\)</td>
</tr>
<tr>
<td>Intermediate water</td>
<td>\(1/20&lt;d/\lambda&lt;1/2\)</td>
<td>\(\pi/10&lt;kd&lt;\pi\)</td>
</tr>
<tr>
<td>Deep water</td>
<td>\(d/\lambda\ge1/2\)</td>
<td>\(kd\ge\pi\)</td>
</tr>
</table>

<p>These boundaries are conventional
engineering approximation criteria.</p>

<h3>Deep water</h3>

\[
\omega^2\approx gk
\]

\[
\boxed{k=\frac{\omega^2}{g}}
\]

\[
\boxed{\lambda=\frac{gT^2}{2\pi}}
\]

\[
\boxed{c=\frac{gT}{2\pi}}
\]

<h3>Shallow water</h3>

\[
\tanh(kd)\approx kd
\]

\[
\omega^2\approx gdk^2
\]

\[
\boxed{c=\sqrt{gd}}
\]

\[
\boxed{\lambda=T\sqrt{gd}}
\]

<h3>Newton-Raphson solution</h3>

\[
F(k)=gk\tanh(kd)-\omega^2
\]

\[
F'(k)=g\left[
\tanh(kd)+kd\operatorname{sech}^2(kd)
\right]
\]

\[
\boxed{
k_{n+1}=k_n-\frac{F(k_n)}{F'(k_n)}
}
\]

<h2>4.9 Water particle velocities</h2>

<p>Define the vertical transfer functions:</p>

\[
C(z)=\frac{\cosh[k(z+d)]}{\sinh(kd)}
\]

\[
S(z)=\frac{\sinh[k(z+d)]}{\sinh(kd)}
\]

<h3>Horizontal velocity</h3>

\[
\boxed{
u=a\omega C(z)\sin\psi
}
\]

<h3>Vertical velocity</h3>

\[
\boxed{
w=a\omega S(z)\cos\psi
}
\]

<h3>Horizontal acceleration</h3>

\[
\boxed{
\frac{\partial u}{\partial t}
=a\omega^2C(z)\cos\psi
}
\]

<h3>Vertical acceleration</h3>

\[
\boxed{
\frac{\partial w}{\partial t}
=-a\omega^2S(z)\sin\psi
}
\]

<p>These are first-order local accelerations.
The nonlinear convective acceleration
terms are neglected in SAWT.</p>

<h3>Velocity and acceleration amplitudes</h3>

<table>
<tr><th>Quantity</th><th>Amplitude</th></tr>
<tr><td>Horizontal velocity</td><td>\(a\omega C(z)\)</td></tr>
<tr><td>Vertical velocity</td><td>\(a\omega S(z)\)</td></tr>
<tr><td>Horizontal acceleration</td><td>\(a\omega^2C(z)\)</td></tr>
<tr><td>Vertical acceleration</td><td>\(a\omega^2S(z)\)</td></tr>
</table>

<h3>Deep-water kinematics</h3>

\[
\boxed{u=a\omega e^{kz}\sin\psi}
\]

\[
\boxed{w=a\omega e^{kz}\cos\psi}
\]

\[
\boxed{u_t=a\omega^2e^{kz}\cos\psi}
\]

\[
\boxed{w_t=-a\omega^2e^{kz}\sin\psi}
\]

<h3>Shallow-water kinematics</h3>

\[
u\approx\frac{a\omega}{kd}\sin\psi
\]

\[
w\approx a\omega\frac{z+d}{d}\cos\psi
\]

<p>Horizontal velocity is approximately
uniform through the water depth.</p>

<h2>4.10 Water particle trajectories</h2>

<p>Integrating first-order velocities
at a fixed mean particle position gives
the first-order particle displacements:</p>

\[
\xi=-aC(z)\cos\psi
\]

\[
\zeta=aS(z)\sin\psi
\]

<p>The trajectory satisfies:</p>

\[
\boxed{
\frac{\xi^2}{a^2C^2}
+
\frac{\zeta^2}{a^2S^2}=1
}
\]

<p>This describes an ellipse when both
semi-axes are nonzero.</p>

<svg viewBox="0 0 720 350" width="100%"
role="img" aria-label="Schematic wave particle trajectories">

<rect x="20" y="55" width="680" height="260"
fill="#2563eb" opacity=".07"/>

<path d="M20 55 Q62.5 5 105 55
T190 55 T275 55 T360 55 T445 55
T530 55 T615 55 T700 55"
stroke="#2563eb" stroke-width="3" fill="none"/>

<path d="M20 55H700"
stroke="#94a3b8" stroke-dasharray="6 5"/>

<path d="M20 315H700"
stroke="#64748b" stroke-width="5"/>

<g fill="none" stroke="#2563eb" stroke-width="2">
<circle cx="125" cy="115" r="35"/>
<circle cx="125" cy="200" r="19"/>
<circle cx="125" cy="270" r="8"/>

<ellipse cx="360" cy="115" rx="42" ry="30"/>
<ellipse cx="360" cy="200" rx="34" ry="16"/>
<ellipse cx="360" cy="270" rx="29" ry="6"/>

<ellipse cx="595" cy="115" rx="53" ry="14"/>
<ellipse cx="595" cy="200" rx="52" ry="8"/>
<ellipse cx="595" cy="270" rx="51" ry="3"/>
</g>

<g fill="currentColor" font-size="14" text-anchor="middle">
<text x="125" y="340">Deep water</text>
<text x="360" y="340">Intermediate water</text>
<text x="595" y="340">Shallow water</text>
</g>

<g fill="#dc2626">
<circle cx="160" cy="115" r="4"/>
<circle cx="402" cy="115" r="4"/>
<circle cx="648" cy="115" r="4"/>
</g>

</svg>

<p><em>Schematic comparison, not to scale.
Each column represents a different
relative water depth.</em></p>

<table>
<tr><th>Regime</th><th>Particle motion</th></tr>
<tr><td>Deep water</td><td>Approximately circular, decreasing exponentially with depth.</td></tr>
<tr><td>Intermediate water</td><td>Elliptical trajectories.</td></tr>
<tr><td>Shallow water</td><td>Predominantly horizontal motion.</td></tr>
<tr><td>At the seabed</td><td>Zero vertical velocity and horizontal oscillation in inviscid theory.</td></tr>
</table>

<h2>4.11 Wave pressure</h2>

<p>Linearised unsteady Bernoulli equation:</p>

\[
p-p_{\mathrm{atm}}
=-\rho gz-\rho\phi_t
\]

<p>Substitute the velocity potential:</p>

\[
\boxed{
p-p_{\mathrm{atm}}
=
-\rho gz+
\rho ga
\frac{\cosh[k(z+d)]}{\cosh(kd)}
\sin\psi
}
\]

<h3>Hydrostatic pressure</h3>

\[
p_h=-\rho gz
\]

<h3>Dynamic wave pressure</h3>

\[
\boxed{
p'=\rho gaK_p(z)\sin\psi
}
\]

\[
\boxed{
K_p(z)=
\frac{\cosh[k(z+d)]}{\cosh(kd)}
}
\]

<h3>Dynamic pressure amplitude</h3>

\[
p'_m=\rho gaK_p(z)
\]

<h3>Deep-water pressure</h3>

\[
\boxed{p'_m=\rho gae^{kz}}
\]

<h3>Seabed pressure amplitude</h3>

\[
\boxed{
p'_m(-d)=\frac{\rho ga}{\cosh(kd)}
}
\]

<div class="exam-tip">
<p>Always distinguish absolute pressure,
gauge pressure, hydrostatic pressure
and dynamic wave pressure.</p>
</div>

<h2>4.12 Phase and group velocity</h2>

<h3>Phase velocity</h3>

\[
\boxed{c=\frac{\omega}{k}}
\]

<h3>Group velocity</h3>

\[
\boxed{c_g=\frac{d\omega}{dk}}
\]

<p>Differentiate the dispersion relationship
with respect to k at constant depth:</p>

\[
2\omega\frac{d\omega}{dk}
=
g[\tanh(kd)+kd\operatorname{sech}^2(kd)]
\]

<p>After simplification:</p>

\[
\boxed{
c_g=
\frac c2
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

<p>Define the group velocity factor:</p>

\[
n=\frac{c_g}{c}
\]

\[
\boxed{
n=\frac12
\left[
1+\frac{2kd}{\sinh(2kd)}
\right]
}
\]

<table>
<tr><th>Regime</th><th>Phase velocity</th><th>Group velocity</th></tr>
<tr><td>Deep water</td><td>\(gT/(2\pi)\)</td><td>\(c/2\)</td></tr>
<tr><td>Intermediate</td><td>\(\omega/k\)</td><td>\(nc\)</td></tr>
<tr><td>Shallow water</td><td>\(\sqrt{gd}\)</td><td>\(c\)</td></tr>
</table>

<p>Phase velocity describes the motion
of individual wave crests. Group velocity
describes the propagation of a narrow-band
wave envelope and, in linear conservative
wave theory, its energy.</p>

<h2>4.13 Wave energy and power</h2>

<h3>Mean potential energy per unit area</h3>

\[
E_P=\frac14\rho ga^2
\]

<h3>Mean kinetic energy per unit area</h3>

\[
E_K=\frac14\rho ga^2
\]

<h3>Total regular-wave energy</h3>

\[
\boxed{
E=\frac12\rho ga^2
=\frac18\rho gH^2
}
\]

<p>Units: J/m².</p>

<h3>Wave energy flux per unit crest width</h3>

\[
\boxed{P=Ec_g}
\]

\[
\boxed{P=\frac18\rho gH^2c_g}
\]

<p>Units: W/m.</p>

<h3>Deep-water regular-wave power</h3>

\[
c_g=\frac{gT}{4\pi}
\]

\[
\boxed{
P=\frac{\rho g^2H^2T}{32\pi}
}
\]

<h2>4.14 Shoaling and refraction</h2>

<h3>Conservation of wave energy flux</h3>

<p>For steady, normally incident waves
without dissipation, currents or
geometrical spreading:</p>

\[
E_1c_{g1}=E_2c_{g2}
\]

\[
H_1^2c_{g1}=H_2^2c_{g2}
\]

\[
\boxed{
H_2=H_1\sqrt{\frac{c_{g1}}{c_{g2}}}
}
\]

<h3>Shoaling coefficient</h3>

\[
\boxed{
K_s=\sqrt{\frac{c_{g0}}{c_g}}
}
\]

<h3>Wave refraction</h3>

<p>For straight parallel depth contours
and no current, let alpha be the wave
propagation angle measured from the
normal to the contours.</p>

\[
\boxed{
\frac{\sin\alpha_1}{c_1}
=
\frac{\sin\alpha_2}{c_2}
}
\]

<h3>Refraction coefficient</h3>

\[
K_r=
\sqrt{\frac{\cos\alpha_0}{\cos\alpha}}
\]

\[
\boxed{H=H_0K_sK_r}
\]

<p>This expression assumes conservative
wave transformation without breaking,
reflection or significant dissipation.</p>

<h2>4.15 Wave breaking</h2>

<h3>Depth-limited breaking approximation</h3>

\[
\boxed{H_b\approx\gamma_b d_b}
\]

<p>A commonly used preliminary value is:</p>

\[
\gamma_b\approx0.78
\]

<p>The breaker index depends on
wave conditions, beach slope and
the selected empirical model.</p>

<h3>Miche breaking criterion</h3>

\[
\boxed{
\frac{H_b}{\lambda_b}
\approx0.142\tanh(k_bd_b)
}
\]

<p>These are engineering approximations,
not universal exact breaking limits.</p>

<h2>4.16 Nonlinear wave theory</h2>

<h3>Second-order deep-water Stokes wave</h3>

<p>Using the sine-phase convention
adopted throughout this handbook:</p>

\[
\boxed{
\eta=
a\sin\psi
-\frac12ka^2\cos(2\psi)
}
\]

<p>The second harmonic increases
crest elevation and reduces trough
depth relative to the linear solution.</p>

<h3>Finite-depth second-order surface elevation</h3>

\[
\sigma=\tanh(kd)
\]

\[
\boxed{
\eta=
a\sin\psi-
\frac{ka^2}{4}
\frac{3-\sigma^2}{\sigma^3}
\cos(2\psi)
}
\]

<p>This is the second-order Stokes
surface-elevation expression for a
uniform-depth gravity wave, using
the first-harmonic amplitude a.</p>

<h3>Ursell number</h3>

\[
\boxed{
Ur=\frac{H\lambda^2}{d^3}
}
\]

<p>The Ursell number compares
nonlinearity with dispersion in
shallow-water wave problems.</p>

<p>Different references may define
the Ursell number with different
constant factors.</p>

<h3>Wave theory selection</h3>

<table>
<tr><th>Theory</th><th>Typical application</th></tr>
<tr><td>Airy</td><td>Small-amplitude regular waves.</td></tr>
<tr><td>Stokes</td><td>Finite-amplitude periodic waves with moderate nonlinearity.</td></tr>
<tr><td>Cnoidal</td><td>Long nonlinear waves in shallow water.</td></tr>
<tr><td>Solitary</td><td>Isolated long-wave pulses.</td></tr>
<tr><td>Stream function</td><td>Numerical representation of strongly nonlinear periodic waves.</td></tr>
</table>

<h3>Solitary-wave approximation</h3>

\[
\eta=
H\operatorname{sech}^2
\left[
\sqrt{\frac{3H}{4d^3}}(x-ct)
\right]
\]

\[
c\approx\sqrt{gd}
\left(1+\frac{H}{2d}\right)
\]

<p>These are leading-order weakly
nonlinear shallow-water expressions.</p>

<h3>Deep-water Stokes drift</h3>

\[
\boxed{
U_S(z)=\omega ka^2e^{2kz}
}
\]

<p>Stokes drift is a second-order
Lagrangian mean transport velocity.
It is absent from the closed
first-order particle trajectories.</p>

<h2>4.17 Random waves</h2>

<p>A random sea surface can be represented
as a superposition of linear wave components.</p>

\[
\boxed{
\eta(x,t)=
\sum_{j=1}^{N}
a_j\cos(\omega_jt-k_jx+\epsilon_j)
}
\]

<p>Here epsilon represents the
component phase. A cosine convention
is used for spectral synthesis without
changing the underlying wave physics.</p>

<h3>Component amplitude from a spectrum</h3>

\[
\boxed{
a_j=\sqrt{2S(f_j)\Delta f}
}
\]

<h3>Mean surface elevation</h3>

\[
\overline\eta=
\frac1{T_r}\int_0^{T_r}\eta(t)\,dt
\]

<h3>Surface elevation variance</h3>

\[
\sigma_\eta^2=
\overline{(\eta-\overline\eta)^2}
\]

<h3>Significant wave height</h3>

<p>The observed significant wave height
H1/3 is the average height of the
highest one-third of individual waves.</p>

<p>The spectral estimate is:</p>

\[
\boxed{H_{m0}=4\sqrt{m_0}}
\]

<p>For a narrow-band Gaussian sea:</p>

\[
H_{1/3}\approx H_{m0}
\]

<h2>4.18 Wave spectra and spectral moments</h2>

<p>For a one-sided frequency spectrum:</p>

\[
\boxed{
m_n=\int_0^\infty f^nS(f)\,df
}
\]

<table>
<tr><th>Moment</th><th>Unit</th><th>Application</th></tr>
<tr><td>\(m_0\)</td><td>m²</td><td>Variance and significant wave height.</td></tr>
<tr><td>\(m_1\)</td><td>m²/s</td><td>Mean spectral period.</td></tr>
<tr><td>\(m_2\)</td><td>m²/s²</td><td>Zero-crossing period estimate.</td></tr>
<tr><td>\(m_{-1}\)</td><td>m² s</td><td>Energy period.</td></tr>
</table>

<h3>Spectral significant wave height</h3>

\[
\boxed{H_{m0}=4\sqrt{m_0}}
\]

<h3>Mean spectral period</h3>

\[
\boxed{T_{m01}=\frac{m_0}{m_1}}
\]

<h3>Zero-crossing period estimate</h3>

\[
\boxed{T_{m02}=\sqrt{\frac{m_0}{m_2}}}
\]

<h3>Energy period</h3>

\[
\boxed{T_e=\frac{m_{-1}}{m_0}}
\]

<h3>Peak period</h3>

\[
\boxed{T_p=\frac1{f_p}}
\]

<p>The peak frequency maximises the
spectral density.</p>

<h3>Frequency versus angular-frequency spectra</h3>

\[
\omega=2\pi f
\]

\[
S_f(f)\,df=S_\omega(\omega)\,d\omega
\]

\[
\boxed{
S_\omega(\omega)=\frac{S_f(f)}{2\pi}
}
\]

<p>If moments are calculated using
angular frequency instead of frequency,
the corresponding period expressions
require the appropriate factors of
2 pi.</p>

<h2>4.19 Pierson-Moskowitz and JONSWAP spectra</h2>

<h3>Pierson-Moskowitz spectral form</h3>

\[
S(f)=
\frac{\alpha g^2}{(2\pi)^4f^5}
\exp\left[
-\frac54\left(\frac{f_p}{f}\right)^4
\right]
\]

<p>The classical fully developed
sea formulation uses an empirical
coefficient alpha of approximately
0.0081.</p>

<h3>JONSWAP spectral form</h3>

\[
\boxed{
S_J(f)=S_{\mathrm{base}}(f)\gamma^{r(f)}
}
\]

\[
r(f)=
\exp\left[
-\frac{(f-f_p)^2}{2\sigma^2f_p^2}
\right]
\]

<p>Common spectral width parameters:</p>

\[
\sigma=
\begin{cases}
0.07,&amp; f\le f_p\\
0.09,&amp; f&gt;f_p
\end{cases}
\]

<p>A commonly used illustrative peak
enhancement factor is gamma = 3.3.</p>

<p>For a prescribed significant wave height,
the spectrum should be normalised so that:</p>

\[
\int_0^\infty S_J(f)\,df
=\frac{H_{m0}^2}{16}
\]

<h3>Directional wave spectrum</h3>

\[
S(f,\theta)=S(f)D(f,\theta)
\]

\[
\int_{-\pi}^{\pi}D(f,\theta)\,d\theta=1
\]

<p>The directional spreading function
distributes wave energy among
propagation directions.</p>

<h2>4.20 Wave-height probability</h2>

<p>Under the narrow-band Gaussian
sea approximation, individual wave
heights follow a Rayleigh distribution.</p>

\[
\boxed{
P(H&gt;h)=
\exp\left(-\frac{h^2}{8m_0}\right)
}
\]

<p>Using spectral significant wave height:</p>

\[
\boxed{
P(H&gt;h)=
\exp\left[
-2\left(\frac{h}{H_{m0}}\right)^2
\right]
}
\]

<h3>Approximate characteristic maximum</h3>

<p>For N independent waves, the
one-expected-exceedance estimate is:</p>

\[
\boxed{
H_{\max,\mathrm{char}}
\approx
H_{m0}\sqrt{\frac{\ln N}{2}}
}
\]

<p>This is not a guaranteed maximum
or an exact expected maximum.
Real wave heights may be dependent
and nonlinear.</p>

<h2>4.21 Random-sea energy and power</h2>

\[
\boxed{E=\rho gm_0}
\]

\[
\boxed{
E=\frac1{16}\rho gH_{m0}^2
}
\]

<h3>General spectral energy flux</h3>

\[
P=\rho g
\int_0^\infty S(f)c_g(f)\,df
\]

<h3>Deep-water spectral power</h3>

\[
\boxed{
P=
\frac{\rho g^2}{64\pi}
H_{m0}^2T_e
}
\]

<p>For seawater with density 1025 kg/m³:</p>

\[
\boxed{
P\approx0.49H_{m0}^2T_e
\quad\mathrm{kW/m}
}
\]

<div class="warning">
<h3>Regular waves versus random waves</h3>

<p>Regular-wave energy:</p>

\[
E=\frac18\rho gH^2
\]

<p>Random-sea energy:</p>

\[
E=\frac1{16}\rho gH_{m0}^2
\]

<p>Do not interchange these expressions.
They use different definitions of
representative wave height.</p>

</div>

<h2>4.22 Interactive wave mechanics calculator</h2>

<div class="worked-example">

<h3>Finite-depth wave solver</h3>

<p>Enter wave height, period, water depth,
measurement elevation and structural spacing.</p>

<table>
<tr><td>Wave height H (m)</td>
<td><input id="wmH" type="number" value="12" min="0" step="0.1"></td></tr>

<tr><td>Wave period T (s)</td>
<td><input id="wmT" type="number" value="10" min="0.1" step="0.1"></td></tr>

<tr><td>Water depth d (m)</td>
<td><input id="wmD" type="number" value="40" min="0.1" step="0.1"></td></tr>

<tr><td>Elevation z (m)</td>
<td><input id="wmZ" type="number" value="-20" max="0" step="0.1"></td></tr>

<tr><td>Member separation (m)</td>
<td><input id="wmX" type="number" value="30" min="0" step="0.1"></td></tr>

<tr><td>Fluid density (kg/m³)</td>
<td><input id="wmRho" type="number" value="1025" min="1"></td></tr>
</table>

<button onclick="
const get=id=>Number(document.getElementById(id).value);
const H=get('wmH');
const T=get('wmT');
const d=get('wmD');
const z=get('wmZ');
const dx=get('wmX');
const rho=get('wmRho');
const out=document.getElementById('wmResult');
const g=9.81;

if(![H,T,d,z,dx,rho].every(Number.isFinite)
||H&lt;0||T&lt;=0||d&lt;=0
||z&lt;-d||z&gt;0||dx&lt;0||rho&lt;=0){
out.textContent='Invalid input. Require H ≥ 0, T > 0, d > 0, -d ≤ z ≤ 0 and positive density.';
return;
}

const a=H/2;
const omega=2*Math.PI/T;
const F=k=>g*k*Math.tanh(k*d)-omega*omega;

let lo=0;
let hi=Math.max(
omega*omega/g,
omega/Math.sqrt(g*d)
);

for(let i=0;i&lt;100 &amp;&amp; F(hi)&lt;0;i++){
hi*=2;
}

if(!Number.isFinite(hi)||F(hi)&lt;0){
out.textContent='Unable to bracket dispersion root.';
return;
}

for(let i=0;i&lt;100;i++){
const mid=(lo+hi)/2;
if(F(mid)&gt;0)hi=mid;
else lo=mid;
}

const k=(lo+hi)/2;
const L=2*Math.PI/k;
const kd=k*d;
const c=omega/k;

const n=kd&gt;350?0.5:
0.5*(1+2*kd/Math.sinh(2*kd));

const cg=n*c;

const denominator=-Math.expm1(-2*kd);

const C=(Math.exp(k*z)+Math.exp(-k*(z+2*d)))
/denominator;

const S=Math.exp(k*z)*
(-Math.expm1(-2*k*(z+d)))/denominator;

const Kp=(Math.exp(k*z)+Math.exp(-k*(z+2*d)))
/(1+Math.exp(-2*kd));

const u=a*omega*C;
const w=a*omega*S;
const ax=omega*u;
const az=omega*w;
const pressure=rho*g*a*Kp;
const E=rho*g*H*H/8;
const P=E*cg;
const phase=k*dx*180/Math.PI;

const regime=d/L&lt;=0.05?'Shallow water':
d/L&gt;=0.5?'Deep water':'Intermediate water';

const lines=[
'WAVE PARAMETERS',
'Angular frequency: '+omega.toFixed(6)+' rad/s',
'Wavenumber: '+k.toFixed(6)+' 1/m',
'Wavelength: '+L.toFixed(3)+' m',
'Dimensionless depth kd: '+kd.toFixed(4),
'Water depth regime: '+regime,
'Wave steepness ka: '+(k*a).toFixed(4),
'Relative amplitude a/d: '+(a/d).toFixed(4),
'',
'WAVE PROPAGATION',
'Phase velocity: '+c.toFixed(4)+' m/s',
'Group velocity: '+cg.toFixed(4)+' m/s',
'Group velocity factor: '+n.toFixed(4),
'Member phase difference: '+phase.toFixed(3)+' degrees',
'',
'PARTICLE KINEMATICS',
'Horizontal velocity amplitude: '+u.toFixed(4)+' m/s',
'Vertical velocity amplitude: '+w.toFixed(4)+' m/s',
'Horizontal acceleration amplitude: '+ax.toFixed(4)+' m/s²',
'Vertical acceleration amplitude: '+az.toFixed(4)+' m/s²',
'Dynamic pressure amplitude: '+(pressure/1000).toFixed(4)+' kPa',
'',
'WAVE ENERGY',
'Mean energy density: '+E.toFixed(2)+' J/m²',
'Energy flux: '+(P/1000).toFixed(3)+' kW/m',
'',
'Dispersion residual: '+F(k).toExponential(3)
];

if(k*a&gt;0.1||a/d&gt;0.1){
lines.push(
'',
'CAUTION: Wave amplitude or steepness may be too large for accurate linear theory. Check nonlinear effects.'
);
}

out.textContent=lines.join('\n');
">Calculate wave parameters</button>

<pre id="wmResult">
Enter parameters and select Calculate.
</pre>

<p>The calculator uses bisection to
solve the finite-depth dispersion equation.
The transfer functions are evaluated
using exponential forms to reduce
hyperbolic-function overflow.</p>

<p>The warning threshold is a conservative
screening indicator, not a universal
wave-theory validity boundary.</p>

</div>

<h2>4.23 Python implementation</h2>

<pre><code class="language-python">import numpy as np
from scipy.optimize import brentq

g = 9.81
rho = 1025.0

H = 12.0
T = 10.0
d = 40.0
z = -20.0

a = H / 2
omega = 2 * np.pi / T


def dispersion(k):
    return g * k * np.tanh(k * d) - omega**2


upper = max(
    omega**2 / g,
    omega / np.sqrt(g * d)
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

k = brentq(dispersion, 0, upper)

L = 2 * np.pi / k
c = omega / k

cg = c / 2 * (
    1 + 2*k*d / np.sinh(2*k*d)
)

C = np.cosh(k*(z+d)) / np.sinh(k*d)
S = np.sinh(k*(z+d)) / np.sinh(k*d)

u_max = a * omega * C
w_max = a * omega * S

ax_max = omega * u_max
az_max = omega * w_max

Kp = np.cosh(k*(z+d)) / np.cosh(k*d)

p_max = rho * g * a * Kp

E = rho * g * H**2 / 8
P = E * cg

print(f"Wavenumber: {k:.6f} 1/m")
print(f"Wavelength: {L:.3f} m")
print(f"Phase velocity: {c:.3f} m/s")
print(f"Group velocity: {cg:.3f} m/s")
print(f"Horizontal velocity: {u_max:.3f} m/s")
print(f"Vertical velocity: {w_max:.3f} m/s")
print(f"Horizontal acceleration: {ax_max:.3f} m/s²")
print(f"Vertical acceleration: {az_max:.3f} m/s²")
print(f"Dynamic pressure: {p_max/1000:.3f} kPa")
print(f"Energy density: {E:.3f} J/m²")
print(f"Wave power: {P/1000:.3f} kW/m")
</code></pre>

<h3>Required Python dependencies</h3>

<pre><code>python -m pip install numpy scipy</code></pre>

<h2>4.24 Engineering connection — Hydrodynamic loading</h2>

<p>Wave mechanics provides the fluid
velocities and accelerations required
for structural load calculations.</p>

<h3>Morison equation for a fixed cylinder</h3>

\[
\boxed{
f_x=
\frac12\rho C_DD u|u|
+
\rho C_M\frac{\pi D^2}{4}
\frac{\partial u}{\partial t}
}
\]

<h3>Base shear</h3>

\[
F_x(t)=\int_{-d}^{0}f_x(z,t)\,dz
\]

<h3>Overturning moment about seabed</h3>

\[
\boxed{
M_y(t)=
\int_{-d}^{0}(z+d)f_x(z,t)\,dz
}
\]

<p>For multiple structural members,
calculate their local wave phases
and normal velocity components before
combining their global loads.</p>

<p>For combined steady current and
linear waves, a simplified kinematic
superposition is:</p>

\[
u_{\mathrm{total}}=U_c+u_{\mathrm{wave}}
\]

<p>The drag term must then use:</p>

\[
u_{\mathrm{total}}|u_{\mathrm{total}}|
\]

<p>This superposition neglects changes
to wave dispersion and kinematics
caused by wave-current interaction.</p>

<h2>4.25 Waves on a uniform current</h2>

<p>For a uniform depth-independent
current U parallel to the wave direction,
define intrinsic angular frequency:</p>

\[
\boxed{\sigma=\omega-kU}
\]

<p>The intrinsic dispersion relationship is:</p>

\[
\boxed{
(\omega-kU)^2=gk\tanh(kd)
}
\]

<p>The absolute group velocity for
the positive intrinsic-frequency branch is:</p>

\[
\boxed{
c_{g,\mathrm{abs}}=U+c_{g,\mathrm{intrinsic}}
}
\]

<p>For slowly varying currents,
wave action rather than wave energy
alone is the relevant conserved quantity
under appropriate conservative assumptions.</p>

\[
\mathcal A=\frac E\sigma
\]

<h2>4.26 Examination problem-solving workflow</h2>

<table>
<tr><th>Step</th><th>Required calculation</th></tr>
<tr><td>1</td><td>List known wave height, period, depth and density.</td></tr>
<tr><td>2</td><td>Calculate amplitude and angular frequency.</td></tr>
<tr><td>3</td><td>Solve the dispersion equation for k.</td></tr>
<tr><td>4</td><td>Calculate wavelength and classify relative depth.</td></tr>
<tr><td>5</td><td>Check wave steepness and relative amplitude.</td></tr>
<tr><td>6</td><td>Select the appropriate wave theory.</td></tr>
<tr><td>7</td><td>Define the phase and coordinate system.</td></tr>
<tr><td>8</td><td>Calculate velocities and accelerations.</td></tr>
<tr><td>9</td><td>Calculate pressure, energy or structural loads as required.</td></tr>
<tr><td>10</td><td>Check units, limiting behaviour and physical validity.</td></tr>
</table>

<h2>4.27 Essential limiting checks</h2>

<table>
<tr><th>Condition</th><th>Expected result</th></tr>
<tr><td>Wave amplitude approaches zero</td><td>Wave velocities, accelerations and dynamic pressure approach zero.</td></tr>
<tr><td>At the seabed</td><td>Vertical velocity is zero.</td></tr>
<tr><td>Deep-water limit</td><td>Group velocity approaches half the phase velocity.</td></tr>
<tr><td>Shallow-water limit</td><td>Group velocity approaches phase velocity.</td></tr>
<tr><td>Increasing depth below the surface</td><td>Deep-water wave kinematics decay exponentially.</td></tr>
<tr><td>Zero member separation</td><td>Zero spatial phase difference.</td></tr>
<tr><td>Separation of one wavelength</td><td>Phase difference of 360 degrees.</td></tr>
</table>

<h2>4.28 Common examination mistakes</h2>

<div class="warning">

<ul>
<li>Using wave height instead of amplitude.</li>
<li>Confusing frequency with angular frequency.</li>
<li>Using the deep-water dispersion equation in intermediate water.</li>
<li>Measuring z upwards from the seabed while using still-water-level formulas.</li>
<li>Using cosh where sinh is required.</li>
<li>Confusing velocity and acceleration phase.</li>
<li>Adding maximum drag and inertia without considering phase.</li>
<li>Confusing group velocity with phase velocity.</li>
<li>Using regular-wave energy for a random sea.</li>
<li>Mixing frequency and angular-frequency spectral moments.</li>
<li>Applying linear wave theory without checking its validity.</li>
<li>Ignoring wave phase differences between structural members.</li>
</ul>

</div>

<h2>4.29 Rapid revision — Essential equations</h2>

<table>
<tr><th>Topic</th><th>Equation</th></tr>

<tr><td>Amplitude</td>
<td>\(a=H/2\)</td></tr>

<tr><td>Angular frequency</td>
<td>\(\omega=2\pi/T\)</td></tr>

<tr><td>Wavenumber</td>
<td>\(k=2\pi/\lambda\)</td></tr>

<tr><td>Surface elevation</td>
<td>\(\eta=a\sin\psi\)</td></tr>

<tr><td>Dispersion</td>
<td>\(\omega^2=gk\tanh(kd)\)</td></tr>

<tr><td>Velocity potential</td>
<td>\(\phi=\frac{ag}{\omega}K_p\cos\psi\)</td></tr>

<tr><td>Horizontal velocity</td>
<td>\(u=a\omega C\sin\psi\)</td></tr>

<tr><td>Vertical velocity</td>
<td>\(w=a\omega S\cos\psi\)</td></tr>

<tr><td>Horizontal acceleration</td>
<td>\(u_t=a\omega^2C\cos\psi\)</td></tr>

<tr><td>Vertical acceleration</td>
<td>\(w_t=-a\omega^2S\sin\psi\)</td></tr>

<tr><td>Dynamic pressure</td>
<td>\(p'=\rho gaK_p\sin\psi\)</td></tr>

<tr><td>Phase velocity</td>
<td>\(c=\omega/k\)</td></tr>

<tr><td>Group velocity</td>
<td>\(c_g=\frac c2[1+2kd/\sinh(2kd)]\)</td></tr>

<tr><td>Regular-wave energy</td>
<td>\(E=\rho gH^2/8\)</td></tr>

<tr><td>Energy flux</td>
<td>\(P=Ec_g\)</td></tr>

<tr><td>Shoaling</td>
<td>\(H_2=H_1\sqrt{c_{g1}/c_{g2}}\)</td></tr>

<tr><td>Spatial phase difference</td>
<td>\(|\Delta\psi|=k|\Delta x|\)</td></tr>

<tr><td>Significant wave height</td>
<td>\(H_{m0}=4\sqrt{m_0}\)</td></tr>

<tr><td>Zero-crossing period</td>
<td>\(T_{m02}=\sqrt{m_0/m_2}\)</td></tr>

<tr><td>Energy period</td>
<td>\(T_e=m_{-1}/m_0\)</td></tr>

<tr><td>Random-sea energy</td>
<td>\(E=\rho gm_0\)</td></tr>

<tr><td>Deep-water random-sea power</td>
<td>\(P=\rho g^2H_{m0}^2T_e/(64\pi)\)</td></tr>

</table>

<h2>4.30 Self-assessment checklist</h2>

<div class="worked-example">

<p><label><input type="checkbox">
I can derive the dispersion relationship
from the governing equations.</label></p>

<p><label><input type="checkbox">
I understand exact and linearised
free-surface boundary conditions.</label></p>

<p><label><input type="checkbox">
I can calculate the velocity potential
for finite-depth waves.</label></p>

<p><label><input type="checkbox">
I can derive particle velocities
and accelerations from the potential.</label></p>

<p><label><input type="checkbox">
I understand deep, intermediate
and shallow-water limits.</label></p>

<p><label><input type="checkbox">
I can calculate wave pressure
at any submerged elevation.</label></p>

<p><label><input type="checkbox">
I can distinguish phase velocity
from group velocity.</label></p>

<p><label><input type="checkbox">
I can calculate wave energy,
power and shoaling.</label></p>

<p><label><input type="checkbox">
I understand the limitations
of small-amplitude wave theory.</label></p>

<p><label><input type="checkbox">
I can calculate spectral moments,
significant wave height and periods.</label></p>

<p><label><input type="checkbox">
I can connect wave kinematics
to Morison loading and overturning moments.</label></p>

<p><label><input type="checkbox">
I have completed the wave mechanics
mock examination.</label></p>

<p>Checklist selections reset
when the chapter is reloaded.</p>

</div>

<h2>4.31 Further reading</h2>

<ul>
<li>Dean and Dalrymple — Water Wave Mechanics for Engineers and Scientists.</li>
<li>Holthuijsen — Waves in Oceanic and Coastal Waters.</li>
<li>Mei, Stiassnie and Yue — Theory and Applications of Ocean Surface Waves.</li>
<li>US Army Corps of Engineers — Coastal Engineering Manual.</li>
<li>Original CIVE70076 lecture notes and tutorial solutions.</li>
</ul>

<div class="chapter-summary">

<h3>Chapter summary</h3>

<p>Wave mechanics connects the
governing equations of potential
flow with free-surface boundary
conditions to predict wave propagation,
particle motion, pressure and energy.</p>

<p>The dispersion relationship is the
central mathematical connection
between wave period, wavelength
and water depth.</p>

<p>For examination preparation,
prioritise understanding the derivation
of linear wave theory, the physical
meaning of its assumptions and the
application of its equations to
practical engineering problems.</p>

</div>

`);
