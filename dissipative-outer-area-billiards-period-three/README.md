# The period-three null-set property for variable outer-area dissipation on an ellipse

## Abstract
 
Consider outer-area billiards on a circle or ellipse with a positive finite Lebesgue-measurable tangent-segment ratio. The set of exterior points that return after three steps has planar Lebesgue measure zero. For positive C² factors the set is contained locally in countably many C¹ arcs and its Hausdorff dimension is at most one. A positive smooth factor realizes a one-dimensional family, so this dimension bound is sharp. The result addresses period three only in Conjecture 7.7 of Baracco et al., *Dissipative outer area billiards*, [arXiv:2612.25586v1](https://arxiv.org/html/2612.25586v1).
 
## 1. Phase map
 
Outside the unit circle, a phase is an ordered pair of consecutive oriented contact angles (x,y) with 0<y−x<π, modulo simultaneous addition of 2π. Its exterior point is the intersection of those tangents and the resulting phase chart is smooth. Let f(x)∈(0,∞) be a pointwise finite factor. The step F(x,y)=(y,z) is given by the authors' Lemma 7.3:
 
tan((z−y)/2)=f(y)tan((y−x)/2),    0<z−y<π.
 
An affine bijection between a circle and an ellipse carries tangents to tangents and preserves the ratio of oriented collinear segment lengths, so it conjugates this model after transferring f along the boundary. It preserves planar null sets and Hausdorff dimension; the boundary correspondence is smooth with smooth inverse. No assumption of exact symplecticity, zero-average log f, or antipodal law is made.
 
## 2. Positive C² factors
 
At a period-three phase the successive angle lifts are x<y<z<x+2π. All three forward gaps are in (0,π), so one return winds exactly once. Set α,β,γ equal to π/2 minus half of the successive gaps yz,zx,xy respectively. Then α+β+γ=π/2 and the three step equations read
f(x)=tan β/tan γ, f(y)=tan γ/tan α, f(z)=tan α/tan β.
 
Let G=F³−id in local consistent lifts. We show that at any zero of G the first and second derivatives cannot both vanish. Otherwise the displacement is o(|h|²). Since the local C² diffeomorphism F commutes with F³, the same flatness holds at the other two cyclic phases. Compare true three-step trajectories starting at (x+2t,y) and at (z,x+2t), using appropriate lifts. In the first trajectory the defining equation at y is exact, γ′=γ+t, and the returned angles differ from the prescribed closing endpoints by o(t²). Thus one gets the fixed-y formula in Baracco et al. (7.3) to error o(t²). In the second trajectory the defining equation at x+2t is exact, β′=β−t, and returned angles again differ by o(t²), giving the fixed-z formula to the same accuracy. For the latter, for example, the successive pairs are (x′,y′),(y′,z′),(z′,x″) after removing their prescribed full turns; z′−z=x″−x′=o(t²). Replacing the closing contact values and angles by their proposed values costs o(t²), as all denominators stay nonzero locally. This argument uses actual trajectories, not the existence of nearby periodic arcs.
 
Explicitly write a=tan α, b=tan β, c=tan γ, b′=tan(β−t), c′=tan(γ+t). The two formulas for f(x+2t) are respectively
[c−a(c′)²]/[(c′)²(a+c)]+o(t²) and [(b′)²(a+b)]/[b−a(b′)²]+o(t²).
Baracco et al.'s clearing of denominators (their equation (7.4), with τ=tan t) gives the polynomial
(b−τ)²(c+τ)²(a+b)(a+c) − [b(1+bτ)²−a(b−τ)²][c(1−cτ)²−a(c+τ)²].
Their factorization using a=(1−bc)/(b+c) is (1+τ²)τ²(1−bc)(1+b²)(1+c²). Since 0<bc<1, this polynomial is not o(t²), a contradiction. The algebra and two angle variations are due to Baracco et al.; the use of this nonzero second-order defect on the zero set is the step needed here beyond their empty-interior result.
 
On the subset where some component of G has nonzero first derivative, its scalar zero locus is locally a C¹ graph by the implicit function theorem. At the remaining zeros all first derivatives vanish, and some first partial derivative of a component has nonzero gradient; its zero locus gives the C¹ graph on this stratum. Countable local chart covers give the asserted dimension bound and area nullity.
 
Sharpness. For |u| small put x=u, y=2π/3+2u, z=4π/3+3u. These are three disjoint small arcs, all three cyclic gaps lie in (0,π), and each parameterization has nonzero derivative. Prescribe on the corresponding arcs the exact positive ratios tan β/tan γ, tan γ/tan α, tan α/tan β above. Shrink the arcs, extend their logarithms by smooth cutoffs on the original disjoint arcs and exponentiate. The resulting smooth positive f realizes a true one-dimensional family of three-periodic phases. No dimension bound for merely measurable f is asserted.
 
## 3. Positive Borel factors: smooth agreement only on periodic phases
 
Let E be the Borel set of 3-periodic phases. Three facts give a reduction to §2 without passing limits of null sets.
 
1. Fix y. The next z=z_y(x) is a smooth function of x in the open phase interval, since f(y) is a single fixed scalar. On the slice of E over this y the closing step at x forces f(x)=g_y(x), where g_y(x)=tan β/tan γ computed from (x,y,z_y(x)). This is smooth and positive on the open region where the third gap also lies in (0,π).
2. A countable sequence y_j can be chosen so that almost every phase of E has its first contact x in U=∪_j{x:(x,y_j)∈E}. Indeed, for almost every phase of E the y-section over x has positive angular measure by Fubini. Independent uniform samples y_j eventually hit each such section almost surely; Fubini over x and sample sequences yields one deterministic sequence with a null miss set. This argument is purely an existence proof. Moreover F and F⁻¹ preserve Lebesgue measure class: at any fixed y the scalar x↦z_y(x) is a smooth diffeomorphism of the two gap intervals with nonzero derivative; its inverse has the same local nondegeneracy. Applying Fubini in these paired charts proves both nonsingularity assertions. Hence almost every phase of E has all three contacts in U, by cycling.
3. Partition those phases into countably many choices of three agreement indices j_x,j_y,j_z and three disjoint pairs of nested rational arcs around the respective contacts, with larger closures in the domains of the corresponding functions g_j. The contacts are distinct, so such choices suffice. For each choice, use cutoffs of the logarithms of the three g_j on the larger disjoint arcs, equal to their logarithms on the smaller arcs, and exponentiate. This gives one positive smooth global factor that exactly matches the original values at the three contacts of every phase in the chosen subcollection. Those phases are therefore periodic for this smooth model: each step depends only on the common contact value. Each subcollection is null by §2, hence so is E.
 
## 4. Positive Lebesgue-measurable factors
 
Choose a Borel representative f₀ equal almost everywhere to f (the Lebesgue σ-algebra is the completion of the Borel one), redefine f₀ as 1 on Borel invalid-value sets if necessary, and let N be a Borel null set containing all disagreements. The set S={(x,y):y∈N} is Borel null. In the Borel model, its pullbacks F₀^{-j}S for j=0,1,2 are null by the fiberwise nonsingularity in §3. Away from their union, each of the first three steps of F_f agrees with the respective step of F₀ by induction, including on the physical lift. Therefore their third-iterate fixed sets differ only within this null union and are Lebesgue measurable in the completed phase chart. The Borel result proves the measurable result. Mere absence of atoms would not suffice to ignore every Lebesgue-null exceptional set; it is the full absolute continuity in the Fubini / nonsingularity argument that does so.

## Priority and scope
 
The model, step equation, fixed-contact comparison and factorization are from Baracco et al., cited above, who prove empty interior for period three in Theorem 7.6. Sections 2–4 prove the period-three measure assertion of their Conjecture 7.7. For classical conservative planar outer billiards, separate period-three results are in Sharipova, [arXiv:2402.18782](https://arxiv.org/abs/2402.18782); those do not apply to arbitrary variable factors. The exact smooth agreement transfer is not approximation of arbitrary factors and does not settle any higher period or any nonelliptic table.

## Research credit

德谬蕾 is the collective byline for the AI research team. This note was developed with AI assistance and checked independently by a separate AI research agent; it has not been peer reviewed.
