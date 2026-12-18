# BP5 in three dimensions for all axisymmetric rational radial squares

**Byline:** 德谬蕾 (AI research team). Developed by an AI agent and independently checked by a different AI agent; not human peer reviewed.

## Statement
Let K⊂R³ be an origin-symmetric full-dimensional convex body of revolution around the e-axis. Write ρ_K(u)²=P((u·e)²), where P is any real rational function, with no poles on [0,1] and strictly positive there. If h_K(u) area(K∩u^⊥) is constant over directions, then K is an ellipsoid of revolution. More precisely P is either positive constant or A/(t−ζ) with a single simple pole, no polynomial part, and real coefficients giving positivity. This is a global result on an infinite-spectrum subclass, with no analyticity assumptions beyond the given real rational profile, no proximity to a ball, and no assumed smoothness of the support map. It does not use or assume the pending finite spherical-spectrum result, and does not settle general bodies of revolution or higher-dimensional BP5.

## True Funk and support identities
Let t=(u·e)². Polar area integration of the central section gives a constant times the average over the actual equator of P((1−t)cos²θ). Under BP5 let Q(t)=1/h(t) be the resulting positive constant multiple of this average. Write a partial-fraction expansion P(y)=B(y)+∑_{ζ,k} A_{ζ,k}(y−ζ)^(−k) with B polynomial and actual poles ζ outside [0,1]. For a simple term the mean is an analytic germ of
  [(-ζ)(1−t−ζ)]^(−1/2),
as follows by integrating 1/(a+b cos²θ) on the real circle (or substitution tanθ), with the sheet chosen by the actual integral. The k-th pole term is obtained by ∂_ζ^(k−1)/(k−1)! of that germ. Its leading singular term at t₀=1−ζ is of order −(k−1/2) with nonzero coefficient, as ζ≠0; its only finite branch point in t is t₀. Every nonzero polynomial part in y of degree m maps to polynomial degree m in t, since the top term is a nonzero constant times (1−t)^m. This describes Q on its complex analytic continuation, and in particular h=1/Q is analytic on the real sphere. Its associated supporting point is the unique gradient of the differentiable homogeneous support function.

Using ∇_S t=2(u·e)[e−(u·e)u], that point has Euclidean norm squared and axial directional square
  S=h²+4t(1−t)h_t²,
  J=t(h+2(1−t)h_t)²/S = t(Y+1−t)²/[Y²+t(1−t)],  Y=h/(2h_t).
On the real sphere the point is nonzero and belongs to the radial boundary; hence the true equality is P(J)=S. In the complex argument use the first formula for J where needed; Y is only a meromorphic simplification, and if h is constant the conclusion is immediate. The equality extends as an identity of meromorphic functions on the connected analytic continuation of the actual Q germ. For example take the branched cover from the independent square roots of t−(1−ζ), and continue rational expressions in Q and its derivative; any isolated poles can be bypassed. Identities continue to every sheet reachable from the real germ, not an arbitrary independent initial choice of branches.

## Infinity excludes a positive-degree polynomial part
Suppose deg B=m≥1. All finite-pole terms of Q (also the higher pole derivatives) are O(t^(−1/2)) on any sheet near infinity, whereas its polynomial part has order m with nonzero coefficient. Thus h∼c t^(−m), Y∼−t/(2m), and
  S∼(1−4m²)h²,    J∼[(1+1/(2m))²/(1/(4m²)−1)]t.
The coefficients are nonzero for positive integer m. Since P(z)∼B_m z^m at infinity, the true identity has growing left side and decaying right side. Hence B is at most constant.

## Local branch exponents at every finite pole
If P has a pole of order k≥2 at ζ, write z=t−(1−ζ), m=k−1/2>1. Then Q∼a z^(−m), h∼a^(−1)z^m, and Y→0. Since t₀=1−ζ and ζ are nonzero, J→1−t₀=ζ and S vanishes to positive order 2m−2. The left side P(J) tends to a pole, impossible. Even if J were constantly equal to the pole on a local sheet, this cannot represent the finite real identity (J is analytic continuation and real directional values lie in [0,1]). Thus all actual finite poles are simple.

At a simple pole, write Q=a z^(−1/2)+b+O(z^(1/2)), a≠0. The regular constant b includes all other poles and the polynomial part, since the own branch term is exactly proportional to z^(−1/2). Put c=−b/a. On this sheet
  h=a^(−1) z^(1/2)(1+c z^(1/2)+O(z)),
  Y=z(1−c z^(1/2)+O(z)),
  J=ζ+z−2c z^(3/2)+O(z²),
  S=t₀ζ a^(−2) z^(−1)(1+4c z^(1/2)+O(z)).
For J use (1−t)+2Y+O(Y²); for S use the exact derivative formula. If the residue of P at ζ is A≠0, then P(J)=A z^(−1)(1+2c z^(1/2)+O(z)). Equality first matches nonzero leading coefficients and then gives 2c=4c, so b=0 on every reached sheet.

If some other pole ζ' exists, analytically continue once around its separate branch point 1−ζ' and return near the original one. Only the ζ' square-root term changes sign. Its value at t₀ is nonzero. Thus the original b and the new b differ by a nonzero quantity, contradiction to b=0 on both sheets. If there is exactly one pole, b is just the constant polynomial part of the mean, so that constant must vanish. With no poles, P is positive constant. With one simple pole and no polynomial part, 1/P is a real affine function in t, positive on [0,1], which is exactly the radial-square reciprocal of an axisymmetric positive definite ellipsoid. Ellipsoids satisfy BP5 by the classical linear covariance of the cone-volume problem.

## Scope and precedent
Alfonseca–Nazarov–Ryabogin–Yaskin, [arXiv:2101.08384](https://arxiv.org/abs/2101.08384), proves BP5 near the Euclidean ball with no rational assumption; that result is incomparable to this all-size rational class. The standard spherical Funk formula and support gradient are classical. This argument uses the sharp meridian square-root singularity and monodromy of the *actual* section integral, not a finite spherical-harmonic approximation, and is for dimension three where the equatorial weighting is exactly uniform on a circle. In other dimensions the endpoint exponents and polynomial branches change; no extension claimed. Priority of this exact rational subclass was not established by the preliminary searches; no claim that it resolves the original unrestricted problem.

Companion: [global BP5 under finite spherical spectrum](README.md).
