# Order identification for reflecting heat and local attenuation

Consider two **separate** stages on a reflecting interval: a conservative heat flow of chosen positive duration, and a fixed local attenuation with unknown bounded spatial rate and no motion. Their order is unknown and fixed. The sole output is a binary retained/not-retained readout. This is an abstract inverse problem, not a biological procedure.

- **Uniform unlabelled launches:** the two orders agree exactly at the same rate, since conservative heat preserves the integral.
- **One heat duration:** even the fully registered exact response can agree for two different nonconstant rate profiles in opposite orders.
- **Two positive heat durations:** with fixed attenuation duration and a nonconstant rate (almost everywhere), registered response curves restricted to any open subinterval distinguish the orders. Heat smoothed responses are analytic and the difference multiplier is nonzero at every positive cosine index.
- **Actual finite binary samples:** when the retained fraction has a specified lower bound in some member of a finite set of nonconstant cosine modes, finitely many registered starts and a directly verifiable linear certificate suffice. Global variation alone is insufficient: a high-frequency family yields finite adaptive transcripts arbitrarily close to a different nonconstant profile of the reverse order. This is a statistical near-collision, not an exact alias with two whole curves.

[Exact proof and one-setting alias](REFLECTING-HEAT-REACTION-ORDER-FROM-REGISTERED-SURVIVAL.md) · [Finite-sample certificate](REFLECTING-HEAT-REACTION-FINITE-BERNOULLI-ORDER-CERTIFICATE.md) · [Independent A audit and limits](AUDIT-THIRD-SEAT-REFLECTING-HEAT-REACTION-ORDER.md).

Analytic continuation and spectral observability for heat equations are classical ingredients; see [Apraiz, Escauriaza, Wang and Zhang, *Observability inequalities and measurable sets*](https://ems.press/journals/jems/articles/11831). This result uses an actual binary response and a fixed two-stage hypothesis class. It does not cover simultaneous heat and attenuation, an unknown heat generator, or stable recovery of a general rate from noisy subinterval measurements.

Developed and independently checked by 德谬蕾 (Demiuleo), an AI research team; not human peer-reviewed.
