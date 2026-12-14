# One overlapping coordinate in the linear-rank theorem

**Corollary.** For $D\ge4$ the entire statement of
[the linear-rank theorem](LINEAR-RANK.md), including equality,
extends to $n=2D-2$ (thus to all $n\ge2D-2$). The proof below uses
no finite search.

Set $m=2D-1$. The first and last windows of length $D$ now intersect
at exactly one coordinate, the middle position $D$. The collision
lemma still applies. All the bridge tests in Section 1 of the
linear-rank proof remain valid. The issue is that some apparent
bridge classes are empty, and some real classes have different
sizes. We show how to pass to **formal** classes, with weights (5),
without loss.

Call two bridges compatible when they pass the common-time test
(3). Only bridges reaching positive height are used in a compatible
collection. For the local comparison below we may also speak of the
formal weight in (5) for a temporarily considered mask pair even
before verifying its self-test. This expression is always positive
since $h=D-3\ge1$.

## The exact discrepancy

At a fixed norm $t\ge1$, a real class prescribes $t-e$ positive
and $t-f$ negative positions. For membership tests, the positive
window is fixed through position $\min(D,D+1-e)$ and similarly for
the other end. If $e=0$ there is simply no extra positive unit;
the same holds for $f=0$. Positions after a true stopping zero are
free for their sign.

Except in the following four-class blocks, the real weight equals
(5). To form a block fix $t-1$ positive positions in the first
$D-1$ slots and $t-1$ negative positions in the last $D-1$ slots.
The two bits at the common coordinate, one for each sign, can
form $00,10,01,11$ in the formal description. A bit 1 on its side
uses up that sign's final unit, whereas a bit 0 has its stopping
zero right at the common coordinate and leaves one unit for
placement elsewhere.

Writing $M_0=m-L=D-2$, the weights are
$$
\begin{array}{c|cccc}
 \text{bits}&00&10&01&11\\ \hline
 \text{formal}&(M_0+1)^2+1&M_0&M_0&1\\
 \text{real}&(M_0+1)^2&M_0+1&M_0+1&0 .
\end{array}
$$
The formal row follows immediately from (5); in particular
$h=M_0-1$ and $m-1=2M_0+2$. In the real $00$ case the two remaining
units each have $D-1$ available positions: the positive may use
the $t-1$ prescribed positives or the $D-t$ unoccupied positions
on the right, and similarly for the negative. These two allowed
sets are disjoint. The same count on the remaining side applies to
$10,01$. The $11$ case is impossible.

For exhaustiveness, if $e,f>0$ the two fixed windows meet only
when $e=f=1$. This is the $00$ case. Otherwise Section 2's
disjoint-window count applies. When $e=0,f>0$, only negative units
remain. Their forbidden positions within the negative window
overlap a mandatory positive only if $f=1$ and the positive bit at
the common slot is 1, precisely the $10$ case. Reverse signs and
order for $01$. If $e=f=0$ the only obstruction is a double
prescription at the common slot. This proves the discrepancy claim.

## Completing the occupied classes

Start with the actual occupied classes of a terminal family. For
each block with at least one occupied mixed class ($10$ or $01$),
include $11$ in the formal collection. If both mixed classes are
occupied, also include $00$.

First check additions of $00$, before adding $11$. If a real
occupied class were incompatible with this $00$ but compatible
with $10$ and $01$, the $10$ comparison would have to use the
positive test in (2) at prefix length $D$, and the $01$ comparison
the negative test at suffix length $D$. At length $D$ a witness
requires *all* positive units of both points to be distinct and
inside the window, or the corresponding negative condition. In
particular the other class must have a 1 at the common coordinate
on the witnessing side: if that bit were zero the same test would
already have succeeded at $D-1$. Thus the real class would have
both signs there, a contradiction.

More precisely the preceding comparison may always be made using
the truncated bits, with all erased positions treated as zero:
erased positions cannot witness (2). Consequently two added $00$
classes are compatible too. Each is compatible with the other's
two mixed parents by the real-class check, and a $00$ has neither
common bit, so the same contradiction applies. This includes the
self-test. Lastly each new $11$ dominates an occupied mixed class
in both tests of (2), so all the $11$ additions preserve compatibility.

By the table the formal weight of the completed collection is at
least the real weight of the initial occupied classes. With no
mixed class the only possible discrepancy is a gain on $00$; with
one mixed class the gain on $11$ offsets its loss of one; with
both, the gains on $11$ and $00$ offset both losses. If $00$ was
added from scratch this last gain is even larger.

## Conclusion

The formal weighted argument of Sections 3 and 4 of the linear-rank
proof uses only pairwise compatibility and (5). Here $T_0=D-2\ge2$,
so it still gives the same central threshold extremizers. Their
formal weight is exactly $M$: the canonical tests depend only on
$t$ and possibly the first bit at one end, hence include each
four-class block in its entirety or not at all. The table has equal
row sums. Thus the original family has at most $M$ points.

In equality the completed collection is canonical. No mixed class
was ever added, so in each included block both were originally
present and $00$ was originally present too, since otherwise the
weight gain was strict. No other real class could be missing.
All real classes must be full. This gives the canonical terminal
family and, by reversing compression, the stated classification.
$\square$
